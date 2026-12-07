"""
02 · Inferencia causal con paneles: diferencias en diferencias / event study con adopción escalonada
====================================================================================================
Referencias: Roth-Sant'Anna-Bilinski-Poe (2023, "What's trending in DiD"), Baker-Callaway-Cunningham-
Goodman-Bacon-Sant'Anna (2025, guía práctica), Callaway-Sant'Anna (2021), Sun-Abraham (2021),
Goodman-Bacon (2021), de Chaisemartin-D'Haultfoeuille (2020), Borusyak-Jaravel-Spiess (2024),
Rambachan-Roth (2023, HonestDiD). Código de referencia: paquetes R `did`, `fixest`, `HonestDiD`;
Stata `csdid`, `reghdfe`, `eventstudyinteract`; sitio mixtape.scunning.com.

ORDEN GUÍA:
  1. Unidad y frecuencia (¿qué es una unidad? ¿mensual, anual?), panel balanceado
  2. Definir TRATADOS y la fecha de tratamiento por unidad (cohorte g); nunca tratados = control
  3. Definir CONTROLES (never-treated / not-yet-treated) y supuestos (tendencias paralelas, no anticipación)
  4. Estimar: (a) TWFE estático (solo para mostrar el sesgo), (b) event study dinámico,
     (c) estimador robusto Callaway-Sant'Anna ATT(g,t) y agregación
  5. Pre-tendencias (coeficientes pre ≈ 0 y test conjunto), PERO con cautela (Roth 2022)
  6. Robustez: placebo por permutación, control alternativo, leave-one-cohort-out, sensibilidad
Datos simulados con efectos heterogéneos: el TWFE estático falla, el CS recupera la verdad.
"""
import numpy as np, pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
OUT = "out/"

# ------------------------------------------------------------ 1-2. DATOS: matriz Y (N x T) y cohorte G (inf = nunca tratado)
def simular(N=400, T=12):
    G = rng.choice([5, 7, 9, np.inf], size=N, p=[.2, .2, .2, .4])
    mult = {5: 1.0, 7: 1.5, 9: 2.0}
    a = rng.normal(0, 1, N)[:, None]; lam = np.linspace(0, 1, T)[None, :]
    Y = a + lam * 1.5 + rng.normal(0, 1, (N, T))
    tau = np.zeros((N, T))
    for i in range(N):
        if np.isfinite(G[i]):
            for t in range(T):
                e = t - G[i]
                if e >= 0: tau[i, t] = (0.5 + 0.25 * e) * mult[int(G[i])]   # efecto creciente y heterogéneo
    return Y + tau, G, tau

# ------------------------------------------------------------ utilidades
def ols_cluster(X, y, cl):
    XtXi = np.linalg.pinv(X.T @ X)
    b = XtXi @ X.T @ y
    u = y - X @ b
    meat = np.zeros((X.shape[1],) * 2)
    for c in np.unique(cl):
        s = X[cl == c].T @ u[cl == c]; meat += np.outer(s, s)
    V = XtXi @ meat @ XtXi
    return b, np.sqrt(np.diag(V)), V

def twfe_demean(M):                      # panel balanceado: x - media_i - media_t + media_global
    return M - M.mean(1, keepdims=True) - M.mean(0, keepdims=True) + M.mean()

# ------------------------------------------------------------ 4a. TWFE estático y dinámico
def twfe_estatico(Y, G):
    N, T = Y.shape
    D = (np.arange(T)[None, :] >= G[:, None]).astype(float)
    y, x = twfe_demean(Y).ravel(), twfe_demean(D).ravel()
    cl = np.repeat(np.arange(N), T)
    b, se, _ = ols_cluster(x[:, None], y, cl)
    return b[0], se[0]

def twfe_dinamico(Y, G, ref=-1, emin=-8, emax=6):
    N, T = Y.shape
    es = [e for e in range(emin, emax + 1) if e != ref]
    cols = []
    for e in es:
        D = ((np.arange(T)[None, :] - G[:, None]) == e).astype(float)
        cols.append(twfe_demean(D).ravel())
    X = np.column_stack(cols); y = twfe_demean(Y).ravel(); cl = np.repeat(np.arange(N), T)
    keep = X.std(0) > 1e-9
    b = np.full(len(es), np.nan); se = np.full(len(es), np.nan)
    bb, ss, _ = ols_cluster(X[:, keep], y, cl); b[keep], se[keep] = bb, ss
    return pd.DataFrame(dict(e=es, b=b, se=se))

# ------------------------------------------------------------ 4c. Callaway-Sant'Anna (sin covariables)
def cs_att(Y, G, control="nunca"):
    """ATT(g,t) = cambio medio de los tratados de la cohorte g entre g-1 y t, menos el de los controles."""
    N, T = Y.shape
    out = []
    for g in sorted(set(G[np.isfinite(G)])):
        g = int(g); base = g - 1; tr = G == g
        for t in range(T):
            if t == base: continue
            if control == "nunca": ct = ~np.isfinite(G)
            else: ct = (G > max(t, base)) & (G != g)                  # aún no tratados
            if ct.sum() < 5: continue
            att = (Y[tr, t] - Y[tr, base]).mean() - (Y[ct, t] - Y[ct, base]).mean()
            out.append((g, t, t - g, att, tr.sum()))
    return pd.DataFrame(out, columns=["g", "t", "e", "att", "n"])

def agregar_event(df):
    return df.groupby("e").apply(lambda d: np.average(d.att, weights=d.n), include_groups=False)

def cs_boot(Y, G, control="nunca", B=200):
    N = len(G); base = agregar_event(cs_att(Y, G, control)); draws = []
    for _ in range(B):
        ix = rng.integers(0, N, N)
        draws.append(agregar_event(cs_att(Y[ix], G[ix], control)).reindex(base.index))
    D = pd.concat(draws, axis=1)
    return pd.DataFrame(dict(b=base, se=D.std(1)))

# ------------------------------------------------------------ 5-6. Pre-tendencias y placebo
def wald_pre(res_b, res_V_se_draws=None):
    pass

def placebo_permutacion(Y, G, B=200):
    """Reasigna al azar las cohortes entre unidades: el efecto promedio post debe ser ~0."""
    obs = agregar_event(cs_att(Y, G, "nunca")); obs_post = obs[obs.index >= 0].mean()
    nulos = []
    for _ in range(B):
        Gp = rng.permutation(G)
        a = agregar_event(cs_att(Y, Gp, "nunca")); nulos.append(a[a.index >= 0].mean())
    nulos = np.array(nulos)
    return obs_post, nulos, (np.abs(nulos) >= abs(obs_post)).mean()

def leave_one_cohort_out(Y, G):
    res = {}
    for g in [5, 7, 9]:
        k = G != g
        a = agregar_event(cs_att(Y[k], G[k], "nunca")); res[g] = a[a.index >= 0].mean()
    return res

if __name__ == "__main__":
    Y, G, tau = simular()
    N, T = Y.shape
    real = pd.Series({e: tau[(np.arange(T)[None, :] - G[:, None]) == e].mean()
                      for e in range(0, 5)})
    # Verdad: efecto promedio por tiempo relativo entre tratados
    ee = np.arange(T)[None, :] - G[:, None]
    verdad = pd.Series({e: tau[ee == e].mean() for e in range(0, 5)})

    b, se = twfe_estatico(Y, G)
    print(f"TWFE estático: {b:.3f} (ee {se:.3f}) | ATT verdadero promedio post: "
          f"{tau[(ee >= 0)].mean():.3f}  <- sesgado por comparaciones 'prohibidas'")

    din = twfe_dinamico(Y, G)
    print("\nTWFE dinámico (pre-coeficientes deberían ser ~0, pero pueden contaminarse con efectos heterogéneos):")
    print(din[din.e.between(-4, 4)].round(3).to_string(index=False))

    cs = cs_boot(Y, G, "nunca", B=150)
    print("\nCallaway-Sant'Anna (nunca tratados) vs verdad:")
    t = cs.loc[-4:4].copy(); t["verdad"] = verdad.reindex(t.index).fillna(0)
    print(t.round(3).to_string())

    obs, nulos, p = placebo_permutacion(Y, G, B=150)
    print(f"\nPlacebo por permutación: ATT post observado {obs:.3f}; nulo sd {nulos.std():.3f}; p = {p:.3f}")
    print("Leave-one-cohort-out (ATT post sin la cohorte):", {k: round(v, 3) for k, v in leave_one_cohort_out(Y, G).items()})
    cs2 = agregar_event(cs_att(Y, G, "no_aun"))
    print("Control alternativo 'aún no tratados', ATT en e=0..2:", cs2.loc[0:2].round(3).to_dict())

    plt.figure(figsize=(6.4, 3.6))
    plt.errorbar(cs.index, cs.b, 1.96 * cs.se, fmt="o", label="Callaway–Sant'Anna", capsize=2)
    d = din[din.e.between(-8, 6)]
    plt.plot(d.e + 0.15, d.b, "s", label="TWFE dinámico", alpha=.7)
    plt.plot(verdad.index, verdad.values, "k--", label="verdad")
    plt.axhline(0, c="grey", lw=.6); plt.axvline(-.5, c="grey", ls=":")
    plt.xlabel("Tiempo relativo al tratamiento"); plt.ylabel("Efecto"); plt.legend(fontsize=8)
    plt.tight_layout(); plt.savefig(OUT + "did_event_study.png", dpi=130)
    print("Gráfico en out/did_event_study.png")
