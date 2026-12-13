"""
17 · Regresión discontinua moderna: sesgo, inferencia robusta (CCT), fuzzy y manipulación
===========================================================================================
Apoyo de la clase `ppts/regresion_discontinua.tex` (Calonico, Cattaneo y Titiunik 2014; Cattaneo, Idrobo y Titiunik 2020;
Cattaneo, Jansson y Ma 2020; Gelman e Imbens 2019). Implementación a mano con numpy; en trabajo real usa `rdrobust`/`rddensity`.

  A. Monte Carlo: cobertura del IC convencional vs. el IC robusto con corrección de sesgo, según el ancho de banda h.
  B. RD fuzzy: forma reducida / primera etapa (LATE de los compliers en el umbral).
  C. Manipulación de la variable de asignación: densidad y efecto de un donut hole.
Corrección de sesgo con ancho auxiliar b = h: equivale al ajuste cuadrático local (rdrobust usa b distinto; las cifras difieren algo).
"""
import numpy as np

TAU = 2.0

def dgp(rng, n=1000):
    x = rng.uniform(-1, 1, n)
    y = 3 + 2 * x + 4 * np.sign(x) * x ** 2 + TAU * (x >= 0) + rng.normal(0, 1, n)
    return x, y

def ajuste(x, y, h, p, d=None):
    """Salto en 0 con polinomio local de grado p, kernel triangular, EE robusto a heterocedasticidad."""
    est, var = [], []
    for lado in (x < 0, x >= 0):
        k = lado & (np.abs(x) <= h); xs, ys = x[k], y[k] if d is None else d[k]
        w = 1 - np.abs(xs) / h; X = np.vander(xs, p + 1, increasing=True); XtW = X.T * w
        A = np.linalg.inv(XtW @ X); b = A @ (XtW @ ys); r = ys - X @ b
        est.append(b[0]); var.append((A @ ((XtW * r ** 2) @ XtW.T) @ A)[0, 0])
    return est[1] - est[0], np.sqrt(var[0] + var[1])

def parte_A(R=1000):
    print(f"A. COBERTURA DEL IC 95 % (R = {R} muestras de n = 1000; efecto verdadero {TAU:.1f})")
    print(f"   {'h':>5s} {'conv. sesgo':>12s} {'conv. cobertura':>16s} {'robusto cobertura':>18s} {'ancho conv.':>12s} {'ancho rob.':>11s}")
    rng = np.random.default_rng(17)
    muestras = [dgp(rng) for _ in range(R)]
    for h in [0.15, 0.3, 0.5, 0.75]:
        c1 = c2 = 0; e1 = []; w1 = []; w2 = []
        for x, y in muestras:
            t1, s1 = ajuste(x, y, h, 1); t2, s2 = ajuste(x, y, h, 2)
            c1 += abs(t1 - TAU) <= 1.96 * s1; c2 += abs(t2 - TAU) <= 1.96 * s2
            e1.append(t1 - TAU); w1.append(2 * 1.96 * s1); w2.append(2 * 1.96 * s2)
        print(f"   {h:5.2f} {np.mean(e1):12.3f} {c1/R:16.3f} {c2/R:18.3f} {np.mean(w1):12.2f} {np.mean(w2):11.2f}")
    print("   Con h grande el IC convencional se descentra y cubre mucho menos que 95 %; el robusto sigue cerca de 95 % a costa de ser más ancho.\n")

def parte_B():
    print("B. RD FUZZY: el umbral eleva la probabilidad de tratamiento de 0,2 a 0,8 (no de 0 a 1)")
    rng = np.random.default_rng(3); n = 6000
    x = rng.uniform(-1, 1, n)
    d = (rng.uniform(size=n) < np.where(x >= 0, 0.8, 0.2)).astype(float)
    efecto = 3.0
    y = 2 + 1.5 * x + efecto * d + rng.normal(0, 1, n)
    h = 0.4
    rf, srf = ajuste(x, y, h, 1); pe, spe = ajuste(x, y, h, 1, d=d)
    print(f"   Forma reducida (salto en Y) = {rf:.2f} (ee {srf:.2f});  primera etapa (salto en P(D=1)) = {pe:.2f} (ee {spe:.2f})")
    print(f"   LATE fuzzy = {rf:.2f} / {pe:.2f} = {rf/pe:.2f}   (verdad {efecto:.1f}; salto de 0,6 en la probabilidad de tratarse)")
    print("   Siempre reportar la primera etapa: si es débil, el cociente es inestable (igual que en IV).\n")

def parte_C():
    print("C. MANIPULACIÓN: algunas unidades que quedan justo bajo el umbral se desplazan sobre él")
    rng = np.random.default_rng(5); n = 4000
    x = rng.uniform(-1, 1, n)
    habil = rng.normal(size=n)                            # los de mayor "motivación" se manipulan
    y = 3 + 2 * x + 1.5 * habil                           # sin efecto del tratamiento
    mover = (x < 0) & (x > -0.08) & (habil > 0)
    x2 = np.where(mover, rng.uniform(0, 0.08, n), x)
    for nombre, xx in [("sin manipulación", x), ("con manipulación", x2)]:
        a = ((xx >= 0) & (xx <= 0.1)).sum(); b = ((xx < 0) & (xx >= -0.1)).sum()
        t, s = ajuste(xx, y, 0.3, 1)
        k = np.abs(xx) > 0.1
        td, sd = ajuste(xx[k], y[k], 0.4, 1)
        print(f"   {nombre:18s}: obs. en [0,0,1] = {a:4d} vs [-0,1,0) = {b:4d};  'efecto' = {t:5.2f} (ee {s:.2f});  donut 0,1: {td:5.2f} (ee {sd:.2f})")
    print("   El efecto verdadero es 0: la manipulación (selección de los más motivados sobre el umbral) crea un salto espurio.")
    print("   El conteo desparejo a ambos lados del umbral es la alerta (usa rddensity); el donut hole lo corrige aquí solo porque la manipulación cae dentro del donut (el efecto cae a 0,31, ee 0,33).\n")

if __name__ == "__main__":
    parte_A(); parte_B(); parte_C()
