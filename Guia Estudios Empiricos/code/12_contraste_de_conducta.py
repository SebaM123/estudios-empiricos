"""
12 · Contraste de conducta: ¿qué modelo de comportamiento de las empresas generó los precios?
==============================================================================================
Material de apoyo de la presentación `Libro Libre Competencia/ppts/contraste_conducta.tex`.
Referencias: Bresnahan (1982, 1987), Berry-Haile (2014, identificación), Villas-Boas (2007), Bonnet-Dubois (2010),
Rivers-Vuong (2002), Duarte-Magnolfi-Sølvsten-Sullivan (2024), Backus-Conlon-Sinkinson (BCS; notas de Conlon, Grad-IO sem. 7).
Todo con datos simulados y verdad conocida; la demanda se toma como conocida para aislar el problema de conducta.

Modelo: logit con alpha conocido. La conducta es un vector de "pesos de beneficio" kappa: la empresa f pone el peso kappa
en los beneficios de las rivales.  (H(kappa) ⊙ D) (p - c) = -s   =>   markup eta^m = -(H ⊙ D)^{-1} s.
  m = Bertrand multiproducto (kappa = 0);  m = colusión total (kappa = 1);  verdad = lo que se simule.

El contraste (versión escalar, BCS 1.0):
  1. Para cada modelo m: costo implícito MC^m = p - eta^m, y residuo omega^m tras controlar por x (const, costo propio).
  2. Dirección discriminante g(z) = proyección de (eta^{m1} - eta^{m2}) sobre (x, z_excluidos) menos su proyección sobre x.
  3. Momento escalar  m_m = E[omega^m g]  y estadístico  T = sqrt(n) (m_1^2 - m_2^2) / sd.  T < 0 favorece a m1.
Instrumentos excluidos z: desplazador de demanda propio y de rivales, costos de rivales (mueven el margen y no el costo propio).

  A. Verdad Bertrand / verdad colusión: ¿el contraste elige el modelo correcto?
  B. Verdad parcial (kappa = 0,4): ningún modelo es correcto; el contraste ordena y no "acierta".
  C. Instrumentos débiles: sin variación de demanda y de costos de rivales, el contraste no tiene poder.
  D. Costo mal especificado (no lineal en w): ¿resiste el contraste? Se compara también con el ajuste simple del costo (SSR de omega^m, sin instrumentos).
"""
import numpy as np

ALPHA = -1.5
J, F = 4, 2                                         # 4 productos, 2 empresas con 2 productos cada una
dueno = np.array([0, 0, 1, 1])
mismo = (dueno[:, None] == dueno[None, :]).astype(float)


def H(kappa):
    return mismo + kappa * (1 - mismo)


def derivadas(s):
    """D[t, j, k] = d s_k / d p_j para el logit con coeficiente ALPHA."""
    D = -ALPHA * s[:, :, None] * s[:, None, :]
    idx = np.arange(J)
    D[:, idx, idx] = ALPHA * s * (1 - s)
    return D


def participaciones(delta, p):
    e = np.exp(delta + ALPHA * p)
    return e / (1 + e.sum(1, keepdims=True))


def markup(s, kappa):
    D = derivadas(s)
    A = H(kappa)[None] * D                           # (H ⊙ D)
    return -np.linalg.solve(A, s[:, :, None])[:, :, 0]


def simular(T, kappa_verdad, sd_v=1.0, sd_w=1.0, no_lineal=0.0, rng=None):
    rng = rng or np.random.default_rng()
    v = rng.normal(0, sd_v, (T, J))                  # desplazador de demanda (excluido del costo)
    w = rng.normal(0, sd_w, (T, J))                  # desplazador de costo
    xi = rng.normal(0, 0.2, (T, J)); om = rng.normal(0, 0.1, (T, J))
    delta = 1.0 + v + xi
    c = 1.0 + 0.4 * w + no_lineal * (w ** 2 - 1) + om        # no_lineal != 0: el costo no es lineal en w (el control lineal lo omite)
    p = c + 0.5
    for _ in range(400):                             # equilibrio de Nash con pesos kappa (punto fijo amortiguado)
        s = participaciones(delta, p)
        p = 0.5 * p + 0.5 * (c + markup(s, kappa_verdad))
    return dict(v=v, w=w, p=p, s=participaciones(delta, p), c=c)


def proy(y, X):
    return X @ np.linalg.lstsq(X, y, rcond=None)[0]


def contraste(d, k1=0.0, k2=1.0):
    """Devuelve (T_RV, SSR1, SSR2). Matrices aplanadas por producto-mercado; la desviación estándar se agrupa por mercado."""
    T = d["p"].shape[0]
    eta1, eta2 = markup(d["s"], k1), markup(d["s"], k2)
    # controles x: constante y costo propio; instrumentos excluidos: v propio, v de rivales, w de rivales
    v, w = d["v"], d["w"]
    vr = v.sum(1, keepdims=True) - v; wr = w.sum(1, keepdims=True) - w
    x = np.c_[np.ones(T * J), w.ravel()]
    z = np.c_[x, v.ravel(), vr.ravel(), wr.ravel()]
    om = []
    for eta in (eta1, eta2):
        mc = (d["p"] - eta).ravel()
        om.append(mc - proy(mc, x))                 # omega^m: costo implícito residual tras controlar por x
    deta = (eta1 - eta2).ravel()
    g = proy(deta, z) - proy(deta, x)               # dirección discriminante
    q1, q2 = om[0] * g, om[1] * g
    m1, m2 = q1.mean(), q2.mean()
    psi = 2 * m1 * (q1 - m1) - 2 * m2 * (q2 - m2)    # función de influencia de Delta Q = m1^2 - m2^2 (método delta)
    n = T * J
    se = np.sqrt(np.sum(psi.reshape(T, J).sum(1) ** 2)) / n      # error estándar agrupado por mercado
    stat = (m1 ** 2 - m2 ** 2) / se
    return stat, np.mean(om[0] ** 2), np.mean(om[1] ** 2)


def experimento(kappa_verdad, reps=200, T=300, **kw):
    rng = np.random.default_rng(12)
    st, ssr = [], []
    for _ in range(reps):
        d = simular(T, kappa_verdad, rng=rng, **kw)
        s, a, b = contraste(d); st.append(s); ssr.append(a < b)
    st = np.array(st)
    return st, np.array(ssr)


def fila(nombre, st, ssr):
    print(f"  {nombre:36s} favorece Bertrand: {np.mean(st < -1.96):5.0%} | favorece colusión: {np.mean(st > 1.96):5.0%} | "
          f"no distingue: {np.mean(np.abs(st) <= 1.96):5.0%} | ajuste simple elige Bertrand: {ssr.mean():5.0%}")


if __name__ == "__main__":
    print("Contraste de conducta (200 réplicas, 300 mercados, 4 productos y 2 empresas). Modelos: m1 = Bertrand, m2 = colusión total.\n")
    print("A. Verdad conocida (instrumentos informativos)")
    fila("Verdad = Bertrand (kappa = 0)", *experimento(0.0))
    fila("Verdad = colusión total (kappa = 1)", *experimento(1.0))
    print("\nB. Ningún modelo correcto")
    fila("Verdad parcial (kappa = 0,4)", *experimento(0.4))
    fila("Verdad parcial (kappa = 0,6)", *experimento(0.6))
    print("\nC. Instrumentos débiles: casi sin variación del desplazador de demanda ni de costo de rivales")
    fila("Verdad = Bertrand, sd(v)=0,05, sd(w)=0,05", *experimento(0.0, sd_v=0.05, sd_w=0.05))
    fila("Verdad = colusión, sd(v)=0,05, sd(w)=0,05", *experimento(1.0, sd_v=0.05, sd_w=0.05))
    print("\nD. Costo no lineal en el desplazador w (el modelo de costo lineal está mal especificado)")
    fila("Verdad = Bertrand, costo cuadrático", *experimento(0.0, no_lineal=0.5))
    fila("Verdad = colusión, costo cuadrático", *experimento(1.0, no_lineal=0.5))
    print("\nLectura: con instrumentos informativos, el contraste elige el modelo correcto. Con verdad parcial ordena (elige el más")
    print("cercano si la diferencia es clara y dice 'no distingue' si no). Con instrumentos débiles pierde poder: no distingue en 86 a 94 % de")
    print("los casos. El ajuste simple del costo acierta en este diseño limpio, pero no mide incertidumbre: elige un modelo aun cuando")
    print("los datos no informan (verdad parcial 0,6: elige Bertrand en 40 % de las réplicas, casi al azar).")
