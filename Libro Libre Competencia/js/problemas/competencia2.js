// Competencia (complemento): capacidades (Kreps–Scheinkman), bundling en monopolio y relaciones verticales (doble marginalización, negociación, Hart–Tirole).
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'capacidades', nombre: 'Capacidades',
    casos: [{ nombre: 'Kreps y Scheinkman: capacidad y luego precios', sel: {} }],
    gen() { return capacidades(); }
  });
  DASH.addFamilia({
    id: 'bundling', nombre: 'Bundling en monopolio',
    casos: [
      { nombre: 'Valoraciones independientes', sel: { r: 0 } },
      { nombre: 'Correlación perfectamente positiva', sel: { r: 1 } },
      { nombre: 'Correlación perfectamente negativa', sel: { r: -1 } }
    ],
    gen(sel) { return bundling(sel.r); }
  });
  DASH.addFamilia({
    id: 'vertical', nombre: 'Relaciones verticales',
    casos: [
      { nombre: 'Doble marginalización, negociación y tarifas en dos partes', sel: { t: 'dm' } },
      { nombre: 'Hart y Tirole: ofertas públicas y secretas', sel: { t: 'ht' } }
    ],
    gen(sel) { return sel.t === 'dm' ? doble() : hartTirole(); }
  });

  // ================= Kreps–Scheinkman =================
  function capacidades() {
    const c0 = pick([0, 0.1, 0.2]), k1 = pick([0.2, 0.25]), k2 = pick([0.2, 0.3]);
    const ks = (1 - c0) / 3, pks = (1 + 2 * c0) / 3, pik = ks * ks;
    const pr = 1 - k1 - k2, pi1 = pr * k1, pi2 = pr * k2, n1 = pi1 - c0 * k1, n2 = pi2 - c0 * k2;
    const br = kj => Math.max((1 - c0 - kj) / 2, 0), b1 = br(k2);
    const enunciado = p(`Dos firmas deciden en dos etapas: primero eligen capacidades $k_i$ (costo $c_0=${c0}$ por unidad de capacidad; el costo de producir es cero hasta la capacidad) y luego compiten en precios, con demanda $D(p)=1-p$ y racionamiento eficiente (los consumidores de mayor valoración compran primero al precio más bajo hasta agotar la capacidad).`);
    return { titulo: 'Kreps y Scheinkman (1983): capacidad y competencia en precios', enunciado, partes: [
      Q(`Etapa 2. Si las capacidades son $k_1=${k1}$ y $k_2=${k2}$ (no mayores que el nivel de Cournot), ¿cuál es el precio de equilibrio y los beneficios brutos y netos de capacidad?`, [['Precio $p$', pr], ['$\\pi_1$ neto', n1], ['$\\pi_2$ neto', n2]],
        p('Con capacidades pequeñas ninguna firma puede abastecer toda la demanda al precio rival; ninguna quiere bajar el precio por debajo del que vacía el mercado, y el equilibrio de precios es el que iguala la demanda a la capacidad total (Kreps y Scheinkman, 1983):') +
        eq(R`p=1-k_1-k_2=${L(pr, 3)},\qquad \pi_i=p\,k_i-c_0k_i:\quad \pi_1=${L(n1, 4)},\ \pi_2=${L(n2, 4)}`) +
        p('Es el precio de Cournot con cantidades iguales a las capacidades: restringir capacidad sostiene un precio sobre el costo.')),
      Q('Etapa 1. Obtenga la mejor respuesta en capacidades de la firma 1 y la capacidad de equilibrio simétrica.', [['Mejor respuesta $k_1(k_2)$', b1], ['$k^*$', ks], ['Precio de equilibrio', pks], ['Beneficio por firma', pik]],
        eq(R`\max_{k_1}\ (1-k_1-k_2-c_0)k_1\ \Rightarrow\ k_1=\frac{1-c_0-k_2}{2}=${L(b1, 3)}`) +
        eq(R`k^*=\frac{1-c_0}{3}=${L(ks, 3)},\qquad p^*=1-2k^*=\frac{1+2c_0}{3}=${L(pks, 3)},\qquad \pi^*=(p^*-c_0)k^*=\Big(\frac{1-c_0}{3}\Big)^2=${L(pik, 4)}`) +
        p('El juego de dos etapas entrega el <b>mismo resultado que Cournot</b> con costo marginal $c_0$: eso reconcilia a Cournot y Bertrand. La competencia en precios con capacidad escasa deja de ser feroz porque la capacidad es un compromiso previo.')),
      Q('¿Qué pasaría si las capacidades fueran muy grandes (por ejemplo $k_i\\ge1$)? Compare con el resultado anterior.', [['Precio con capacidades grandes', 0]],
        p('Si cada firma puede abastecer toda la demanda, la etapa de precios es un Bertrand con costo marginal cero: $p=0$ y la firma pierde $c_0k_i$ por la capacidad ociosa. Ninguna firma elige tal capacidad. El equilibrio perfecto en subjuegos de la etapa 1 queda en el nivel de Cournot.') +
        p('<b>Extensiones.</b> Montez y Schutz (2021, según tus apuntes) examinan cuándo el resultado Cournot se sostiene o se rompe con otras secuencias y costos de capacidad; con racionamiento no eficiente, el resultado de Cournot puede no sostenerse.')),
      Q('Describa el equilibrio de funciones de oferta (Klemperer y Meyer, 1989) y compárelo con Cournot y Bertrand.', [],
        p('Cada firma elige una <b>función de oferta</b> $q_i(p)$ (qué cantidad ofrece a cada precio) antes de conocer la demanda; el precio vacía el mercado. Es un grado intermedio de compromiso: con cantidad fija es Cournot, con precio fijo es Bertrand. Con incertidumbre de demanda (shocks), el equilibrio tiene precios entre ambos extremos y es relevante en mercados eléctricos y en subastas de precio uniforme.'))
    ] };
  }

  // ================= Bundling =================
  const cache = {};
  function mixto() {
    if (cache.m) return cache.m;
    const N = 60, pts = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) pts.push([(i + 0.5) / N, (j + 0.5) / N]);
    let best = { pi: 0 };
    for (let pa = 0.4; pa <= 1.0001; pa += 0.025) for (let pab = 0.6; pab <= 1.6001; pab += 0.025) {
      let pi = 0;
      for (const [va, vb] of pts) {
        const ua = va - pa, ub = vb - pa, uab = va + vb - pab;
        const m = Math.max(0, ua, ub, uab);
        if (m === 0) continue;
        pi += (m === uab ? pab : (m === ua ? pa : pa));
      }
      pi /= pts.length;
      if (pi > best.pi) best = { pi, pa, pab };
    }
    return cache.m = best;
  }
  function bundling(r) {
    const nombre = r === 0 ? 'independientes' : r > 0 ? 'perfectamente correlacionadas (positivo)' : 'perfectamente correlacionadas (negativo)';
    const enunciado = p(`Un monopolista con costo marginal cero vende dos bienes $A$ y $B$ a una masa unitaria de consumidores con valoraciones $v_A\\sim U[0,1]$ y $v_B$ ${r === 0 ? 'independiente, también $U[0,1]$' : r > 0 ? '$=v_A$ (correlación perfectamente positiva)' : '$=1-v_A$ (correlación perfectamente negativa)'}. Cada consumidor quiere a lo más una unidad de cada bien y las valoraciones se suman. Compare venta separada, bundling puro y bundling mixto.`);
    let sep, ps, csS, pb, pib, csB, mix = null;
    if (r === 0) {
      sep = 0.5; ps = 0.5; csS = 0.25;
      pb = Math.sqrt(2 / 3); pib = pb * (1 - pb * pb / 2);
      // CS bundle: ∫_p^1 (s-p)s ds + ∫_1^2 (s-p)(2-s) ds
      const I1 = (1 - pb ** 3) / 3 - pb * (1 - pb * pb) / 2, I2 = (() => { const f = s => (s - pb) * (2 - s); let a = 0; const n = 2000; for (let i = 0; i < n; i++) a += f(1 + (i + 0.5) / n) / n; return a; })();
      csB = I1 + I2; mix = mixto();
    } else if (r > 0) {
      sep = 0.5; ps = 0.5; csS = 0.25; pb = 1; pib = 0.5; csB = 0.25;
    } else {
      sep = 0.5; ps = 0.5; csS = 0.25; pb = 1; pib = 1; csB = 0;
    }
    const wS = sep + csS, wB = pib + csB;
    const pS = {
      enun: 'Venta separada: ¿qué precio fija para cada bien y cuáles son su beneficio, el excedente del consumidor y el bienestar?',
      resp: [['$p_A=p_B$', ps], ['Beneficio', sep], ['Excedente del consumidor', csS], ['Bienestar', wS]],
      sol: p('Cada bien enfrenta una demanda $1-p$, así que el precio de monopolio es $p=1/2$ y cada uno rinde $\\tfrac12\\cdot\\tfrac12=\\tfrac14$:') +
        eq(R`\pi_A=\pi_B=\tfrac14,\qquad \pi=\tfrac12,\qquad EC=2\int_{1/2}^1\!\Big(v-\tfrac12\Big)dv=\tfrac14,\qquad W=\tfrac34`) +
        (r < 0 ? p('Con correlación negativa, cada consumidor compra exactamente uno de los dos bienes: el que más valora. Se pierde la venta del otro, aunque el consumidor lo valora.') : '')
    };
    const pB = {
      enun: 'Bundling puro: obtenga el precio del paquete, el beneficio, el excedente del consumidor y el bienestar. ¿Conviene a la empresa?',
      resp: [['$p_{AB}$', pb], ['Beneficio', pib], ['Excedente del consumidor', csB], ['Bienestar', wB]],
      sol: r === 0
        ? p('La valoración del paquete $s=v_A+v_B$ tiene densidad triangular en $[0,2]$. La probabilidad de comprar a precio $p\\le1$ es $1-p^2/2$:') +
          eq(R`\max_p\ p\Big(1-\frac{p^2}2\Big)\ \Rightarrow\ 1-\frac{3p^2}{2}=0\ \Rightarrow\ p_{AB}=\sqrt{\tfrac23}=${L(pb, 3)},\quad \pi=${L(pib, 3)}`) +
          eq(R`EC=\int_{p}^{1}(s-p)s\,ds+\int_1^2(s-p)(2-s)\,ds=${L(csB, 3)},\qquad W=${L(wB, 3)}`) +
          p(`El bundling puro sube el beneficio de ${L(sep, 3)} a ${L(pib, 3)}: reduce la dispersión de las valoraciones del paquete (ley de los grandes números) y el monopolista cobra más cerca de la valoración media. El excedente del consumidor ${csB > csS ? 'sube' : 'baja'} de ${L(csS, 3)} a ${L(csB, 3)}.`)
        : r > 0
          ? p('Con $v_B=v_A$, la valoración del paquete es $2v_A$, uniforme en $[0,2]$: $\\max_pp(1-p/2)\\Rightarrow p_{AB}=1$, $\\pi=\\tfrac12$.') +
            eq(R`p_{AB}=1,\qquad \pi=\tfrac12,\qquad EC=\tfrac14,\qquad W=\tfrac34`) +
            p('El bundling <b>no agrega nada</b>: quien valora mucho un bien valora mucho el otro, así que el paquete no reduce la dispersión de las valoraciones.')
          : p('Con $v_B=1-v_A$ la valoración del paquete es <b>1 para todos</b>: no hay dispersión. El monopolista fija $p_{AB}=1$ y vende a todos:') +
            eq(R`p_{AB}=1,\qquad \pi=1,\qquad EC=0,\qquad W=1`) +
            p('El bundling puro extrae <b>todo</b> el excedente. El bienestar total sube (se atiende a todos con ambos bienes), pero el excedente del consumidor cae a cero: efecto distributivo extremo.')
    };
    const pM = {
      enun: 'Bundling mixto: ¿mejora la solución? Compare el beneficio con venta separada y bundling puro.',
      resp: r === 0 ? [['Beneficio mixto (aprox.)', mix.pi], ['$p_A=p_B$ óptimo', mix.pa], ['$p_{AB}$ óptimo', mix.pab]] : [['Beneficio mixto', Math.max(sep, pib)]],
      sol: r === 0
        ? p(`Con bundling mixto el monopolista vende $A$, $B$ y el paquete $AB$ (con precio menor que $p_A+p_B$). Se resuelve numéricamente (búsqueda en grilla, aproximada): $p_A=p_B\\approx${L(mix.pa, 2)}$, $p_{AB}\\approx${L(mix.pab, 2)}$, $\\pi\\approx${L(mix.pi, 3)}$.`) +
          p(`Es mayor que el beneficio de bundling puro (${L(pib, 3)}) y de venta separada (${L(sep, 3)}). McAfee, McMillan y Whinston (1989): el bundling mixto domina al puro en la mayoría de los contextos, porque atiende a quienes valoran mucho un solo bien.`)
        : r > 0
          ? p('Con correlación perfectamente positiva el bundling mixto tampoco mejora: el mejor esquema es la venta separada o el paquete, con beneficio $\\tfrac12$.')
          : p('Con correlación negativa el bundling puro ya extrae todo el excedente ($\\pi=1$); el mixto no puede mejorarlo.')
    };
    const pC = {
      enun: 'Resuma el efecto sobre el beneficio, el consumidor y el bienestar, y relacione con la política de competencia.',
      resp: [],
      sol: p(`Con valoraciones ${nombre}: venta separada ${f2(sep)}, bundling puro ${f2(pib)}${r === 0 ? `, mixto ≈ ${f2(mix.pi)}` : ''}.`) +
        '<ul><li><b>Motivos benignos del bundling:</b> discriminación de precios (Stigler, 1963; Adams y Yellen, 1976; McAfee et al., 1989), competencia más agresiva en oligopolio (Armstrong y Vickers, 2010) y eficiencias.</li><li><b>Efectos sobre el consumidor</b> ambiguos: sube la cobertura del mercado, pero baja el excedente cuando el monopolista captura más renta.</li><li><b>Exclusión:</b> cuando un bien es esencial y el otro contestable (capítulo de tying), el bundling puede excluir rivales.</li></ul>'
    };
    return { titulo: `Bundling con valoraciones ${nombre}`, enunciado, partes: [pS, pB, pM, pC] };
  }

  // ================= Doble marginalización =================
  function doble() {
    const a = pick([100, 120]), c = pick([20, 30]), beta = pick([0.25, 0.5, 0.75]);
    const w1 = (a + c) / 2, p1 = (a + w1) / 2, q1 = (a - w1) / 2, piU1 = (w1 - c) * q1, piD1 = (p1 - w1) * q1, cs1 = 0.5 * q1 * q1;
    const pM = (a + c) / 2, qM = (a - c) / 2, piM = (a - c) ** 2 / 4, csM = 0.5 * qM * qM, dwl = ((a - c) / 2) ** 2 / 2 - 0;
    const wB = (beta * a + (2 - beta) * c) / 2, pB = (a + wB) / 2, qB = (a - wB) / 2, piUB = (wB - c) * qB, piDB = (pB - wB) * qB;
    const F = beta * (a - c) ** 2 / 4;
    const enunciado = p(`Un proveedor $U$ con costo marginal $c=${c}$ vende a un distribuidor $D$ que atiende la demanda final $Q=${a}-p$. El único costo de $D$ es el precio mayorista $w$. Compare distintos esquemas de contratación entre $U$ y $D$.`);
    return { titulo: 'Doble marginalización y contratos verticales', enunciado, partes: [
      Q('$U$ tiene todo el poder y fija un precio mayorista lineal $w$. Obtenga $w$, el precio final, la cantidad y los beneficios. ¿Hay doble marginalización?', [['$w^*$', w1], ['$p^*$', p1], ['$q^*$', q1], ['$\\pi_U$', piU1], ['$\\pi_D$', piD1]],
        p('<b>Distribuidor:</b> dado $w$, $\\max_p(p-w)(a-p)\\Rightarrow p(w)=\\frac{a+w}{2}$, $q(w)=\\frac{a-w}2$, $\\pi_D=\\frac{(a-w)^2}4$. <b>Proveedor:</b>') +
        eq(R`\max_w\ (w-c)\frac{a-w}{2}\ \Rightarrow\ a+c-2w=0\ \Rightarrow\ w^*=\frac{a+c}2=${L(w1)}`) +
        eq(R`p^*=\frac{3a+c}{4}=${L(p1)},\quad q^*=\frac{a-c}{4}=${L(q1)},\quad \pi_U=${L(piU1)},\quad \pi_D=${L(piD1)}`) +
        p(`Frente al monopolio integrado ($p^M=${L(pM)}$, $q^M=${L(qM)}$, $\\pi^M=${L(piM)}$), el precio es mayor y la cantidad menor: <b>doble marginalización</b>. Cada eslabón agrega su margen sin internalizar el efecto sobre el otro. Las ganancias de la cadena caen de ${L(piM)} a ${L(piU1 + piD1)}.`)),
      Q(`$U$ y $D$ negocian el precio mayorista con negociación de Nash, con peso $\\beta=${beta}$ para $U$. Obtenga $w$, $p$, $q$ y los beneficios.`, [['$w$', wB], ['$p$', pB], ['$q$', qB], ['$\\pi_U$', piUB], ['$\\pi_D$', piDB]],
        eq(R`\max_w\ \pi_U^{\beta}\pi_D^{1-\beta}\ \Rightarrow\ \frac{\beta}{w-c}=\frac{2-\beta}{a-w}\ \Rightarrow\ w=\frac{\beta a+(2-\beta)c}{2}=${L(wB)}`) +
        eq(R`p=\frac{a+w}2=${L(pB)},\quad q=\frac{a-w}2=${L(qB)},\quad \pi_U=${L(piUB)},\quad \pi_D=${L(piDB)}`) +
        p('Con $\\beta=1$ se vuelve al caso anterior; con $\\beta=0$ el distribuidor tiene todo el poder y $w=c$ (no hay doble marginalización, pero el proveedor no gana). Mientras más poder tenga el distribuidor, menor es el precio final y mayor el excedente del consumidor.')),
      Q('$U$ ofrece una tarifa en dos partes $(w,F)$ con $\\beta=1$. ¿Qué elige y qué obtiene?', [['$w$', c], ['$F$', piM], ['$p$', pM], ['$\\pi_U$', piM]],
        p('Con $w=c$, $D$ fija el precio de monopolio integrado y obtiene $\\pi_D=\\frac{(a-c)^2}4$; $U$ lo extrae vía $F$:') +
        eq(R`w=c,\quad F=\frac{(a-c)^2}{4}=${L(piM)},\quad p=\frac{a+c}2=${L(pM)},\quad q=\frac{a-c}2=${L(qM)},\quad \pi_U=${L(piM)},\ \pi_D=0`) +
        p('La tarifa en dos partes elimina la doble marginalización: se maximiza el beneficio de la cadena y se reparte con el cargo fijo. Para el consumidor, el precio baja de ' + L(p1) + ' a ' + L(pM) + '.')),
      Q(`Con tarifa en dos partes y negociación con peso $\\beta=${beta}$, ¿cuánto vale el cargo fijo $F$ y cómo se reparten las ganancias?`, [['$F$', F], ['$\\pi_U$', F], ['$\\pi_D$', piM - F]],
        eq(R`w=c,\qquad F=\beta\,\frac{(a-c)^2}{4}=${L(F)},\qquad \pi_D=(1-\beta)\frac{(a-c)^2}4=${L(piM - F)}`) +
        p('El precio mayorista queda en el costo marginal (eficiente) y el poder de negociación solo determina el reparto vía $F$. Es el resultado típico: con contratos no lineales, el poder de negociación afecta la distribución pero no la eficiencia.')),
      Q('¿Qué otras soluciones tiene la doble marginalización y por qué importan para la política de competencia?', [],
        p('<b>Integración vertical</b> (resultado idéntico al integrado), <b>precio máximo de reventa</b> o <b>precio mínimo de compra</b> (restricciones verticales que permiten controlar el margen del distribuidor), y <b>descuentos por volumen</b> (que replican una tarifa en dos partes cuando el distribuidor es uniforme).') +
        p('Por eso muchas restricciones verticales tienen justificación eficiente (Parte VI). El análisis de competencia no debe asumir que son anticompetitivas: reducen precios finales cuando eliminan la doble marginalización, y pueden excluir cuando existe poder de mercado y compromiso.'))
    ] };
  }

  // ================= Hart–Tirole =================
  function hartTirole() {
    const t = pick([2, 4]), cM = pick([2, 4]), cR = pick([1, 2]);
    const pr = cM + cR + t, F = t / 2;
    const enunciado = p(`Un proveedor $M$ con costo marginal $c_M=${cM}$ ofrece contratos $(w_i,F_i)$ (precio mayorista y cargo fijo) a dos distribuidores ubicados en los extremos de una ciudad de Hotelling de largo 1, con costo de transporte $t=${t}$ por unidad de distancia y mercado cubierto. Los distribuidores tienen costo marginal $c_R=${cR}$ y compiten en precios. $M$ tiene todo el poder y hace ofertas tómalo-o-déjalo.`);
    return { titulo: 'Hart y Tirole (1990): contratos secretos y oportunismo', enunciado, partes: [
      Q('Con ofertas públicas y contratos simétricos $(w,F)$, obtenga los precios minoristas, los beneficios de los distribuidores y la elección de $M$.', [['$p$', pr], ['$F$', F], ['$\\pi_M$', t], ['$\\pi_R$', 0]],
        p('En Hotelling con mercado cubierto y costos marginales iguales $m=c_R+w$, $p=m+t$ y cada distribuidor vende $1/2$: $\\pi_R=\\frac t2-F$.') +
        eq(R`\pi_R=0\ \Rightarrow\ F=\frac t2=${L(F)},\qquad \Pi_M=(w-c_M)+2F=(w-c_M)+t`) +
        p(`$w$ no cambia el margen de los distribuidores ni las cantidades (el mercado está cubierto y el margen $p-m=t$ es independiente de $w$). Se elige $w=c_M$ (sin distorsión) y se extrae todo con $F$:`) +
        eq(R`w=${cM},\quad F=${L(F)},\quad p=c_M+c_R+t=${L(pr)},\quad \Pi_M=t=${L(t)},\quad \pi_R=0`)),
      Q('Con ofertas privadas y creencias pasivas (Hart y Tirole), ¿puede $M$ sostener lo anterior? Explique el incentivo oportunista.', [],
        p('Cada distribuidor observa solo su propia oferta y, ante una oferta inesperada, mantiene sus creencias sobre la oferta al rival (creencias pasivas). $M$ tiene incentivos a ofrecer en secreto a un distribuidor un mejor trato (un $w_1$ menor): el distribuidor 1 baja su precio, gana participación y compra más a $M$, y $M$ gana el margen sobre esas unidades adicionales. El distribuidor 2 no anticipa esto al aceptar su contrato.') +
        p('Como $M$ no puede comprometerse a no ser oportunista, cualquier $w>c_M$ es vulnerable. La única estructura robusta es $w_i=c_M$ (cada distribuidor paga el costo marginal y la renta se extrae con $F$): el poder de monopolio de $M$ sobre la cadena <b>se erosiona</b> si no puede observar o comprometer sus ofertas.')),
      Q('¿Por qué una exclusividad o la integración vertical puede ser <b>eficiente</b> en este contexto y no necesariamente excluyente?', [],
        p('Los contratos de exclusividad, los precios de reventa y la integración vertical restauran el compromiso que el proveedor pierde con las ofertas secretas: el proveedor puede asegurarse de que el distribuidor no reciba mejores términos de un rival ni que él mismo los dé a un tercero. Es una de las justificaciones eficientes de las restricciones verticales (Hart y Tirole, 1990; Segal y Whinston, 2000) y por eso, al analizar un caso, debe considerarse si la práctica corrige un problema de compromiso antes de calificarla como excluyente (capítulo de la crítica de Chicago).'))
    ] };
  }
})();
