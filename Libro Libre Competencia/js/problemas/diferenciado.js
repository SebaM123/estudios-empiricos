// Un mismo mercado con productos diferenciados (demanda lineal): Bertrand, estática comparativa, fusión/UPP, colusión, liderazgo en precios.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);

  DASH.addFamilia({
    id: 'difmercado', nombre: 'Un mismo mercado diferenciado',
    casos: [
      { nombre: 'Sustitutos cercanos (γ alto)', sel: { g: 'alto' } },
      { nombre: 'Sustitutos lejanos (γ bajo)', sel: { g: 'bajo' } }
    ],
    gen(sel) { return build(sel.g === 'alto'); }
  });

  function build(cercanos) {
    const al = pick([40, 60]), be = 4, ga = cercanos ? 3 : 1, c = pick([2, 4]);
    const Q = (enun, resp, sol) => ({ enun, resp, sol });
    const d = be - ga, pbar = al / d;                          // precio de ahogo simétrico
    const qs = (p1, p2) => [al - be * p1 + ga * p2, al - be * p2 + ga * p1];
    const CSg = (p1, p2) => { const d1 = pbar - p1, d2 = pbar - p2; return 0.5 * (be * (d1 * d1 + d2 * d2) - 2 * ga * d1 * d2); };
    const nash = pr => (al + be * pr) / (2 * be - ga);
    const pN = nash(c), qN = qs(pN, pN)[0], piN = (pN - c) * qN, csN = CSg(pN, pN), WN = csN + 2 * piN;
    const pC = (al + d * c) / (2 * d), qC = al - d * pC, piC = (pC - c) * qC, csC = CSg(pC, pC), WC = csC + 2 * piC;
    const pPC = c, qPC = al - d * c, csPC = CSg(c, c), WPC = csPC;
    const pD = (al + be * c + ga * pC) / (2 * be), qD = al - be * pD + ga * pC, piD = (pD - c) * qD, delta = (piD - piC) / (piD - piN);
    // liderazgo en precios
    const A2 = al * (1 + ga / (2 * be)) + ga * c / 2, B2 = be - ga * ga / (2 * be);
    const pL = (A2 / B2 + c) / 2, pF = (al + be * c + ga * pL) / (2 * be);
    const [qL, qF] = qs(pL, pF), piL = (pL - c) * qL, piF = (pF - c) * qF, csS = CSg(pL, pF), WS = csS + piL + piF;
    // shock de costo y de sustitución
    const dc = 1, pS = nash(c + dc), gam2 = ga + 0.5, pG = (al + (be + 0.5) * c) / (2 * (be + 0.5) - gam2);
    const pass = be / (2 * be - ga), divr = ga / be, guppi = divr * (pN - c) / pN, up = pC / pN - 1;
    const eps = be * pN / qN;

    const enunciado = p(`Dos firmas venden productos diferenciados y fijan precios. Las demandas son $q_i=${al}-${be}p_i+${ga}p_j$ ($i\\neq j$) y el costo marginal es $c=${c}$ para ambas, sin costos fijos. Los productos son ${cercanos ? 'sustitutos <b>cercanos</b> ($\\gamma$ cercano a $\\beta$): los consumidores cambian fácilmente de una marca a otra' : 'sustitutos <b>lejanos</b> ($\\gamma$ bajo): cada marca tiene su propia clientela'}. Elija un escenario; todos usan los mismos datos.`);

    const ES_BE = {
      nombre: 'Bertrand diferenciado (Nash)',
      preguntas: [
        Q('Plantee el problema de la firma $i$ y derive su mejor respuesta.', [['Intercepto', (al + be * c) / (2 * be)], ['Pendiente $\\gamma/2\\beta$', ga / (2 * be)]],
          eq(R`\max_{p_i}\ \pi_i=(p_i-c)(\alpha-\beta p_i+\gamma p_j)`) +
          eq(R`\frac{\partial\pi_i}{\partial p_i}=\alpha-2\beta p_i+\gamma p_j+\beta c=0\ \Rightarrow\ p_i=\frac{\alpha+\beta c}{2\beta}+\frac{\gamma}{2\beta}p_j`) +
          p('La CSO es $-2\\beta<0$. La mejor respuesta es creciente: si la rival sube el precio, yo también (complementos estratégicos; lo opuesto a Cournot).')),
        Q('Encuentre el equilibrio de Nash: precio, cantidad y beneficio por firma.', [['$p^*$', pN], ['$q^*$', qN], ['$\\pi^*$', piN]],
          eq(R`p^*=\frac{\alpha+\beta c}{2\beta-\gamma}=\frac{${al}+${be * c}}{${2 * be - ga}}=${L(pN)}`) +
          eq(R`q^*=\alpha-(\beta-\gamma)p^*=${L(qN)},\qquad \pi^*=(p^*-c)q^*=${L(piN)}`) +
          p('A diferencia del caso homogéneo, $p^*>c$ y los beneficios son positivos: la diferenciación da poder de mercado.')),
        Q('Calcule el excedente del consumidor, el excedente total y el peso muerto respecto de $p=c$.', [['$EC$', csN], ['$W$', WN], ['$PM$', WPC - WN]],
          p('Con demandas lineales simétricas, el excedente del consumidor con precios iguales es $EC=(\\beta-\\gamma)(\\bar p-p)^2$, donde $\\bar p=\\alpha/(\\beta-\\gamma)$ es el precio de ahogo.') +
          eq(R`\bar p=${L(pbar)},\qquad EC=${L(csN)},\qquad W=EC+2\pi^*=${L(WN)}`) +
          eq(R`W_{p=c}=EC(c)=${L(WPC)}\ \Rightarrow\ PM=${L(WPC)}-${L(WN)}=${L(WPC - WN)}`)),
        Q('Calcule la elasticidad propia de la demanda de una firma en el equilibrio y verifique que $L=1/\\varepsilon$.', [['$\\varepsilon$', eps], ['$L=(p-c)/p$', (pN - c) / pN]],
          eq(R`\varepsilon_{ii}=\beta\frac{p^*}{q^*}=${L(eps, 3)},\qquad L=\frac{p^*-c}{p^*}=${L((pN - c) / pN, 3)}=\frac{1}{\varepsilon_{ii}}`) +
          p('Con productos diferenciados cada firma enfrenta una demanda con elasticidad finita $\\varepsilon_{ii}$ y fija el margen óptimo de monopolio sobre su propia demanda, dada la rival. Si los productos son más sustitutos, $\\varepsilon_{ii}$ no cambia pero $q$ sí, y el equilibrio cambia por el efecto estratégico.'))
      ]
    };
    const ES_EST = {
      nombre: 'Estática comparativa',
      preguntas: [
        Q(`El costo marginal de ambas firmas sube en $${dc}$. Calcule el nuevo precio de equilibrio y el traspaso.`, [['$p\'$', pS], ['Traspaso $\\Delta p/\\Delta c$', pass]],
          eq(R`p^*=\frac{\alpha+\beta c}{2\beta-\gamma}\ \Rightarrow\ \frac{dp^*}{dc}=\frac{\beta}{2\beta-\gamma}=\frac{${be}}{${2 * be - ga}}=${L(pass, 3)}`) +
          p(`El precio sube a ${f2(pS)}. El traspaso es menor que 100 % porque las firmas sacrifican parte del margen para no perder clientela frente a la rival.${cercanos ? ' Con sustitutos cercanos el traspaso es más alto: ambas firmas suben juntas.' : ''}`)),
        Q(`Los productos se vuelven más sustitutos manteniendo fija la elasticidad de la demanda agregada: $\\beta$ y $\\gamma$ suben ambos en $0{,}5$ (así $\\beta-\\gamma$ no cambia). ¿Qué pasa con el precio de equilibrio?`, [['$p^*$ nuevo', pG], ['Cambio vs. original', pG - pN]],
          eq(R`p^*=\frac{\alpha+\beta c}{2\beta-\gamma}\ \Rightarrow\ p^*{}'=\frac{${al}+${be + 0.5}\cdot${c}}{${2 * (be + 0.5) - gam2}}=${L(pG)}`) +
          p(`El precio baja de ${f2(pN)} a ${f2(pG)}. Con $\\beta-\\gamma$ fijo, la demanda conjunta de un precio común no cambia, pero cada firma pierde más clientes si sube su precio solo (el $\\beta$ propio es mayor): la competencia es más intensa y los márgenes bajan. Si en cambio se sube $\\gamma$ con $\\beta$ fijo, la demanda agregada se vuelve menos elástica y el precio sube; por eso hay que explicitar qué se mantiene constante.`))
      ]
    };
    const ES_FU = {
      nombre: 'Fusión: efectos unilaterales y UPP',
      preguntas: [
        Q('Las dos firmas se fusionan y fijan ambos precios para maximizar el beneficio conjunto. Calcule el nuevo precio, el beneficio conjunto y el cambio porcentual de precio.', [['$p\'$', pC], ['$\\Pi\'$', 2 * piC], ['$\\Delta p$ (%)', up * 100]],
          p('La firma fusionada internaliza que subir $p_1$ desvía ventas hacia el producto 2, que ahora es propio:') +
          eq(R`\max_{p_1,p_2}\ \sum_i(p_i-c)q_i\ \Rightarrow\ p'=\frac{\alpha+(\beta-\gamma)c}{2(\beta-\gamma)}=${L(pC)}`) +
          eq(R`\Pi'=2(p'-c)q'=${L(2 * piC)}\ >\ 2\pi^*=${L(2 * piN)},\qquad \frac{p'}{p^*}-1=${L(up * 100, 1)}\%`) +
          p('El efecto sobre precios es mayor mientras más cercanos son los sustitutos: la rival que desaparece era la que más disciplinaba.')),
        Q('Calcule la razón de desvío (diversion ratio), el GUPPI y compárelo con el aumento de precio efectivo.', [['Razón de desvío $D$', divr], ['GUPPI', guppi], ['$\\Delta p$ efectivo', up]],
          p('La razón de desvío es la fracción de las ventas perdidas por subir $p_1$ que va al producto 2:') +
          eq(R`D_{12}=\frac{\partial q_2/\partial p_1}{-\partial q_1/\partial p_1}=\frac\gamma\beta=${L(divr, 3)}`) +
          eq(R`GUPPI_1=D_{12}\cdot\frac{p_2-c_2}{p_1}=D_{12}\cdot\frac{p^*-c}{p^*}=${L(guppi, 3)}`) +
          p(`El GUPPI (${L(guppi * 100, 1)} %) es la presión alcista inicial sobre el precio del bien 1 tras la fusión: es la fracción del margen de la rival que se recupera. El aumento efectivo del modelo es ${L(up * 100, 1)} %. La relación es de primer orden: un GUPPI alto señala potencial de efectos unilaterales y sirve de filtro antes de simular.`)),
        Q('Si la fusión genera una reducción de costos, ¿cuál debe ser el ahorro $\\Delta c$ por unidad para que el precio no suba?', [['$\\Delta c$ requerido', 2 * (pC - pN)]],
          p('El precio conjunto con costo $c-\\Delta c$ es $p^C(c-\\Delta c)=\\frac{\\alpha+(\\beta-\\gamma)(c-\\Delta c)}{2(\\beta-\\gamma)}$. Se iguala a $p^*$:') +
          eq(R`\frac{\alpha+(\beta-\gamma)(c-\Delta c)}{2(\beta-\gamma)}=p^*\ \Rightarrow\ \Delta c=c+\frac{\alpha}{\beta-\gamma}-2p^*=${L(2 * (pC - pN))}`) +
          p('Las eficiencias necesarias para compensar son grandes cuando los sustitutos son cercanos. Es la lógica del test de eficiencias: deben ser verificables, específicas de la fusión y traspasadas al consumidor.'))
      ]
    };
    const ES_KO = {
      nombre: 'Colusión',
      preguntas: [
        Q('Las firmas coordinan un precio común que maximiza el beneficio conjunto. Calcule precio, cantidad y beneficio por firma.', [['$p^C$', pC], ['$q^C$', qC], ['$\\pi^C$', piC]],
          eq(R`\max_p\ (p-c)\big(\alpha-(\beta-\gamma)p\big)\ \Rightarrow\ p^C=\frac{\alpha+(\beta-\gamma)c}{2(\beta-\gamma)}=${L(pC)}`) +
          eq(R`q^C=${L(qC)},\qquad \pi^C=(p^C-c)q^C=${L(piC)}`) +
          p(`Comparado con Nash: $p^C=${f2(pC)}>p^*=${f2(pN)}$ y $\\pi^C=${f2(piC)}>\\pi^*=${f2(piN)}$.`)),
        Q('Calcule el beneficio de desviarse unilateralmente y el $\\delta^*$ con castigo de reversión a Nash.', [['$p^D$', pD], ['$\\pi^D$', piD], ['$\\delta^*$', delta]],
          eq(R`p^D=\frac{\alpha+\beta c+\gamma p^C}{2\beta}=${L(pD)},\qquad q^D=${L(qD)},\qquad \pi^D=${L(piD)}`) +
          eq(R`\delta^*=\frac{\pi^D-\pi^C}{\pi^D-\pi^*}=\frac{${L(piD)}-${L(piC)}}{${L(piD)}-${L(piN)}}=${L(delta, 3)}`) +
          p(`${cercanos ? 'Con sustitutos cercanos la tentación de desviarse es grande (quita muchas ventas a la rival), aunque el castigo también es duro: el efecto neto depende de los parámetros.' : 'Con sustitutos lejanos la desviación rinde menos y la colusión es más sostenible.'}`))
      ]
    };
    const ES_LP = {
      nombre: 'Liderazgo en precios (Stackelberg)',
      preguntas: [
        Q('La firma 1 fija su precio primero y la firma 2 lo observa. Resuelva por inducción hacia atrás.', [['$p_1$ (líder)', pL], ['$p_2$ (seguidor)', pF], ['$\\pi_1$', piL], ['$\\pi_2$', piF]],
          p('<b>Seguidor:</b> mejor respuesta usual, $p_2(p_1)=\\frac{\\alpha+\\beta c+\\gamma p_1}{2\\beta}$.') +
          p('<b>Líder:</b> sustituye esa reacción en su demanda:') +
          eq(R`q_1(p_1)=\Big[\alpha\big(1+\tfrac{\gamma}{2\beta}\big)+\tfrac{\gamma c}{2}\Big]-\Big[\beta-\tfrac{\gamma^2}{2\beta}\Big]p_1=${L(A2)}-${L(B2, 3)}\,p_1`) +
          eq(R`\max_{p_1}(p_1-c)q_1(p_1)\ \Rightarrow\ p_1=\frac12\Big(\frac{${L(A2)}}{${L(B2, 3)}}+c\Big)=${L(pL)}`) +
          eq(R`p_2=${L(pF)},\qquad \pi_1=${L(piL)},\qquad \pi_2=${L(piF)}`) +
          p(`Ambos precios son mayores que en Nash (${f2(pN)}): el líder sube el precio porque sabe que el seguidor lo seguirá. Es lo opuesto de Stackelberg en cantidades: <i>comprometerse a un precio alto suaviza la competencia</i>. El seguidor gana más que el líder (${f2(piF)} vs ${f2(piL)}) porque subcotiza.`))
      ]
    };
    const fila = (n, p1, p2, pi1, pi2, cs) => `<tr><td>${n}</td><td>${f2(p1)}</td><td>${f2(p2)}</td><td>${f2(pi1 + pi2)}</td><td>${f2(cs)}</td><td>${f2(cs + pi1 + pi2)}</td><td>${f2(WPC - cs - pi1 - pi2)}</td></tr>`;
    const tabla = `<table class="cmp"><thead><tr><th>Estructura</th><th>p₁</th><th>p₂</th><th>Benef. industria</th><th>EC</th><th>W</th><th>Peso muerto</th></tr></thead><tbody>`
      + fila('Competencia perfecta (p = c)', c, c, 0, 0, csPC) + fila('Bertrand (Nash)', pN, pN, piN, piN, csN) + fila('Liderazgo en precios', pL, pF, piL, piF, csS) + fila('Colusión / Fusión', pC, pC, piC, piC, csC) + '</tbody></table>';
    const ES_CM = {
      nombre: 'Comparación',
      preguntas: [
        Q('Compare precios, beneficios y bienestar en todas las estructuras del mercado diferenciado.', [],
          tabla + `<ul class="lec">
            <li>Precios: $c<p^{Nash}<p^{liderazgo}<p^{C}$. El ordenamiento de beneficios es el mismo, y el de bienestar es el inverso.</li>
            <li>Con productos diferenciados, la competencia en precios no elimina el margen (a diferencia del caso homogéneo): el poder de mercado depende de la sustituibilidad.</li>
            <li>La fusión y la colusión conducen al mismo precio en este modelo. La diferencia es legal (artículo 3 vs. control de fusiones) y de sostenibilidad: la fusión es permanente; la colusión necesita $\\delta$ suficientemente alto.</li>
          </ul>`)
      ]
    };
    return { tabs: true, titulo: cercanos ? 'Mercado diferenciado con sustitutos cercanos' : 'Mercado diferenciado con sustitutos lejanos', enunciado,
      partes: [ES_BE, ES_EST, ES_FU, ES_KO, ES_LP, ES_CM] };
  }
})();
