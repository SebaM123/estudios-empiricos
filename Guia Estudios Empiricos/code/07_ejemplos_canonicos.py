"""
07 · Tres ejemplos canónicos de los libros de texto, REPLICADOS CON DATOS SIMULADOS
===================================================================================
Cada ejemplo mantiene la estructura del estudio original (quién es tratado, quién es control, qué se compara),
pero los datos y los números son inventados. No reproducen los resultados de los artículos.

  A. DiD 2x2 estilo Card-Krueger (1994): salario mínimo en un estado (tratado) vs. un estado vecino (control),
     empleo antes y después. Referencia: Cunningham, Causal Inference: The Mixtape, cap. de DiD.
  B. RDD estilo Lee (2008): ganar una elección por margen estrecho (corte en 0) y el resultado en la siguiente.
     Referencia: Lee-Lemieux (2010), Cattaneo-Idrobo-Titiunik (2020).
  C. Control sintético estilo Abadie-Diamond-Hainmueller (2010): una región tratada (ley antitabaco) y muchas donantes.
     Referencia: Abadie (2021). Implementación completa en 04_control_sintetico.py.

Para cada uno se imprime la receta: QUIÉN es tratado, QUIÉN es control, QUÉ se compara y el supuesto que sostiene la lectura causal.
"""
import numpy as np, pandas as pd
rng = np.random.default_rng(2024)

# ------------------------------------------------------------------ A. DiD 2x2
def ejemplo_did_2x2(n=400, efecto=2.5):
    estado = np.repeat([0, 1], n)                                    # 0 = control (vecino), 1 = tratado
    base = 20 + 1.5 * estado                                         # niveles distintos: el DiD los permite
    pre = base + rng.normal(0, 4, 2 * n)
    post = base + 1.0 + efecto * estado + rng.normal(0, 4, 2 * n)    # tendencia común +1, efecto solo en tratado
    df = pd.DataFrame(dict(estado=np.r_[estado, estado], post=np.r_[np.zeros(2 * n), np.ones(2 * n)], y=np.r_[pre, post]))
    m = df.groupby(["estado", "post"]).y.mean().unstack()
    did = (m.loc[1, 1] - m.loc[1, 0]) - (m.loc[0, 1] - m.loc[0, 0])
    # error estándar del DiD 2x2 (muestras independientes)
    v = df.groupby(["estado", "post"]).y.var().unstack(); c = df.groupby(["estado", "post"]).y.count().unstack()
    se = np.sqrt((v / c).values.sum())
    print("A. DiD 2x2 (empleo antes/después, estado tratado vs control)")
    print(m.round(2).rename(index={0: "control", 1: "tratado"}, columns={0.0: "antes", 1.0: "después"}).to_string())
    print(f"   DiD = {did:.2f} (ee {se:.2f}); verdad = {efecto}")
    print("   Receta: tratado = estado con alza; control = estado vecino sin alza; compara el CAMBIO (después - antes).")
    print("   Supuesto: sin la política, ambos habrían tenido la misma variación (tendencias paralelas) y no hay shocks propios.\n")

# ------------------------------------------------------------------ B. RDD
def ejemplo_rdd(n=4000, efecto=0.08):
    margen = rng.uniform(-0.5, 0.5, n)                               # variable de asignación: margen de victoria
    gana = (margen >= 0).astype(float)
    y = 0.45 + 0.3 * margen + efecto * gana + rng.normal(0, 0.1, n)  # participación futura del partido
    h = 0.12; k = np.abs(margen) <= h; w = 1 - np.abs(margen[k]) / h
    X = np.c_[np.ones(k.sum()), gana[k], margen[k], gana[k] * margen[k]]
    W = w
    b = np.linalg.solve((X.T * W) @ X, (X.T * W) @ y[k]); u = y[k] - X @ b
    bread = np.linalg.inv((X.T * W) @ X); V = bread @ ((X.T * (W * u) ** 2) @ X) @ bread
    print("B. RDD (ganar por poco una elección)")
    print(f"   Efecto en el corte = {b[1]:.3f} (ee {np.sqrt(V[1, 1]):.3f}); verdad = {efecto}; n efectivo = {k.sum()}")
    print("   Receta: tratado = margen >= 0 (ganó); control = margen < 0 (perdió); compara a QUIENES ESTÁN CERCA del corte.")
    print("   Supuesto: nadie controla con precisión el margen (continuidad); el efecto es LOCAL, no vale lejos del corte.\n")

# ------------------------------------------------------------------ C. Control sintético (versión mínima)
def ejemplo_sintetico(J=38, T=31, T0=19, efecto=-20.0):
    from scipy.optimize import minimize
    f = np.cumsum(rng.normal(0, 1.2, T)); g = np.sin(np.arange(T) / 4)
    a = rng.uniform(0.5, 1.5, J + 1); c = rng.uniform(-1, 1, J + 1)
    Y = 100 - 0.8 * np.arange(T) + a[:, None] * f + 3 * c[:, None] * g + rng.normal(0, 0.8, (J + 1, T))
    Y[0] = 100 - 0.8 * np.arange(T) + f + 1.5 * g + rng.normal(0, 0.8, T)
    Y[0, T0:] += efecto * (1 - np.exp(-0.25 * np.arange(1, T - T0 + 1)))
    obj = lambda w: ((Y[0, :T0] - Y[1:, :T0].T @ w) ** 2).sum()
    w = minimize(obj, np.full(J, 1 / J), method="SLSQP", bounds=[(0, 1)] * J,
                 constraints={"type": "eq", "fun": lambda w: w.sum() - 1}, options={"maxiter": 300}).x
    gap = Y[0] - Y[1:].T @ w
    print("C. Control sintético (una región tratada, 38 donantes)")
    print(f"   Brecha final = {gap[-1]:.1f} (verdad tiende a {efecto}); RMSPE pre = {np.sqrt((gap[:T0] ** 2).mean()):.2f}")
    print("   Receta: tratado = la región con la ley; control = combinación ponderada de regiones sin ley que replica su trayectoria pre.")
    print("   Supuesto: el ajuste pre es bueno y ninguna donante tuvo su propio shock ni derrames. Inferencia: placebos (ver 04).\n")

if __name__ == "__main__":
    ejemplo_did_2x2(); ejemplo_rdd(); ejemplo_sintetico()
