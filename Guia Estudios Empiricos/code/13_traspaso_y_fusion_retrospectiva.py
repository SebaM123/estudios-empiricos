"""
13 · Matriz de traspaso (pass-through) y evaluación retrospectiva de una fusión
===============================================================================
Material de apoyo de la presentación `Libro Libre Competencia/ppts/traspaso_retrospectiva.tex`.
Referencias: Weyl-Fabinger (2013), Jaffe-Weyl (2013), Miller-Remer-Ryan-Sheu (2016), Conlon-Rao (2025),
Sangani (2026) sobre logs vs. niveles; Hastings (2004) y Ashenfelter-Hosken (2010) en evaluaciones retrospectivas.
Datos simulados con verdad conocida (demanda logit, Bertrand multiproducto).

  A. TRASPASO: el traspaso de costos a precios es una MATRIZ P = dp/dmc (no un número). Se calcula numéricamente y se compara
     con la fórmula 1 - s_j de producto único. Se usa para pasar de UPP a efecto en precios y se evalúan aproximaciones.
  B. RETROSPECTIVA: se simula una fusión que solo cambia el equilibrio en los mercados donde las partes se traslapan, y se la
     estima con diferencias en diferencias (tratados = mercados con traslape; control = mercados sin traslape).
     Se compara con el efecto verdadero y con atajos (antes-después sin control; rivales mezclados con las partes).
"""
import numpy as np

rng = np.random.default_rng(13)
ALPHA = -1.5


# ------------------------------------------------------------------ demanda y equilibrio
def shares(delta, p):
    e = np.exp(delta + ALPHA * p)
    return e / (1 + e.sum())


def matriz_D(s):
    """D[j,k] = d s_k / d p_j (logit)."""
    D = -ALPHA * np.outer(s, s)
    D[np.diag_indices_from(D)] = ALPHA * s * (1 - s)
    return D


def markup(delta, p, dueno):
    s = shares(delta, p)
    H = (dueno[:, None] == dueno[None, :]).astype(float)
    return -np.linalg.solve(H * matriz_D(s), s)


def equilibrio(delta, mc, dueno, p0=None, tol=1e-12):
    p = mc + 0.5 if p0 is None else p0.copy()
    for _ in range(2000):
        pn = mc + markup(delta, p, dueno)
        if np.abs(pn - p).max() < tol: return pn
        p = 0.5 * p + 0.5 * pn
    return p


# ------------------------------------------------------------------ A. traspaso
def matriz_traspaso(delta, mc, dueno, h=1e-5):
    p0 = equilibrio(delta, mc, dueno); J = len(mc); P = np.zeros((J, J))
    for k in range(J):
        c1 = mc.copy(); c1[k] += h
        P[:, k] = (equilibrio(delta, c1, dueno, p0) - p0) / h      # columna k: efecto del costo del producto k
    return P, p0


def ejemplo_traspaso():
    delta = np.array([1.2, 0.8, 1.0, 0.6, 0.9]); mc = np.array([1.0, 0.9, 1.0, 0.8, 0.9])
    pre = np.array([0, 0, 1, 2, 3])                      # empresas: A = {0,1}, B = {2}, C = {3}, D = {4}
    post = np.array([0, 0, 0, 2, 3])                     # B se fusiona con A
    P, p0 = matriz_traspaso(delta, mc, pre)
    s = shares(delta, p0)
    print("A. TRASPASO (logit, 5 productos; A = {0,1}, B = {2}, C = {3}, D = {4})")
    print("   Participaciones:", np.round(s, 3))
    print("   Traspaso propio (diagonal de P):        ", np.round(np.diag(P), 3))
    print("   Fórmula de producto único (1 - s_j):     ", np.round(1 - s, 3), " <- ignora rivales y hermanos")
    print("   Matriz de traspaso P = dp/dmc (fila j: respuesta del precio j al costo de k):")
    for j in range(5): print("     ", np.round(P[j], 3))
    print("   Fuera de la diagonal: el costo de un RIVAL sube mi precio (positivo, pequeño); el de un producto HERMANO lo baja (negativo): en el logit")
    print("   el margen de la empresa depende de su participación total, y al subir el precio del hermano esa participación cae.\n")

    # fusión A+B: simulación completa vs. aproximación de primer orden Delta p ≈ P · UPP
    p1 = equilibrio(delta, mc, post, p0)
    dp_sim = p1 - p0
    D = matriz_D(s); marg = p0 - mc
    A_set, B_set = [0, 1], [2]
    upp = np.zeros(5)
    for j in A_set: upp[j] = sum(marg[k] * (-D[j, k] / D[j, j]) for k in B_set)      # desvío D_jk = -(ds_k/dp_j)/(ds_j/dp_j)
    for j in B_set: upp[j] = sum(marg[k] * (-D[j, k] / D[j, j]) for k in A_set)
    # UPP clásico incremental: el costo de oportunidad de los productos del socio nuevo
    dp_full = P @ upp
    dp_diag = np.diag(P) * upp
    dp_const = 0.8 * upp
    partes = A_set + B_set
    print("   Fusión A+B. Cambio de precios:")
    print(f"   {'producto':10s} {'simulación':>11s} {'P·UPP':>8s} {'diag(P)·UPP':>12s} {'0,8·UPP':>9s}")
    for j in range(5):
        print(f"   {j:<10d} {dp_sim[j]:11.4f} {dp_full[j]:8.4f} {dp_diag[j]:12.4f} {dp_const[j]:9.4f}")
    print(f"   Error medio sobre las partes: P·UPP {np.mean(np.abs(dp_full[partes] - dp_sim[partes])):.4f} | "
          f"solo diagonal {np.mean(np.abs(dp_diag[partes] - dp_sim[partes])):.4f} | constante 0,8 {np.mean(np.abs(dp_const[partes] - dp_sim[partes])):.4f}")
    print(f"   Efecto en rivales (C, D): simulación {np.round(dp_sim[3:], 4)} | P·UPP {np.round(dp_full[3:], 4)} | diagonal {np.round(dp_diag[3:], 4)} (cero por construcción)\n")


# ------------------------------------------------------------------ B. retrospectiva con diferencias en diferencias
def ejemplo_retrospectiva(N=400, ruido=0.05):
    """Mercados con A (productos 0,1) y rivales C, D siempre; B (producto 2) presente solo en la mitad (mercados con traslape)."""
    traslape = np.arange(N) < N // 2
    tendencia = 0.10                                      # choque de costos común a todos los mercados en el período post
    efecto_mercado = rng.normal(0, 0.2, N)                # nivel de precios propio de cada mercado
    filas = []
    for m in range(N):
        tiene_B = traslape[m]
        idx = [0, 1, 2, 3, 4] if tiene_B else [0, 1, 3, 4]
        delta = np.array([1.2, 0.8, 1.0, 0.6, 0.9])[idx] + rng.normal(0, 0.15, len(idx))
        mc = (np.array([1.0, 0.9, 1.0, 0.8, 0.9])[idx] + efecto_mercado[m])
        pre = np.array([0, 0, 1, 2, 3])[idx]; post = np.array([0, 0, 0, 2, 3])[idx]
        p_pre = equilibrio(delta, mc, pre)
        p_post = equilibrio(delta, mc + tendencia, post)              # fusión + choque de costos común
        p_cf = equilibrio(delta, mc + tendencia, pre)                 # contrafactual: sin fusión, solo el choque común
        for pos, prod in enumerate(idx):
            filas.append((m, prod, tiene_B, p_pre[pos] + rng.normal(0, ruido), p_post[pos] + rng.normal(0, ruido),
                          p_post[pos] - p_cf[pos]))
    a = np.array(filas, float)
    m, prod, trat, ppre, ppost, ef = a.T
    partes = np.isin(prod, [0, 1, 2]); rivales = np.isin(prod, [3, 4])

    def did(mask):
        d = (ppost - ppre)[mask]; t = trat[mask] == 1
        diff = d[t].mean() - d[~t].mean()
        # error estándar agrupado por mercado
        mm = m[mask]; res = d - np.where(t, d[t].mean(), d[~t].mean())
        g = np.bincount(mm.astype(int), weights=res)
        se = np.sqrt((g ** 2).sum()) * np.sqrt(1 / t.sum() + 1 / (~t).sum()) / np.sqrt(len(set(mm)) / 2)
        return diff, se

    verdad_A = ef[(prod <= 1) & (trat == 1)].mean()                      # efecto verdadero promedio sobre productos de A en mercados con traslape
    d_A, se_A = did((prod <= 1))                                        # productos de A: tratados (traslape) vs control (sin B)
    pre_post = (ppost - ppre)[(prod <= 1) & (trat == 1)].mean()         # antes-después sin control
    d_riv, se_riv = did(rivales)
    verdad_riv = ef[rivales & (trat == 1)].mean()
    print("B. RETROSPECTIVA (mercados con traslape de las partes = tratados; sin traslape = control; N = 400 mercados)")
    print(f"   Efecto verdadero de la fusión sobre productos de A (mercados con traslape): {verdad_A:+.3f}")
    print(f"   Antes-después sin control (incluye el choque común de +0,10):               {pre_post:+.3f}")
    print(f"   Diferencias en diferencias (productos de A):                                {d_A:+.3f} (ee {se_A:.3f})")
    print(f"   Efecto verdadero sobre rivales C y D (mercados con traslape):               {verdad_riv:+.3f}")
    print(f"   Diferencias en diferencias (rivales):                                       {d_riv:+.3f} (ee {se_riv:.3f})")
    print("   Moraleja: el antes-después mezcla la fusión con el choque común; el control sin traslape lo absorbe. Los rivales cambian muy poco")
    print("   (efecto pequeño, difícil de distinguir del ruido). Supuesto: sin la fusión, ambos grupos de mercados habrían evolucionado igual.\n")


if __name__ == "__main__":
    ejemplo_traspaso()
    ejemplo_retrospectiva()
