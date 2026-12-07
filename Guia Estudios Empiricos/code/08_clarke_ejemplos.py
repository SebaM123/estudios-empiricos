"""
08 · Ejemplos al estilo de Clarke, "Applied Microeconometrics" (MIT Press, 2025), con datos simulados
=====================================================================================================
Réplica de la ESTRUCTURA de los ejemplos y ejercicios del libro (cap. 2, 3, 5, 6, 7, 8 y 9); los datos y los
números son propios, no reproducen texto ni resultados del libro. Complementa a 02 (DiD), 04 (sintético) y 05 (RDD).

  A. Experimento: diferencia de medias, inferencia por aleatorización y bootstrap          (cap. 2)
  B. Observables: ponderación por propensity score, regresión, ajuste por regresión,
     doble robustez, recorte por traslape y score mal especificado                          (cap. 3)
  C. Variables instrumentales y LATE: complidores, siempre-tratados, nunca-tratados          (cap. 5)
  D. RDD difuso (fuzzy): salto en la probabilidad de tratamiento y estimador de Wald         (cap. 6)
  E. Potencia por simulación y pruebas múltiples (Bonferroni, Holm)                          (cap. 7)
  F. Efectos de tratamiento por cuantiles                                                    (cap. 8)
  G. Double/debiased ML (partialling-out con validación cruzada)                             (cap. 9)

Requiere numpy, pandas, scipy, statsmodels y scikit-learn. Cada bloque imprime la receta: quién es tratado,
quién es control y el supuesto que sostiene la lectura causal.
"""
import numpy as np, pandas as pd
import statsmodels.api as sm
from scipy import stats
rng = np.random.default_rng(8)


def ols(y, X, w=None):
    X = np.asarray(X, float); r = (sm.OLS(y, X) if w is None else sm.WLS(y, X, weights=w)).fit(cov_type="HC1")
    return r


# ------------------------------------------------------------------ A. Experimento
def ejemplo_experimento(n=400, tau=1.0, reps=2000):
    w = rng.permutation(np.r_[np.ones(n // 2), np.zeros(n // 2)])
    y = 2 + tau * w + rng.normal(0, 3, n)                                  # asignación aleatoria
    d = y[w == 1].mean() - y[w == 0].mean(); se = np.sqrt(y[w == 1].var(ddof=1) / (n // 2) + y[w == 0].var(ddof=1) / (n // 2))
    perm = np.empty(reps)                                                  # inferencia por aleatorización (hipótesis nula de Fisher)
    for b in range(reps):
        wp = rng.permutation(w); perm[b] = y[wp == 1].mean() - y[wp == 0].mean()
    p_ri = (np.abs(perm) >= abs(d)).mean()
    bs = np.empty(reps)                                                    # bootstrap no paramétrico
    for b in range(reps):
        i = rng.integers(0, n, n); bs[b] = y[i][w[i] == 1].mean() - y[i][w[i] == 0].mean()
    print("A. Experimento (tratado = asignado al azar; control = el resto)")
    print(f"   Diferencia de medias = {d:.2f} (ee {se:.2f}); verdad = {tau}")
    print(f"   Inferencia por aleatorización: p = {p_ri:.3f} | bootstrap IC95% = [{np.quantile(bs, .025):.2f}, {np.quantile(bs, .975):.2f}]")
    print("   Supuesto: asignación independiente de los resultados potenciales. Sin él, ninguna de las tres inferencias vale.\n")


# ------------------------------------------------------------------ B. Observables
def simular_observables(n=2000):
    X = rng.normal(0, 1, (n, 3))
    p = 1 / (1 + np.exp(-(-1 + 1.0 * X[:, 0] + 0.8 * X[:, 1] - 0.3 * X[:, 2])))
    w = (rng.uniform(size=n) < p).astype(float)                            # ~30% tratados
    y0 = 0.5 * X[:, 0] + 0.2 * X[:, 1] - 0.1 * X[:, 2] + rng.normal(size=n)
    y1 = 2 + 2.0 * X[:, 0] + 1.5 * X[:, 1] - 0.1 * X[:, 2] + rng.normal(size=n)
    return X, w, np.where(w == 1, y1, y0), (y1 - y0).mean()                # ATE verdadero (efecto heterogéneo)

def pscore(X, w):
    return sm.Logit(w, sm.add_constant(X)).fit(disp=0).predict(sm.add_constant(X))

def ipw(y, w, e):
    return np.mean(w * y / e) - np.mean((1 - w) * y / (1 - e))

def ejemplo_observables():
    X, w, y, ate = simular_observables()
    e = pscore(X, w)
    print("B. Observables (tratado = w=1, ~30%; control = w=0; todo lo que confunde está en X1-X3)")
    print(f"   ATE verdadero = {ate:.2f}")
    print(f"   Diferencia de medias ingenua       : {y[w == 1].mean() - y[w == 0].mean():.2f}   (sesgada: los tratados tienen X distinto)")
    print(f"   Regresión y ~ w + X (un solo coef.) : {ols(y, sm.add_constant(np.c_[w, X])).params[1]:.2f}   (impone efecto homogéneo; el real depende de X)")
    # ajuste por regresión: modelos separados por grupo y se promedia la diferencia predicha sobre TODA la muestra
    m1 = ols(y[w == 1], sm.add_constant(X[w == 1])); m0 = ols(y[w == 0], sm.add_constant(X[w == 0]))
    Xc = sm.add_constant(X); ra = np.mean(Xc @ m1.params - Xc @ m0.params)
    print(f"   Ajuste por regresión (2 modelos)    : {ra:.2f}")
    print(f"   Ponderación inversa (IPW)           : {ipw(y, w, e):.2f}")
    # doblemente robusto (AIPW)
    mu1, mu0 = Xc @ m1.params, Xc @ m0.params
    aipw = np.mean(mu1 - mu0 + w * (y - mu1) / e - (1 - w) * (y - mu0) / (1 - e))
    print(f"   Doblemente robusto (AIPW)           : {aipw:.2f}   (consistente si el score O la regresión están bien)")
    k = (e > 0.02) & (e < 0.98)
    print(f"   IPW recortando e fuera de [0.02,0.98]: {ipw(y[k], w[k], e[k]):.2f}   (n = {k.sum()} de {len(y)}; cambia el estimando si se pierde traslape)")
    e2 = pscore(X[:, [0, 2]], w)
    print(f"   IPW omitiendo X2 del score          : {ipw(y, w, e2):.2f}   (X2 confunde y afecta el efecto: queda sesgo)")
    print("   Supuesto: incondicionalidad condicional a X (no hay confusores sin observar) + traslape 0 < e(X) < 1.\n")


# ------------------------------------------------------------------ C. IV y LATE
def ejemplo_late(n=6000, efecto_complidores=2.0):
    tipo = rng.choice(["complidor", "siempre", "nunca"], n, p=[.5, .2, .3])           # monotonicidad: no hay desafiantes
    z = rng.integers(0, 2, n)                                                          # instrumento aleatorio (p. ej., sorteo)
    d = np.where(tipo == "siempre", 1, np.where(tipo == "nunca", 0, z))
    u = rng.normal(0, 1, n) + 1.0 * (tipo == "siempre") - 0.5 * (tipo == "nunca")      # tipos con niveles distintos: selección
    efecto = np.where(tipo == "complidor", efecto_complidores, 1.0)
    y = 1 + efecto * d + u
    ols_b = ols(y, sm.add_constant(d)).params[1]
    itt = y[z == 1].mean() - y[z == 0].mean(); fs = d[z == 1].mean() - d[z == 0].mean(); wald = itt / fs
    print("C. IV/LATE (instrumento z aleatorio; tratamiento d se elige; complidores 50%, siempre 20%, nunca 30%)")
    print(f"   MCO d->y = {ols_b:.2f} (sesgado por selección) | ITT = {itt:.2f} | primera etapa = {fs:.2f} | LATE (Wald) = {wald:.2f}")
    print(f"   Efecto verdadero en complidores = {efecto_complidores}. El LATE no es el efecto de los siempre/nunca tratados.")
    print("   Receta: z = instrumento (relevancia: primera etapa fuerte; exclusión: z solo afecta y vía d; monotonicidad).\n")


# ------------------------------------------------------------------ D. RDD difuso
def ejemplo_fuzzy(n=30000, tau=1.5, h=0.25):
    x = rng.uniform(-1, 1, n)
    prob = 0.15 + 0.6 * (x >= 0)                                                      # el corte sube la prob. de tratarse de 15% a 75%
    d = (rng.uniform(size=n) < prob).astype(float)
    y = 1 + 0.8 * x + tau * d + rng.normal(0, 1, n)
    k = np.abs(x) <= h; wt = 1 - np.abs(x[k]) / h; xx = x[k]; above = (xx >= 0).astype(float)
    Z = np.c_[np.ones(k.sum()), above, xx, above * xx]
    reducida = ols(y[k], Z, wt).params[1]; primera = ols(d[k], Z, wt).params[1]
    print("D. RDD difuso (corte en 0; cruzar el umbral eleva la probabilidad de tratarse pero no la fija)")
    print(f"   Forma reducida (salto en y) = {reducida:.2f} | primera etapa (salto en d) = {primera:.2f} | Wald = {reducida / primera:.2f} (verdad {tau})")
    print("   Receta: el umbral es el instrumento; el efecto es LATE de los complidores EN el corte.\n")


# ------------------------------------------------------------------ E. Potencia y pruebas múltiples
def ejemplo_potencia(reps=1000):
    print("E. Potencia por simulación y pruebas múltiples")
    for n in [100, 200, 400, 800]:
        rej = 0
        for _ in range(reps):
            w = rng.permutation(np.r_[np.ones(n // 2), np.zeros(n // 2)]); y = 0.25 * w + rng.normal(size=n)
            rej += stats.ttest_ind(y[w == 1], y[w == 0]).pvalue < 0.05
        print(f"   n = {n:4d}: potencia para un efecto de 0,25 desv. est. = {rej / reps:.2f}")
    m, n = 20, 400; verdaderos = 4                                                     # 20 resultados, 4 con efecto real
    p = np.empty(m)
    w = rng.permutation(np.r_[np.ones(n // 2), np.zeros(n // 2)])
    for j in range(m):
        y = rng.normal(size=n) + (0.35 * w if j < verdaderos else 0); p[j] = stats.ttest_ind(y[w == 1], y[w == 0]).pvalue
    bonf = p < 0.05 / m
    orden = np.argsort(p); holm = np.zeros(m, bool)
    for r, j in enumerate(orden):
        if p[j] < 0.05 / (m - r): holm[j] = True
        else: break
    print(f"   20 resultados (4 con efecto real): sin corregir rechaza {int((p < .05).sum())} | Bonferroni {int(bonf.sum())} | Holm {int(holm.sum())}")
    print("   Receta: calcula la potencia ANTES de recolectar; con muchos resultados corrige la tasa de error o usa un índice.\n")


# ------------------------------------------------------------------ F. Cuantiles
def ejemplo_cuantiles(n=4000):
    w = rng.permutation(np.r_[np.ones(n // 2), np.zeros(n // 2)])
    base = rng.lognormal(0, 0.6, n)
    y = base * (1 + 0.5 * w)                                                           # el efecto crece con el nivel: heterogeneidad
    print("F. Efectos por cuantiles (QTE): el efecto promedio esconde que el tratamiento ayuda más arriba en la distribución")
    print(f"   Efecto medio = {y[w == 1].mean() - y[w == 0].mean():.2f}")
    for q in [.1, .5, .9]:
        print(f"   QTE({q:.1f}) = {np.quantile(y[w == 1], q) - np.quantile(y[w == 0], q):.2f}")
    print("   Supuesto adicional para leer el QTE como efecto individual: preservación del rango.\n")


# ------------------------------------------------------------------ G. Double ML
def ejemplo_dml(n=6000, tau=1.0, p=10):
    from sklearn.ensemble import GradientBoostingRegressor
    from sklearn.model_selection import KFold
    X = rng.normal(0, 1, (n, p))
    g = np.sin(X[:, 0]) + 0.5 * X[:, 1] ** 2 + 0.5 * X[:, 2]                      # confusión no lineal
    d = g + rng.normal(0, 1, n); y = tau * d + g + rng.normal(0, 1, n)
    ingenuo = ols(y, sm.add_constant(np.c_[d, X])).params[1]
    rd, ry = np.zeros(n), np.zeros(n)
    for tr, te in KFold(5, shuffle=True, random_state=0).split(X):                     # cross-fitting
        rd[te] = d[te] - GradientBoostingRegressor(n_estimators=200, max_depth=3, learning_rate=0.05, random_state=0).fit(X[tr], d[tr]).predict(X[te])
        ry[te] = y[te] - GradientBoostingRegressor(n_estimators=200, max_depth=3, learning_rate=0.05, random_state=0).fit(X[tr], y[tr]).predict(X[te])
    tau_h = (rd @ ry) / (rd @ rd); u = ry - tau_h * rd; se = np.sqrt(np.mean(u ** 2 * rd ** 2) / n) / np.mean(rd ** 2)
    print("G. Double ML (10 controles, confusión no lineal)")
    print(f"   MCO lineal con controles = {ingenuo:.2f} | DML (boosting, 5 pliegues) = {tau_h:.2f} (ee {se:.2f}); verdad = {tau}")
    print("   Receta: modela d|X y y|X con ML, con validación cruzada, y regresa los residuos entre sí.\n")


if __name__ == "__main__":
    ejemplo_experimento(); ejemplo_observables(); ejemplo_late(); ejemplo_fuzzy()
    ejemplo_potencia(); ejemplo_cuantiles(); ejemplo_dml()
