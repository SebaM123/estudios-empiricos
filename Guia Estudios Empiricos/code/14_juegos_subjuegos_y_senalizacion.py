"""
14 · Teoría de juegos para IO: subjuegos, compromiso y señalización
===================================================================
Apoyo de la clase `ppts/juegos_subjuegos_senalizacion.tex` (Church y Ware, caps. 7, 9, 14; Fudenberg-Tirole;
Milgrom-Roberts 1982; Dixit 1980; Cho-Kreps 1987). Juegos pequeños con pagos inventados, resueltos por enumeración.

  A. Juego de entrada: equilibrios de Nash vs. perfecto en subjuegos (amenazas no creíbles).
  B. Compromiso: la capacidad irreversible convierte la amenaza en creíble (Dixit): umbral de disuasión.
  C. Señalización (precio límite): equilibrios bayesianos perfectos en estrategias puras y criterio intuitivo.
"""
import itertools
import numpy as np

# ----------------------------------------------------------------- A
def juego_entrada():
    # pagos (entrante, incumbente)
    P = {("Entra", "Acomoda"): (2, 3), ("Entra", "Pelea"): (-1, 0),
         ("No entra", "Acomoda"): (0, 5), ("No entra", "Pelea"): (0, 5)}
    print("A. JUEGO DE ENTRADA (el incumbente elige DESPUÉS de ver si hay entrada)")
    print("   Pagos (entrante, incumbente): entra y acomoda (2,3); entra y pelea (-1,0); no entra (0,5)")
    # Nash: el incumbente elige una acción por cada nodo; en forma normal, plan = respuesta ante 'Entra'
    nash = []
    for e in ["Entra", "No entra"]:
        for i in ["Acomoda", "Pelea"]:
            ue, ui = P[(e, i)]
            e_alt = "No entra" if e == "Entra" else "Entra"
            if ue >= P[(e_alt, i)][0] and ui >= max(P[(e, j)][1] for j in ["Acomoda", "Pelea"]):
                nash.append((e, i))
    print("   Equilibrios de Nash (en forma normal):", nash)
    # inducción hacia atrás
    resp = max(["Acomoda", "Pelea"], key=lambda i: P[("Entra", i)][1])
    e_opt = max(["Entra", "No entra"], key=lambda e: P[(e, resp if e == "Entra" else "Acomoda")][0])
    print(f"   Perfecto en subjuegos (inducción hacia atrás): ante la entrada el incumbente {resp.lower()}; el entrante {e_opt.lower()}.")
    print("   (No entra, Pelea) es Nash pero descansa en una amenaza que no se cumpliría si la entrada ocurre.\n")

# ----------------------------------------------------------------- B
def compromiso(F=0.03):
    """Demanda P = 1 - Q, costo marginal 0. El incumbente fija capacidad K (irreversible); el entrante observa y decide entrar pagando F."""
    print(f"B. COMPROMISO (Dixit 1980): P = 1 - Q, costo marginal 0, costo fijo de entrada F = {F}")
    Ks = np.linspace(0, 1, 100001)
    def utilidades(K):
        # si entra: el entrante produce (1-K)/2; el incumbente produce K (capacidad ya instalada, no la reduce)
        qe = (1 - K) / 2
        ent_entra = qe ** 2 - F
        P_entra = 1 - K - qe
        inc_entra = K * P_entra
        inc_no = K * (1 - K)
        return ent_entra, inc_entra, inc_no
    ent, inc_e, inc_n = utilidades(Ks)
    entra = ent > 0
    inc = np.where(entra, inc_e, inc_n)
    i = np.argmax(inc)
    K_umbral = 1 - 2 * np.sqrt(F)
    print(f"   Umbral de disuasión K* = 1 - 2·sqrt(F) = {K_umbral:.4f}; con K >= K* el entrante no entra.")
    print(f"   Mejor capacidad (por búsqueda): K = {Ks[i]:.4f}, utilidad del incumbente {inc[i]:.4f}, entra: {bool(entra[i])}")
    K_acom = 0.5   # líder de Stackelberg si se acepta la entrada
    print(f"   Si acomoda (Stackelberg, K = 0,5): utilidad {utilidades(K_acom)[1]:.4f}; monopolio puro (K = 0,5): {utilidades(K_acom)[2]:.4f}")
    print("   Sin capacidad previa, la amenaza 'inundar el mercado' no es creíble; con capacidad instalada sí.")
    for FF in [0.005, 0.02, 0.03, 0.06, 0.10, 0.15]:
        Ku = 1 - 2 * np.sqrt(FF)
        inc_det = Ku * (1 - Ku) if Ku > 0 else 0.25
        lider = 0.125
        modo = "disuade" if Ku >= 0.5 and inc_det > lider else ("acomoda" if Ku > 0.5 else "entrada bloqueada")
        print(f"     F = {FF:5.3f}: K* = {Ku:6.3f}; utilidad disuadiendo {inc_det:.4f} vs acomodar {lider:.4f} -> {modo}")
    print()

# ----------------------------------------------------------------- C
def senalizacion(prior_L=0.6):
    """Tipos: L (bajo costo), H (alto costo). Incumbente elige precio Lo/Hi (señal); entrante observa y entra o no."""
    print(f"C. SEÑALIZACIÓN (precio límite): P(tipo L) = {prior_L}")
    tipos = ["L", "H"]; senal = ["Lo", "Hi"]
    u1 = {("L", "Lo"): 4, ("L", "Hi"): 3, ("H", "Lo"): 1, ("H", "Hi"): 3}              # ganancia del período 1
    u2 = {("L", "Entra"): 2, ("L", "No"): 6, ("H", "Entra"): 1, ("H", "No"): 4}        # período 2 del incumbente
    ent = {("L", "Entra"): -2, ("H", "Entra"): 2, ("L", "No"): 0, ("H", "No"): 0}      # pago del entrante
    prior = {"L": prior_L, "H": 1 - prior_L}
    def mejor_resp(creencia_L):
        e_entra = creencia_L * ent[("L", "Entra")] + (1 - creencia_L) * ent[("H", "Entra")]
        return "Entra" if e_entra > 0 else "No"
    def U(t, s, r): return u1[(t, s)] + u2[(t, r)]
    equilibrios = []
    for est in itertools.product(senal, repeat=2):                # estrategia: tipo L, tipo H
        sL, sH = est
        for rLo, rHi in itertools.product(["Entra", "No"], repeat=2):
            resp = {"Lo": rLo, "Hi": rHi}
            # el incumbente no quiere desviarse
            if any(U(t, s_alt, resp[s_alt]) > U(t, est[tipos.index(t)], resp[est[tipos.index(t)]]) for t in tipos for s_alt in senal): continue
            # consistencia bayesiana de la respuesta en las señales emitidas; fuera de equilibrio: se exige una creencia que la justifique
            ok = True; creencias = {}
            for s in senal:
                masa = {t: prior[t] * (est[tipos.index(t)] == s) for t in tipos}
                tot = sum(masa.values())
                if tot > 0:
                    b = masa["L"] / tot; creencias[s] = b
                    if mejor_resp(b) != resp[s]: ok = False
                else:
                    # fuera de equilibrio: alguna creencia b en [0,1] que justifique resp[s]
                    ok_b = any(mejor_resp(b) == resp[s] for b in np.linspace(0, 1, 101))
                    creencias[s] = None
                    if not ok_b: ok = False
            if ok: equilibrios.append((est, resp, creencias))
    for est, resp, cr in equilibrios:
        tipo = "separador" if est[0] != est[1] else "agrupador"
        print(f"   EBP {tipo}: L envía {est[0]}, H envía {est[1]}; respuesta tras Lo: {resp['Lo']}, tras Hi: {resp['Hi']}")
    # criterio intuitivo (Cho-Kreps) para agrupadores
    print("   Criterio intuitivo en los agrupadores:")
    for est, resp, cr in equilibrios:
        if est[0] != est[1]: continue
        s_eq = est[0]; s_dev = "Lo" if s_eq == "Hi" else "Hi"
        pago_eq = {t: U(t, s_eq, resp[s_eq]) for t in tipos}
        # Paso 1: tipos para los que la desviación está dominada en equilibrio (no ganan con NINGUNA respuesta)
        puede = {t: max(U(t, s_dev, r) for r in ["Entra", "No"]) > pago_eq[t] for t in tipos}
        candidatos = [t for t in tipos if puede[t]]
        if len(candidatos) != 1:
            veredicto = "se mantiene (la desviación no distingue tipos)"
        else:
            t = candidatos[0]
            # Paso 2: creencia = ese tipo con probabilidad 1; ¿gana entonces con la desviación?
            creencia_L = 1.0 if t == "L" else 0.0
            r = mejor_resp(creencia_L)
            gana = U(t, s_dev, r) > pago_eq[t]
            veredicto = (f"se descarta: tras {s_dev} se creería que es {t}, responden '{r}' y {t} gana ({U(t, s_dev, r)} > {pago_eq[t]})"
                         if gana else f"se mantiene: aun creyéndolo {t} tras {s_dev}, responden '{r}' y {t} no gana ({U(t, s_dev, r)} <= {pago_eq[t]})")
        print(f"     Agrupador en {s_eq}: tipos que podrían ganar desviándose: {candidatos} -> {veredicto}")
    print()

if __name__ == "__main__":
    juego_entrada(); compromiso(); senalizacion(0.6)
