(function () {
  const D = DASH, M = MODELS, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;

  DASH.addFamilia({
    id: 'bertrand', nombre: 'Bertrand',
    casos: [
      { nombre: 'Producto homogéneo, 2 firmas idénticas', sel: { prod: 'hom', costos: 'iguales', n: '2' } },
      { nombre: 'Producto homogéneo, 3 firmas idénticas', sel: { prod: 'hom', costos: 'iguales', n: '3' } },
      { nombre: 'Producto homogéneo, costos asimétricos', sel: { prod: 'hom', costos: 'asim', n: '2' } },
      { nombre: 'Producto diferenciado (demanda lineal)', sel: { prod: 'dif', costos: 'iguales', n: '2' } }
    ],
    dims: [
      { id: 'prod', label: 'Producto', opts: [['hom', 'Homogéneo'], ['dif', 'Diferenciado']] },
      { id: 'costos', label: 'Costos (homogéneo)', opts: [['iguales', 'Iguales'], ['asim', 'Asimétricos']] },
      { id: 'n', label: 'N° de firmas (hom. iguales)', opts: [['2', '2'], ['3', '3'], ['4', '4']] }
    ],
    gen(sel) {
      if (sel.prod === 'dif') return dif();
      return sel.costos === 'asim' ? homAsim() : homIguales(+sel.n);
    }
  });

  const Bt = B => (B === 1 ? '' : B);

  // ---------- Homogéneo, costos iguales ----------
  function homIguales(n) {
    const A = pick([100, 120]), B = pick([1, 2]), c = pick([10, 20]);
    const pM = (A / B + c) / 2, QM = (A - B * c) / 2, PiM = (A - B * c) ** 2 / (4 * B);
    const hhi0 = 10000 / n, hhi1 = 10000 / (n - 1), pNew = n - 1 >= 2 ? c : pM;
    const enunciado = p(`${n} firmas producen un bien homogéneo con costo marginal constante $c=${c}$, sin costos fijos ni restricciones de capacidad. La demanda de mercado es $Q(p)=${A}-${Bt(B)}p$. Las firmas fijan precios simultáneamente; los consumidores compran al precio más bajo y, en caso de empate, la demanda se reparte por igual.`);

    const pa = {
      enun: 'Encuentre el equilibrio de Nash en precios. Reporte el precio, el beneficio por firma y la cantidad vendida por cada una.',
      resp: [['$p^*$', c], ['$\\pi^*$ por firma', 0], ['$q^*$ por firma', (A - B * c) / n]],
      sol:
        p('Sea $p_{-i}$ el menor precio de las rivales. La demanda de la firma $i$ es discontinua:') +
        eq(R`D_i(p_i,p_{-i})=\begin{cases} Q(p_i) & p_i<p_{-i}\\ Q(p_i)/k & p_i=p_{-i}\ (k \text{ firmas empatadas})\\ 0 & p_i>p_{-i}\end{cases}`) +
        p('Si $p_{-i}>c$, a la firma $i$ le conviene bajar el precio una cantidad infinitesimal bajo $p_{-i}$ y quedarse con todo el mercado (mientras $p_{-i}$ no supere $p^M$). Si $p_{-i}=c$, bajar de $c$ da pérdidas y subir da demanda cero. Por lo tanto el único equilibrio es:') +
        eq(R`p^*=c=${c},\qquad \pi^*=0,\qquad q^*=\frac{Q(c)}{n}=\frac{${A - B * c}}{${n}}=${L((A - B * c) / n)}`) +
        p('Es la paradoja de Bertrand: con $n\\ge2$ firmas idénticas basta competir en precios para obtener el resultado competitivo.')
    };
    const pb = {
      enun: 'Suponga que las firmas coluden fijando el precio de monopolio y repartiéndose el mercado por igual. Calcule el precio, la cantidad total y el beneficio por firma.',
      resp: [['$p^M$', pM], ['$Q^M$', QM], ['$\\pi^M$ por firma', PiM / n]],
      sol:
        eq(R`\max_p\ (p-c)(A-Bp)\ \Rightarrow\ A-2Bp+Bc=0\ \Rightarrow\ p^M=\frac{A/B+c}{2}=${L(pM)}`) +
        eq(R`Q^M=A-Bp^M=${L(QM)},\qquad \Pi^M=(p^M-c)Q^M=${L(PiM)},\qquad \pi^M=\frac{\Pi^M}{${n}}=${L(PiM / n)}`)
    };
    const pc = {
      enun: 'La colusión se sostiene con estrategia gatillo (tras una desviación, $p=c$ para siempre). Calcule el beneficio de desviarse y el factor de descuento mínimo $\\delta^*$.',
      resp: [['$\\pi^D$', PiM], ['$\\pi^M$ por firma', PiM / n], ['$\\delta^*$', 1 - 1 / n]],
      sol:
        p('Desviarse es bajar el precio una cantidad infinitesimal bajo $p^M$: la firma captura todo el mercado en ese período, luego obtiene cero:') +
        eq(R`\pi^D=\Pi^M=${L(PiM)}\qquad (\text{y después } \pi^*=0)`) +
        eq(R`\frac{\pi^M}{1-\delta}\ge \pi^D\iff \frac{\Pi^M/n}{1-\delta}\ge\Pi^M\iff \delta\ge\delta^*=1-\frac{1}{n}=${L(1 - 1 / n, 3)}`) +
        p('Cuantas más firmas, más difícil es sostener la colusión: el beneficio de desviarse no cambia pero la parte que se pierde por colusión sí.')
    };
    const pd = {
      enun: `Dos de las ${n} firmas se fusionan. Calcule el HHI antes y después (en base 10.000) y el nuevo precio de equilibrio de Bertrand.`,
      resp: [['HHI antes', hhi0], ['HHI después', hhi1], ['Nuevo precio', pNew]],
      sol:
        eq(R`\text{HHI}_0=\frac{10000}{${n}}=${L(hhi0, 0)},\qquad \text{HHI}_1=\frac{10000}{${n - 1}}=${L(hhi1, 0)}`) +
        (n - 1 >= 2
          ? p(`Quedan ${n - 1} firmas con el mismo costo: el equilibrio de Bertrand sigue siendo $p=c=${c}$. El HHI sube pero el precio no cambia: ejemplo de que el HHI por sí solo puede ser mal indicador en mercados de Bertrand con productos homogéneos; la autoridad debe mirar si las firmas siguen siendo rivales efectivas.`)
          : p(`Queda una sola firma: monopolio con $p=p^M=${L(pM)}$. Efecto unilateral extremo.`))
    };
    return { titulo: `Bertrand homogéneo, ${n} firmas idénticas`, enunciado, partes: [pa, pb, pc, pd] };
  }

  // ---------- Homogéneo, costos asimétricos (2 firmas) ----------
  function homAsim() {
    const A = pick([100, 120, 150]), B = pick([1, 2]), c1 = pick([10, 20]), c2 = pick([30, 35, 40]);
    const pM = (A / B + c1) / 2;
    const eqp = (cc1, cc2) => { const pm = (A / B + cc1) / 2; return cc2 >= pm ? { p: pm, tipo: 'm', pm } : { p: cc2, tipo: 'l', pm }; };
    const e = eqp(c1, c2), Q = A - B * e.p, pi1 = (e.p - c1) * Q;
    const Wc = (A - B * c1) ** 2 / (2 * B), CS = (A - B * e.p) ** 2 / (2 * B), dwl = Wc - CS - pi1;
    const Dlt = 5, e2 = eqp(c1 - Dlt, c2), Q2 = A - B * e2.p, pi1n = (e2.p - c1 + Dlt) * Q2;
    const PiM = (A - B * c1) ** 2 / (4 * B);
    const enunciado = p(`Dos firmas producen un bien homogéneo. La firma 1 tiene costo marginal $c_1=${c1}$ y la firma 2 tiene $c_2=${c2}$, ambos constantes. La demanda de mercado es $Q(p)=${A}-${Bt(B)}p$. Compiten en precios, simultáneamente. Si hay empate, el consumidor compra a la firma de menor costo.`);
    const pa = {
      enun: 'Encuentre el equilibrio: precio, cantidad total y beneficio de la firma 1.',
      resp: [['$p^*$', e.p], ['$Q^*$', Q], ['$\\pi_1^*$', pi1]],
      sol:
        p(`La firma 2 nunca fijará un precio bajo $c_2=${c2}$. Entonces la firma 1 puede fijar cualquier precio hasta $c_2$ (apenas bajo $c_2$) y vender todo el mercado. El precio de monopolio de la firma 1 es:`) +
        eq(R`p^M(c_1)=\frac{A/B+c_1}{2}=${L(pM)}`) +
        (e.tipo === 'l'
          ? p(`Como $c_2=${c2}<p^M=${L(pM)}$, la firma 1 fija el precio límite $p^*=c_2$ (menos un infinitésimo) y la firma 2 no vende:`)
          : p(`Como $c_2=${c2}\\ge p^M=${L(pM)}$, la rival no disciplina y la firma 1 fija su precio de monopolio:`)) +
        eq(R`p^*=${L(e.p)},\qquad Q^*=A-Bp^*=${L(Q)},\qquad \pi_1^*=(p^*-c_1)Q^*=${L(pi1)}`)
    };
    const pb = {
      enun: `¿Cuál es el menor valor de $c_2$ para el cual la firma 2 deja de restringir a la firma 1 (el precio es el de monopolio)? ¿Cuánto es el beneficio de monopolio de la firma 1?`,
      resp: [['$\\bar c_2$', pM], ['$\\Pi^M(c_1)$', PiM]],
      sol:
        p('La restricción de la firma 2 desaparece cuando su costo supera el precio de monopolio de la firma 1:') +
        eq(R`\bar c_2=p^M(c_1)=${L(pM)},\qquad \Pi^M(c_1)=\frac{(A-Bc_1)^2}{4B}=${L(PiM)}`) +
        p('Intuición: ventajas de costo grandes sobre la rival dan poder de mercado aunque haya dos firmas.')
    };
    const pc = {
      enun: `La firma 1 reduce su costo marginal en $${Dlt}$ (a $c_1=${c1 - Dlt}$). Calcule el nuevo precio y el nuevo beneficio de la firma 1.`,
      resp: [['Nuevo $p^*$', e2.p], ['Nuevo $\\pi_1^*$', pi1n]],
      sol:
        p(`El nuevo precio de monopolio de la firma 1 es $(A/B+${c1 - Dlt})/2=${L(e2.pm)}$.`) +
        (e2.tipo === 'l'
          ? p(`Sigue siendo mayor que $c_2=${c2}$, así que el precio no cambia: $p^*=${L(e2.p)}$. La reducción de costo la captura la firma 1 como mayor margen.`)
          : p(`Ahora $c_2\\ge p^M$: el precio es el de monopolio y la rebaja de costo se traspasa parcialmente al precio.`)) +
        eq(R`\pi_1^*=(p^*-c_1')\,Q(p^*)=(${L(e2.p)}-${c1 - Dlt})\cdot${L(Q2)}=${L(pi1n)}`)
    };
    const pd = {
      enun: 'Calcule el excedente del consumidor, el beneficio de la firma 1 y la pérdida de eficiencia (peso muerto) respecto del óptimo social (precio igual al menor costo).',
      resp: [['$EC$', CS], ['$\\pi_1$', pi1], ['$PM$ (peso muerto)', dwl]],
      sol:
        eq(R`EC=\frac{(A-Bp^*)^2}{2B}=${L(CS)},\qquad W^{o}=\frac{(A-Bc_1)^2}{2B}=${L(Wc)}`) +
        eq(R`PM=W^{o}-EC-\pi_1=${L(Wc)}-${L(CS)}-${L(pi1)}=${L(dwl)}`) +
        p('El peso muerto proviene de las unidades que no se consumen porque el precio excede el costo marginal eficiente $c_1$.')
    };
    return { titulo: 'Bertrand homogéneo con costos asimétricos', enunciado, partes: [pa, pb, pc, pd] };
  }

  // ---------- Diferenciado, lineal ----------
  function dif() {
    let al, be, ga, c, r, pd_, qd_, pid, delta;
    do {
      al = pick([20, 30, 40]); be = pick([3, 4]); ga = pick([1, 2]); c = pick([2, 4]);
      r = M.bertrandDif(al, be, ga, c);
      pd_ = (al + be * c + ga * r.pC) / (2 * be); qd_ = al - be * pd_ + ga * r.pC; pid = (pd_ - c) * qd_;
    } while (!(r.piC > r.pi && pid > r.piC));
    delta = (pid - r.piC) / (pid - r.pi);
    const enunciado = p(`Dos firmas venden productos diferenciados y fijan precios simultáneamente. Las demandas son $q_i=${al}-${be}p_i+${ga === 1 ? '' : ga}p_j$ para $i\\neq j$, y el costo marginal es constante e igual a $c=${c}$ para ambas. Los productos son sustitutos: $\\beta>\\gamma>0$.`);
    const pa = {
      enun: 'Plantee el problema de la firma $i$, obtenga la mejor respuesta y el equilibrio de Nash simétrico. Reporte $p^*$, $q^*$ y $\\pi^*$.',
      resp: [['$p^*$', r.p], ['$q^*$', r.q], ['$\\pi^*$', r.pi]],
      sol:
        eq(R`\max_{p_i}\ \pi_i=(p_i-c)(\alpha-\beta p_i+\gamma p_j)=(p_i-${c})(${al}-${be}p_i+${ga}p_j)`) +
        p('Condición de primer orden (la CSO es $-2\\beta<0$):') +
        eq(R`\frac{\partial\pi_i}{\partial p_i}=\alpha-2\beta p_i+\gamma p_j+\beta c=0\ \Rightarrow\ p_i=\frac{\alpha+\beta c+\gamma p_j}{2\beta}`) +
        p('Los precios son complementos estratégicos (pendiente positiva). En el equilibrio simétrico $p_i=p_j=p^*$:') +
        eq(R`p^*=\frac{\alpha+\beta c}{2\beta-\gamma}=\frac{${al}+${be * c}}{${2 * be - ga}}=${L(r.p)}`) +
        eq(R`q^*=\alpha-(\beta-\gamma)p^*=${L(r.q)},\qquad \pi^*=(p^*-c)q^*=${L(r.pi)}`) +
        p('A diferencia del caso homogéneo, $p^*>c$ y los beneficios son positivos: la diferenciación da poder de mercado a cada firma.')
    };
    const pb = {
      enun: 'Si las firmas coludieran fijando un precio común que maximiza el beneficio conjunto, ¿cuál sería ese precio, la cantidad por firma y el beneficio por firma?',
      resp: [['$p^C$', r.pC], ['$q^C$', r.qC], ['$\\pi^C$ por firma', r.piC]],
      sol:
        p('Con precio común $p$, cada firma vende $q=\\alpha-(\\beta-\\gamma)p$:') +
        eq(R`\max_p\ (p-c)\big(\alpha-(\beta-\gamma)p\big)\ \Rightarrow\ p^C=\frac{\alpha+(\beta-\gamma)c}{2(\beta-\gamma)}=${L(r.pC)}`) +
        eq(R`q^C=${L(r.qC)},\qquad \pi^C=(p^C-c)q^C=${L(r.piC)}`) +
        p(`Compare: $p^C=${L(r.pC)}>p^*=${L(r.p)}$ y $\\pi^C=${L(r.piC)}>\\pi^*=${L(r.pi)}$. Cada firma ignora en Nash que su rebaja de precio le quita demanda a la rival (externalidad).`)
    };
    const pc = {
      enun: 'La colusión se sostiene con estrategia gatillo (castigo: Nash para siempre). Calcule el beneficio de desviarse unilateralmente del precio colusivo y el $\\delta^*$ mínimo.',
      resp: [['$p^D$ (precio del desvío)', pd_], ['$\\pi^D$', pid], ['$\\delta^*$', delta]],
      sol:
        p('Si la rival mantiene $p^C$, la firma que se desvía usa su mejor respuesta:') +
        eq(R`p^D=\frac{\alpha+\beta c+\gamma p^C}{2\beta}=${L(pd_)},\quad q^D=\alpha-\beta p^D+\gamma p^C=${L(qd_)},\quad \pi^D=(p^D-c)q^D=${L(pid)}`) +
        eq(R`\delta\ge\delta^*=\frac{\pi^D-\pi^C}{\pi^D-\pi^*}=\frac{${L(pid)}-${L(r.piC)}}{${L(pid)}-${L(r.pi)}}=${L(delta, 3)}`) +
        p('Mientras más sustitutos son los productos ($\\gamma$ cercano a $\\beta$), más grande es la tentación de desviarse y mayor el $\\delta^*$.')
    };
    const pdd = {
      enun: 'Las dos firmas se fusionan y la firma resultante fija ambos precios. Calcule el precio y el beneficio conjunto después de la fusión y compárelo con el beneficio conjunto antes.',
      resp: [['Precio después', r.pC], ['$\\Pi$ conjunto después', 2 * r.piC], ['$2\\pi^*$ antes', 2 * r.pi]],
      sol:
        p('La firma fusionada internaliza la externalidad entre ambos productos y maximiza el beneficio conjunto; por simetría fija el mismo precio en ambos, igual al precio colusivo:') +
        eq(R`p'=p^C=${L(r.pC)},\qquad \Pi'=2\pi^C=${L(2 * r.piC)}\ >\ 2\pi^*=${L(2 * r.pi)}`) +
        p(`Aumento de precio de ${L((r.pC / r.p - 1) * 100, 1)}% (efecto unilateral). La presión al alza depende de la razón de desvío, que aquí es $\\gamma/\\beta$ aproximadamente: a más sustituibilidad, más sube el precio. Esta es la base del UPP y de la simulación de fusiones.`)
    };
    return { titulo: 'Bertrand con productos diferenciados (demanda lineal)', enunciado, partes: [pa, pb, pc, pdd] };
  }
})();
