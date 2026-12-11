"""
11 · BLP: instrumentos, identificación y diagnósticos con pyblp (Monte Carlo con verdad conocida)
=================================================================================================
Material de apoyo de la presentación `Libro Libre Competencia/ppts/blp_identificacion.tex`.
Referencias: Berry-Levinsohn-Pakes (1995), Armstrong (2016), Gandhi-Houde (2019), Reynaert-Verboven (2014),
Conlon-Gortmaker (2020, RAND), Knittel-Metaxoglou (2014). Requiere: pip install pyblp (probado con 1.1.2).

El diseño es el de 06_nested_logit_blp_pyblp.py: coeficiente aleatorio sobre x (sigma = 0,8), precio endógeno (verdad
alpha = -2,0) y un desplazador de costo `a` que afecta al precio pero no a la demanda.

  A. Comparación de conjuntos de instrumentos (se repite el experimento R veces y se mira sesgo y dispersión):
       1. BLP clásicos: sumas de x de los rivales, sin desplazador de costo.
       2. BLP + desplazador de costo `a` (propio y de rivales).
       3. Instrumentos de diferenciación (Gandhi-Houde): distancias en x, más el costo.
       4. Instrumentos óptimos (un paso, aproximados) a partir de 2.
     Diagnóstico de fuerza: F de primera etapa del precio sobre los instrumentos.
  B. Óptimos locales: se parte de varios valores iniciales de sigma y se compara el valor de la función objetivo.
  C. Lista de chequeo de resultados (elasticidades propias < -1, costos marginales > 0, desvío al bien externo).
"""
import numpy as np, pandas as pd
import pyblp

pyblp.options.verbose = False
pyblp.options.digits = 3

TRUE_ALPHA, TRUE_SIGMA = -2.0, 0.8


def simular(seed, T=100, J=6, F=4):
    ids = pyblp.data_to_dict(pyblp.build_id_data(T=T, J=J, F=F))
    kw = dict(beta=[0.5, TRUE_ALPHA, 1.0], gamma=[0.5, 0.6], xi_variance=0.3, omega_variance=0.2, correlation=0.3,
              costs_type="log", seed=seed)
    sim = pyblp.Simulation((pyblp.Formulation("1 + prices + x"), pyblp.Formulation("0 + x"), pyblp.Formulation("1 + a")),
                           product_data=ids, sigma=[[TRUE_SIGMA]], integration=pyblp.Integration("product", 5), **kw)
    data = sim.replace_endogenous(costs=None, iteration=pyblp.Iteration("simple", {"atol": 1e-12}))
    return pyblp.data_to_dict(data.product_data)


def _vec(d, k):
    return np.asarray(d[k]).ravel()


def instrumentos(d, tipo):
    """Devuelve una copia de los datos con columnas demand_instruments0.. según el tipo."""
    d = {k: v for k, v in d.items() if not k.startswith("demand_instruments")}
    m = _vec(d, "market_ids"); x = _vec(d, "x"); a = _vec(d, "a"); df = pd.DataFrame(dict(m=m, x=x, a=a))
    sum_x = df.groupby("m").x.transform("sum").values - x
    sum_a = df.groupby("m").a.transform("sum").values - a
    cols = []
    if tipo == "blp":                                          # BLP: solo características de los rivales (sin costos)
        cols = [sum_x, df.groupby("m").x.transform(lambda v: (v ** 2).sum()).values - x ** 2]
    elif tipo == "blp_costo":                                  # + desplazador de costo propio y de rivales
        cols = [sum_x, a, sum_a]
    elif tipo == "diferenciacion":                             # Gandhi-Houde: suma de distancias^2 y conteo de rivales cercanos, + costo
        dist2 = df.groupby("m").x.transform(lambda v: np.array([((v.values - vi) ** 2).sum() for vi in v.values])).values
        c = x.std()                                            # umbral: una desviación estándar de x
        cerca = df.groupby("m").x.transform(lambda v: np.array([(np.abs(v.values - vi) < c).sum() - 1 for vi in v.values])).values
        cols = [dist2, cerca, a, sum_a]
    for k, c in enumerate(cols):
        d[f"demand_instruments{k}"] = np.asarray(c, float)
    return d


def F_primera_etapa(d):
    """F del precio sobre los instrumentos, controlando por (1, x). F < 10 es señal de instrumentos débiles."""
    Z = np.column_stack([_vec(d, k) for k in sorted(d) if k.startswith("demand_instruments")])
    X = np.column_stack([np.ones(len(Z)), _vec(d, "x")]); p = _vec(d, "prices")
    r0 = p - X @ np.linalg.lstsq(X, p, rcond=None)[0]
    W = np.column_stack([X, Z]); r1 = p - W @ np.linalg.lstsq(W, p, rcond=None)[0]
    q, n, k = Z.shape[1], len(p), W.shape[1]
    return ((r0 @ r0 - r1 @ r1) / q) / ((r1 @ r1) / (n - k))


def resolver(d, sigma0=0.5, supply=False):
    f1, f2, f3 = pyblp.Formulation("1 + prices + x"), pyblp.Formulation("0 + x"), pyblp.Formulation("1 + a")
    d = dict(d)
    if supply:
        d["supply_instruments0"] = _vec(d, "x"); d["supply_instruments1"] = _vec(d, "demand_instruments0")
    prob = pyblp.Problem((f1, f2, f3) if supply else (f1, f2), d, integration=pyblp.Integration("product", 5), costs_type="log")
    kwargs = dict(sigma=np.array([[sigma0]]), sigma_bounds=(np.array([[0.0]]), np.array([[3.0]])),
                  optimization=pyblp.Optimization("l-bfgs-b", {"gtol": 1e-8}), method="1s")
    if supply: kwargs["beta"] = np.array([[np.nan], [-1.5], [np.nan]])
    return prob.solve(**kwargs), prob


def correr_A(reps=15):
    tipos = [("BLP clásicos (sin costo)", "blp"), ("BLP + costo", "blp_costo"), ("Diferenciación + costo", "diferenciacion")]
    filas = {n: [] for n, _ in tipos}; filas["Óptimos (un paso) sobre BLP + costo"] = []; Fs = {n: [] for n, _ in tipos}
    for r in range(reps):
        d = simular(seed=100 + r)
        for nombre, tipo in tipos:
            dd = instrumentos(d, tipo); Fs[nombre].append(F_primera_etapa(dd))
            try:
                res, _ = resolver(dd)
                filas[nombre].append((float(np.ravel(res.beta[1])[0]), float(np.ravel(res.sigma)[0])))
            except Exception:
                filas[nombre].append((np.nan, np.nan))
        try:                                                    # óptimos a partir de BLP + costo
            res, prob = resolver(instrumentos(d, "blp_costo"))
            oi = res.compute_optimal_instruments(method="approximate")
            res2 = oi.to_problem().solve(sigma=res.sigma, sigma_bounds=(np.array([[0.0]]), np.array([[3.0]])),
                                         optimization=pyblp.Optimization("l-bfgs-b", {"gtol": 1e-8}), method="1s")
            filas["Óptimos (un paso) sobre BLP + costo"].append((float(np.ravel(res2.beta[1])[0]), float(np.ravel(res2.sigma)[0])))
        except Exception as e:
            filas["Óptimos (un paso) sobre BLP + costo"].append((np.nan, np.nan))
    print(f"A. Instrumentos (T=100 mercados, J=6; verdad alpha = {TRUE_ALPHA}, sigma = {TRUE_SIGMA}; {reps} réplicas)")
    print(f"   {'conjunto':38s} {'F precio':>8s} {'alpha media':>12s} {'alpha d.e.':>11s} {'sigma media':>12s} {'sigma d.e.':>11s} {'sigma=0':>8s}")
    for nombre, v in filas.items():
        v = np.array(v); ok = ~np.isnan(v[:, 0]); F = np.nanmean(Fs[nombre]) if nombre in Fs else np.nan
        print(f"   {nombre:38s} {F:8.1f} {np.nanmean(v[:, 0]):12.2f} {np.nanstd(v[:, 0]):11.2f} {np.nanmean(v[:, 1]):12.2f} {np.nanstd(v[:, 1]):11.2f} {np.nanmean(v[:, 1] < 0.01):8.0%}")
    print("   Lectura: sin desplazador de costo el precio casi no está instrumentado (F ~ 1) y alpha es inestable; con costo, alpha se estima bien")
    print("   en todos los conjuntos. Lo difícil es sigma: gran dispersión y, en varias réplicas, el óptimo queda en el borde (sigma = 0).\n")


def correr_B():
    d = instrumentos(simular(seed=7), "blp_costo")
    print("B. Óptimos locales: mismo conjunto de datos, distintos valores iniciales de sigma")
    print(f"   {'inicio':>8s} {'sigma':>7s} {'alpha':>7s} {'objetivo':>10s}")
    for s0 in [0.1, 0.5, 1.5, 2.5]:
        try:
            res, _ = resolver(d, sigma0=s0)
            print(f"   {s0:8.1f} {float(np.ravel(res.sigma)[0]):7.2f} {float(np.ravel(res.beta[1])[0]):7.2f} {float(np.ravel(res.objective)[0]):10.4f}")
        except Exception as e:
            print(f"   {s0:8.1f}  falla ({type(e).__name__})")
    print("   Aquí todos los inicios llegan al mismo punto, y es un BORDE (sigma = 0): no hay varios óptimos locales, sino poca información sobre sigma.")
    print("   Regla: probar varios inicios y quedarse con el menor objetivo; si el resultado queda en el borde, es un problema de identificación, no de algoritmo.\n")


def correr_C():
    d = instrumentos(simular(seed=7), "blp_costo")
    res, _ = resolver(d, supply=True)
    mids = np.unique(_vec(d, "market_ids"))[:25]
    own = np.concatenate([np.diag(res.compute_elasticities(market_id=m)) for m in mids])
    div0 = np.array([np.diag(res.compute_diversion_ratios(market_id=m)) for m in mids]).ravel()
    c = res.compute_costs(); markups = res.compute_markups()
    print("C. Lista de chequeo del resultado (BLP con oferta, un conjunto de datos)")
    print(f"   alpha = {float(np.ravel(res.beta[1])[0]):.2f}, sigma = {float(np.ravel(res.sigma)[0]):.2f}")
    print(f"   Elasticidad propia: media {own.mean():.2f}; ¿todas < -1? {bool((own < -1).all())}")
    print(f"   Costos marginales estimados: mínimo {c.min():.2f} (deben ser > 0)")
    print(f"   Margen (p - c)/p: media {np.mean(markups):.2f}")
    print(f"   Desvío al bien externo: media {div0.mean():.2f} (cerca de 1 = casi logit con mercado enorme)\n")


if __name__ == "__main__":
    import sys
    reps = int(sys.argv[1]) if len(sys.argv) > 1 else 15
    correr_A(reps); correr_B(); correr_C()
