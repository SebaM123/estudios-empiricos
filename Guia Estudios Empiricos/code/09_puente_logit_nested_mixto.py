"""
09 · Clase puente: del logit al nested logit y al logit mixto (IIA y patrones de sustitución)
=============================================================================================
Material de apoyo de la presentación `Libro Libre Competencia/ppts/puente_logit_mixto.tex`.
Referencias: Train (2009, cap. 3, 4, 5 y 6), McFadden y Train (2000), Berry (1994), Berry-Levinsohn-Pakes (1995),
Conlon-Gortmaker (2020). Todo con datos simulados y verdad conocida.

Mercado de 4 productos y un bien externo:
  1 y 2 = premium (precio alto, calidad alta);  3 y 4 = económicos (precio bajo, calidad baja).
La VERDAD es un logit mixto: la sensibilidad al precio varía entre consumidores. Quien compra premium es poco
sensible al precio, así que cuando sube P1 se va a P2 (se parece a él), no a los económicos.

Se genera un panel de mercados con precios que varían, se estiman por separado el logit y el nested logit (nidos
{1,2} y {3,4}) y se compara, en el mercado base, a dónde va la demanda que pierde P1 (razón de desvío):
  A. Logit  (IIA: reparte según participaciones)
  B. Nested logit estimado por 2SLS (Berry: ln(s_j/s_0) = delta_j + alpha p_j + rho ln s_{j|g} + xi_j)
  C. Verdad (logit mixto)
  D. Consecuencia en la fusión de 1 y 2: GUPPI según cada modelo.
Solo numpy: se ve la lógica. Con pyblp, ver 06_nested_logit_blp_pyblp.py.
"""
import numpy as np

rng = np.random.default_rng(9)
J = 4
nido = np.array([0, 0, 1, 1])
precio0 = np.array([3.0, 2.6, 1.2, 1.0])
costo = np.array([1.7, 1.5, 0.7, 0.6])
calidad = np.array([2.8, 2.5, 0.6, 0.4])
R = 4000                                                       # consumidores simulados por mercado
z = rng.normal(0, 1, R)                                        # shock individual fijo (mismos draws en todos los mercados)
alpha_i = -np.exp(np.log(1.2) + 0.55 * z)                      # semielasticidad al precio, siempre negativa, distinta por consumidor


def part_mixto(p, xi=0.0):
    """Participaciones de mercado del logit mixto: promedio de las probabilidades individuales (J productos + externo)."""
    u = calidad + xi + alpha_i[:, None] * p
    e = np.exp(u); den = 1 + e.sum(1, keepdims=True)
    return (np.hstack([e, np.ones((R, 1))]) / den).mean(0)


# ------------------------------------------------------------------ panel simulado (precios exógenos que varían entre mercados)
T = 1200
P = precio0 * np.exp(rng.normal(0, 0.18, (T, J)))              # variación de precios entre mercados (instrumentos: precios de los rivales)
XI = rng.normal(0, 0.05, (T, J))
S = np.array([part_mixto(P[t], XI[t]) for t in range(T)])
s_prod, s_ext = S[:, :J], S[:, J]
y = np.log(s_prod / s_ext[:, None])                            # ln(s_j / s_0)
sg = np.stack([s_prod[:, nido == g].sum(1) for g in (0, 1)], 1)[:, nido]
lsjg = np.log(s_prod / sg)                                     # ln(s_{j|g})

# apila productos: regresores = efectos fijos de producto + precio (+ ln s_j|g); instrumentos = efectos fijos + precios de todos los productos
D = np.kron(np.ones(T)[:, None], np.eye(J))
yy = y.reshape(-1); pp = P.reshape(-1); ll = lsjg.reshape(-1)
Zp = np.kron(P, np.ones((J, 1)))                               # fila (t,j): los J precios del mercado t


def dos_sls(Y, X, Z):
    Pz = Z @ np.linalg.solve(Z.T @ Z, Z.T @ X)
    return np.linalg.solve(Pz.T @ X, Pz.T @ Y)


b_logit = dos_sls(yy, np.c_[D, pp], np.c_[D, pp])             # logit: MCO (precios exógenos en esta simulación)
alpha_l, delta_l = b_logit[J], b_logit[:J]
Zn = np.c_[D, pp, Zp]
b_nest = dos_sls(yy, np.c_[D, pp, ll], Zn)                    # nested: ln s_j|g es endógeno -> instrumentos = precios de todos
alpha_n, rho_n, delta_n = b_nest[J], b_nest[J + 1], b_nest[:J]


# ------------------------------------------------------------------ participaciones y desvíos en el mercado base
s_base = part_mixto(precio0)
s_b, s0_b = s_base[:J], s_base[J]


def probs_logit(p):
    e = np.exp(delta_l + alpha_l * p); return np.append(e, 1) / (1 + e.sum())


def probs_nested(p):
    V = delta_n + alpha_n * p
    num = np.exp(V / (1 - rho_n)); Dg = np.array([num[nido == g].sum() for g in (0, 1)])
    den = 1 + (Dg ** (1 - rho_n)).sum()
    s = num * Dg[nido] ** (-rho_n) / den
    return np.append(s, 1 - s.sum())


def desvio(f, k, h=1e-5):
    p1 = precio0.copy(); p1[k] += h
    ds = (f(p1) - f(precio0)) / h
    return {j: -ds[j] / ds[k] for j in range(J + 1) if j != k}


def elasticidad_cruzada(f, j, k, h=1e-5):
    p1 = precio0.copy(); p1[k] += h
    return (f(p1)[j] - f(precio0)[j]) / h * precio0[k] / f(precio0)[j]


f_mixto = part_mixto
dv, dl, dn = desvio(f_mixto, 0), desvio(probs_logit, 0), desvio(probs_nested, 0)

# ------------------------------------------------------------------ salida
nombres = ["P1 (premium)", "P2 (premium)", "E3 (económico)", "E4 (económico)", "Externo"]
print(f"Verdad: logit mixto. Participaciones del mercado base: {np.round(s_b, 3)}, externo {s0_b:.3f}")
print(f"Estimado, logit:  alpha = {alpha_l:.2f}")
print(f"Estimado, nested: alpha = {alpha_n:.2f}, rho = {rho_n:.2f}  (rho > 0: se sustituye más dentro del nido)\n")
print("Desvío del producto 1 (premium): ¿a dónde va la demanda que pierde si sube su precio?")
print(f"  {'destino':16s} {'Logit':>8s} {'Nested':>8s} {'Verdad (mixto)':>15s}")
for j in range(1, J + 1):
    print(f"  {nombres[j]:16s} {dl[j]:8.3f} {dn[j]:8.3f} {dv[j]:15.3f}")
print("  -> El logit reparte según tamaño (IIA) y subestima el desvío a P2; el nested lo sobreestima aquí (impone un solo rho para todo el nido); la verdad queda en medio.\n")

print("Elasticidad cruzada de las ventas de P2 y de E3 respecto del precio de P1:")
for nombre, f in [("Logit", probs_logit), ("Nested", probs_nested), ("Verdad (mixto)", f_mixto)]:
    print(f"  {nombre:15s} e(P2,P1) = {elasticidad_cruzada(f, 1, 0):.3f} | e(E3,P1) = {elasticidad_cruzada(f, 2, 0):.3f}")
print("  (En el logit las dos son iguales: es el IIA.)\n")

marg2 = (precio0[1] - costo[1]) / precio0[0]
print("GUPPI de la fusión de P1 y P2:  GUPPI_1 = D_12 * (p2 - c2) / p1")
for nombre, d in [("Logit", dl), ("Nested", dn), ("Verdad (mixto)", dv)]:
    print(f"  {nombre:15s} D_12 = {d[1]:.3f}  ->  GUPPI_1 = {d[1] * marg2:.1%}")
print("  El logit subestima la presión al alza (trata a P2 como sustituto promedio); el nested la sobreestima en este diseño. Ninguno recupera la verdad: la heterogeneidad de los consumidores importa.")
