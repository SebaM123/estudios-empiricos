"""
06 · Nested logit y BLP con `pyblp` (demanda, sustitución y fusión)
===================================================================
Referencias: Berry (1994), Berry-Levinsohn-Pakes (1995), Nevo (2000, 2001), Conlon-Gortmaker (2020, RAND:
"Best practices ... PyBLP"), Conlon-Gortmaker (2025, micro-datos). Docs: pyblp.readthedocs.io
Requiere: pip install pyblp   (probado con pyblp 1.1.2)

ORDEN GUÍA (del modelo simple al complejo; cada paso es un chequeo del siguiente):
  1. Logit simple: OLS vs 2SLS  -> cuánto sesga la endogeneidad del precio
  2. Nested logit: parámetro rho (correlación dentro del nido) -> sustitución más cercana dentro del nido
  3. BLP (coeficientes aleatorios en una característica): heterogeneidad en preferencias
  4. Diagnósticos: F de primera etapa, elasticidades (signo, magnitud), desvíos, márgenes con costos >= 0
  5. Fusión: matriz de propiedad nueva y equilibrio post-fusión (iterate_fixed_point), con y sin eficiencias
  6. Robustez: otros instrumentos (BLP, diferenciación de Gandhi-Houde), integración, varios óptimos locales
Los datos son simulados con `pyblp.Simulation` (verdad conocida), así se ve qué recupera cada modelo.
"""
import numpy as np, pandas as pd
import pyblp
pyblp.options.verbose = False
pyblp.options.digits = 3

# ------------------------------------------------------------ 1-2. DATOS SIMULADOS CON VERDAD CONOCIDA
# pyblp trabaja con diccionarios/arreglos estructurados (la matriz de propiedad es 2-D); no los conviertas a DataFrame.
def simular(tipo="blp", T=100, J=6, F=4, seed=0):
    """tipo='nested': nested logit verdadero (rho=0.5). tipo='blp': coeficiente aleatorio en x (sigma=0.8)."""
    ids = pyblp.data_to_dict(pyblp.build_id_data(T=T, J=J, F=F))
    mid = np.asarray(ids["market_ids"]).ravel()
    kw = dict(beta=[0.5, -2.0, 1.0], gamma=[0.5, 0.6], xi_variance=0.3, omega_variance=0.2, correlation=0.3,
              costs_type="log", seed=seed)
    f1, f3 = pyblp.Formulation("1 + prices + x"), pyblp.Formulation("1 + a")
    if tipo == "nested":
        ids["nesting_ids"] = np.array([1 if k % 2 == 0 else 2 for k in pd.Series(mid).groupby(mid).cumcount()])
        sim = pyblp.Simulation((f1, None, f3), product_data=ids, rho=0.5, **kw)
    else:
        sim = pyblp.Simulation((f1, pyblp.Formulation("0 + x"), f3), product_data=ids, sigma=[[0.8]],
                               integration=pyblp.Integration("product", 5), **kw)
    data = sim.replace_endogenous(costs=None, iteration=pyblp.Iteration("simple", {"atol": 1e-12}))
    return sim, pyblp.data_to_dict(data.product_data)

def con_instrumentos(d, iv=True):
    """Instrumentos de demanda. pyblp agrega solos los regresores exógenos de X1, así que NO se repite x.
    iv=True: shifter de costo propio (a), suma de x y de a de los rivales en el mercado, y las mismas sumas
    dentro del nido (identifican rho). iv=False: el precio como su propio instrumento (equivale a OLS)."""
    d = dict(d)
    if not iv:
        d["demand_instruments0"] = np.asarray(d["prices"]).ravel(); return d
    m = np.asarray(d["market_ids"]).ravel(); x = np.asarray(d["x"]).ravel(); a = np.asarray(d["a"]).ravel()
    df = pd.DataFrame(dict(m=m, x=x, a=a))
    cols = [a, df.groupby("m").x.transform("sum").values - x, df.groupby("m").a.transform("sum").values - a]
    if "nesting_ids" in d:
        n = np.asarray(d["nesting_ids"]).ravel(); df["n"] = n
        cols += [df.groupby(["m", "n"]).x.transform("sum").values - x, df.groupby(["m", "n"]).a.transform("sum").values - a]
    for k, c in enumerate(cols): d[f"demand_instruments{k}"] = c
    return d

# ------------------------------------------------------------ 1. Logit simple
def logit(d, iv=True):
    d = con_instrumentos(d, iv)
    d = {k: v for k, v in d.items() if k != "nesting_ids"}       # logit simple: sin nidos
    prob = pyblp.Problem(pyblp.Formulation("1 + prices + x"), d)
    return prob.solve(), prob

# ------------------------------------------------------------ 2. Nested logit (rho)
def nested(d):
    prob = pyblp.Problem(pyblp.Formulation("1 + prices + x"), con_instrumentos(d))
    res = prob.solve(rho=0.3, optimization=pyblp.Optimization("l-bfgs-b", {"gtol": 1e-8}))
    return res, prob

# ------------------------------------------------------------ 3. BLP completo (demanda + oferta)
def blp(d):
    dd = con_instrumentos(d); dd["supply_instruments0"] = np.asarray(d["x"]).ravel(); dd["supply_instruments1"] = dd["demand_instruments1"]
    f1, f2, f3 = pyblp.Formulation("1 + prices + x"), pyblp.Formulation("0 + x"), pyblp.Formulation("1 + a")
    prob = pyblp.Problem((f1, f2, f3), dd, integration=pyblp.Integration("product", 5), costs_type="log")
    res = prob.solve(sigma=np.array([[0.5]]), beta=np.array([[np.nan], [-1.5], [np.nan]]), sigma_bounds=(np.array([[0.0]]), np.array([[3.0]])),
                     optimization=pyblp.Optimization("l-bfgs-b", {"gtol": 1e-8}), method="1s")
    return res, prob

# ------------------------------------------------------------ 5. Fusión
def simular_fusion(res, d, f_a=1, f_b=2, eficiencia=0.0):
    """Une f_b con f_a en todos los mercados. eficiencia = reducción % del costo marginal de las partes."""
    firm = np.asarray(d["firm_ids"]).ravel()
    costs = res.compute_costs()
    new_firm = np.where(firm == f_b, f_a, firm).reshape(-1, 1)
    if eficiencia: costs = costs * (1 - eficiencia * np.isin(firm, [f_a, f_b]).reshape(-1, 1))
    p1 = res.compute_prices(firm_ids=new_firm, costs=costs)
    return pd.DataFrame(dict(m=np.asarray(d["market_ids"]).ravel(), firm=firm,
                             p0=np.asarray(d["prices"]).ravel(), p1=p1.ravel()))

if __name__ == "__main__":
    # --- Parte A: datos con estructura de nidos (verdad: precio -2, rho 0.5)
    _, dn = simular("nested")
    print(f"[A] Datos con nidos: {len(np.asarray(dn['prices']).ravel())} obs. Verdad: precio = -2.0, rho = 0.5")
    r_ols, _ = logit(dn, iv=False)
    print(f"    Logit OLS  : precio = {float(r_ols.beta[1][0]):.2f}   (sesgo por endogeneidad)")
    r_iv, _ = logit(dn, iv=True)
    print(f"    Logit 2SLS : precio = {float(r_iv.beta[1][0]):.2f}  (ee {float(r_iv.beta_se[1][0]):.2f})  <- ignora los nidos")
    r_n, _ = nested(dn)
    print(f"    Nested     : precio = {float(r_n.beta[1][0]):.2f}, rho = {float(r_n.rho[0][0]):.2f}  (rho cerca de 1 = sustitución casi solo dentro del nido)")
    # --- Parte B: coeficiente aleatorio (verdad: precio -2, sigma 0.8)
    _, d = simular("blp")
    r_b, _ = blp(d)
    print(f"\n[B] BLP sobre datos con heterogeneidad: precio = {float(r_b.beta[1][0]):.2f}, sigma_x = {float(r_b.sigma[0][0]):.2f}  (verdad -2.0 y 0.8)")
    mids = np.unique(d["market_ids"])[:20]
    own = np.concatenate([np.diag(r_b.compute_elasticities(market_id=m)) for m in mids])
    c = r_b.compute_costs()
    print(f"    Elasticidad propia media (20 mercados): {own.mean():.2f} (debe ser < -1 con poder de mercado)")
    print(f"    Costos marginales estimados: mínimo {c.min():.2f} (deben ser > 0)")
    div = r_b.compute_diversion_ratios(market_id=mids[0])
    print(f"    Desvío del producto 0 al 1 (mercado {mids[0]}): {div[0, 1]:.3f}; al bien externo: {np.diag(div)[0]:.3f}")
    rf = simular_fusion(r_b, d); rf["dp"] = rf.p1 / rf.p0 - 1
    parte = rf[rf.firm.isin([1, 2])]; resto = rf[~rf.firm.isin([1, 2])]
    print(f"[C] Fusión (empresas 1 y 2): precio de las partes {parte.dp.mean():+.1%} (mediana {parte.dp.median():+.1%}); rivales {resto.dp.mean():+.1%}")
    re_ = simular_fusion(r_b, d, eficiencia=0.10); re_["dp"] = re_.p1 / re_.p0 - 1
    print(f"    Con eficiencias de 10% del costo de las partes: {re_[re_.firm.isin([1, 2])].dp.mean():+.1%}")
