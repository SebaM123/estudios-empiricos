// Ejercicios de colusión avanzada: rezago de detección, Rotemberg–Saloner, Green–Porter, delación, recompra, asimetría y sobreprecio.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  D.addFamilia({
    id: 'colusion2', nombre: 'Colusión avanzada',
    casos: [
      { nombre: 'Rezago de detección y número de firmas', sel: { t: 'lag' } },
      { nombre: 'Demanda fluctuante (Rotemberg–Saloner)', sel: { t: 'rs' } },
      { nombre: 'Monitoreo imperfecto (Green–Porter): duración del castigo', sel: { t: 'gp' } },
      { nombre: 'Cuotas desiguales: el eslabón débil', sel: { t: 'asim' } },
      { nombre: 'Castigo por recompra: efecto sobre el umbral', sel: { t: 'rec' } },
      { nombre: 'Delación compensada como juego', sel: { t: 'len' } },
      { nombre: 'Sobreprecio, daños y multa óptima', sel: { t: 'ov' } }
    ],
    gen(sel) { return { lag, rs, gp, asim, rec, len, ov }[sel.t](); }
  });

  function lag() {
    const n = pick([2, 3, 4, 5]), d = pick([0.8, 0.85, 0.9]), Ls = [1, 3, 6];
    const ds = (L_) => Math.pow(1 - 1 / n, 1 / L_);
    const Lmax = Math.log(1 - 1 / n) / Math.log(d);
    const enunciado = p(`$n=${n}$ firmas simétricas venden un bien homogéneo (Bertrand) y se reparten el beneficio de monopolio, normalizado a 1. Si una firma se desvía, el resto detecta y castiga (vuelve a $\\pi^N=0$) con un rezago de $L$ períodos. El factor de descuento es $\\delta=${L(d, 2)}$.`);
    return { titulo: 'Rezago de detección', enunciado, partes: [
      Q('Obtenga la condición de no desviación con rezago $L$ y el $\\delta^*$ con $L=1$.', [['$\\delta^*(L=1)$', ds(1)]],
        p('Cooperar da $\\frac1n$ por período. Desviarse da $\\pi^D\\approx1$ durante $L$ períodos y luego $0$. Igualando los valores presentes:') +
        eq(R`\frac{1/n}{1-\delta}\ge\frac{1\cdot(1-\delta^L)}{1-\delta}\ \Rightarrow\ \delta\ge\Big(1-\frac1n\Big)^{1/L}`) +
        p(`Con $L=1$: $\\delta^*=1-\\frac1n=${L(ds(1), 3)}$.`)),
      Q('Calcule $\\delta^*$ para $L=3$ y $L=6$ y compare con $\\delta$.', [['$\\delta^*(L=3)$', ds(3)], ['$\\delta^*(L=6)$', ds(6)]],
        eq(R`\delta^*(3)=${L(ds(3), 3)},\qquad \delta^*(6)=${L(ds(6), 3)}`) +
        p(`Con $\\delta=${L(d, 2)}$: la colusión ${ds(3) <= d ? 'se sostiene' : 'NO se sostiene'} con $L=3$ y ${ds(6) <= d ? 'se sostiene' : 'NO se sostiene'} con $L=6$. Cuanto más tarde el castigo, más impaciente puede ser la firma antes de desviarse.`)),
      Q('¿Cuál es el rezago máximo que sostiene la colusión con este $\\delta$?', [['$L_{max}$', Lmax]],
        eq(R`\delta^L\ge1-\frac1n\ \Rightarrow\ L\le\frac{\ln(1-1/n)}{\ln\delta}=${L(Lmax, 2)}`) +
        p(`Es decir, hasta ${Math.floor(Lmax)} períodos. Por eso los carteles invierten en monitoreo y una política de transparencia que acorte el rezago puede facilitar la colusión.`))
    ] };
  }

  function rs() {
    const P1 = pick([40, 60]), P2 = pick([100, 120]), d = pick([0.5, 0.55]);
    const ds = 2 * P2 / (3 * P2 + P1), ok = d >= ds, x = d * P1 / (2 - 3 * d);
    const W = (xx) => d / (1 - d) * (P1 + xx) / 4;
    const enunciado = p(`Dos firmas compiten en precios en forma repetida. La demanda es baja o alta con probabilidad $\\tfrac12$ cada una y se observa. El beneficio de monopolio es $\\Pi_1=${P1}$ (baja) y $\\Pi_2=${P2}$ (alta); cada firma obtiene la mitad. El factor de descuento es $\\delta=${L(d, 2)}$.`);
    return { titulo: 'Rotemberg–Saloner', enunciado, partes: [
      Q('¿En qué estado es más tentador desviarse? Obtenga $\\delta^*$ para sostener el precio de monopolio en ambos estados.', [['$\\delta^*$', ds]],
        p('Sea $W=\\frac\\delta{1-\\delta}\\cdot\\frac{\\Pi_1+\\Pi_2}4$ el valor de seguir en el cartel. Desviarse en el estado $s$ gana $\\Pi_s/2$ y pierde $W$: es más exigente donde $\\Pi_s$ es mayor, el estado <b>alto</b>.') +
        eq(R`\frac{\Pi_2}2\le W\ \Rightarrow\ \delta\ge\frac{2\Pi_2}{3\Pi_2+\Pi_1}=\frac{${2 * P2}}{${3 * P2 + P1}}=${L(ds, 3)}`)),
      Q(`Con $\\delta=${L(d, 2)}$, ¿se sostiene el precio de monopolio en el boom?`, [['$\\delta^*$', ds], ['$\\delta$', d]],
        p(ok ? `Sí: $\\delta=${L(d, 2)}\\ge${L(ds, 3)}$.` : `No: $\\delta=${L(d, 2)}\\lt${L(ds, 3)}$. El cartel no puede cobrar el precio de monopolio cuando la demanda es alta.`)),
      Q('Si no se sostiene, ¿cuánto beneficio conjunto $x$ puede sostener en el estado alto? (el cartel baja el precio en el boom)', [['$x$ máximo', ok ? P2 : x]],
        ok ? p('No hace falta: se sostiene el monopolio, $x=\\Pi_2$.') :
          eq(R`\frac x2\le\frac\delta{1-\delta}\cdot\frac{\Pi_1+x}4\ \Rightarrow\ x\le\frac{\delta\,\Pi_1}{2-3\delta}=\frac{${L(d, 2)}\cdot${P1}}{${L(2 - 3 * d, 2)}}=${L(x, 1)}`) +
          (ok ? '' : p(`En el estado alto el beneficio conjunto se limita a $${L(Math.min(x, P2), 1)}$ en lugar de $${P2}$: el precio baja en el boom. Los márgenes del cartel son <b>contracíclicos</b>.`))),
      Q('Compare con la predicción de Green y Porter.', [],
        p('Rotemberg–Saloner (información completa): la colusión es más difícil en <b>booms</b> y no hay guerras de precios en equilibrio. Green–Porter (señales ruidosas): hay guerras de precios en equilibrio y son más probables en <b>recesiones</b>. Las dos teorías no son excluyentes y se contrastan con el comportamiento de precios en cada fase del ciclo.'))
    ] };
  }

  function gp() {
    const al = pick([0.1, 0.2, 0.3]), d = pick([0.9, 0.95]);
    const f = T => 2 * (1 - al) * d + (2 * al - 1) * Math.pow(d, T + 1);
    let Tmin = null; for (let T = 1; T <= 60; T++) if (f(T) >= 1) { Tmin = T; break; }
    const VC = T => (1 - al) / (2 * (1 - (1 - al) * d - al * Math.pow(d, T + 1)));
    const Vperf = 1 / (2 * (1 - d));
    const enunciado = p(`Dos firmas con costo marginal constante compiten en precios. No observan el precio del rival, solo sus propias ventas: con probabilidad $\\alpha=${L(al, 1)}$ la demanda es cero (mala suerte). En el cartel se cobra el precio de monopolio; ante ventas cero se castiga con competencia a la Bertrand durante $T$ períodos y luego se vuelve a cooperar. $\\delta=${L(d, 2)}$.`);
    return { titulo: 'Green–Porter', enunciado, partes: [
      Q('Escriba la condición de no desviación y verifique que $\\alpha\\lt\\frac12$ es necesaria.', [['$2\\alpha-1$', 2 * al - 1]],
        eq(R`1\le2(1-\alpha)\delta+(2\alpha-1)\delta^{T+1}`) +
        p(`Si $\\alpha\\ge\\frac12$, el segundo término es no negativo y está acotado por $(2\\alpha-1)\\delta$, así que el lado derecho es a lo más $\\delta\\lt1$: imposible. Aquí $\\alpha=${L(al, 1)}\\lt0{,}5$, por lo que sí puede cumplirse.`)),
      Q('Encuentre la duración mínima del castigo $T$ que sostiene el cartel.', [['$T$ mínimo', Tmin == null ? 0 : Tmin]],
        p(`Se evalúa el lado derecho: para $T=1$ vale $${L(f(1), 4)}$, para $T=2$ vale $${L(f(2), 4)}$, para $T=3$ vale $${L(f(3), 4)}$.`) +
        p(Tmin == null ? 'Ningún $T$ lo satisface: el cartel no se sostiene.' : `El mínimo es <b>$T=${Tmin}$</b>. El cartel escoge el castigo más corto que disuade, porque un castigo más largo reduce el valor de cooperar.`)),
      Q('Compare el valor de la colusión (en unidades de $\\Pi^m$) con y sin ruido.', [['$V^C$ con ruido', Tmin == null ? 0 : VC(Tmin)], ['$V^C$ sin ruido', Vperf]],
        eq(R`V^C=\frac{(1-\alpha)/2}{1-(1-\alpha)\delta-\alpha\delta^{T+1}}\Pi^m=${L(Tmin == null ? 0 : VC(Tmin), 3)}\,\Pi^m,\qquad V^{perf}=\frac{1/2}{1-\delta}\Pi^m=${L(Vperf, 3)}\,\Pi^m`) +
        p(Tmin == null ? '' : `El ruido le cuesta al cartel un $${L((1 - VC(Tmin) / Vperf) * 100, 0)}$ % del valor de cooperar: las guerras de precios ocurren sin desvíos.`)),
      Q('¿Qué predice sobre la evidencia empírica?', [],
        p('Habrá <b>guerras de precios dentro del cartel</b>, más probables en períodos de demanda baja, aunque nadie se haya desviado. Por eso observar una guerra de precios no basta para concluir que no hay cartel.'))
    ] };
  }

  function asim() {
    const sh = pick([[0.5, 0.3, 0.2], [0.4, 0.4, 0.2], [0.6, 0.25, 0.15]]);
    const ds = sh.map(s => 1 - s);
    const enunciado = p(`Tres firmas con cuotas de mercado colusivas $s=(${sh.map(x => L(x, 2)).join(',\\ ')})$ sostienen la colusión con estrategia gatillo (Bertrand, desviarse da todo el mercado y $\\pi^N=0$). El beneficio de monopolio es 1.`);
    return { titulo: 'Eslabón débil', enunciado, partes: [
      Q('Obtenga el factor de descuento crítico de cada firma.', ds.map((d, i) => ['$\\delta^*_' + (i + 1) + '$', d]),
        eq(R`\delta^*_i=\frac{\pi^D-\pi^C_i}{\pi^D-\pi^N}=\frac{1-s_i}{1-0}=1-s_i`) +
        eq(R`\delta^*=(${ds.map(d => L(d, 2)).join(',\\ ')})`)),
      Q('¿Qué firma es el eslabón débil y cuál es el $\\delta$ mínimo para que el cartel se sostenga?', [['$\\delta$ mínimo', Math.max(...ds)]],
        p(`La firma con menor cuota (${L(Math.min(...sh), 2)}) tiene el mayor umbral: gana poco cooperando y mucho desviándose. El cartel se sostiene solo si $\\delta\\ge\\max_i\\delta^*_i=${L(Math.max(...ds), 2)}$.`)),
      Q('¿Qué pueden hacer los cartelistas para estabilizar el acuerdo?', [],
        p('Reasignar cuotas para aumentar la de la firma débil (cuanto más parecidas las cuotas, menor el máximo $\\delta^*$) o compensarla con transferencias. Por eso la asimetría de costos o de capacidad dificulta la colusión (Miller y Weinberg: conviene coludir con quienes se parecen).'))
    ] };
  }

  function rec() {
    const pC = pick([25, 30]), pD = pick([70, 80]), pN = pick([10, 5]), bb = pick([50, 55]);
    const d0 = (pD - pC) / (pD - pN), d1 = (bb - pC) / (bb - pN);
    const enunciado = p(`Un cartel tiene beneficio colusivo $\\pi^C=${pC}$, de desvío $\\pi^D=${pD}$ y de competencia $\\pi^N=${pN}$ por período. El cartel instala un sistema de recompra: quien excede su cuota debe comprar producto a los demás, lo que reduce su beneficio efectivo de desviarse a $${bb}$.`);
    return { titulo: 'Castigo por recompra', enunciado, partes: [
      Q('Calcule el umbral $\\delta^*$ sin y con el sistema de recompra.', [['$\\delta^*$ sin', d0], ['$\\delta^*$ con', d1]],
        eq(R`\delta^*=\frac{\pi^D-\pi^C}{\pi^D-\pi^N}:\quad\frac{${pD}-${pC}}{${pD}-${pN}}=${L(d0, 3)}\ \to\ \frac{${bb}-${pC}}{${bb}-${pN}}=${L(d1, 3)}`)),
      Q('Interprete la reducción y por qué un castigo así es especialmente creíble.', [['Reducción', d0 - d1]],
        p(`El umbral baja en $${L(d0 - d1, 3)}$: el acuerdo se sostiene con firmas más impacientes. El castigo es <b>automático y proporcional</b> (no necesita guerra de precios) y no destruye el cartel: quien paga la recompra se la entrega a sus socios, que quedan aún más cómodos con el acuerdo.`)),
      Q('¿Qué otros elementos refuerzan el sistema (según Harrington y Skrzypacz)?', [],
        p('Monitoreo de <b>cantidades</b> con reportes mensuales y auditoría independiente (porque los precios son bilaterales y secretos), reuniones periódicas y reglas de reparto. La auditoría reduce el rezago de detección $L$, que también baja el umbral requerido.'))
    ] };
  }

  function len() {
    const rho = pick([0.2, 0.3]), Fm = pick([100, 200]);
    const s = -rho * Fm, half = -Fm / 2;
    const enunciado = p(`Dos firmas en un cartel pueden callar o confesar a la autoridad. Si ambas callan, cada una paga en valor esperado $\\rho F$ con $\\rho=${L(rho, 1)}$ y $F=${Fm}$. Si una confiesa, queda exenta y entrega pruebas, y la otra paga la multa completa $F$. Si ambas confiesan, pagan $F/2$ cada una.`);
    return { titulo: 'Delación compensada', enunciado, partes: [
      Q('Construya la matriz de pagos.', [['Callar-callar', s], ['Confesar-callar (confesor)', 0], ['Confesar-callar (el que calla)', -Fm], ['Confesar-confesar', half]],
        `<table class="cmp"><thead><tr><th>Firma 1 \\ Firma 2</th><th>Callar</th><th>Confesar</th></tr></thead><tbody><tr><td><b>Callar</b></td><td>${D.fmt(s, 0)} ; ${D.fmt(s, 0)}</td><td>${D.fmt(-Fm, 0)} ; 0</td></tr><tr><td><b>Confesar</b></td><td>0 ; ${D.fmt(-Fm, 0)}</td><td>${D.fmt(half, 0)} ; ${D.fmt(half, 0)}</td></tr></tbody></table>`),
      Q('Encuentre el equilibrio de Nash. ¿Es un dilema del prisionero?', [],
        p(`Si el otro calla: confesar da $0$ frente a $${D.fmt(s, 0)}$ de callar. Si el otro confiesa: confesar da $${D.fmt(half, 0)}$ frente a $${D.fmt(-Fm, 0)}$ de callar. <b>Confesar es estrategia dominante</b>: el equilibrio es (confesar, confesar), peor para ambas que (callar, callar). Es un dilema del prisionero <i>entre los miembros del cartel</i>.`)),
      Q('¿Qué diseño de la delación maximiza la desestabilización?', [],
        p('Que el beneficio sea mayor para el <b>primero</b> en delatar (carrera), excluir al líder o instigador (para que no le convenga organizar), mantener multas altas (con multa baja, $\\rho F$ es poco y no conviene delatar) y asegurar que la probabilidad de detección $\\rho$ no sea despreciable. Además, la confidencialidad de la identidad del delator y la protección frente a demandas civiles.'))
    ] };
  }

  function ov() {
    const Pc = pick([130, 150]), Ps = pick([100, 110]), Qv = pick([1000, 2000]), rho = pick([0.2, 0.25]), yrs = pick([3, 4]);
    const over = (Pc - Ps) / Ps, G = (Pc - Ps) * Qv * yrs, F = G / rho;
    const enunciado = p(`Un cartel operó $${yrs}$ años. El precio con cartel fue $${Pc}$ y el contrafactual sin cartel, $${Ps}$. Se vendieron $${Qv}$ unidades por año. La probabilidad de que la autoridad detecte y pruebe el cartel es $\\rho=${L(rho, 2)}$.`);
    return { titulo: 'Sobreprecio y multa', enunciado, partes: [
      Q('Calcule el sobreprecio (como % del precio contrafactual y del precio con cartel).', [['Sobre contrafactual (%)', over * 100], ['Sobre precio cartel (%)', (Pc - Ps) / Pc * 100]],
        eq(R`\frac{${Pc}-${Ps}}{${Ps}}=${L(over * 100, 1)}\,\%,\qquad \frac{${Pc}-${Ps}}{${Pc}}=${L((Pc - Ps) / Pc * 100, 1)}\,\%`)),
      Q('Calcule el daño directo total a los compradores.', [['Daño', G]],
        eq(R`G=(P^c-P^*)\cdot Q\cdot\text{años}=${Pc - Ps}\cdot${Qv}\cdot${yrs}=${L(G, 0)}`) +
        p('Es la transferencia de los compradores al cartel (sin contar el peso muerto ni el traspaso a compradores indirectos).')),
      Q('Calcule la multa que disuade (regla de Becker) y cuántas veces el sobreprecio acumulado representa.', [['Multa mínima $F$', F], ['Múltiplo', F / G]],
        eq(R`\rho F\ge G\ \Rightarrow\ F\ge\frac G\rho=\frac{${L(G, 0)}}{${L(rho, 2)}}=${L(F, 0)}`) +
        p(`Es $${L(F / G, 1)}$ veces el sobreprecio acumulado. Como $\\rho$ es chica, la multa debe ser mucho mayor que la ganancia. En la práctica se fija sobre las ventas afectadas porque $G$ es difícil de medir; la delación compensada eleva $\\rho$ y permite multas menores para disuadir.`)),
      Q('¿Qué método usaría para estimar el contrafactual de $P^*$?', [],
        p('<i>Antes–durante–después</i> (el precio en el mismo mercado sin cartel, controlando por costos y demanda), <i>yardstick</i> (un mercado comparable sin cartel) o un modelo estructural con conducta competitiva frente a colusiva (capítulo de aplicaciones). Todos requieren controlar por costos y demanda, porque el precio pudo cambiar por otras razones.'))
    ] };
  }
})();
