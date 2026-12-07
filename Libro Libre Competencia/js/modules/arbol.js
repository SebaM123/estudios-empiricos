// Mapa de la competencia: árbol del mundo de la libre competencia, con enlaces a cada capítulo.
(function () {
  const D = DASH, el = D.el;
  // nodo: {t: título, q: pregunta, caps: [ids], hijos: [nodos]}
  const ARBOL = {
    t: 'Libre competencia', q: 'Que los mercados funcionen en beneficio de los consumidores y de la sociedad: precios cercanos a los costos, calidad e innovación.',
    hijos: [
      { t: 'A. ¿Cómo funciona un mercado?', q: 'Estructuras de mercado: de cuántas firmas hay y cómo compiten dependen el precio, la cantidad y el bienestar.', parte: 'I',
        hijos: [
          { t: 'La firma y el punto de comparación', q: 'La firma, sus costos y las fusiones; muchos oferentes pequeños: precio igual al costo marginal, máximo bienestar.', caps: ['firma', 'cperfecta'] },
          { t: 'Una sola firma (o un solo comprador)', q: 'Monopolio y discriminación de precios; monopsonio y firma dominante con franja competitiva.', caps: ['monopolio', 'monopsonio'] },
          { t: 'Pocas firmas', q: 'Cournot, Bertrand y Stackelberg; con productos diferenciados; con capacidad limitada.', caps: ['oligopolio', 'diferenciacion', 'capacidades'] },
          { t: 'Comparar estructuras', q: 'Un mismo mercado bajo distintas estructuras: la pregunta típica de examen.', caps: ['comparacion'] }
        ] },
      { t: 'B. ¿Cuánto poder de mercado hay?', q: 'Poder de mercado es cobrar sobre el costo marginal. No se observa directamente: hay que medirlo y estimarlo.', parte: 'II–III',
        hijos: [
          { t: 'Concepto y medición', q: 'Índice de Lerner, elasticidad y concentración (HHI).', caps: ['poder'] },
          { t: 'Estimarlo con datos (IO empírica)', q: 'Qué método corresponde a cada pregunta, con sus supuestos y limitaciones.', caps: ['mapaie'],
            hijos: [
              { t: 'Bien homogéneo', q: 'Demanda y oferta simultáneas; parámetro de conducta.', caps: ['empirica'] },
              { t: 'El método de estimación: GMM', q: 'Momentos, instrumentos, ponderación óptima y test J: la base de todo lo que sigue.', caps: ['gmm'] },
              { t: 'Bienes diferenciados: demanda', q: 'Elección discreta, de lo simple a lo flexible.', caps: ['logit', 'nested', 'blp'] },
              { t: 'Oferta y simulación', q: 'Costos implícitos, conducta y fusiones.', caps: ['condif'] },
              { t: 'Herramientas, productividad y casos', q: 'Instrumentos y GMM; funciones de producción; conducta y colusión aplicadas.', caps: ['herramientas', 'produccion', 'aplicaciones'] }
            ] }
        ] },
      { t: 'C. ¿Qué conductas amenazan la competencia?', q: 'Lo que el derecho de la competencia controla: acuerdos entre rivales, concentración y abusos de quien tiene poder.', parte: 'IV–VI',
        hijos: [
          { t: 'Entre competidores (horizontal)', q: 'Los rivales dejan de competir entre sí.',
            hijos: [
              { t: 'Colusión', q: 'Acuerdos sobre precios o cantidades: cuándo son sostenibles y cómo se disuaden.', caps: ['colusion', 'colusion2'] },
              { t: 'Fusiones', q: 'Control previo de concentraciones: efectos unilaterales, coordinados y eficiencias.', caps: ['fusiones'] }
            ] },
          { t: 'De una firma con poder (unilateral)', q: 'Una firma dominante usa su posición para dañar rivales o apropiarse de rentas.',
            hijos: [
              { t: 'Cadena de producción', q: 'Doble marginalización, negociación y restricciones verticales; la crítica de Chicago.', caps: ['verticales', 'chicago'] },
              { t: 'Estrategias de precios y exclusión', q: 'Discriminación de precios y sus prácticas; exclusividad y rebates; depredación, precio límite y costos de los rivales; paquetes y venta atada.', caps: ['exclusion', 'estrategia', 'discgrados', 'bundling', 'tying'] },
              { t: 'Poder de negociación y precios', q: 'Productos indispensables y venta bajo costo.', caps: ['musthave'] }
            ] }
        ] },
      { t: 'D. ¿Qué hacer cuando la competencia no basta?', q: 'Regulación: externalidades, monopolios naturales e información privada. Las herramientas son distintas, el objetivo es el mismo.', parte: 'VII',
        hijos: [
          { t: 'Externalidades y medio ambiente', q: 'Impuesto o cuota; permisos transables; transporte; cooperación climática.', caps: ['ambiental', 'permisos', 'transporte', 'clima'] },
          { t: 'Monopolio natural y mecanismos', q: 'Precios regulados y diseño de reglas con información privada.', caps: ['natural', 'mecanismos'] }
        ] },
      { t: 'E. Temas complementarios', q: 'Información imperfecta, decisiones en el tiempo, innovación y comercio: otras formas en que los mercados se alejan de la competencia perfecta.', parte: 'IX',
        hijos: [
          { t: 'Información y publicidad', q: 'Calidad no observable, costos de búsqueda y publicidad.', caps: ['informacion'] },
          { t: 'Dinámica e innovación', q: 'Bienes durables, patentes y competencia por innovar.', caps: ['durables', 'innovacion'] },
          { t: 'Comercio internacional', q: 'Dumping, mercados grises y política comercial estratégica.', caps: ['comercio'] }
        ] },
      { t: 'F. ¿Quién decide y cómo? (Chile)', q: 'Instituciones que aplican todo lo anterior a casos reales.', parte: 'VIII',
        hijos: [
          { t: 'Sistema chileno', q: 'DL 211, FNE y TDLC: ilícitos, prueba, sanciones y control de fusiones.', caps: ['chile'] },
          { t: 'Estudios de mercado', q: 'Cómo se analiza un sector completo y qué se recomienda.', caps: ['estudios', 'em01', 'em02', 'em03', 'em04', 'em05', 'em06', 'em07', 'em08', 'em09', 'em10', 'em11'] }
        ] }
    ]
  };

  const GUIA = [
    ['Dos competidores anuncian una fusión', ['fusiones', 'condif', 'poder']],
    ['Sospecha de acuerdo de precios entre rivales', ['colusion', 'colusion2', 'aplicaciones', 'chile']],
    ['Una firma dominante da descuentos si le compran solo a ella', ['exclusion', 'chicago']],
    ['Una empresa condiciona la venta de un producto a otro', ['tying', 'bundling']],
    ['Cobra distinto a distintos clientes: versiones, planes, descuentos, paquetes', ['discgrados', 'bundling', 'monopolio']],
    ['¿Cuánto subirán los precios? / estimar la demanda', ['mapaie', 'logit', 'nested', 'blp']],
    ['¿Cuánto se pierde con un monopolio o un oligopolio?', ['cperfecta', 'monopolio', 'oligopolio', 'comparacion']],
    ['Un proveedor mayorista y un minorista negocian', ['verticales', 'musthave']],
    ['Impuesto o cuota para una externalidad', ['ambiental', 'permisos', 'mecanismos']],
    ['Regular el precio de una red (agua, electricidad)', ['natural', 'mecanismos']],
    ['Ejercicio de prueba con funciones de demanda y costos', ['oligopolio', 'diferenciacion', 'comparacion']],
    ['Cómo se razona un estudio de mercado de la FNE', ['estudios', 'em03', 'em06', 'em07', 'chile', 'poder']]
  ];

  const link = id => { const c = D.caps.find(x => x.id === id); return c ? el('a', { href: '#/cap/' + id, class: 'chip-link' }, D.numCap(id) + '. ' + c.titulo) : null; };

  function nodo(n, nivel) {
    const body = el('div', { class: 'nodo-body' },
      el('p', { class: 'nodo-q' }, n.q || ''),
      n.caps ? el('div', { class: 'nodo-links' }, ...n.caps.map(link).filter(Boolean)) : null,
      ...(n.hijos || []).map(h => nodo(h, nivel + 1)));
    const tit = [n.t, n.parte ? el('span', { class: 'nodo-parte' }, 'Parte ' + n.parte) : null];
    if (!n.hijos) return el('div', { class: 'nodo hoja' }, el('div', { class: 'nodo-t' }, ...tit), body);
    const d = el('details', { class: 'nodo nivel' + nivel }, el('summary', { class: 'nodo-t' }, ...tit), body);
    if (nivel < 3) d.open = true;
    return d;
  }

  D.register({
    id: 'arbol', seccion: 'Inicio', titulo: 'Mapa de la competencia',
    render(root) {
      root.append(el('div', { class: 'cap-sup' }, 'Inicio'), el('h2', { class: 't' }, 'El mundo de la libre competencia'),
        el('p', { class: 'lead' }, 'Este es el mapa del libro. Parte de una pregunta general (¿cómo logramos que los mercados funcionen?) y se ramifica en las preguntas que se estudian en cada parte. Cada rama lleva al capítulo donde se desarrolla. Si olvidas dónde encaja algo, vuelve aquí.'));
      root.append(el('div', { class: 'card' }, el('h3', {}, 'Cómo se conecta todo'),
        el('p', { html: '<b>Estructura</b> del mercado → determina el <b>poder de mercado</b> → que se ejerce mediante <b>conductas</b> (acuerdos, fusiones, abusos) → que producen un <b>daño</b> (precios altos, menos variedad e innovación) → frente al cual actúan los <b>remedios</b> (prohibición, multas, condiciones) y, cuando la competencia no basta, la <b>regulación</b>. La IO empírica es la herramienta para <i>medir</i> cada eslabón con datos.' })));
      const t = el('div', { class: 'arbol' }, nodo(ARBOL, 0));
      root.append(t);
      root.append(el('h3', { style: 'margin-top:24px' }, 'Si me enfrento a esto, ¿dónde miro?'),
        el('div', { class: 'card' }, el('table', { class: 'cmp guia' }, el('tbody', {}, ...GUIA.map(([s, ids]) => el('tr', {}, el('td', {}, s), el('td', {}, ...ids.map(link).filter(Boolean))))))));
      root.append(el('div', { class: 'note', html: '<b>Cómo usar cada capítulo:</b> abre con <i>Antes de empezar</i> (qué es, por qué se estudia, qué pregunta responde), sigue con el <i>Contenido</i> (derivaciones), el <i>Contexto y autor</i> (origen de la idea y sus límites), los <i>Ejercicios</i> resueltos paso a paso y, al final, el <i>Simulador</i>.' }));
    }
  });
})();
