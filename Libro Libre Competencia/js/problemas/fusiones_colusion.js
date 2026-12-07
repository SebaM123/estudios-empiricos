// Fusiones (concentración, efectos unilaterales, eficiencias, mercado relevante) y colusión (juegos repetidos, castigos, multas).
(function () {
  const D = DASH, M = MODELS, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'fusiones', nombre: 'Fusiones y colusión',
    casos: [
      { nombre: 'Control de fusiones en un mercado de Cournot', sel: { t: 'fus' } },
      { nombre: 'Colusión: juegos repetidos, castigos y multas', sel: { t: 'col' } }
    ],
    gen(sel) { return sel.t === 'fus' ? fusion() : colusion(); }
  });

  // =============== FUSIONES ===============
  function fusion() {
    const a = pick([100, 110]), b = pick([1, 2]), c = pick([30, 40]), n = pick([3, 4, 5]);
    const n2 = n - 1, A = a - c, W = x => 0.5 * b * x * x;
    const pre = M.cournot(a, b, Array(n).fill(c)), post = M.cournot(a, b, Array(n2).fill(c));
    const hhi0 = 10000 / n, shares = [1 / n, 1 / n], hhiPost = 10000 * ((2 / n) ** 2 + (n - 2) / (n * n)), dH = hhiPost - hhi0;
    const piPre = pre.pi[0], piPost = post.pi[0];
    const cm = c - A / (n + 1), redPct = (A / (n + 1)) / c * 100, viable = cm >= 0;
    // mercado relevante (pérdida crítica)
    const m = pick([0.3, 0.4, 0.5]), s = 0.05, eps = pick([1.5, 2, 3, 4]);
    const CL = s / (s + m), AL = eps * s;
    const bb = b === 1 ? '' : b;

    const enunciado = p(`En un mercado homogéneo con demanda inversa $P=${a}-${bb}Q$ operan $n=${n}$ firmas idénticas con costo marginal $c=${c}$ que compiten en cantidades (Cournot). Dos de ellas notifican una fusión sin sinergias. Elija una pregunta típica del control de fusiones.`);
    const ES_HHI = {
      nombre: 'Concentración (HHI)',
      preguntas: [
        Q('Calcule el HHI antes y después de la fusión y el cambio $\\Delta HHI$.', [['HHI antes', hhi0], ['HHI después', hhiPost], ['$\\Delta HHI$', dH]],
          eq(R`HHI_0=n\Big(\frac{100}{n}\Big)^2=\frac{10000}{n}=${L(hhi0, 0)}`) +
          eq(R`HHI_1=\Big(\frac{200}{n}\Big)^2+(n-2)\Big(\frac{100}{n}\Big)^2=${L(hhiPost, 0)}`) +
          eq(R`\Delta HHI=2\,s_1s_2\cdot10000=2\Big(\frac{100}{n}\Big)^2=${L(dH, 0)}`) +
          p('El cambio en el HHI por una fusión es siempre $2s_1s_2$ (en puntos). Las guías de fusiones de la FNE y de otras agencias usan umbrales de HHI posterior y de $\\Delta HHI$ para identificar operaciones que merecen un análisis más profundo; verifica en la guía vigente de la FNE los valores exactos antes de citarlos en un examen.')),
        Q('Relacione el HHI con el poder de mercado: calcule el índice de Lerner antes y después, y la elasticidad.', [['$L$ antes', pre.lernerW], ['$L$ después', post.lernerW], ['$\\varepsilon$ antes', pre.eps]],
          eq(R`L=\frac{HHI/10000}{\varepsilon}\ \Rightarrow\ L_0=\frac{${L(hhi0 / 10000, 3)}}{${L(pre.eps, 3)}}=${L(pre.lernerW, 3)},\qquad L_1=${L(post.lernerW, 3)}`) +
          p('La relación $L=HHI/\\varepsilon$ conecta concentración con margen precio–costo. Sirve de justificación teórica para los umbrales, pero supone competencia a la Cournot y costos iguales.'))
      ]
    };
    const ES_UNI = {
      nombre: 'Efecto unilateral',
      preguntas: [
        Q('Calcule el equilibrio de Cournot antes y después de la fusión (la firma fusionada es una sola firma con costo $c$). ¿Cuánto sube el precio?', [['$P$ antes', pre.P], ['$P$ después', post.P], ['$\\Delta P$ (%)', (post.P / pre.P - 1) * 100]],
          eq(R`P_n=\frac{a+nc}{n+1}:\qquad P_{${n}}=${L(pre.P)},\qquad P_{${n2}}=${L(post.P)}`) +
          eq(R`\frac{\Delta P}{P}=${L((post.P / pre.P - 1) * 100, 1)}\%`) +
          p('La fusión reduce el número de rivales independientes, la producción total cae y el precio sube sin que haya colusión: es un <b>efecto unilateral</b>.')),
        Q('¿Es rentable la fusión para las firmas que participan? Calcule el beneficio de la firma fusionada y compárelo con la suma de los beneficios previos.', [['$\\pi$ fusionada', piPost], ['$2\\pi_0$', 2 * piPre], ['Ganancia neta', piPost - 2 * piPre]],
          eq(R`\pi(n)=\frac{(a-c)^2}{b(n+1)^2}:\qquad \pi_1=\pi(${n2})=${L(piPost)},\qquad 2\pi_0=2\pi(${n})=${L(2 * piPre)}`) +
          p(piPost > 2 * piPre ? 'Es rentable.' : 'No es rentable (<b>paradoja de las fusiones</b>, Salant–Switzer–Reynolds): las firmas externas aumentan su producción en respuesta al alza de precio y le quitan mercado a la fusionada. Con demanda lineal y Cournot, una fusión sin sinergias solo es rentable si involucra una gran fracción de la industria (más del 80 %).') +
          p(`Los beneficios de las firmas externas sí suben: de ${f2(piPre)} a ${f2(piPost)}. Lo interesante: la fusión beneficia más a los rivales que a quienes se fusionan.`)),
        Q('Calcule el cambio en el excedente del consumidor y en el bienestar total.', [['$\\Delta EC$', W(post.Q) - W(pre.Q)], ['$\\Delta W$', W(post.Q) + post.PS - W(pre.Q) - pre.PS]],
          eq(R`\Delta EC=\frac12b(Q_1^2-Q_0^2)=${L(W(post.Q) - W(pre.Q))}`) +
          eq(R`\Delta W=\Delta EC+\Delta\Pi=${L(W(post.Q) + post.PS - W(pre.Q) - pre.PS)}`) +
          p('Aunque la fusión no sea rentable para los partícipes, el bienestar cae: el consumidor pierde más de lo que ganan las firmas. Por eso el estándar de bienestar del consumidor es más exigente que el de bienestar total.'))
      ]
    };
    const ES_EF = {
      nombre: 'Eficiencias requeridas',
      preguntas: [
        Q('¿Qué reducción de costo marginal debe lograr la firma fusionada para que el precio no suba? ¿Es factible?', [['$c_m$ requerido', cm], ['Reducción (%)', redPct]],
          p(`Tras la fusión hay $${n2}$ firmas: una con costo $c_m$ y ${n2 - 1} con costo $c$. El precio no sube si la cantidad total no cambia, $Q=Q_0=\\frac{n(a-c)}{(n+1)b}$:`) +
          eq(R`Q=\frac{n'a-c_m-(n'-1)c}{(n'+1)b}=Q_0\ \Rightarrow\ c_m=c-\frac{a-c}{n+1}=${L(c)}-\frac{${L(A)}}{${n + 1}}=${L(cm)}`) +
          p(`Se necesita una reducción de ${f2(A / (n + 1))} por unidad (${f2(redPct)} %). ${viable ? 'Es factible solo si los ahorros están verificados, son específicos de la fusión y se traspasan al consumidor.' : 'No es factible: exigiría un costo negativo.'}`) +
          p('Las eficiencias son una defensa difícil: deben ser inherentes a la fusión (no alcanzables por otra vía), verificables y suficientes para compensar el daño al consumidor.'))
      ]
    };
    const ES_MR = {
      nombre: 'Mercado relevante (pérdida crítica)',
      preguntas: [
        Q(`Test del monopolista hipotético: un aumento pequeño pero significativo y no transitorio del precio (SSNIP) de ${f2(s * 100)} %, con margen precio–costo del ${f2(m * 100)} %. Calcule la pérdida crítica de ventas.`, [['Pérdida crítica (%)', CL * 100]],
          p('La pérdida crítica es el porcentaje de ventas que el monopolista puede perder sin que el alza deje de ser rentable:') +
          eq(R`CL=\frac{\Delta p}{\Delta p+m}=\frac{${L(s, 2)}}{${L(s, 2)}+${L(m, 2)}}=${L(CL * 100, 1)}\%`) +
          p('Con margen alto la alza de precio es más rentable y se tolera una pérdida mayor.')),
        Q(`La elasticidad de la demanda del conjunto de productos es $\\varepsilon=${eps}$. Calcule la pérdida efectiva y concluya si el conjunto es un mercado relevante.`, [['Pérdida efectiva (%)', AL * 100], ['¿SSNIP rentable? (1 = sí)', AL < CL ? 1 : 0]],
          eq(R`\text{pérdida efectiva}\approx\varepsilon\cdot\Delta p=${L(eps, 1)}\cdot${L(s * 100, 1)}\%=${L(AL * 100, 1)}\%`) +
          p(AL < CL
            ? `La pérdida efectiva (${f2(AL * 100)} %) es menor que la crítica (${f2(CL * 100)} %): el SSNIP es rentable, entonces el conjunto <b>es un mercado relevante</b>: no hay sustitutos suficientemente cercanos fuera de él.`
            : `La pérdida efectiva (${f2(AL * 100)} %) supera la crítica (${f2(CL * 100)} %): el SSNIP no es rentable; hay que <b>ampliar el mercado</b> incorporando el siguiente mejor sustituto y repetir el test.`) +
          p('Advertencia (falacia del celofán): si el precio observado ya incluye poder de mercado, el test sobreestima el mercado; conviene partir del precio competitivo.'))
      ]
    };
    return { tabs: true, titulo: 'Control de fusiones: Cournot homogéneo', enunciado, partes: [ES_HHI, ES_UNI, ES_EF, ES_MR] };
  }

  // =============== COLUSIÓN ===============
  function colusion() {
    const a = pick([100, 120]), b = pick([1, 2]), c = pick([10, 20]);
    const mon = M.monopolio(a, b, c), W = x => 0.5 * b * x * x;
    const cour = n => M.cournot(a, b, Array(n).fill(c));
    const dev = (n) => { const qm = mon.q / n, qd = (a - c - b * (n - 1) * qm) / (2 * b), Pd = a - b * (qd + (n - 1) * qm); return (Pd - c) * qd; };
    const dl = n => (dev(n) - mon.pi / n) / (dev(n) - cour(n).pi[0]);
    const pi2 = mon.pi / 2, piD = dev(2), piN = cour(2).pi[0];
    // castigo finito
    const delta = pick([0.6, 0.7]);
    const ok = T => pi2 / (1 - delta) >= piD + delta * (1 - Math.pow(delta, T)) / (1 - delta) * piN + Math.pow(delta, T + 1) * pi2 / (1 - delta) - 1e-12;
    let Tmin = 1; while (!ok(Tmin) && Tmin < 200) Tmin++;
    const rho = pick([0.2, 0.25]), G = pi2 - piN, Fmin = G / rho;
    const sh = pick([[0.5, 0.3, 0.2], [0.6, 0.3, 0.1]]);
    const bb = b === 1 ? '' : b;
    const enunciado = p(`Dos o más firmas idénticas, con costo marginal $c=${c}$, enfrentan la demanda $P=${a}-${bb}Q$ y compiten repetidamente en cantidades o en precios (horizonte infinito, factor de descuento $\\delta$). Elija una pregunta típica sobre sostenibilidad de la colusión.`);
    const ES_BE = {
      nombre: 'Bertrand con $n$ firmas',
      preguntas: [
        Q('En Bertrand homogéneo con $n$ firmas, el castigo es volver a $p=c$ para siempre. Calcule $\\delta^*$ para $n=2,3,4$.', [['$\\delta^*_2$', 0.5], ['$\\delta^*_3$', 2 / 3], ['$\\delta^*_4$', 0.75]],
          p('Desviarse es bajar el precio apenas bajo $p^M$: la firma se queda con todo el mercado ($\\pi^D=\\Pi^M$) y después ganan cero.') +
          eq(R`\frac{\Pi^M/n}{1-\delta}\ge\Pi^M\ \iff\ \delta\ge\delta^*=1-\frac1n`) +
          eq(R`\delta^*_2=0{,}5,\qquad \delta^*_3=0{,}667,\qquad \delta^*_4=0{,}75`) +
          p('Más firmas implican colusión más difícil: la tajada de cartel es menor y la tentación de desviarse es la misma.')),
        Q(`El cartel reparte beneficios con cuotas de ${sh.map(x => f2(x * 100) + ' %').join(', ')}. Calcule el $\\delta^*$ de cada firma. ¿Quién es el eslabón débil?`, sh.map((x, i) => [`$\\delta^*_${i + 1}$`, 1 - x]),
          eq(R`\frac{s_i\Pi^M}{1-\delta}\ge\Pi^M\ \iff\ \delta_i^*=1-s_i`) +
          eq(sh.map((x, i) => R`\delta^*_${i + 1}=${L(1 - x, 2)}`).join(R`,\qquad `)) +
          p(`El eslabón débil es la firma con la menor cuota (${f2(Math.min(...sh) * 100)} %): es la que más se beneficia de desviarse. El cartel solo es estable si $\\delta\\ge\\max_i\\delta_i^*$, y por eso los carteles asignan cuotas parecidas a la capacidad.`))
      ]
    };
    const ES_CO = {
      nombre: 'Cournot con $n$ firmas',
      preguntas: [
        Q('Calcule $\\delta^*$ con castigo de reversión a Cournot para $n=2$ y $n=3$.', [['$\\delta^*_2$', dl(2)], ['$\\delta^*_3$', dl(3)]],
          eq(R`\delta^*=\frac{\pi^D-\pi^M_i}{\pi^D-\pi^C}`) +
          p(`$n=2$: $\\pi^M_i=${f2(mon.pi / 2)}$, $\\pi^D=${f2(piD)}$, $\\pi^C=${f2(piN)}$.`) +
          eq(R`\delta^*_2=${L(dl(2), 3)}\ (=9/17),\qquad \delta^*_3=${L(dl(3), 3)}`) +
          p('Se cumple $\\delta^*_3>\\delta^*_2$: más firmas dificultan la colusión.')),
        Q('Compare los $\\delta^*$ de Cournot y de Bertrand con $n=2$. ¿Cuál mercado es más propenso a la colusión y por qué?', [['$\\delta^*$ Cournot', dl(2)], ['$\\delta^*$ Bertrand', 0.5]],
          p(`En Bertrand el castigo (beneficio cero) es más duro y la colusión es más fácil de sostener: $\\delta^*=0{,}5<${f2(dl(2))}$. Pero la desviación también es más rentable. El castigo duro pesa más.`) +
          p('En Cournot el castigo es más suave: aun después de la desviación las firmas ganan beneficios positivos.'))
      ]
    };
    const ES_CAST = {
      nombre: 'Castigos finitos',
      preguntas: [
        Q(`Con $\\delta=${delta}$ el castigo dura $T$ períodos de Cournot y luego se vuelve a cooperar. ¿Cuál es el menor $T$ que sostiene la colusión entre dos firmas?`, [['$T_{\\min}$', Tmin]],
          p('Cooperar da $\\pi^M_i$ en cada período; desviarse da $\\pi^D$ hoy, $\\pi^C$ durante $T$ períodos y luego se vuelve a $\\pi^M_i$:') +
          eq(R`\frac{\pi^M_i}{1-\delta}\ \ge\ \pi^D+\delta\,\frac{1-\delta^T}{1-\delta}\,\pi^C+\frac{\delta^{T+1}}{1-\delta}\,\pi^M_i`) +
          p(`Con $\\pi^M_i=${f2(pi2)}$, $\\pi^D=${f2(piD)}$, $\\pi^C=${f2(piN)}$ y $\\delta=${delta}$, el menor $T$ que cumple es:`) +
          eq(R`T_{\min}=${Tmin}`) +
          p(Tmin === 1 ? 'Basta un período de castigo.' : `Un castigo muy corto no disuade: mientras $\\delta$ esté más cerca del umbral $\\delta^*=${f2(dl(2))}$, se requieren castigos más largos.`))
      ]
    };
    const ES_DET = {
      nombre: 'Detección y multas',
      preguntas: [
        Q(`Cada período el cartel es descubierto con probabilidad $\\rho=${rho}$. La multa se paga una sola vez. ¿Qué multa mínima disuade la colusión en un período, si la ganancia por coludir es $G=\\pi^M_i-\\pi^C$?`, [['$G$', G], ['Multa mínima', Fmin]],
          eq(R`G=\pi^M_i-\pi^C=${L(pi2)}-${L(piN)}=${L(G)}`) +
          eq(R`\text{la firma coludiría si }G>\rho F\ \Rightarrow\ F_{\min}=\frac{G}{\rho}=${L(Fmin)}`) +
          p('La multa esperada $\\rho F$ debe superar la ganancia: con poca probabilidad de detección, la multa debe ser muy grande. Por eso la legislación combina multas elevadas (porcentajes de las ventas o beneficios), delación compensada y programas de cumplimiento.')),
        Q('Si un miembro del cartel se acoge a la delación compensada y obtiene exención total de multa, ¿cómo cambia la estabilidad del cartel?', [],
          p('La delación crea un <b>dilema del prisionero</b> sobre la propia colusión: cada firma gana si denuncia primero (exención), por lo que el acuerdo se vuelve inestable aunque $\\delta$ sea alto.') +
          p('Efecto en el modelo: se agrega una desviación nueva (denunciar). Para que la colusión se sostenga debe cumplirse $\\pi^M_i/(1-\\delta)\\ge$ el valor de denunciar, que incluye evitar la multa y cobrar los beneficios competitivos después. Las autoridades combinan delación con investigaciones para elevar la probabilidad de detección.'))
      ]
    };
    return { tabs: true, titulo: 'Colusión en juegos repetidos', enunciado, partes: [ES_BE, ES_CO, ES_CAST, ES_DET] };
  }
})();
