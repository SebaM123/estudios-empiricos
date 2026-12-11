"""
10 · Micro-datos y ceros en las participaciones de mercado (demanda de productos diferenciados)
=================================================================================================
Material de apoyo de la presentación `Libro Libre Competencia/ppts/micro_datos_ceros.tex`.
Referencias: Petrin (2002), Berry-Levinsohn-Pakes (2004), Conlon-Gortmaker (2023, micro-momentos con pyblp),
Gandhi-Lu-Shi (2023) y Dubé-Hortaçsu-Joo (2021) para los ceros. Todo con datos simulados y verdad conocida.

  A. CEROS: con mercados pequeños, algunos productos no venden nada y ln(s_j / s_0) no existe.
     Se compara la estimación del logit al (i) descartar los ceros, (ii) reemplazarlos por una constante, (iii) tener la
     participación verdadera (infinitos consumidores). Se ve el sesgo que introduce cada atajo.
  B. MICRO-DATOS: BLP con interacción precio x ingreso. Con solo datos agregados el parámetro de la interacción (pi)
     casi no se identifica cuando la distribución de ingresos casi no cambia entre mercados: los agregados revelan la
     dispersión de la sensibilidad al precio, no su relación con el ingreso (el signo queda sin determinar). Un micro-momento
     (ingreso medio de quienes compran cada producto, de una encuesta) lo identifica.
Solo numpy/scipy. Con pyblp, los micro-momentos se agregan con pyblp.MicroMoment (ver Conlon-Gortmaker 2023).
"""
import numpy as np
from scipy.optimize import minimize_scalar
from scipy.stats import norm

rng = np.random.default_rng(10)


# =========================================================================== A. CEROS
def ejemplo_ceros(T=400, J=8, N=60, alpha=-1.0, reps=1):
    """Mercados con pocos consumidores (N) y productos de participación pequeña: aparecen participaciones observadas iguales a cero."""
    delta0 = rng.normal(-2.2, 0.8, J)                         # utilidad media por producto (participaciones chicas)
    x = rng.normal(0, 1, (T, J)); p = 1 + 0.3 * x + rng.uniform(0, 1, (T, J)); xi = rng.normal(0, 0.3, (T, J))
    u = delta0 + 0.5 * x + alpha * p + xi
    e = np.exp(u); prob = np.c_[e, np.ones(T)] / (1 + e.sum(1, keepdims=True))      # verdad: logit
    cuentas = np.array([rng.multinomial(N, prob[t]) for t in range(T)])
    s_obs = cuentas / N
    s_ver = prob
    X = np.c_[np.ones(T * J), x.reshape(-1), p.reshape(-1)]

    def ols(y, X):
        return np.linalg.lstsq(X, y, rcond=None)[0]

    def est(s):
        y = (np.log(s[:, :J]) - np.log(s[:, [J]])).reshape(-1)
        ok = np.isfinite(y) & (s[:, [J]].repeat(J, 1).reshape(-1) > 0)
        return ok, y
    ok, y = est(s_obs)
    b_descarta = ols(y[ok], X[ok])[2]                         # (i) descarta los ceros
    s_c = s_obs.copy(); s_c[:, :J] = np.where(s_c[:, :J] == 0, 0.5 / N, s_c[:, :J])    # (ii) cero -> 0,5/N
    ok2, y2 = est(s_c); b_const = ols(y2[ok2], X[ok2])[2]
    y3 = (np.log(s_ver[:, :J]) - np.log(s_ver[:, [J]])).reshape(-1); b_ver = ols(y3, X)[2]
    pc = (s_obs[:, :J] == 0).mean()
    print("A. CEROS (logit, mercados de N = 60 consumidores, verdad alpha = -1,0)")
    print(f"   Proporción de producto-mercado con participación cero: {pc:.1%}; se descartan {1 - ok.mean():.1%} de las observaciones")
    print(f"   alpha con la participación verdadera              : {b_ver:.2f}")
    print(f"   alpha descartando los ceros                       : {b_descarta:.2f}   (selección: quedan los productos con ventas altas)")
    print(f"   alpha reemplazando cero por 0,5/N                 : {b_const:.2f}   (el valor arbitrario sesga hacia cero)")
    print("   Moraleja: los ceros no son ruido inocuo; hay métodos que los tratan explícitamente (Gandhi-Lu-Shi; Dubé-Hortaçsu-Joo).\n")


# =========================================================================== B. MICRO-DATOS
J = 3
R = 200
Z = norm.ppf((np.arange(R) + 0.5) / R)                       # cuantiles normales: draws determinísticos de ingreso
BETA_X, ALPHA, PI = 1.0, -1.0, 0.5
XI_SD = 0.6                                                  # choques de demanda no observados grandes (ruido para el estimador agregado)                           # verdad: alpha_i = ALPHA + PI * y_i


def simular_mercados(T=120, sd_media=0.12):
    m = rng.normal(0, sd_media, T)                           # ingreso medio del mercado: casi no varía entre mercados
    x = rng.normal(0, 1, (T, J)); p = 1.5 + 0.2 * x + rng.uniform(0, 0.4, (T, J)); xi = rng.normal(0, XI_SD, (T, J))
    return m, x, p, xi


def probs(delta, p, m, pi, alpha=None):
    """Probabilidades individuales (T x R x J+1). u_ijt = delta_jt + pi * p_jt * y_it (+ alpha ya incluido en delta)."""
    y = m[:, None] + Z[None, :]                                # T x R
    u = delta[:, None, :] + pi * p[:, None, :] * y[:, :, None]
    e = np.exp(u); den = 1 + e.sum(2, keepdims=True)
    return np.concatenate([e, np.ones_like(den)], 2) / den


def invertir(s, p, m, pi, delta=None, iters=400):
    """Contracción de Berry: delta tal que las participaciones del modelo igualan las observadas (para un pi dado)."""
    d = np.log(s) - np.log(1 - s.sum(1, keepdims=True)) if delta is None else delta.copy()
    for _ in range(iters):
        sm = probs(d, p, m, pi).mean(1)[:, :J]
        nuevo = d + np.log(s) - np.log(sm)
        if np.abs(nuevo - d).max() < 1e-11: d = nuevo; break
        d = nuevo
    return d


def un_experimento(n_encuesta=1500, T=120):
    m, x, p, xi = simular_mercados(T)
    delta_v = BETA_X * x + ALPHA * p + xi
    P_ver = probs(delta_v, p, m, PI)                          # verdad (población grande)
    s = P_ver.mean(1)[:, :J]
    # encuesta de n_encuesta compradores de productos dentro del conjunto (j != 0): ingreso y elección
    t_idx = rng.integers(0, T, n_encuesta * 3); r_idx = rng.integers(0, R, n_encuesta * 3)
    pr = P_ver[t_idx, r_idx]; u = rng.random(len(t_idx))[:, None]
    ch = (pr.cumsum(1) > u).argmax(1)
    com = ch < J; y_ing = (m[t_idx] + Z[r_idx])[com][:n_encuesta]; ch = ch[com][:n_encuesta]
    mu_enc = np.array([y_ing[ch == j].mean() for j in range(J)]); n_j = np.array([(ch == j).sum() for j in range(J)])
    var_mu = (1.0 / n_j)                                      # varianza del ingreso condicional ~ 1 / n (sd de y es ~1)
    Xr = np.c_[x.reshape(-1), p.reshape(-1)]
    rx = (x.sum(1, keepdims=True) - x).reshape(-1); rp = (p.sum(1, keepdims=True) - p).reshape(-1)
    Zi = np.c_[Xr, rx, rp]; ZtZi = np.linalg.inv(Zi.T @ Zi); Pz = Zi @ ZtZi @ Zi.T       # instrumentos: x, p propios y de los rivales

    def Q_agg(pi):
        d = invertir(s, p, m, pi).reshape(-1)
        Xh = Pz @ Xr; b = np.linalg.solve(Xh.T @ Xr, Xh.T @ d)  # 2SLS: alpha y beta se concentran
        res = d - Xr @ b
        return (res @ Pz @ res) / XI_SD ** 2, b                # J-estadístico: cuánto se violan los momentos agregados

    def mu_modelo(pi):
        d = invertir(s, p, m, pi); P = probs(d, p, m, pi)
        y = (m[:, None] + Z[None, :])[:, :, None]
        return (P[:, :, :J] * y).sum((0, 1)) / P[:, :, :J].sum((0, 1))

    def Q_tot(pi):
        return Q_agg(pi)[0] + (((mu_modelo(pi) - mu_enc) ** 2) / var_mu).sum()

    r_a = minimize_scalar(lambda pi: Q_agg(pi)[0], bounds=(-1.5, 2.5), method="bounded", options=dict(xatol=1e-4))
    r_m = minimize_scalar(Q_tot, bounds=(-1.5, 2.5), method="bounded", options=dict(xatol=1e-4))
    return r_a.x, r_m.x


def ejemplo_micro(reps=30):
    est = np.array([un_experimento() for _ in range(reps)])
    print(f"B. MICRO-DATOS (BLP con precio x ingreso; verdad pi = {PI}; casi sin variación del ingreso entre mercados; {reps} réplicas)")
    print(f"   {'':38s} {'media':>7s} {'desv. est.':>11s} {'rango p5-p95':>16s} {'% con signo +':>14s}")
    for nombre, v in [("Solo datos agregados", est[:, 0]), ("Agregados + micro-momento (encuesta)", est[:, 1])]:
        print(f"   {nombre:38s} {v.mean():7.2f} {v.std():11.2f} {np.percentile(v, 5):8.2f} a {np.percentile(v, 95):5.2f} {(v > 0).mean():13.0%}")
    print("   Micro-momento = ingreso medio de quienes compran cada producto (encuesta de 1.500 compradores).")
    print("   Moraleja: los datos agregados ven cuánto DISPERSA la sensibilidad al precio, pero no QUIÉN es más sensible:")
    print("   con el ingreso distribuido igual en todos los mercados, el signo de pi no se identifica (con T grande converge a -0,5).")
    print("   El micro-momento liga ingreso y elección dentro del mercado y fija el signo y la magnitud.\n")


if __name__ == "__main__":
    ejemplo_ceros()
    ejemplo_micro()
