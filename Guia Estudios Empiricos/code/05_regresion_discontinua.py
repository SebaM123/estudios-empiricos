"""
05 · Regresión discontinua (RDD, diseño agudo)
==============================================
Referencias: Imbens-Lemieux (2008), Lee-Lemieux (2010, JEL), Calonico-Cattaneo-Titiunik (2014, inferencia
robusta con sesgo corregido), Cattaneo-Idrobo-Titiunik (2020, "A practical introduction to RD designs").
Paquetes: R/Stata/Python `rdrobust`, `rddensity` (Cattaneo). Aquí se implementa a mano para ver la lógica.

ORDEN GUÍA:
  1. Variable de asignación (running variable) X, umbral c y regla: D = 1{X >= c}
  2. Validez: manipulación (test de densidad), balance de covariables PRE en el umbral
  3. Gráfico de binned means: SIEMPRE lo primero que se muestra
  4. Estimación local: regresión lineal local con kernel triangular, ancho de banda h
  5. Sensibilidad a h (0,5h, h, 2h), al polinomio, al "donut" (excluir lo muy cercano al corte)
  6. Placebo en umbrales falsos; efectos en variables que no deberían moverse
  7. Interpretación: efecto LOCAL en X = c, para quienes están cerca del umbral
"""
import numpy as np, pandas as pd
from scipy import stats
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

rng = np.random.default_rng(5)
OUT = "out/"

def simular(n=3000, c=0.0, tau=2.0, manip=False):
    x = rng.normal(0, 1, n)
    if manip:                                                    # algunos justo debajo del corte lo cruzan
        m = (x < c) & (x > c - .15) & (rng.random(n) < .5); x[m] = c + rng.uniform(0, .05, m.sum())
    cov = 1 + 0.5 * x + rng.normal(0, 1, n)                      # covariable previa, continua en el corte
    y = 3 + 1.2 * x + 0.4 * x ** 2 + tau * (x >= c) + rng.normal(0, 1, n)
    return pd.DataFrame(dict(x=x - c, y=y, cov=cov))

def local_lineal(df, y="y", h=0.5, donut=0.0, poly=1):
    d = df[(df.x.abs() <= h) & (df.x.abs() >= donut)].copy()
    k = 1 - d.x.abs() / h                                        # kernel triangular
    D = (d.x >= 0).astype(float).values
    cols = [np.ones(len(d)), D]
    for p in range(1, poly + 1): cols += [d.x.values ** p, D * d.x.values ** p]
    X = np.column_stack(cols); W = k.values; yy = d[y].values
    XtW = X.T * W
    b = np.linalg.solve(XtW @ X, XtW @ yy)
    u = yy - X @ b; bread = np.linalg.inv(XtW @ X)
    V = bread @ ((X.T * (W * u) ** 2) @ X) @ bread               # EE robustos a heteroscedasticidad
    return b[1], np.sqrt(V[1, 1]), len(d)

def bw_regla(df):
    """Regla simple (NO es la óptima de IK/CCT): usa rdrobust en trabajo real."""
    return 1.84 * df.x.std() * len(df) ** (-1 / 5)

def test_densidad(df, h=0.15):
    """Prueba binomial simple: ¿hay más observaciones justo sobre el corte que bajo él? (usa rddensity en serio)"""
    a = ((df.x >= 0) & (df.x <= h)).sum(); b = ((df.x < 0) & (df.x >= -h)).sum()
    return a, b, stats.binomtest(a, a + b, .5).pvalue

def binned(df, y="y", nb=25, lim=2.0):
    d = df[df.x.abs() <= lim]
    bins = np.linspace(-lim, lim, 2 * nb + 1); g = pd.cut(d.x, bins)
    m = d.groupby(g, observed=True).agg(x=("x", "mean"), y=(y, "mean"))
    return m

if __name__ == "__main__":
    df = simular()
    h = bw_regla(df)
    print(f"Ancho de banda (regla simple) h = {h:.2f}")
    t, se, n = local_lineal(df, h=h)
    print(f"Efecto en el corte (verdad 2,0): {t:.2f}  (ee {se:.2f}), IC95% [{t-1.96*se:.2f}, {t+1.96*se:.2f}], n efectivo = {n}")
    # Inferencia robusta con corrección de sesgo (CCT): con ancho auxiliar b = h, el estimador corregido es el cuadrático local
    tb, sb, _ = local_lineal(df, h=h, poly=2)
    print(f"Con corrección de sesgo (CCT, b=h): {tb:.2f}  IC robusto 95% [{tb-1.96*sb:.2f}, {tb+1.96*sb:.2f}]  <- reportar convencional, corregido y robusto")
    th, sh, _ = local_lineal(df, h=3 * h)
    tbh, sbh, _ = local_lineal(df, h=3 * h, poly=2)
    print(f"Con h grande (3h; aquí la curvatura es leve, con más curvatura el convencional se descentra): convencional {th:.2f} [{th-1.96*sh:.2f}, {th+1.96*sh:.2f}] vs robusto {tbh:.2f} [{tbh-1.96*sbh:.2f}, {tbh+1.96*sbh:.2f}]")
    print("\nSensibilidad al ancho de banda y al polinomio:")
    for mult in [0.5, 1, 1.5, 2]:
        for poly in [1, 2]:
            tt, ss, nn = local_lineal(df, h=h * mult, poly=poly)
            print(f"  h = {h*mult:.2f}, grado {poly}: {tt:.2f} ({ss:.2f}), n = {nn}")
    tt, ss, _ = local_lineal(df, h=h, donut=0.05); print(f"Donut 0,05: {tt:.2f} ({ss:.2f})")
    print("\nBalance de covariable pre en el corte (debe ser ~0):", end=" ")
    tc, sc, _ = local_lineal(df, y="cov", h=h); print(f"{tc:.2f} (ee {sc:.2f})")
    print("Placebo en umbrales falsos (solo lado de control y de tratamiento por separado):")
    for cf in [-1.0, -0.5, 0.5, 1.0]:
        d2 = df[(df.x < 0) if cf < 0 else (df.x >= 0)].copy(); d2["x"] = d2.x - cf
        tp, sp, _ = local_lineal(d2, h=h); print(f"  corte falso en {cf:+.1f}: {tp:.2f} (ee {sp:.2f})")
    a, b, p = test_densidad(df); print(f"\nDensidad: {a} sobre el corte vs {b} bajo el corte, p = {p:.2f}")
    dm = simular(manip=True); a, b, p = test_densidad(dm); print(f"Con manipulación: {a} vs {b}, p = {p:.4f}  <- alerta de manipulación")
    m = binned(df); plt.figure(figsize=(6.2, 3.5)); plt.scatter(m.x, m.y, s=18); plt.axvline(0, c="k", ls="--")
    plt.xlabel("Variable de asignación (centrada en el umbral)"); plt.ylabel("Resultado (medias por tramos)"); plt.tight_layout()
    plt.savefig(OUT + "rdd_binned.png", dpi=130); print("Gráfico en out/rdd_binned.png")
