"""
15 · Elevar costos de rivales, empresa dominante con franja y entrada con costos hundidos
=========================================================================================
Apoyo de la clase `ppts/costos_rivales_entrada.tex` (Church y Ware caps. 4, 14, 20; Salop-Scheffman 1983, 1987;
Mankiw-Whinston 1986). Modelos de juguete con pagos inventados; no son estimaciones.

  A. Cournot duopolio: la empresa 1 paga para elevar el costo marginal de la 2 (¿cuándo conviene?).
  B. Dominante con franja competitiva: efecto sobre el precio de elevar el costo de la franja.
  C. Entrada con costo hundido F: número de entrantes en equilibrio vs. el óptimo social (sobreentrada).
"""
import numpy as np

# ------------------------------------------------------------ A
def cournot(c1, c2, a=1.0):
    q1 = max((a - 2 * c1 + c2) / 3, 0); q2 = max((a - 2 * c2 + c1) / 3, 0)
    P = a - q1 - q2
    return q1, q2, P, (P - c1) * q1, (P - c2) * q2

def rrc_cournot(c1=0.2, c2=0.2):
    print("A. COURNOT: la empresa 1 eleva el costo de la 2 (P = 1 - Q; costo inicial 0,2 las dos)")
    base = cournot(c1, c2)
    print(f"   Base: precio {base[2]:.3f}, utilidad 1: {base[3]:.4f}, utilidad 2: {base[4]:.4f}")
    print(f"   {'dc2':>5s} {'precio':>7s} {'q2':>6s} {'util. 1 bruta':>14s} {'ganancia bruta':>15s}")
    for d in [0.05, 0.10, 0.15, 0.20]:
        q1, q2, P, u1, u2 = cournot(c1, c2 + d)
        print(f"   {d:5.2f} {P:7.3f} {q2:6.3f} {u1:14.4f} {u1 - base[3]:15.4f}")
    print("   Conviene elevar el costo del rival si la ganancia bruta supera lo que cuesta hacerlo (un cabildeo, un contrato, un estándar).")
    # efecto sobre consumidores
    d = 0.10; P1 = cournot(c1, c2 + d)[2]
    print(f"   Con dc2 = 0,10 el precio sube de {base[2]:.3f} a {P1:.3f}: los consumidores pierden aunque la empresa 2 siga operando.\n")

# ------------------------------------------------------------ B
def dominante_franja(c_f, c_d=0.0, a=1.0, k=1.0):
    """Demanda D(p)=a-p. Franja price-taker con oferta S(p)=(p-c_f)/k (costo marginal creciente desde c_f). Dominante con demanda residual."""
    ps = np.linspace(0, a, 200001)
    S = np.maximum(ps - c_f, 0) / k
    R = np.maximum(a - ps - S, 0)
    util = (ps - c_d) * R
    i = np.argmax(util)
    return ps[i], R[i], S[i], util[i]

def franja():
    print("B. DOMINANTE CON FRANJA: demanda D(p) = 1 - p; oferta de la franja S(p) = p - c_f; costo del dominante 0")
    print(f"   {'c_f':>6s} {'precio':>7s} {'q dominante':>12s} {'q franja':>9s} {'util. dominante':>16s}")
    base = dominante_franja(0.0)
    for cf in [0.0, 0.05, 0.10, 0.20, 0.30]:
        p, qd, qf, u = dominante_franja(cf)
        print(f"   {cf:6.2f} {p:7.3f} {qd:12.3f} {qf:9.3f} {u:16.4f}")
    print(f"   Elevar el costo de la franja de 0 a 0,10 sube el precio de {base[0]:.3f} a {dominante_franja(0.10)[0]:.3f}"
          f" y la utilidad del dominante de {base[3]:.4f} a {dominante_franja(0.10)[3]:.4f}.")
    print("   Sin sacrificar utilidades presentes: es la diferencia con la depredación (Salop y Scheffman 1983).\n")

# ------------------------------------------------------------ C
def entrada(F, a=1.0, c=0.0):
    print(f"C. ENTRADA CON COSTO HUNDIDO: Cournot con N empresas, P = 1 - Q, costo marginal 0, costo hundido F = {F}")
    def pi(N): return (a - c) ** 2 / (N + 1) ** 2
    def W(N):
        Q = N * (a - c) / (N + 1); P = a - Q
        return 0.5 * Q ** 2 + P * Q - c * Q - N * F        # excedente del consumidor + utilidad bruta - costos hundidos
    Neq = 0
    while pi(Neq + 1) - F >= 0: Neq += 1
    Nopt = max(range(0, 60), key=lambda N: W(N) if N > 0 else -9)
    print(f"   Entran N* = {Neq} empresas (cada una gana {pi(Neq) - F:.4f} netos). El óptimo social con el mismo mercado es {Nopt}.")
    print(f"   Bienestar con N*: {W(Neq):.4f}; con el óptimo: {W(Nopt):.4f}. Con costo hundido entran más empresas que las óptimas: cada entrante le quita")
    print("   participación a las demás (robo de negocio) sin que eso sea un beneficio social.\n")

if __name__ == "__main__":
    rrc_cournot(); franja()
    for F in [0.001, 0.005, 0.02]: entrada(F)
