"""
01 · Estudio de eventos financiero (retornos de acciones)  — orden guía
=======================================================================
Referencias: MacKinlay (1997, JEL), Kothari & Warner (2007, Handbook of Corporate Finance),
Boehmer-Musumeci-Poulsen (1991) para el test estandarizado, Campbell-Lo-MacKinlay cap. 4.

ORDEN (cada bloque es una función; ejecuta de arriba hacia abajo):
  1. Definir el evento y la fecha  (qué día el mercado se entera; ¿filtración? ¿anuncio vs. efectividad?)
  2. Definir ventanas: estimación [-250,-31], evento [-1,+1] (y alternativas)
  3. Modelo de retorno normal (modelo de mercado; alternativas: media constante, Fama-French)
  4. Retornos anormales AR, acumulados CAR, agregación (CAAR)
  5. Inferencia: t de MacKinlay, t estandarizado BMP, placebo con fechas aleatorias
  6. Robustez: ventanas, longitud de estimación, modelo, curva de especificaciones
Aquí los datos son simulados para que el script corra solo. Para datos reales cambia SOLO `cargar_datos()`.
"""
import numpy as np, pandas as pd
from scipy import stats
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

rng = np.random.default_rng(1)
OUT = "out/"

# ---------------------------------------------------------------- 0. DATOS (contrato)
# Contrato: `ret` = DataFrame (fecha x empresa) de retornos diarios; `mkt` = Serie (fecha) de retorno de mercado;
# `eventos` = dict empresa -> posición (entero) del día del evento en el índice. Sin huecos de negociación.
def cargar_datos(n_firms=40, T=500, car_true=0.03):
    mkt = pd.Series(rng.normal(0.0004, 0.01, T))
    ret, eventos = {}, {}
    for i in range(n_firms):
        a, b, s = rng.normal(0, 3e-4), rng.uniform(0.6, 1.4), rng.uniform(0.01, 0.02)
        r = a + b * mkt.values + rng.normal(0, s, T)
        ev = int(rng.integers(280, 460))
        r[ev] += 0.6 * car_true; r[ev + 1] += 0.4 * car_true      # efecto verdadero: 3% acumulado
        ret[f"f{i}"], eventos[f"f{i}"] = r, ev
    return pd.DataFrame(ret), mkt, eventos

# ---------------------------------------------------------------- 1-4. AR y CAR por empresa
def evento_empresa(r, m, ev, est=(-250, -31), win=(-1, 1), modelo="mercado"):
    i0, i1 = ev + est[0], ev + est[1]
    y, x = r.values[i0:i1 + 1], m.values[i0:i1 + 1]
    if modelo == "mercado":
        X = np.c_[np.ones_like(x), x]
        beta = np.linalg.lstsq(X, y, rcond=None)[0]
        e = y - X @ beta
        s2 = e @ e / (len(y) - 2)
        pred = lambda mm: beta[0] + beta[1] * mm
    else:                                       # media constante
        mu = y.mean(); s2 = y.var(ddof=1); pred = lambda mm: mu + 0 * mm
    idx = np.arange(ev + win[0], ev + win[1] + 1)
    ar = r.values[idx] - pred(m.values[idx])
    L = len(idx)
    car = ar.sum()
    return dict(car=car, scar=car / np.sqrt(L * s2), sd=np.sqrt(L * s2), ar=ar, s=np.sqrt(s2))

def agregar(ret, mkt, eventos, **kw):
    rows = {f: evento_empresa(ret[f], mkt, ev, **kw) for f, ev in eventos.items()}
    car = np.array([v["car"] for v in rows.values()])
    scar = np.array([v["scar"] for v in rows.values()])
    return car, scar

# ---------------------------------------------------------------- 5. INFERENCIA
def inferencia(car, scar):
    n = len(car)
    caar = car.mean()
    t_cs = caar / (car.std(ddof=1) / np.sqrt(n))              # cross-sectional (robusto a varianza del evento)
    t_bmp = scar.mean() / (scar.std(ddof=1) / np.sqrt(n))     # Boehmer-Musumeci-Poulsen
    return caar, t_cs, t_bmp, 2 * (1 - stats.norm.cdf(abs(t_bmp)))

def placebo(ret, mkt, eventos, n_rep=500, **kw):
    """Mismas empresas, fechas de evento falsas: distribución nula de la CAAR (control de tamaño del test)."""
    T = len(mkt); dist = []
    for _ in range(n_rep):
        fake = {f: int(rng.integers(260, T - 5)) for f in eventos}
        car, _ = agregar(ret, mkt, fake, **kw)
        dist.append(car.mean())
    return np.array(dist)

# ---------------------------------------------------------------- 6. ROBUSTEZ: curva de especificaciones
def curva_especificaciones(ret, mkt, eventos):
    res = []
    for est in [(-250, -31), (-150, -31), (-120, -11)]:
        for win in [(0, 0), (-1, 1), (-2, 2), (-5, 5), (0, 1)]:
            for modelo in ["mercado", "media"]:
                car, scar = agregar(ret, mkt, eventos, est=est, win=win, modelo=modelo)
                caar, _, t, p = inferencia(car, scar)
                res.append(dict(est=str(est), ventana=str(win), modelo=modelo, caar=caar, t_bmp=t, p=p))
    return pd.DataFrame(res)

# ---------------------------------------------------------------- TRAYECTORIA PARA EL GRÁFICO
def trayectoria(ret, mkt, eventos, k=10):
    caars = []
    for e in range(-k, k + 1):
        car, _ = agregar(ret, mkt, eventos, win=(e, e))   # AR del día e
        caars.append(car.mean())
    return np.arange(-k, k + 1), np.cumsum(caars)

if __name__ == "__main__":
    ret, mkt, ev = cargar_datos()
    car, scar = agregar(ret, mkt, ev)
    caar, t_cs, t_bmp, p = inferencia(car, scar)
    print(f"CAAR[-1,+1] = {caar:.4f} | t cross-section = {t_cs:.2f} | t BMP = {t_bmp:.2f} | p = {p:.4f}")
    nulo = placebo(ret, mkt, ev)
    p_emp = (np.abs(nulo) >= abs(caar)).mean()
    print(f"Placebo: media nula {nulo.mean():.4f}, sd {nulo.std():.4f}; p empírico = {p_emp:.3f}")
    sc = curva_especificaciones(ret, mkt, ev)
    print(f"Curva de especificaciones: {len(sc)} variantes; CAAR entre {sc.caar.min():.4f} y {sc.caar.max():.4f}; "
          f"{(sc.p < 0.05).mean():.0%} significativas al 5%")
    sc.to_csv(OUT + "spec_curve_event.csv", index=False)
    x, y = trayectoria(ret, mkt, ev)
    plt.figure(figsize=(6, 3.4)); plt.plot(x, y * 100, marker="o"); plt.axvline(0, c="grey", ls="--")
    plt.xlabel("Día relativo al evento"); plt.ylabel("CAAR acumulado (%)"); plt.title("Trayectoria del retorno anormal")
    plt.tight_layout(); plt.savefig(OUT + "event_car.png", dpi=130)
    print("Gráfico guardado en out/event_car.png")
