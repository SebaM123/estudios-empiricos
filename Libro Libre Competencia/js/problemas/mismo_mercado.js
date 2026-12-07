// Un mismo mercado bajo distintas estructuras, con las preguntas típicas de examen para cada una.
(function () {
  const D = DASH, M = MODELS, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);

  DASH.addFamilia({
    id: 'mismo', nombre: 'Un mismo mercado, distintas estructuras',
    casos: [
      { nombre: 'Costos iguales', sel: { c: 'iguales' } },
      { nombre: 'Costos asimétricos: la firma 1 es más eficiente', sel: { c: 'asim' } }
    ],
    gen(sel) { return build(sel.c === 'asim'); }
  });

  function build(asim) {
    const a = pick([100, 120]), b = pick([1, 2]);
    const c1 = pick([10, 20]), c2 = asim ? pick([25, 30, 35]) : c1;
    const bb = b === 1 ? '' : b, cs = [c1, c2];
    const t = 10, dc = 5;                       // impuesto específico y shock de costo usados en varias preguntas
    const Q = (enun, resp, sol) => ({ enun, resp, sol });

    // ---------- Base común ----------
    const W = x => 0.5 * b * x * x;             // excedente del consumidor con P = a - bQ
    const Qc = (a - c1) / b, Wc = W(Qc);
    const info = (q, P, Pi) => ({ Q: q, P, Pi, CS: W(q), W: W(q) + Pi, PM: Wc - W(q) - Pi });
    const mon = M.monopolio(a, b, c1), Mo = info(mon.q, mon.P, mon.pi);
    const co = M.cournot(a, b, cs), Co = info(co.Q, co.P, co.PS);
    const nF = asim ? 3 : 4, cN = M.cournot(a, b, asim ? [c1, c2, c2] : Array(4).fill(c1)), CN = info(cN.Q, cN.P, cN.PS);
    const eqB = (x1, x2) => {
      const lo = Math.min(x1, x2), hi = Math.max(x1, x2), pm = (a + lo) / 2;
      if (hi === lo) return { P: lo, Q: (a - lo) / b, pi: 0 };
      const P = hi >= pm ? pm : hi; return { P, Q: (a - P) / b, pi: (P - lo) * (a - P) / b };
    };
    const be = eqB(c1, c2), Be = info(be.Q, be.P, be.pi);
    const sk = M.stackelberg(a, b, c1, c2), Qs = sk.qL + sk.qF, Sk = info(Qs, sk.P, sk.piL + sk.piF);
    const hhiSk = (() => { const s = sk.qL / Qs; return 10000 * (s * s + (1 - s) * (1 - s)); })();
    const lerner = (P, cc) => (P - cc) / P;

    const dat = asim ? `$c_1=${c1}$ y $c_2=${c2}$ (la firma 1 es más eficiente)` : `$c_1=c_2=c=${c1}$`;
    const enunciado = p(`Considere un mercado de un bien homogéneo con demanda inversa $P(Q)=${a}-${bb}Q$. Hay dos firmas potenciales con costos marginales constantes y sin costos fijos: ${dat}. Elija un escenario (estructura de mercado): cada uno trae las preguntas típicas de examen con su resolución. Todos usan los mismos datos, para que las diferencias sean comparables.`);

    // ==================== COMPETENCIA PERFECTA ====================
    const cpP = c1;
    const cpShockP = asim ? Math.min(c1 + dc, c2) : c1 + dc, cpShockQ = (a - cpShockP) / b;
    const cpTP = c1 + t, cpTQ = (a - cpTP) / b, cpT = t * cpTQ, cpDWL = t * (Qc - cpTQ) / 2;
    const ES_CP = {
      nombre: 'Competencia perfecta',
      preguntas: [
        Q('Las firmas son tomadoras de precio. Encuentre el precio y la cantidad de equilibrio.', [['$P$', cpP], ['$Q$', Qc]],
          p('Cada firma maximiza $\\pi_i=(P-c_i)q_i$ tomando $P$ como dado. Con costo marginal constante la oferta es:') +
          eq(R`q_i\ \begin{cases}\text{ilimitada} & P>c_i\\ \text{indiferente} & P=c_i\\ 0 & P<c_i\end{cases}`) +
          (asim ? p(`La firma 1 ofrecería una cantidad ilimitada a cualquier $P>c_1$, así que el precio no puede superar $c_1=${c1}$. La firma 2 no produce, porque $c_2>c_1$.`) : p(`Si $P>c$ todas querrían producir sin límite y si $P<c$ ninguna: el único precio de equilibrio es $P=c=${c1}$.`)) +
          eq(R`P=${L(cpP)},\qquad Q=\frac{a-P}{b}=${L(Qc)}`)),
        Q('Calcule el excedente del consumidor, el excedente del productor y el excedente total. ¿Es eficiente?', [['$EC$', W(Qc)], ['$EP$', 0], ['$W$', Wc]],
          eq(R`EC=\frac12(a-P)Q=\frac12bQ^2=${L(W(Qc))}`) +
          eq(R`EP=\pi=(P-c)Q=0,\qquad W=EC+EP=${L(Wc)}`) +
          p('Es eficiente: $P=CMg$, no hay peso muerto y el excedente total es el máximo posible. Es el benchmark con que se compara toda otra estructura.')),
        Q('Calcule la elasticidad precio de la demanda en el equilibrio y el índice de Lerner.', [['$\\varepsilon$', cpP / (a - cpP)], ['$L$', 0]],
          eq(R`\varepsilon=-\frac{dQ}{dP}\frac PQ=\frac{P}{bQ}=\frac{P}{a-P}=\frac{${L(cpP)}}{${L(a - cpP)}}=${L(cpP / (a - cpP), 3)}`) +
          eq(R`L=\frac{P-c}{P}=0`) +
          p('Con $P=c$ el margen es cero, sea cual sea la elasticidad. Esto contrasta con $L=1/\\varepsilon$, que se cumple en el monopolio.')),
        Q(`El costo marginal ${asim ? 'de la firma 1' : 'de la industria'} sube en $${dc}$. Calcule el nuevo precio, la cantidad y el cambio en el excedente del consumidor.`,
          [['$P\'$', cpShockP], ['$Q\'$', cpShockQ], ['$\\Delta EC$', W(cpShockQ) - W(Qc)]],
          (asim
            ? p(`El nuevo costo de la firma 1 es ${c1 + dc}. ${c1 + dc < c2 ? 'Sigue siendo menor que $c_2$' : 'Iguala o supera a $c_2$'}, así que el precio sube hasta $\\min\\{c_1+${dc},c_2\\}=${L(cpShockP)}$ (la firma 2 pone el techo).`)
            : p('El precio sigue al costo marginal: traspaso completo (100 %).')) +
          eq(R`P'=${L(cpShockP)},\qquad Q'=\frac{a-P'}{b}=${L(cpShockQ)},\qquad \Delta EC=\frac12b(Q'^2-Q^2)=${L(W(cpShockQ) - W(Qc))}`)),
        Q(`El gobierno impone un impuesto específico de $t=${t}$ por unidad vendida. Calcule el precio al consumidor, la cantidad, la recaudación, el peso muerto y la incidencia.`,
          [['$P_c$', cpTP], ['$Q_t$', cpTQ], ['Recaudación', cpT], ['Peso muerto', cpDWL]],
          p('La curva de oferta (horizontal en $c$) se desplaza hacia arriba en $t$:') +
          eq(R`P_c=${L(c1)}+${t}=${L(cpTP)},\qquad Q_t=\frac{a-P_c}{b}=${L(cpTQ)}`) +
          eq(R`T=tQ_t=${L(cpT)},\qquad PM=\frac12t(Q-Q_t)=\frac12\cdot${t}\cdot${L(Qc - cpTQ)}=${L(cpDWL)}`) +
          p('Incidencia: con oferta perfectamente elástica el consumidor paga <b>todo</b> el impuesto ($P_c-P=t$) y el productor no pierde nada. El peso muerto surge por las transacciones que dejan de ocurrir.'))
      ]
    };

    // ==================== MONOPOLIO ====================
    const ceff = asim ? Math.min(c1 + dc, c2) : c1 + dc;
    const mS = M.monopolio(a, b, ceff);
    const mTq = (a - c1 - t) / (2 * b), mTP = a - b * mTq, mTpi = (mTP - c1 - t) * mTq, mTx = t * mTq;
    const mTW = W(mTq) + mTpi + mTx, mTDWL = Wc - mTW;
    const pbar = (c1 + mon.P) / 2, qbar = (a - pbar) / b, pibar = (pbar - c1) * qbar, Mbar = info(qbar, pbar, pibar);
    const ES_MO = {
      nombre: 'Monopolio',
      preguntas: [
        Q(`Una sola empresa abastece el mercado${asim ? ' y controla ambas plantas' : ''}. Plantee su problema y encuentre cantidad, precio y beneficio.`, [['$Q^M$', Mo.Q], ['$P^M$', Mo.P], ['$\\Pi^M$', Mo.Pi]],
          p(asim ? `Con costos marginales constantes usa solo la planta más barata ($c_1=${c1}$):` : 'El monopolista elige la cantidad internalizando que su propia producción mueve el precio:') +
          eq(R`\max_Q\ \Pi=(a-bQ-c)Q`) +
          eq(R`IMg=a-2bQ=c=CMg\ \Rightarrow\ Q^M=\frac{a-c}{2b}=${L(Mo.Q)}`) +
          p('La CSO es $-2b<0$. Reemplazando en la demanda:') +
          eq(R`P^M=a-bQ^M=${L(Mo.P)},\qquad \Pi^M=(P^M-c)Q^M=${L(Mo.Pi)}`)),
        Q('Calcule la elasticidad en el óptimo y verifique la regla de Lerner $L=1/\\varepsilon$.', [['$\\varepsilon$', Mo.P / (a - Mo.P)], ['$L$', lerner(Mo.P, c1)]],
          eq(R`\varepsilon=\frac{P^M}{bQ^M}=${L(Mo.P / (a - Mo.P), 3)},\qquad L=\frac{P^M-c}{P^M}=${L(lerner(Mo.P, c1), 3)}=\frac1\varepsilon`) +
          p('De la CPO, $P(1-1/\\varepsilon)=c$: el monopolista siempre opera en el tramo elástico ($\\varepsilon>1$). A mayor elasticidad, menor poder de mercado.')),
        Q('Calcule el excedente del consumidor, el beneficio, el excedente total y el peso muerto.', [['$EC$', Mo.CS], ['$\\Pi$', Mo.Pi], ['$W$', Mo.W], ['$PM$', Mo.PM]],
          eq(R`EC=\frac12bQ^{M2}=${L(Mo.CS)},\qquad W=EC+\Pi=${L(Mo.W)}`) +
          eq(R`PM=W_{PC}-W=${L(Wc)}-${L(Mo.W)}=${L(Mo.PM)}`) +
          p(`Se transan solo la mitad de las unidades eficientes ($Q^M=Q_{PC}/2$) y el monopolista captura renta ${f2(Mo.Pi)} a costa del consumidor.`)),
        Q(`El costo marginal ${asim ? 'de la firma 1 ' : ''}sube en $${dc}$. Calcule el nuevo precio, cantidad y beneficio, y el traspaso a precios.`,
          [['$P\'$', mS.P], ['$Q\'$', mS.q], ['$\\Pi\'$', mS.pi], ['Traspaso', (mS.P - Mo.P) / dc]],
          p(`Costo efectivo: $c'=${ceff}$.`) +
          eq(R`Q'=\frac{a-c'}{2b}=${L(mS.q)},\qquad P'=a-bQ'=${L(mS.P)},\qquad \Pi'=(P'-c')Q'=${L(mS.pi)}`) +
          p('Con demanda lineal el monopolista traspasa solo la mitad del aumento de costo al precio: $dP/dc=1/2$.')),
        Q(`Se impone un impuesto específico $t=${t}$ por unidad. Calcule precio, cantidad, recaudación y peso muerto, y el traspaso a precios.`,
          [['$P_t$', mTP], ['$Q_t$', mTq], ['Recaudación', mTx], ['Peso muerto', mTDWL]],
          p('El impuesto equivale a subir el costo marginal en $t$:') +
          eq(R`\max_Q\ (a-bQ-c-t)Q\ \Rightarrow\ Q_t=\frac{a-c-t}{2b}=${L(mTq)},\qquad P_t=${L(mTP)}`) +
          eq(R`T=tQ_t=${L(mTx)},\qquad \Pi_t=${L(mTpi)}`) +
          eq(R`W_t=EC_t+\Pi_t+T=${L(mTW)}\ \Rightarrow\ PM=W_{PC}-W_t=${L(mTDWL)}`) +
          p(`Traspaso: $(P_t-P^M)/t=${L((mTP - Mo.P) / t, 2)}$, la mitad del impuesto. El peso muerto se suma al que ya había por el poder de mercado.`)),
        Q('Si el monopolista pudiera discriminar perfectamente, ¿cuánto produciría? Calcule beneficio, excedente del consumidor y peso muerto.', [['$Q$', Qc], ['$\\Pi$', Wc], ['$EC$', 0], ['$PM$', 0]],
          p('Cada unidad se vende a la disposición a pagar, así que el ingreso marginal es la demanda y se produce hasta $P=c$:') +
          eq(R`Q^{PD}=\frac{a-c}{b}=${L(Qc)},\qquad \Pi^{PD}=\frac12bQ^{PD2}=${L(Wc)},\qquad EC=0,\qquad PM=0`) +
          p('Es eficiente, pero distributivamente extrema: todo el excedente va al monopolista.')),
        Q(`Un regulador fija un precio máximo $\\bar p=\\tfrac{c+P^M}{2}=${L(pbar)}$. Calcule cantidad, beneficio y peso muerto.`, [['$\\bar p$', pbar], ['$Q$', qbar], ['$\\Pi$', pibar], ['$PM$', Mbar.PM]],
          p('Con precio máximo $\\bar p>c$ el ingreso marginal es $\\bar p$ hasta la demanda; al monopolista le conviene producir todo lo que se demanda a ese precio:') +
          eq(R`Q=\frac{a-\bar p}{b}=${L(qbar)},\qquad \Pi=(\bar p-c)Q=${L(pibar)}`) +
          eq(R`PM=W_{PC}-W=${L(Wc)}-${L(Mbar.W)}=${L(Mbar.PM)}`) +
          p('El precio máximo sube la cantidad y reduce el peso muerto con respecto al monopolio sin regular, mientras $\\bar p\\ge c$. Si se fija bajo $c$, el monopolista deja de producir.'))
      ]
    };

    // ==================== COURNOT 2 FIRMAS ====================
    const cShock = M.cournot(a, b, [c1 - dc, c2]);
    const mergeW = W(mon.q);
    const ES_CO = {
      nombre: 'Cournot (2 firmas)',
      preguntas: [
        Q('Las firmas eligen cantidades simultáneamente. Plantee el problema de cada una y derive las funciones de mejor respuesta.', [['Intercepto firma 1', (a - c1) / (2 * b)], ['Pendiente', -0.5], ['Intercepto firma 2', (a - c2) / (2 * b)]],
          eq(R`\max_{q_i}\ \pi_i=\big(a-b(q_i+q_j)-c_i\big)q_i`) +
          eq(R`\frac{\partial\pi_i}{\partial q_i}=a-c_i-bq_j-2bq_i=0\ \Rightarrow\ q_i=\frac{a-c_i}{2b}-\frac12q_j`) +
          p('La CSO es $-2b<0$. Las mejores respuestas son decrecientes con pendiente $-1/2$: sustitutos estratégicos. Si la rival produce más, conviene producir menos.')),
        Q('Encuentre el equilibrio de Nash: cantidades, cantidad total y precio.', asim ? [['$q_1$', co.q[0]], ['$q_2$', co.q[1]], ['$Q$', co.Q], ['$P$', co.P]] : [['$q$ por firma', co.q[0]], ['$Q$', co.Q], ['$P$', co.P]],
          p('El equilibrio es el cruce de ambas mejores respuestas:') +
          (asim ? eq(R`q_1^*=\frac{a-2c_1+c_2}{3b}=${L(co.q[0])},\qquad q_2^*=\frac{a-2c_2+c_1}{3b}=${L(co.q[1])}`)
            : eq(R`q^*=\frac{a-c-bq^*}{2b}\ \Rightarrow\ q^*=\frac{a-c}{3b}=${L(co.q[0])}`)) +
          eq(R`Q^*=${L(co.Q)},\qquad P^*=a-bQ^*=${L(co.P)}`)),
        Q('Calcule los beneficios, el excedente del consumidor, el excedente total y el peso muerto.', [['$\\pi_1$', co.pi[0]], ['$\\pi_2$', co.pi[1]], ['$EC$', Co.CS], ['$W$', Co.W], ['$PM$', Co.PM]],
          eq(R`\pi_i=(P^*-c_i)q_i^*:\quad \pi_1=${L(co.pi[0])},\quad \pi_2=${L(co.pi[1])}`) +
          eq(R`EC=\frac12bQ^{*2}=${L(Co.CS)},\qquad W=${L(Co.W)},\qquad PM=${L(Wc)}-${L(Co.W)}=${L(Co.PM)}`) +
          p(`Está entre monopolio (PM = ${f2(Mo.PM)}) y competencia perfecta (PM = 0).`)),
        Q('Calcule el HHI, el índice de Lerner ponderado y la elasticidad. Verifique $\\bar L=HHI/\\varepsilon$.', [['HHI', co.hhi * 10000], ['$\\bar L$', co.lernerW], ['$\\varepsilon$', co.eps]],
          p(`Participaciones: $s_1=${L(co.share[0], 3)}$, $s_2=${L(co.share[1], 3)}$.`) +
          eq(R`HHI=10000(s_1^2+s_2^2)=${L(co.hhi * 10000, 0)},\qquad \varepsilon=\frac{P}{bQ}=${L(co.eps, 3)}`) +
          eq(R`\bar L=\sum_i s_i\frac{P-c_i}{P}=${L(co.lernerW, 3)}=\frac{HHI/10000}{\varepsilon}=${L(co.hhi / co.eps, 3)}`) +
          p('De la CPO de cada firma, $(P-c_i)/P=s_i/\\varepsilon$. Ponderando por $s_i$ se obtiene $\\bar L=HHI/\\varepsilon$: la base del uso del HHI en el análisis de fusiones.')),
        Q(`La firma 1 adopta una tecnología y su costo baja en $${dc}$ (a $c_1=${c1 - dc}$). Calcule el nuevo equilibrio.`, [['$q_1\'$', cShock.q[0]], ['$q_2\'$', cShock.q[1]], ['$P\'$', cShock.P]],
          eq(R`q_1'=\frac{a-2c_1'+c_2}{3b}=${L(cShock.q[0])},\qquad q_2'=\frac{a-2c_2+c_1'}{3b}=${L(cShock.q[1])},\qquad P'=${L(cShock.P)}`) +
          p('La firma 1 produce más y la rival menos (el costo de la rival no cambió: sustitutos estratégicos). El precio baja, pero menos que el cambio de costo.')),
        Q('Las dos firmas se fusionan. Calcule el nuevo precio y beneficio de la firma fusionada, compárelo con la suma de beneficios previa y calcule el cambio en el excedente del consumidor.',
          [['$P\'$', mon.P], ['$\\Pi\'$', mon.pi], ['$\\pi_1+\\pi_2$ antes', co.pi[0] + co.pi[1]], ['$\\Delta EC$', mergeW - Co.CS]],
          p(`La fusión crea un monopolio con costo marginal $${c1}$ (la mejor planta):`) +
          eq(R`P'=${L(mon.P)},\qquad \Pi'=${L(mon.pi)}\ >\ \pi_1+\pi_2=${L(co.pi[0] + co.pi[1])}`) +
          eq(R`\Delta EC=${L(mergeW)}-${L(Co.CS)}=${L(mergeW - Co.CS)}`) +
          p('El precio sube y el excedente del consumidor cae: efecto unilateral. Para aprobarla, la autoridad exigiría eficiencias que compensen (estándar de bienestar del consumidor).'))
      ]
    };

    // ==================== COURNOT MÁS FIRMAS ====================
    const pN = n => (a + n * c1) / (n + 1);
    const Fm = pick([4, 5, 6]);
    const Fcost = Math.max(1, Math.round((a - c1) ** 2 / (b * (Fm + 1.5) ** 2)));
    let nStar = 1; while ((a - c1) ** 2 / (b * (nStar + 2) ** 2) >= Fcost) nStar++;
    const piStar = (a - c1) ** 2 / (b * (nStar + 1) ** 2) - Fcost, PStar = pN(nStar);
    const ES_CN = {
      nombre: 'Cournot (más firmas)',
      preguntas: [
        Q(`Hay ${nF} firmas${asim ? ' (una con $c_1$ y dos con $c_2$)' : ' idénticas'} que compiten en cantidades. Encuentre el equilibrio.`, asim ? [['$Q$', cN.Q], ['$P$', cN.P], ['$q_1$', cN.q[0]]] : [['$Q$', cN.Q], ['$P$', cN.P], ['$q$ por firma', cN.q[0]]],
          p('Sumando las CPO de las $n$ firmas:') +
          eq(R`\sum_i\big(a-c_i-bQ-bq_i\big)=0\ \Rightarrow\ Q^*=\frac{na-\sum_ic_i}{(n+1)b},\qquad q_i^*=\frac{a-c_i}{b}-Q^*`) +
          (asim ? eq(R`Q^*=\frac{3\cdot${a}-(${c1}+2\cdot${c2})}{4b}=${L(cN.Q)},\qquad P^*=${L(cN.P)},\qquad q_1^*=${L(cN.q[0])}`)
            : eq(R`Q^*=\frac{n(a-c)}{(n+1)b}=${L(cN.Q)},\qquad P^*=\frac{a+nc}{n+1}=${L(cN.P)},\qquad q^*=${L(cN.q[0])}`))),
        Q('Calcule el HHI, el índice de Lerner ponderado y la elasticidad en el equilibrio.', [['HHI', cN.hhi * 10000], ['$\\bar L$', cN.lernerW], ['$\\varepsilon$', cN.eps]],
          eq(R`HHI=${L(cN.hhi * 10000, 0)},\qquad \varepsilon=\frac{P}{bQ}=${L(cN.eps, 3)}`) +
          eq(R`\bar L=\frac{HHI/10000}{\varepsilon}=${L(cN.hhi / cN.eps, 3)}`) +
          p('Más firmas implican menor HHI y menor margen: es la lógica de los umbrales de concentración en las notificaciones de fusiones.')),
        Q(`Pasamos de 2 firmas a ${nF}: calcule el cambio en precio, en excedente del consumidor y en el beneficio de la firma 1.`, [['$\\Delta P$', CN.P - Co.P], ['$\\Delta EC$', CN.CS - Co.CS], ['$\\Delta\\pi_1$', cN.pi[0] - co.pi[0]]],
          eq(R`\Delta P=${L(CN.P)}-${L(Co.P)}=${L(CN.P - Co.P)},\qquad \Delta EC=${L(CN.CS)}-${L(Co.CS)}=${L(CN.CS - Co.CS)}`) +
          eq(R`\Delta\pi_1=${L(cN.pi[0])}-${L(co.pi[0])}=${L(cN.pi[0] - co.pi[0])}`) +
          p('La entrada reduce el precio, aumenta el excedente del consumidor y reduce los beneficios de las firmas incumbentes: por eso las incumbentes buscan barreras a la entrada.'))
      ].concat(asim ? [] : [
        Q('¿Qué pasa con el precio cuando $n$ crece? Calcule $P$ para $n=10$ y $n=50$ y obtenga el límite.', [['$P(10)$', pN(10)], ['$P(50)$', pN(50)], ['$\\lim P$', c1]],
          eq(R`P(n)=\frac{a+nc}{n+1}\ \Rightarrow\ P(10)=${L(pN(10))},\quad P(50)=${L(pN(50))},\quad \lim_{n\to\infty}P(n)=c=${c1}`) +
          p('Cournot converge a competencia perfecta cuando el número de firmas tiende a infinito: cada firma es pequeña y su efecto sobre el precio desaparece.')),
        Q(`Hay entrada libre y cada firma debe pagar un costo fijo $F=${Fcost}$. ¿Cuántas firmas entran en equilibrio? Calcule el precio y el beneficio neto.`, [['$n^*$', nStar], ['$P(n^*)$', PStar], ['$\\pi-F$', piStar]],
          p('Una firma entra si su beneficio operativo cubre el costo fijo. Con $n$ firmas:') +
          eq(R`\pi(n)=\frac{(a-c)^2}{b(n+1)^2}\ \ge\ F\ \iff\ n+1\le\frac{a-c}{\sqrt{bF}}=${L((a - c1) / Math.sqrt(b * Fcost))}`) +
          eq(R`n^*=${nStar},\qquad P(n^*)=${L(PStar)},\qquad \pi(n^*)-F=${L(piStar)}`) +
          p('El número de firmas es endógeno: un mayor costo fijo (barrera de entrada) reduce $n^*$ y sube el precio. El beneficio neto no es exactamente cero porque $n$ es entero.'))
      ])
    };

    // ==================== BERTRAND ====================
    const beS = eqB(c1 + dc, asim ? c2 : c2 + dc);
    const ES_BE = {
      nombre: 'Bertrand',
      preguntas: [
        Q('Las firmas fijan precios simultáneamente y los consumidores compran al más barato. Encuentre el equilibrio.', asim ? [['$P$', Be.P], ['$Q$', Be.Q], ['$\\pi_1$', be.pi]] : [['$P$', Be.P], ['$Q$', Be.Q], ['$\\pi$ por firma', 0]],
          p('Quien fija el menor precio se queda con todo el mercado, así que cada firma quiere <i>bajar un poco</i> el precio de la rival mientras haya margen.') +
          (asim
            ? p(`La firma 2 nunca fijará un precio bajo $c_2=${c2}$. La firma 1 puede fijar cualquier precio hasta $c_2$ (apenas bajo $c_2$). Su precio de monopolio es $P^M=${L(mon.P)}>c_2$, por lo que lo restringe el <b>precio límite</b>:`) +
              eq(R`P^*=c_2=${L(Be.P)},\qquad Q^*=\frac{a-P^*}{b}=${L(Be.Q)},\qquad \pi_1=(c_2-c_1)Q^*=${L(be.pi)},\qquad \pi_2=0`)
            : p('Si $p_j>c$ la firma $i$ gana bajando a $p_j-\\varepsilon$; si $p_j=c$ no conviene bajar ni subir. El único equilibrio es:') +
              eq(R`P^*=c=${L(Be.P)},\qquad Q^*=\frac{a-c}{b}=${L(Be.Q)},\qquad \pi_1=\pi_2=0`))),
        Q('Calcule los excedentes y el peso muerto.', [['$EC$', Be.CS], ['$W$', Be.W], ['$PM$', Be.PM]],
          eq(R`EC=\frac12bQ^{*2}=${L(Be.CS)},\qquad W=EC+\pi=${L(Be.W)},\qquad PM=${L(Wc)}-${L(Be.W)}=${L(Be.PM)}`) +
          p(asim ? 'Hay peso muerto porque el precio ($c_2$) excede el costo marginal eficiente ($c_1$), aunque haya competencia. La rival es una amenaza que disciplina, pero no elimina la renta de la firma 1.' : 'No hay peso muerto: con dos firmas idénticas, Bertrand replica el resultado competitivo (paradoja de Bertrand).')),
        Q(asim ? `Entra una tercera firma con costo $c_3=${c2}$. ¿Cambia el precio?` : 'Entra una tercera firma idéntica. ¿Cambia el precio?', [['$P\'$', Be.P]],
          p(asim ? `El precio límite sigue siendo $c_2=${c2}$: la tercera firma no puede ofrecer más barato que $c_2$ sin pérdidas, y la firma 1 sigue siendo la única que vende.` : 'No cambia: con dos firmas ya se llega a $P=c$. Basta con que haya <b>dos</b> rivales para eliminar el margen.') +
          eq(R`P'=${L(Be.P)}`) +
          p('Contraste con Cournot, donde cada firma adicional reduce el precio gradualmente. En mercados tipo Bertrand el número de firmas importa menos que la capacidad de las rivales para expandirse.')),
        Q(`El costo marginal ${asim ? 'de la firma 1 ' : 'de la industria '}sube en $${dc}$. Calcule el nuevo precio, cantidad y beneficio.`, [['$P\'$', beS.P], ['$Q\'$', beS.Q], [asim ? '$\\pi_1\'$' : '$\\pi\'$', beS.pi]],
          p(asim ? `El nuevo costo de la firma 1 es ${c1 + dc}: ${c1 + dc < c2 ? 'el precio sigue siendo $c_2$ (la rival lo fija) y la firma 1 simplemente pierde margen' : 'iguala a $c_2$ y el margen se anula'}.` : 'El precio sigue al costo marginal: traspaso completo.') +
          eq(R`P'=${L(beS.P)},\qquad Q'=${L(beS.Q)},\qquad \pi'=${L(beS.pi)}`)),
        Q('Las dos firmas se fusionan. Calcule el nuevo precio, el beneficio de la fusionada y el cambio en excedente del consumidor.', [['$P\'$', mon.P], ['$\\Pi\'$', mon.pi], ['$\\Delta EC$', mergeW - Be.CS]],
          p('La fusión elimina al único rival: se vuelve monopolio con costo $c_1$.') +
          eq(R`P'=${L(mon.P)},\qquad \Pi'=${L(mon.pi)},\qquad \Delta EC=${L(mergeW)}-${L(Be.CS)}=${L(mergeW - Be.CS)}`) +
          p(`El precio pasa de ${f2(Be.P)} a ${f2(mon.P)}. Es el caso clásico de "2 a 1": efecto unilateral máximo.`))
      ]
    };

    // ==================== STACKELBERG ====================
    const F_ent = Math.max(1, Math.round(sk.piF * pick([0.4, 0.7, 1.3])));
    const qM = (a - c1) / (2 * b), qlim = (a - c2) / b - 2 * Math.sqrt(F_ent / b);
    const qdis = Math.max(qlim, qM), pidis = (a - b * qdis - c1) * qdis;
    const bloq = sk.piF <= F_ent, piAcc = bloq ? mon.pi : sk.piL;
    const decision = bloq ? 'La entrada ya está <b>bloqueada</b> sin que el líder haga nada: gana su beneficio de monopolio.' : (pidis > sk.piL ? 'A la líder le conviene <b>disuadir</b>: sobreproduce hasta $q^{lim}$ y gana más que acomodando.' : 'A la líder le conviene <b>acomodar</b> la entrada: disuadir es demasiado costoso.');
    const ES_SK = {
      nombre: 'Stackelberg',
      preguntas: [
        Q('La firma 1 elige su cantidad primero y la firma 2 la observa antes de elegir la suya. Resuelva por inducción hacia atrás.', [['$q_L$', sk.qL], ['$q_F$', sk.qF], ['$P$', sk.P]],
          p('<b>Paso 2 (seguidor).</b> Dado $q_L$ observado, resuelve como en Cournot:') +
          eq(R`q_F(q_L)=\frac{a-c_F-bq_L}{2b}`) +
          p('<b>Paso 1 (líder).</b> Anticipa esa reacción y la incorpora a su beneficio:') +
          eq(R`\max_{q_L}\ \Big(a-bq_L-bq_F(q_L)-c_L\Big)q_L=\Big(\tfrac{a+c_F}{2}-c_L-\tfrac b2q_L\Big)q_L`) +
          eq(R`\frac{a+c_F}{2}-c_L-bq_L=0\ \Rightarrow\ q_L=\frac{a-2c_L+c_F}{2b}=${L(sk.qL)}`) +
          eq(R`q_F=\frac{a-c_F-bq_L}{2b}=${L(sk.qF)},\qquad P=a-b(q_L+q_F)=${L(sk.P)}`)),
        Q('Calcule los beneficios, el excedente del consumidor, el excedente total y el peso muerto.', [['$\\pi_L$', sk.piL], ['$\\pi_F$', sk.piF], ['$EC$', Sk.CS], ['$W$', Sk.W], ['$PM$', Sk.PM]],
          eq(R`\pi_L=(P-c_L)q_L=${L(sk.piL)},\qquad \pi_F=(P-c_F)q_F=${L(sk.piF)}`) +
          eq(R`EC=\frac12bQ^2=${L(Sk.CS)},\qquad W=${L(Sk.W)},\qquad PM=${L(Sk.PM)}`)),
        Q('Compare con Cournot: calcule las diferencias en cantidades, precio y beneficios (Stackelberg menos Cournot). ¿Qué muestra el resultado?',
          [['$\\Delta q_L$', sk.qL - co.q[0]], ['$\\Delta q_F$', sk.qF - co.q[1]], ['$\\Delta P$', sk.P - co.P], ['$\\Delta\\pi_L$', sk.piL - co.pi[0]], ['$\\Delta\\pi_F$', sk.piF - co.pi[1]]],
          eq(R`\Delta q_L=${L(sk.qL)}-${L(co.q[0])},\quad \Delta q_F=${L(sk.qF)}-${L(co.q[1])},\quad \Delta P=${L(sk.P)}-${L(co.P)}`) +
          eq(R`\Delta\pi_L=${L(sk.piL)}-${L(co.pi[0])}=${L(sk.piL - co.pi[0])},\qquad \Delta\pi_F=${L(sk.piF)}-${L(co.pi[1])}=${L(sk.piF - co.pi[1])}`) +
          p('<b>Ventaja del primer movimiento:</b> el compromiso del líder es creíble, así que produce más; el seguidor responde con menos (sustitutos estratégicos). El líder gana y el seguidor pierde. El precio baja, así que el bienestar total es mayor que en Cournot.')),
        Q(`Suponga que el seguidor debe pagar un costo fijo de entrada $F=${F_ent}$. Calcule la cantidad límite $q^{lim}$ que disuade la entrada y compare los beneficios de disuadir y acomodar.`, [['$q^{lim}$', qlim], ['$\\pi_L$ disuadiendo', pidis], ['$\\pi_L$ sin disuadir', piAcc]],
          p('El entrante entra si su beneficio bruto cubre $F$. Como $\\pi_F=(P-c_F)q_F=b\\,q_F^2$, con $q_F=(a-c_F-bq_L)/2b$:') +
          eq(R`b\,q_F^2\le F\ \iff\ q_L\ge q^{lim}=\frac{a-c_F}{b}-2\sqrt{\frac Fb}=${L(qlim)}`) +
          p(`Cantidad de monopolio de la líder: $q^M=${L(qM)}$. Si $q^{lim}\\le q^M$ la entrada está bloqueada sin esfuerzo; si no, la líder debe sobreproducir hasta $q^{lim}$:`) +
          eq(R`q^{dis}=\max\{q^{lim},q^M\}=${L(qdis)},\qquad \pi_L^{dis}=(a-bq^{dis}-c_L)q^{dis}=${L(pidis)}`) +
          p(`Si el entrante entra, la líder gana $${L(sk.piL)}$ y el seguidor gana $\\pi_F-F=${L(sk.piF - F_ent)}$. ${decision}`))
      ]
    };

    // ==================== COLUSIÓN ====================
    const dev = (n, qm) => { const qd = (a - c1 - b * (n - 1) * qm) / (2 * b), Pd = a - b * (qd + (n - 1) * qm); return (Pd - c1) * qd; };
    const piD2 = dev(2, mon.q / 2), dl2 = (piD2 - mon.pi / 2) / (piD2 - M.cournot(a, b, [c1, c1]).pi[0]);
    const c3 = M.cournot(a, b, [c1, c1, c1]), piD3 = dev(3, mon.q / 3), dl3 = (piD3 - mon.pi / 3) / (piD3 - c3.pi[0]);
    const cc2 = M.cournot(a, b, [c1, c1]).pi[0];
    const ES_KO = {
      nombre: 'Colusión (cartel)',
      preguntas: [
        Q(`Las firmas coordinan para maximizar el beneficio conjunto. ¿Qué cantidad y precio fijan?${asim ? '' : ' ¿Cuánto gana cada una si se reparten por igual?'}`,
          asim ? [['$Q^M$', mon.q], ['$P^M$', mon.P], ['$\\Pi^M$', mon.pi]] : [['$Q^M$', mon.q], ['$P^M$', mon.P], ['$\\Pi^M$', mon.pi], ['$\\pi$ por firma', mon.pi / 2]],
          p(asim ? 'El cartel replica al monopolista y solo produce la firma de menor costo; la firma 2 necesita una transferencia para aceptar no producir.' : 'El cartel resuelve el problema del monopolista y reparte la producción por igual.') +
          eq(R`Q^M=\frac{a-c_1}{2b}=${L(mon.q)},\qquad P^M=${L(mon.P)},\qquad \Pi^M=${L(mon.pi)}${asim ? '' : R`\ \Rightarrow\ \pi=\frac{\Pi^M}{2}=` + L(mon.pi / 2)}`)),
        Q('Calcule el sobreprecio de la colusión respecto de competencia perfecta y respecto de Cournot, el cambio en el excedente del consumidor y el peso muerto.',
          [['Sobreprecio vs PC (%)', (mon.P - c1) / c1 * 100], ['Sobreprecio vs Cournot (%)', (mon.P - co.P) / co.P * 100], ['$\\Delta EC$ vs PC', Mo.CS - W(Qc)], ['$PM$', Mo.PM]],
          eq(R`\frac{P^M-c}{c}=\frac{${L(mon.P)}-${c1}}{${c1}}=${L((mon.P - c1) / c1 * 100, 1)}\%,\qquad \frac{P^M-P^{C}}{P^{C}}=${L((mon.P - co.P) / co.P * 100, 1)}\%`) +
          eq(R`\Delta EC=${L(Mo.CS)}-${L(W(Qc))}=${L(Mo.CS - W(Qc))},\qquad PM=${L(Mo.PM)}`) +
          p('Es el tipo de cálculo que sustenta la estimación del daño de un cartel (sobreprecio × cantidad) y las multas, comparando contra un precio contrafactual competitivo.'))
      ].concat(asim ? [
        Q('La firma 2 puede producir su cantidad de Cournot fuera del cartel. ¿Cuál es la transferencia mínima para que acepte no producir y cuánto queda como ganancia neta de la colusión?', [['$\\pi_2^{C}$ (valor fuera)', co.pi[1]], ['Ganancia neta de colusión', mon.pi - co.pi[0] - co.pi[1]]],
          eq(R`T_{\min}=\pi_2^{C}=${L(co.pi[1])}`) +
          eq(R`\Pi^M-\pi_1^C-\pi_2^C=${L(mon.pi)}-${L(co.pi[0])}-${L(co.pi[1])}=${L(mon.pi - co.pi[0] - co.pi[1])}`) +
          p('La colusión crea valor ($\\Pi^M>\\pi_1^C+\\pi_2^C$) y debe repartirse de modo que ambas firmas ganen más que en el equilibrio no cooperativo. Las transferencias entre competidores son evidencia clave de carteles.'))
      ] : [
        Q('Calcule el beneficio de desviarse unilateralmente cuando la rival mantiene la cuota de cartel.', [['$\\pi^D$', piD2], ['$\\pi^M$ por firma', mon.pi / 2], ['$\\pi^C$ (Cournot)', cc2]],
          p('La rival produce $q^M/2$ y la firma que se desvía responde óptimamente:') +
          eq(R`q^D=\frac{a-c-b\,q^M/2}{2b}=${L((a - c1 - b * mon.q / 2) / (2 * b))},\qquad \pi^D=${L(piD2)}`) +
          p(`Se cumple $\\pi^D=${f2(piD2)}>\\pi^M/2=${f2(mon.pi / 2)}>\\pi^C=${f2(cc2)}$: la desviación rinde más que cooperar, y cooperar más que competir. Es un dilema del prisionero.`)),
        Q('La colusión se sostiene con estrategia gatillo (castigo: volver a Cournot para siempre). Calcule el $\\delta^*$ mínimo. ¿Y si el castigo fuese Bertrand?', [['$\\delta^*$ (Cournot)', dl2], ['$\\delta^*$ (Bertrand)', 0.5]],
          eq(R`\frac{\pi^M}{1-\delta}\ge\pi^D+\frac{\delta\,\pi^C}{1-\delta}\iff\delta\ge\delta^*=\frac{\pi^D-\pi^M}{\pi^D-\pi^C}=${L(dl2, 3)}\quad(=9/17)`) +
          p('Con castigo Bertrand ($\\pi=0$ después) y desviación que captura todo el mercado ($\\pi^D=\\Pi^M$): $\\delta^*=1-1/n=1/2$. Mientras más duro el castigo, más fácil es sostener la colusión.')),
        Q('¿Qué pasa con el $\\delta^*$ si hay 3 firmas en el cartel (castigo Cournot)?', [['$\\delta^*_3$', dl3], ['$\\pi^D$ con 3', piD3]],
          eq(R`q^M_i=\frac{Q^M}{3},\quad \pi^D=${L(piD3)},\quad \pi^M_i=${L(mon.pi / 3)},\quad \pi^C_3=${L(c3.pi[0])}`) +
          eq(R`\delta^*_3=\frac{\pi^D-\pi^M_i}{\pi^D-\pi^C_3}=${L(dl3, 3)}\ >\ \delta^*_2=${L(dl2, 3)}`) +
          p('Con más firmas la colusión es más difícil: cada una recibe una porción menor del beneficio de cartel y la desviación es más atractiva. Por eso la concentración facilita la colusión.'))
      ])
    };

    // ==================== COMPARACIÓN ====================
    const comp = info(Qc, c1, 0);
    const fila = (nom, o, h) => `<tr><td>${nom}</td><td>${f2(o.Q)}</td><td>${f2(o.P)}</td><td>${f2(o.Pi)}</td><td>${f2(o.CS)}</td><td>${f2(o.W)}</td><td>${f2(o.PM)}</td><td>${h == null ? '—' : D.fmt(h, 0)}</td></tr>`;
    const tabla = `<table class="cmp"><thead><tr><th>Estructura</th><th>Q</th><th>P</th><th>Benef. industria</th><th>EC</th><th>W</th><th>Peso muerto</th><th>HHI</th></tr></thead><tbody>`
      + fila('Competencia perfecta', comp, null) + fila('Bertrand', Be, asim ? 10000 : 5000) + fila('Stackelberg', Sk, hhiSk) + fila('Cournot (2 firmas)', Co, co.hhi * 10000) + fila(`Cournot (${nF} firmas)`, CN, cN.hhi * 10000) + fila('Cartel / Monopolio', Mo, asim ? 10000 : 5000) + '</tbody></table>';
    const eps = P => P / (a - P);
    const filaL = (nom, P, Lv) => `<tr><td>${nom}</td><td>${f2(P)}</td><td>${D.fmt(Lv, 3)}</td><td>${D.fmt(eps(P), 2)}</td></tr>`;
    const tablaL = `<table class="cmp"><thead><tr><th>Estructura</th><th>P</th><th>Lerner</th><th>Elasticidad en el equilibrio</th></tr></thead><tbody>`
      + filaL('Competencia perfecta', c1, 0) + filaL('Bertrand', Be.P, asim ? lerner(Be.P, c1) : 0)
      + filaL('Stackelberg', sk.P, (sk.qL * (sk.P - c1) + sk.qF * (sk.P - c2)) / (Qs * sk.P)) + filaL('Cournot (2 firmas)', co.P, co.lernerW)
      + filaL(`Cournot (${nF} firmas)`, cN.P, cN.lernerW) + filaL('Monopolio', mon.P, lerner(mon.P, c1)) + '</tbody></table>';
    const ES_CM = {
      nombre: 'Comparación',
      preguntas: [
        Q('Ordene las estructuras según cantidad, precio, excedente del consumidor y peso muerto.', [],
          tabla +
          `<ul class="lec">
            <li><b>Cantidad:</b> competencia perfecta ${asim ? '&gt;' : '='} Bertrand &gt; Stackelberg &gt; Cournot (2 firmas) &gt; monopolio${asim ? '' : '. Con costos iguales Bertrand coincide con competencia perfecta'}. El precio y el peso muerto se ordenan al revés; el excedente del consumidor, igual que la cantidad.</li>
            <li><b>Cournot con más firmas</b> se acerca a competencia perfecta a medida que $n$ crece.</li>
          </ul>`),
        Q('Compare el poder de mercado en cada estructura: índice de Lerner y elasticidad.', [],
          tablaL + p('El poder de mercado, medido como $(P-c)/P$, sube a medida que baja la competencia. En Cournot y en monopolio, $L=HHI/\\varepsilon$; en el monopolio $HHI=1$ y $L=1/\\varepsilon$.')),
        Q('Preguntas conceptuales: ¿por qué Cournot y Bertrand dan resultados tan distintos? ¿Por qué Stackelberg mejora el bienestar? ¿Qué hace la autoridad con esto?', [],
          `<ul class="lec">
            <li><b>Cournot vs. Bertrand:</b> en Bertrand la variable estratégica es el precio y la rival responde cortando el precio, con lo cual la competencia es feroz; en Cournot las firmas ya comprometen una producción (como si tuvieran capacidad fija), la rival responde reduciendo producción y el precio ajusta. Kreps–Scheinkman muestra que Cournot es el resultado cuando las firmas eligen capacidad y luego precios.</li>
            <li><b>Stackelberg:</b> comprometerse primero hace creíble una producción alta; el seguidor se acomoda con menos. La cantidad total aumenta, el precio baja y el bienestar sube respecto de Cournot, a costa del seguidor.</li>
            <li><b>Colusión:</b> replica el monopolio; es la estructura más dañina. Su sostenibilidad depende de $\\delta$, del número de firmas y de qué tan rápido se detectan las desviaciones.</li>
            <li><b>Fusiones:</b> pasar de 2 a 1 es el caso extremo de efecto unilateral. El HHI es un filtro, no una conclusión: se complementa con elasticidades, capacidad de rivales y eficiencias.</li>
            <li><b>Política:</b> el objetivo es acercar la estructura a competencia perfecta o, cuando hay poder de mercado inevitable, regular el precio (precio máximo) o reducir las barreras de entrada.</li>
          </ul>`)
      ]
    };

    return { tabs: true, titulo: asim ? 'Un mismo mercado con costos asimétricos' : 'Un mismo mercado con costos iguales', enunciado,
      partes: [ES_CP, ES_MO, ES_CO, ES_CN, ES_BE, ES_SK, ES_KO, ES_CM] };
  }
})();
