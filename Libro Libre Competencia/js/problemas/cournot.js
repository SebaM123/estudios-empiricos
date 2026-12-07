(function () {
  const D = DASH, M = MODELS, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;

  DASH.addFamilia({
    id: 'cournot', nombre: 'Cournot',
    casos: [
      { nombre: 'Costos iguales, 2 firmas', sel: { costos: 'iguales', n: '2' } },
      { nombre: 'Costos iguales, 3 firmas', sel: { costos: 'iguales', n: '3' } },
      { nombre: 'Costos iguales, 4 firmas', sel: { costos: 'iguales', n: '4' } },
      { nombre: 'Costos asimétricos, 2 firmas', sel: { costos: 'asim', n: '2' } }
    ],
    dims: [
      { id: 'costos', label: 'Costos', opts: [['iguales', 'Iguales'], ['asim', 'Asimétricos (2 firmas)']] },
      { id: 'n', label: 'N° de firmas', opts: [['2', '2'], ['3', '3'], ['4', '4']] }
    ],
    gen(sel) {
      return sel.costos === 'asim' ? asim() : sim(+sel.n);
    }
  });

  // ---------- Costos iguales, n firmas ----------
  function sim(n) {
    const a = pick([60, 80, 100, 120]), b = pick([1, 2]), c = pick([10, 20, 30]);
    const r = M.cournot(a, b, Array(n).fill(c)), q = r.q[0], P = r.P, pi = r.pi[0];
    const mo = M.monopolio(a, b, c);
    const qm = mo.q / n, qd = (a - c - b * (n - 1) * qm) / (2 * b);
    const Pd = a - b * (qd + (n - 1) * qm), pid = (Pd - c) * qd, piC = mo.pi / n;
    const delta = (pid - piC) / (pid - pi);
    const n2 = n - 1, q2 = (a - c) / ((n2 + 1) * b), P2 = a - b * n2 * q2, pi2 = (P2 - c) * q2;
    const bb = b === 1 ? '' : b;

    const enunciado = p(`${n} firmas idénticas producen un bien homogéneo con costo marginal constante $c=${c}$ y sin costos fijos. La demanda inversa es $P(Q)=${a}-${bb}Q$, con $Q=\\sum_i q_i$. Las firmas compiten en cantidades, simultáneamente.`);

    const pa = {
      enun: `Plantee el problema de la firma $i$, derive su mejor respuesta y encuentre el equilibrio de Nash. Reporte la cantidad por firma, el precio y el beneficio por firma.`,
      resp: [['$q^*$ por firma', q], ['$P^*$', P], ['$\\pi^*$ por firma', pi]],
      sol:
        p('Cada firma toma como dado $Q_{-i}=\\sum_{j\\neq i}q_j$ y maximiza su beneficio:') +
        eq(R`\max_{q_i}\ \pi_i=\big(a-b(q_i+Q_{-i})-c\big)q_i=\big(${a}-${b}(q_i+Q_{-i})-${c}\big)q_i`) +
        p('Condición de primer orden:') + eq(R`\frac{\partial \pi_i}{\partial q_i}=a-c-bQ_{-i}-2bq_i=0`) +
        p('La condición de segundo orden es $-2b<0$, así que el óptimo es máximo. Mejor respuesta:') +
        eq(R`q_i=\frac{a-c-bQ_{-i}}{2b}`) +
        p(`Las firmas son idénticas, así que en equilibrio $q_i=q^*$ y $Q_{-i}=${n - 1 === 1 ? '' : n - 1}q^*$:`) +
        eq(R`q^*=\frac{a-c-b(n-1)q^*}{2b}\ \Rightarrow\ q^*=\frac{a-c}{(n+1)b}=\frac{${a - c}}{${(n + 1) * b}}=${L(q)}`) +
        eq(R`Q^*=nq^*=${L(r.Q)},\qquad P^*=a-bQ^*=${L(P)},\qquad \pi^*=(P^*-c)q^*=${L(pi)}`)
    };

    const pb = {
      enun: `Suponga ahora que las firmas se coluden y fijan la cantidad total que maximiza el beneficio conjunto. Calcule la cantidad total, el precio y el beneficio por firma si reparten por igual.`,
      resp: [['$Q^M$', mo.q], ['$P^M$', mo.P], ['$\\pi^M$ por firma', mo.pi / n]],
      sol:
        p('El cartel se comporta como un monopolista con costo marginal $c$:') +
        eq(R`\max_Q\ (a-bQ-c)Q\ \Rightarrow\ a-c-2bQ=0\ \Rightarrow\ Q^M=\frac{a-c}{2b}=${L(mo.q)}`) +
        eq(R`P^M=a-bQ^M=${L(mo.P)},\qquad \Pi^M=(P^M-c)Q^M=${L(mo.pi)}\ \Rightarrow\ \pi^M=\frac{\Pi^M}{${n}}=${L(mo.pi / n)}`) +
        p(`Compare: $Q^M<Q^*$ y $P^M>P^*$. La colusión restringe la producción y sube el precio.`)
    };

    const pc = {
      enun: `La colusión se sostiene con una estrategia gatillo (tras una desviación, Cournot para siempre). Calcule el beneficio de desviarse unilateralmente y el factor de descuento mínimo $\\delta^*$ para sostener la colusión.`,
      resp: [['$\\pi^{D}$ (desvío)', pid], ['$\\pi^{M}$ por firma', piC], ['$\\delta^*$', delta]],
      sol:
        p('Cada firma produce $q^M/n$ en colusión. Si una se desvía, se mejor-responde a las demás, que producen $(n-1)q^M/n$:') +
        eq(R`q^D=\frac{a-c-b(n-1)q^M/n}{2b}=${L(qd)},\qquad P^D=${L(Pd)},\qquad \pi^D=(P^D-c)q^D=${L(pid)}`) +
        p(`Colusión por siempre vale $\\pi^M/(1-\\delta)$; desviarse vale $\\pi^D+\\delta\\,\\pi^*/(1-\\delta)$. La colusión es sostenible si:`) +
        eq(R`\frac{\pi^M}{1-\delta}\ge \pi^D+\frac{\delta\,\pi^*}{1-\delta}\iff \delta\ge\delta^*=\frac{\pi^D-\pi^M}{\pi^D-\pi^*}=\frac{${L(pid)}-${L(piC)}}{${L(pid)}-${L(pi)}}=${L(delta, 3)}`) +
        (n === 2 ? p('Para $n=2$ con costos iguales y demanda lineal, el resultado teórico es $\\delta^*=9/17\\approx0{,}529$.') : p('Con más firmas $\\delta^*$ sube: la colusión se vuelve más difícil de sostener.'))
    };

    const pd = {
      enun: `Dos de las ${n} firmas se fusionan (sin sinergias: el costo marginal sigue siendo $c$). Calcule el nuevo precio, el beneficio de la firma fusionada y compárelo con la suma de los beneficios que obtenían antes. ¿Es rentable la fusión?`,
      resp: [['Nuevo $P$', P2], ['$\\pi$ de la firma fusionada', pi2], ['$\\pi_1+\\pi_2$ antes', 2 * pi]],
      sol:
        p(`Tras la fusión quedan $n'=${n2}$ firmas, cada una con $c$. Se aplica la misma fórmula con $n'$:`) +
        eq(R`q'=\frac{a-c}{(n'+1)b}=${L(q2)},\qquad P'=a-bn'q'=${L(P2)},\qquad \pi'=(P'-c)q'=${L(pi2)}`) +
        p(`Antes de fusionarse las dos firmas ganaban $2\\pi^*=${L(2 * pi)}$. La fusión ${pi2 > 2 * pi ? 'es rentable' : 'no es rentable'}: ${pi2 > 2 * pi ? 'el aumento de precio compensa la pérdida de participación.' : 'las firmas externas expanden producción y le quitan mercado (paradoja de las fusiones de Salant–Switzer–Reynolds).'}`) +
        p(`El precio sube de ${L(P)} a ${L(P2)} (efecto unilateral sobre los consumidores) y el HHI pasa de ${L(10000 / n, 0)} a ${L(10000 / n2, 0)}.`)
    };
    return { titulo: `Cournot con ${n} firmas idénticas`, enunciado, partes: [pa, pb, pc, pd] };
  }

  // ---------- Duopolio con costos asimétricos ----------
  function asim() {
    const a = pick([90, 100, 120]), b = pick([1, 2]), c1 = pick([10, 15, 20]), c2 = pick([25, 30, 35]);
    const r = M.cournot(a, b, [c1, c2]), mo = M.monopolio(a, b, c1);
    const bb = b === 1 ? '' : b;
    const enunciado = p(`Dos firmas producen un bien homogéneo con costos marginales constantes distintos: $c_1=${c1}$ y $c_2=${c2}$. La demanda inversa es $P(Q)=${a}-${bb}Q$. Compiten en cantidades, simultáneamente.`);
    const [q1, q2] = r.q;
    const pa = {
      enun: 'Obtenga las mejores respuestas y el equilibrio de Nash. Reporte las cantidades y el precio.',
      resp: [['$q_1^*$', q1], ['$q_2^*$', q2], ['$P^*$', r.P]],
      sol:
        p('Cada firma resuelve:') + eq(R`\max_{q_i}\ (a-b(q_i+q_j)-c_i)\,q_i\ \Rightarrow\ a-c_i-bq_j-2bq_i=0`) +
        eq(R`q_1=\frac{a-c_1-bq_2}{2b},\qquad q_2=\frac{a-c_2-bq_1}{2b}`) +
        p('Se resuelve el sistema de dos ecuaciones:') +
        eq(R`q_1^*=\frac{a-2c_1+c_2}{3b}=${L(q1)},\qquad q_2^*=\frac{a-2c_2+c_1}{3b}=${L(q2)}`) +
        eq(R`P^*=a-b(q_1^*+q_2^*)=${L(r.P)}`) +
        p(`Ambas cantidades son positivas, luego el equilibrio es interior. La firma más eficiente produce más.`)
    };
    const pb = {
      enun: 'Si las firmas formaran un cartel que maximiza el beneficio conjunto, ¿quién produce? Calcule $Q^M$, $P^M$ y el beneficio total.',
      resp: [['$Q^M$', mo.q], ['$P^M$', mo.P], ['$\\Pi^M$', mo.pi]],
      sol:
        p('Como los costos son constantes, al cartel le conviene producir solo con la firma de menor costo ($c_1$):') +
        eq(R`\max_Q\ (a-bQ-c_1)Q\ \Rightarrow\ Q^M=\frac{a-c_1}{2b}=${L(mo.q)},\quad P^M=${L(mo.P)},\quad \Pi^M=${L(mo.pi)}`) +
        p(`Esto exige compensaciones (side payments) para que la firma 2 acepte quedar fuera; sin ellas la colusión es difícil de sostener.`)
    };
    const pc = {
      enun: 'Calcule el HHI y el índice de Lerner ponderado por participaciones. Verifique que $\\bar L=\\text{HHI}/\\varepsilon$.',
      resp: [['HHI (0–10.000)', r.hhi * 10000], ['$\\bar L=\\sum_i s_i\\frac{P-c_i}{P}$', r.lernerW], ['$\\varepsilon=\\frac{P}{bQ}$', r.eps]],
      sol:
        p(`Participaciones: $s_1=${L(r.share[0], 3)}$, $s_2=${L(r.share[1], 3)}$.`) +
        eq(R`\text{HHI}=10000\,(s_1^2+s_2^2)=${L(r.hhi * 10000, 0)}`) +
        eq(R`\bar L=s_1\frac{P^*-c_1}{P^*}+s_2\frac{P^*-c_2}{P^*}=${L(r.lernerW, 3)},\qquad \varepsilon=\frac{P^*}{bQ^*}=${L(r.eps, 3)},\qquad \frac{\text{HHI}/10000}{\varepsilon}=${L(r.hhi / r.eps, 3)}`) +
        p('De la CPO de cada firma, $(P-c_i)/P=s_i/\\varepsilon$. Ponderando por $s_i$ se obtiene $\\bar L=\\text{HHI}/\\varepsilon$: la base del uso del HHI en fusiones.')
    };
    const pd = {
      enun: `Las dos firmas se fusionan y la firma resultante puede usar la planta eficiente. Calcule el nuevo precio, el beneficio de la firma fusionada y compárelo con $\\pi_1+\\pi_2$ antes de la fusión.`,
      resp: [['Nuevo $P$', mo.P], ['$\\pi$ fusionada', mo.pi], ['$\\pi_1+\\pi_2$ antes', r.pi[0] + r.pi[1]]],
      sol:
        p(`La fusión crea un monopolio con costo marginal $c_1$ (el menor):`) +
        eq(R`P'=${L(mo.P)},\qquad \pi'=${L(mo.pi)}\quad\text{vs.}\quad \pi_1^*+\pi_2^*=${L(r.pi[0])}+${L(r.pi[1])}=${L(r.pi[0] + r.pi[1])}`) +
        p(`El precio sube de ${L(r.P)} a ${L(mo.P)} y el beneficio crece. Si hay eficiencias esas deben compensar el efecto en precios para que la autoridad apruebe (estándar de bienestar del consumidor).`)
    };
    return { titulo: 'Cournot con costos asimétricos', enunciado, partes: [pa, pb, pc, pd] };
  }
})();
