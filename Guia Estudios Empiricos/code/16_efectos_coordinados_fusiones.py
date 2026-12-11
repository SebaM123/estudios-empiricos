"""
16 · Efectos coordinados de una fusión: factor de descuento crítico
===================================================================
Apoyo de la clase `ppts/efectos_coordinados.tex` (Church y Ware caps. 10 y 23; Tirole 1988; Ivaldi, Jullien, Rey,
Seabright y Tirole 2003). Juego repetido infinito con castigo de reversión a Nash (gatillo). Modelos de juguete.

  A. Cournot con N empresas simétricas (P = 1 - Q, costo marginal 0): delta* según N; efecto de pasar de N a N-1.
  B. Bertrand homogéneo con participaciones desiguales: delta*_i = 1 - s_i; la empresa pequeña limita la colusión.
  C. Frecuencia de interacción: delta por período cuando el período se acorta.
"""
import numpy as np

def delta_cournot(N):
    piC = 1 / (N + 1) ** 2
    piM = 1 / (4 * N)
    piD = ((N + 1) / (4 * N)) ** 2
    return (piD - piM) / (piD - piC), piM, piD, piC

def parte_A():
    print("A. COURNOT SIMÉTRICO, castigo = reversión a Cournot para siempre; colusión = repartir el monopolio")
    print(f"   {'N':>3s} {'delta*':>8s} {'util. colusiva':>15s} {'desvío':>8s} {'Cournot':>8s}")
    for N in range(2, 8):
        d, pm, pd, pc = delta_cournot(N)
        print(f"   {N:3d} {d:8.3f} {pm:15.4f} {pd:8.4f} {pc:8.4f}")
    print("   Colusión sostenible si el factor de descuento de las empresas supera delta*. Menos empresas => delta* más bajo.")
    d4 = delta_cournot(4)[0]; d3 = delta_cournot(3)[0]
    print(f"   Fusión 4 -> 3 empresas: delta* pasa de {d4:.3f} a {d3:.3f}: si el factor de descuento está entre esos valores, la colusión pasa de no sostenible a sostenible.\n")

def parte_B():
    print("B. BERTRAND HOMOGÉNEO con participaciones desiguales: castigo = precio igual a costo (utilidad 0)")
    print("   delta*_i = 1 - s_i; colusión requiere delta >= max_i delta*_i = 1 - s_min")
    casos = {"4 simétricas (25% c/u)": [.25] * 4, "fusión simétrica (3 de 33,3%)": [1/3] * 3,
             "fusión 2 de 4: (50%, 25%, 25%)": [.5, .25, .25], "asimétrica (50%, 30%, 20%)": [.5, .3, .2],
             "asimétrica (70%, 20%, 10%)": [.7, .2, .1]}
    for k, s in casos.items():
        print(f"   {k:34s} delta* vinculante = {1 - min(s):.3f}")
    print("   La empresa más pequeña es la que más gana desviándose en términos relativos y limita la colusión; una fusión que")
    print("   deja a las rivales de igual tamaño (simetría) la facilita, y una que deja una empresa muy pequeña no.\n")

def parte_C():
    print("C. FRECUENCIA DE INTERACCIÓN: Cournot N = 6; si el período se acorta a 1/m de año, delta_período = delta_anual^(1/m)")
    d_star = delta_cournot(6)[0]
    print(f"   delta* (por período) = {d_star:.3f}")
    for da in [0.3, 0.5, 0.7]:
        for m in [1, 4]:
            dp = da ** (1 / m)
            print(f"   delta anual {da:.1f}, {m:2d} interacciones al año: delta por período {dp:.3f} -> {'sostenible' if dp >= d_star else 'no sostenible'}")
    print("   Interacciones más frecuentes (precios cotizados semanalmente) facilitan la colusión.\n")

if __name__ == "__main__":
    parte_A(); parte_B(); parte_C()
