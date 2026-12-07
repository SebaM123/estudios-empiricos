(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;

  DASH.addFamilia({
    id: 'discr', nombre: 'Monopolio y discriminación',
    casos: [
      { nombre: 'Demanda lineal', sel: { dem: 'lin' } },
      { nombre: 'Demanda de elasticidad constante', sel: { dem: 'elas' } }
    ],
    dims: [
      { id: 'dem', label: 'Demanda', opts: [['lin', 'Lineal'], ['elas', 'Elasticidad constante']] }
    ],
    gen(sel) { return sel.dem === 'lin' ? lineal() : elastica(); }
  });

  function lineal() {
    let A1, B1, A2, B2, c, A, B, pU;
    do {
      A1 = pick([50, 60, 80]); B1 = pick([1, 2]); A2 = pick([20, 30, 40]); B2 = pick([1, 2]); c = pick([5, 10]);
      A = A1 + A2; B = B1 + B2; pU = (A / B + c) / 2;
    } while (!(pU < A1 / B1 && pU < A2 / B2 && A2 / B2 > c + 5 && A1 / B1 > A2 / B2));
    const QU = (A - B * c) / 2, PiU = (A - B * c) ** 2 / (4 * B);
    const pk = [(A1 / B1 + c) / 2, (A2 / B2 + c) / 2];
    const qk = [A1 - B1 * pk[0], A2 - B2 * pk[1]];
    const pik = [(pk[0] - c) * qk[0], (pk[1] - c) * qk[1]];
    const Pi3 = pik[0] + pik[1];
    const Q3 = qk[0] + qk[1];
    const QPD = (A1 - B1 * c) + (A2 - B2 * c);
    const PiPD = (A1 - B1 * c) ** 2 / (2 * B1) + (A2 - B2 * c) ** 2 / (2 * B2);
    const CSu = (A1 - B1 * pU) ** 2 / (2 * B1) + (A2 - B2 * pU) ** 2 / (2 * B2);
    const CS3 = (A1 - B1 * pk[0]) ** 2 / (2 * B1) + (A2 - B2 * pk[1]) ** 2 / (2 * B2);
    const WU = CSu + PiU, W3 = CS3 + Pi3;
    const k = x => (x === 1 ? '' : x);
    const enunciado = p(`Un monopolista con costo marginal constante $c=${c}$ vende a dos grupos de consumidores con demandas $q_1=${A1}-${k(B1)}p_1$ y $q_2=${A2}-${k(B2)}p_2$. No hay costos fijos ni reventa entre grupos.`);

    const pa = {
      enun: 'Si el monopolista no puede distinguir grupos y fija un único precio, ¿cuál es el precio, la cantidad total y el beneficio?',
      resp: [['$p^U$', pU], ['$Q^U$', QU], ['$\\pi^U$', PiU]],
      sol:
        p(`Como ambos grupos compran al precio óptimo (el precio es menor que ${L(A1 / B1)} y que ${L(A2 / B2)}), la demanda agregada es $Q=A-Bp=${A}-${B}p$:`) +
        eq(R`\max_p\ (p-c)(A-Bp)\ \Rightarrow\ p^U=\frac{A/B+c}{2}=${L(pU)}`) +
        eq(R`Q^U=A-Bp^U=${L(QU)},\qquad \pi^U=(p^U-c)Q^U=${L(PiU)}`)
    };
    const pb = {
      enun: 'Si puede cobrar precios distintos a cada grupo (discriminación de tercer grado), calcule $p_1$, $p_2$ y el beneficio total.',
      resp: [['$p_1$', pk[0]], ['$p_2$', pk[1]], ['$\\pi^{3}$', Pi3]],
      sol:
        p('Cada mercado es un problema de monopolio separado:') +
        eq(R`\max_{p_k}\ (p_k-c)(A_k-B_kp_k)\ \Rightarrow\ p_k=\frac{A_k/B_k+c}{2}`) +
        eq(R`p_1=${L(pk[0])},\quad p_2=${L(pk[1])},\quad q_1=${L(qk[0])},\quad q_2=${L(qk[1])}`) +
        eq(R`\pi^3=(p_1-c)q_1+(p_2-c)q_2=${L(pik[0])}+${L(pik[1])}=${L(Pi3)}`) +
        p(`El grupo con mayor disposición máxima a pagar ($A_k/B_k$) paga más. Como puede discriminar, $\\pi^3\\ge\\pi^U$ (${L(Pi3)} vs ${L(PiU)}).`)
    };
    const pc = {
      enun: 'Si el monopolista pudiera discriminar perfectamente (primer grado), ¿cuánto produce en total y qué beneficio obtiene? ¿Cuánto es el excedente del consumidor?',
      resp: [['$Q^{PD}$', QPD], ['$\\pi^{PD}$', PiPD], ['$EC^{PD}$', 0]],
      sol:
        p('Con discriminación perfecta cada unidad se vende a la disposición a pagar, así que se produce hasta que $P=c$ en cada grupo y el monopolista captura todo el excedente:') +
        eq(R`q_k=A_k-B_kc\ \Rightarrow\ Q^{PD}=${L(QPD)},\qquad \pi^{PD}=\sum_k\frac{(A_k-B_kc)^2}{2B_k}=${L(PiPD)},\qquad EC^{PD}=0`)
    };
    const pd = {
      enun: 'Calcule el bienestar total ($EC+\\pi$) bajo precio único, bajo discriminación de tercer grado y bajo discriminación perfecta. ¿Cambia la cantidad total entre precio único y tercer grado?',
      resp: [['$W^U$', WU], ['$W^3$', W3], ['$W^{PD}$', PiPD]],
      sol:
        eq(R`W^U=EC^U+\pi^U=${L(CSu)}+${L(PiU)}=${L(WU)}`) +
        eq(R`W^3=EC^3+\pi^3=${L(CS3)}+${L(Pi3)}=${L(W3)}`) +
        eq(R`W^{PD}=${L(PiPD)}`) +
        p(`Con demanda lineal y ambos mercados atendidos, la cantidad total no cambia (${L(Q3)} vs ${L(QU)}), pero se reparte peor entre grupos: $W^3<W^U$. Por eso la discriminación de tercer grado con demanda lineal reduce el bienestar. Solo si abre mercados que antes no se atendían puede aumentarlo. La discriminación perfecta es eficiente (sin peso muerto) pero transfiere todo el excedente al monopolista.`)
    };
    return { titulo: 'Monopolio con dos grupos de consumidores (demanda lineal)', enunciado, partes: [pa, pb, pc, pd] };
  }

  function elastica() {
    const e1 = pick([1.5, 2]), e2 = pick([3, 4]), A1 = pick([1000, 2000]), A2 = pick([1000, 3000]), c = pick([5, 10]);
    const f = e => c * e / (e - 1);
    const p1 = f(e1), p2 = f(e2);
    const q1 = A1 * Math.pow(p1, -e1), q2 = A2 * Math.pow(p2, -e2);
    const pi1 = (p1 - c) * q1, pi2 = (p2 - c) * q2;
    const enunciado = p(`Un monopolista con costo marginal constante $c=${c}$ vende a dos mercados separados (sin reventa) con demandas de elasticidad constante: $q_1=${A1}\\,p_1^{-${L(e1)}}$ y $q_2=${A2}\\,p_2^{-${L(e2)}}$.`);
    const pa = {
      enun: 'Obtenga el precio óptimo en cada mercado.',
      resp: [['$p_1$', p1], ['$p_2$', p2]],
      sol:
        eq(R`\max_{p}\ (p-c)Ap^{-\varepsilon}\ \Rightarrow\ A p^{-\varepsilon}-\varepsilon (p-c)Ap^{-\varepsilon-1}=0\ \Rightarrow\ p=\frac{\varepsilon}{\varepsilon-1}\,c`) +
        eq(R`p_1=\frac{${L(e1)}}{${L(e1 - 1)}}\cdot${c}=${L(p1)},\qquad p_2=\frac{${L(e2)}}{${L(e2 - 1)}}\cdot${c}=${L(p2)}`) +
        p('Es la regla del margen inverso a la elasticidad: el mercado más inelástico paga el mayor precio. Exige $\\varepsilon>1$.')
    };
    const pb = {
      enun: 'Calcule el índice de Lerner en cada mercado y la razón de precios $p_1/p_2$.',
      resp: [['$L_1$', 1 / e1], ['$L_2$', 1 / e2], ['$p_1/p_2$', p1 / p2]],
      sol:
        eq(R`L_k=\frac{p_k-c}{p_k}=\frac1{\varepsilon_k}\ \Rightarrow\ L_1=${L(1 / e1, 3)},\quad L_2=${L(1 / e2, 3)}`) +
        eq(R`\frac{p_1}{p_2}=\frac{\varepsilon_1/(\varepsilon_1-1)}{\varepsilon_2/(\varepsilon_2-1)}=${L(p1 / p2, 3)}`)
    };
    const pc = {
      enun: 'Calcule las cantidades y el beneficio total del monopolista.',
      resp: [['$q_1$', q1], ['$q_2$', q2], ['$\\pi$ total', pi1 + pi2]],
      sol:
        eq(R`q_k=A_kp_k^{-\varepsilon_k}:\quad q_1=${L(q1)},\quad q_2=${L(q2)}`) +
        eq(R`\pi=(p_1-c)q_1+(p_2-c)q_2=${L(pi1)}+${L(pi2)}=${L(pi1 + pi2)}`) +
        p('Con precio único no habría fórmula cerrada simple: el precio óptimo sería un promedio ponderado de las elasticidades de los dos mercados.')
    };
    return { titulo: 'Discriminación de tercer grado con elasticidad constante', enunciado, partes: [pa, pb, pc] };
  }
})();
