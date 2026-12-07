"""
04 · Control sintético (una unidad tratada, muchas candidatas a control)
========================================================================
Referencias: Abadie-Gardeazabal (2003), Abadie-Diamond-Hainmueller (2010, JASA), Abadie (2021, JEL,
"Using synthetic controls: feasibility, data requirements, and methodological aspects"),
Arkhangelsky et al. (2021, synthetic DiD). Paquetes: R `Synth`, `augsynth`, `synthdid`; Stata `synth`.

ORDEN GUÍA:
  1. Unidad tratada y fecha T0; período pre largo (idealmente >= 10 períodos)
  2. Piscina de donantes: sin tratamiento ni shocks propios, sin derrames, con estructura similar
  3. Predictores: resultados pre (rezagos) + covariables; pesos w >= 0, suma 1 (sin extrapolar)
  4. Ajuste pre: RMSPE pre pequeño; si el ajuste es malo, NO interpretar
  5. Efecto = trayectoria observada - sintética en el post
  6. Inferencia: placebos en el espacio (aplicar el método a cada donante) y razón RMSPE post/pre
  7. Robustez: leave-one-out de donantes, placebo en el tiempo, otra ventana de ajuste
"""
import numpy as np, pandas as pd
from scipy.optimize import minimize
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

rng = np.random.default_rng(11)
OUT = "out/"

# --- 1-2. DATOS (contrato: matriz Y (unidades x tiempo); fila 0 = tratada; T0 = períodos pre) ---
def simular(J=30, T=30, T0=20, efecto=3.0):
    f1 = np.cumsum(rng.normal(0, .3, T)); f2 = np.sin(np.arange(T) / 3)          # factores comunes
    l1 = rng.uniform(0, 2, J + 1); l2 = rng.uniform(-1, 1, J + 1)
    Y = 10 + l1[:, None] * f1 + l2[:, None] * f2 + rng.normal(0, .15, (J + 1, T))
    Y[0] = 10 + 1.0 * f1 + 0.5 * f2 + rng.normal(0, .15, T)                         # tratada dentro del casco convexo
    Y[0, T0:] += efecto * (1 - np.exp(-0.4 * np.arange(1, T - T0 + 1)))             # efecto que crece y se estabiliza
    return Y, T0

# --- 3. PESOS: min || y1_pre - Y0_pre' w ||^2  s.a. w>=0, sum w = 1 ---
def pesos(y1, Y0):
    J = Y0.shape[0]
    obj = lambda w: ((y1 - Y0.T @ w) ** 2).sum()
    r = minimize(obj, np.full(J, 1 / J), method="SLSQP", bounds=[(0, 1)] * J,
                 constraints={"type": "eq", "fun": lambda w: w.sum() - 1}, options={"maxiter": 300, "ftol": 1e-10})
    return r.x

def sintetico(Y, T0, tratada=0, donantes=None):
    idx = [i for i in range(len(Y)) if i != tratada] if donantes is None else donantes
    w = pesos(Y[tratada, :T0], Y[idx, :T0])
    sc = Y[idx].T @ w
    brecha = Y[tratada] - sc
    return w, sc, brecha

def rmspe(x): return np.sqrt((x ** 2).mean())

# --- 6. INFERENCIA: placebos en el espacio ---
def placebos(Y, T0):
    out = {}
    for j in range(len(Y)):
        donantes = [i for i in range(len(Y)) if i != j and i != 0] if j != 0 else None
        if j == 0: w, sc, g = sintetico(Y, T0, 0)
        else: w, sc, g = sintetico(Y, T0, j, donantes=[i for i in range(1, len(Y)) if i != j])
        out[j] = dict(brecha=g, ratio=rmspe(g[T0:]) / max(rmspe(g[:T0]), 1e-9), pre=rmspe(g[:T0]))
    return out

if __name__ == "__main__":
    Y, T0 = simular(); T = Y.shape[1]
    w, sc, g = sintetico(Y, T0)
    print(f"RMSPE pre = {rmspe(g[:T0]):.3f}  (escala de la serie ~ 1)  | donantes con peso > 5%: {(w > .05).sum()} de {len(w)}")
    efecto = g[T0:]
    print("Efecto estimado en el post (verdad llega a 3,0):", np.round(efecto[[0, 4, -1]], 2))
    pl = placebos(Y, T0)
    ratios = np.array([v["ratio"] for k, v in pl.items()])
    p = (ratios >= pl[0]["ratio"]).mean()
    print(f"Razón RMSPE post/pre: tratada {pl[0]['ratio']:.1f}; mediana de donantes {np.median(ratios[1:]):.1f}; "
          f"p exacto (placebos) = {p:.3f}  (mínimo posible 1/{len(Y)} = {1/len(Y):.3f})")
    # leave-one-out: sacar el donante con más peso
    top = np.argsort(w)[::-1][:3]; idx = [i for i in range(1, len(Y))]
    loo = []
    for k in top:
        d = [i for i in idx if i != idx[k]]
        _, _, gg = sintetico(Y, T0, 0, donantes=d); loo.append(gg[T0:].mean())
    print(f"Leave-one-out (sacando los 3 donantes principales): efecto medio post {np.round(loo, 2)} vs base {efecto.mean():.2f}")
    # placebo en el tiempo: falso T0 en el pre
    Tf = T0 - 6
    _, _, gf = sintetico(Y[:, :T0], Tf, 0)
    print(f"Placebo en el tiempo (T0 falso = {Tf}): brecha media en el falso post {gf[Tf:].mean():.3f} (debería ser ~0)")
    plt.figure(figsize=(6.4, 3.6))
    for j in range(1, len(Y)):
        if pl[j]["pre"] < 2 * rmspe(g[:T0]) + 0.3: plt.plot(pl[j]["brecha"], c="grey", lw=.6, alpha=.6)
    plt.plot(g, c="C3", lw=2, label="tratada"); plt.axvline(T0 - .5, ls="--", c="k"); plt.axhline(0, c="k", lw=.5)
    plt.xlabel("Tiempo"); plt.ylabel("Brecha (observado − sintético)"); plt.legend(); plt.tight_layout()
    plt.savefig(OUT + "synth_gap.png", dpi=130); print("Gráfico en out/synth_gap.png")
