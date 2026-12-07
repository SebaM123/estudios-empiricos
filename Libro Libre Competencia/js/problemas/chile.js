// Parte VII: institucionalidad en Chile. Ejercicios numéricos basados en el libro de estudio FNE (capítulos 08 y 08b).
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'fne', nombre: 'FNE: fusiones y sanciones',
    casos: [
      { nombre: 'Filtro de concentración de la guía de fusiones de la FNE', sel: { t: 'hhi' } },
      { nombre: 'Multas y delación compensada', sel: { t: 'mul' } }
    ],
    gen(sel) { return sel.t === 'hhi' ? filtro() : multas(); }
  });
  DASH.addFamilia({
    id: 'estudios', nombre: 'Estudios de mercado',
    casos: [
      { nombre: 'Notarios: rentas y costo de la regulación', sel: { t: 'not' } },
      { nombre: 'Rentas vitalicias: dispersión de precios e impacto', sel: { t: 'rv' } },
      { nombre: 'Gas licuado: rockets and feathers', sel: { t: 'glp' } }
    ],
    gen(sel) { return { not: notarios, rv: rentas, glp: glp }[sel.t](); }
  });

  // ============ Filtro HHI ============
  function clasif(h, dH) {
    if (h < 1500) return 'por debajo de 1.500: sin condiciones adicionales (no se profundiza el análisis)';
    if (h <= 2500) return dH < 200 ? 'entre 1.500 y 2.500 con $\\Delta HHI<200$: por lo general no se profundiza' : 'entre 1.500 y 2.500 con $\\Delta HHI\\ge200$: supera el filtro, se analiza con mayor detención';
    return dH < 100 ? 'sobre 2.500 con $\\Delta HHI<100$: por lo general no se profundiza' : 'sobre 2.500 con $\\Delta HHI\\ge100$: supera el filtro, se analiza con mayor detención';
  }
  function filtro() {
    const sh = pick([[35, 25, 20, 10, 10], [30, 30, 20, 10, 10], [40, 20, 15, 15, 10], [25, 20, 20, 20, 15], [50, 20, 10, 10, 10]]);
    const par = pick([[2, 3], [3, 4], [1, 2], [0, 4]]);
    const [i, j] = par, si = sh[i], sj = sh[j];
    const h0 = sh.reduce((s, x) => s + x * x, 0), dH = 2 * si * sj, h1 = h0 + dH;
    const nuevo = sh.filter((_, k) => k !== i && k !== j).concat([si + sj]);
    const hh = nuevo.reduce((s, x) => s + x * x, 0);
    const enunciado = p(`Un mercado tiene cinco empresas con participaciones $${sh.join(',\\ ')}$ (%). Se fusionan las empresas con participaciones $${si}\\%$ y $${sj}\\%$. Aplique el filtro de concentración de la guía de fusiones de la FNE (según tus apuntes, Guía 2022; verifica los valores vigentes).`);
    return { titulo: 'Filtro de concentración (FNE)', enunciado, partes: [
      Q('Calcule el HHI antes y después de la fusión y el $\\Delta HHI$.', [['HHI antes', h0], ['HHI después', h1], ['$\\Delta HHI$', dH]],
        eq(R`HHI_0=\sum_is_i^2=${L(h0, 0)},\qquad \Delta HHI=2\,s_is_j=2\cdot${si}\cdot${sj}=${L(dH, 0)},\qquad HHI_1=${L(h1, 0)}`) +
        p(`Verificación recalculando con las participaciones nuevas: $${nuevo.join(',\\ ')}$ da ${L(hh, 0)}.`)),
      Q('Clasifique la operación según los umbrales: ¿se profundiza el análisis?', [['HHI después', h1], ['$\\Delta HHI$', dH]],
        p('Umbrales de la guía (según tus apuntes): <b>$HHI<1.500$</b>: sin condiciones adicionales; <b>entre 1.500 y 2.500</b>: $\\Delta HHI<200$; <b>sobre 2.500</b>: $\\Delta HHI<100$.') +
        p(`Aquí el HHI posterior es ${L(h1, 0)}, ${clasif(h1, dH)}.`) +
        p('Los umbrales son un <b>filtro, no una presunción de ilicitud</b>: aunque se superen, solo implican un análisis más detenido; y aunque no se superen, circunstancias especiales (un <i>maverick</i>, un competidor potencial con cuota pequeña, competidores cercanos con productos diferenciados, estructura propensa a la coordinación) pueden justificar mirar la operación.')),
      Q('¿Qué análisis adicionales haría la FNE si se supera el filtro?', [],
        '<ol><li><b>Mercado relevante</b> con el test del monopolista hipotético (SSNIP 5–10 %).</li><li><b>Efectos unilaterales</b>: razones de desvío y presión alcista (GUPPI/UPP) en mercados diferenciados.</li><li><b>Efectos coordinados</b>: estructura propensa a la colusión.</li><li><b>Efectos verticales y de conglomerado.</b></li><li><b>Entrada</b>: debe ser probable, oportuna (en general no más de dos años) y suficiente.</li><li><b>Eficiencias</b>: suficientes, oportunas, traspasables al consumidor, propias de la operación y verificables.</li><li><b>Poder de negociación de los clientes</b> y la defensa de empresa en crisis, con requisitos copulativos.</li></ol>' +
        p('Si hay riesgos, se proponen <b>medidas de mitigación</b> (desinversiones, acceso a insumos, límites contractuales). Las partes pueden recurrir ante el TDLC y luego ante la Corte Suprema.'))
    ] };
  }

  // ============ Multas y delación ============
  function multas() {
    const S = pick([50, 100, 200]), B = pick([5, 10, 20]), n = pick([3, 4, 5]), F = pick([20, 40]);
    const c30 = 0.3 * S, c2B = 2 * B;
    const enunciado = p(`Un cartel de $${n}$ empresas afectó una línea de productos con ventas anuales de $${S}$ millones de dólares y generó un beneficio económico (sobreprecio acumulado) de $${B}$ millones. Se sigue el régimen de sanciones descrito en tus apuntes (DL 211; verifica los topes vigentes).`);
    const exento = 0, red = 0.5 * F;
    return { titulo: 'Sanciones a la colusión y delación compensada', enunciado, partes: [
      Q('Calcule los topes de multa administrativa del TDLC: 30 % de las ventas de la línea y el doble del beneficio.', [['30 % de las ventas', c30], ['Doble del beneficio', c2B]],
        eq(R`0{,}30\times${S}=${L(c30)},\qquad 2\times${B}=${L(c2B)}`) +
        p(`Según tus apuntes, la multa puede ser de hasta el 30 % de las ventas de la línea involucrada o hasta el doble del beneficio, y, si no se puede determinar ninguno, hasta 60.000 UTA. Con estos datos el primer tope es ${c30 > c2B ? 'mayor' : 'menor'} que el segundo. <b>Verifica la regla exacta (si se aplica el mayor o el menor) en el DL 211.</b>`) +
        p('Además existe responsabilidad penal para las personas naturales (presidio de 3 años y 1 día a 10 años), con prescripción de 5 años para la colusión.')),
      Q('Suponga una multa base de $F=' + F + '$ millones por empresa. Con delación compensada (exención para la primera, reducción para la segunda y multa completa para las demás), calcule la multa esperada de cada rango. Use una reducción hipotética del 50 % para la segunda empresa.', [['1.ª en delatar', exento], ['2.ª en delatar', red], ['Sin delatar', F]],
        p('Los porcentajes de reducción dependen de la ley y de la guía de delación (<b>los 50 % son un supuesto del ejercicio</b>; verifica las cifras vigentes).') +
        eq(R`\text{primera}=0,\qquad \text{segunda}=(1-0{,}5)F=${L(red)},\qquad \text{resto}=F=${L(F)}`)),
      Q('Explique por qué la delación compensada desestabiliza los carteles: represente la decisión como un juego de carrera.', [],
        p('Solo el primero obtiene la exención total: eso convierte la delación en una <b>carrera</b>. Si todas las empresas creen que las otras pueden delatar, cada una prefiere delatar primero. Se rompe la confianza y la colusión es más difícil de sostener.') +
        eq(R`\text{pago de delatar primero}=0\ \ \gg\ \ \text{pago de no delatar}=-\rho\,F\ (\text{con probabilidad }\rho\text{ de ser detectado})`) +
        p('Por eso las autoridades combinan multas altas, probabilidad de detección y delación. La condición de colusión del capítulo de Colusión, $\\delta\\ge\\delta^*$, se vuelve más exigente al agregarse la opción de denunciar.'))
    ] };
  }

  // ============ Notarios ============
  function notarios() {
    const I = 156, m1 = 0.39, m0 = 0.23, ren = (m1 - m0) * I;
    const ef = 80, ind = pick([33, 44]);
    const tot = ren + ef + ind;
    const enunciado = p(`El estudio de mercado de notarios (según tus apuntes) encontró que los notarios obtienen márgenes operacionales del 39 % frente a 23 % de un benchmark intensivo en trabajo (desarrollo de software). Los ingresos anuales del notariado son de unos USD ${I} millones. Además estimó ahorros por ineficiencia productiva de al menos USD ${ef} millones con un sistema digital y costos indirectos (tiempo y transporte) de USD ${ind} millones.`);
    return { titulo: 'Notarios: cuantificar el costo de la regulación', enunciado, partes: [
      Q('Calcule las rentas monopólicas anuales (exceso de margen sobre el benchmark).', [['Exceso de margen (pts)', (m1 - m0) * 100], ['Rentas (USD millones)', ren]],
        eq(R`\text{renta}=(m_{notarios}-m_{bench})\times I=(0{,}39-0{,}23)\times${I}=${L(ren, 1)}`) +
        p('El benchmark con estructura de costos similar permite estimar cuánto del margen es renta por la entrada restringida. Corresponde al orden de USD 25 millones anuales que cita el estudio.')),
      Q('Sume los tres componentes del costo: rentas, ineficiencia productiva y costos indirectos. ¿Qué fracción de los ingresos del notariado es?', [['Costo total (USD millones)', tot], ['Fracción de los ingresos (%)', tot / I * 100]],
        eq(R`\text{total}=${L(ren, 1)}+${ef}+${ind}=${L(tot, 1)},\qquad \frac{\text{total}}{I}=${L(tot / I * 100, 1)}\%`) +
        p('El estudio estima un costo total de USD 138 a 149 millones al año, entre 88 % y 95 % de los ingresos del notariado: la regulación (entrada restringida, precios fijados en un decreto de 1998 y obligación de presencialidad) cuesta casi lo que factura.')),
      Q('¿Qué instrumentos de política propone el estudio y por qué atacan la causa y no el síntoma?', [],
        p('Tres obstáculos: <b>barreras legales a la entrada</b> (derechos exclusivos y número fijo), <b>regulación restrictiva de la conducta comercial</b> (solo persona natural, territorio asignado, precios por decreto) y <b>regulación detallada de la forma de prestar el servicio</b> (impide tecnologías digitales). Las recomendaciones, en cinco ejes: libre entrada con requisitos mínimos, flexibilizar la conducta comercial, definir la tecnología por regulación administrativa, estandarizar la información y cambiar el fiscalizador por un órgano técnico nacional.') +
        p('Atacan la causa, porque el problema no es la falta de rivalidad en un mercado abierto sino que la ley impide la entrada y la innovación.'))
    ] };
  }

  // ============ Rentas vitalicias ============
  function rentas() {
    const prima = 1863, dq = 309, imp1 = 2.4, imp2 = 3.5, usd1 = 61;
    const base = usd1 / (imp1 / 100), usd2 = base * imp2 / 100;
    const mejor = 2.3, cuota = 15.8;
    const enunciado = p('El estudio de rentas vitalicias (según tus apuntes) usó la base completa del SCOMP (unos 43 millones de ofertas, 2008–2017). Para una prima cercana a la mediana de 1.863 UF, la diferencia entre el tercer y el primer cuartil de las ofertas fue de unos 309 UF. Una compañía hizo la mejor oferta solo el 2,3 % de las veces y se quedó con 15,8 % de las rentas. Si los pensionados hubieran elegido la mejor oferta entre las homogéneas, las pensiones habrían subido 2,4 % (USD 61 millones al año); entre todas, 3,5 %.');
    return { titulo: 'Rentas vitalicias: un mercado "competitivo" con demanda mal informada', enunciado, partes: [
      Q('Exprese la dispersión de ofertas como porcentaje de la prima mediana.', [['Dispersión (%)', dq / prima * 100]],
        eq(R`\frac{Q3-Q1}{\text{prima}}=\frac{${dq}}{${prima}}=${L(dq / prima * 100, 1)}\%`) +
        p('En un mercado con productos casi idénticos y buena información, esa dispersión de precios no debería existir. Se mide con el <b>Money\'s Worth Ratio</b> (valor presente esperado de los pagos dividido por la prima).')),
      Q('Calcule la base de pensiones implícita y el impacto de elegir la mejor oferta entre todas.', [['Base (USD millones/año)', base], ['Impacto con la mejor entre todas (USD millones)', usd2]],
        eq(R`\text{base}=\frac{61}{0{,}024}=${L(base, 0)},\qquad 3{,}5\%\times\text{base}=${L(usd2, 0)}\ \text{millones}`) +
        p('Que la compañía con 2,3 % de mejores ofertas tenga 15,8 % de las rentas muestra que la cuota <b>no sigue al precio</b>: la razón entre cuota y frecuencia de mejor oferta es ' + L(cuota / mejor, 1) + ' veces.')),
      Q('¿Por qué hay baja concentración y aun así el mercado no es competitivo en precios? ¿Qué remedio propone el estudio?', [],
        p('El mercado <i>parece</i> competitivo (unas 15 compañías, entrada y salida), pero el pensionado elige una sola vez en la vida, con un sistema complejo y con intermediarios con incentivos distintos a los suyos (problema de agencia), un certificado con exceso de información y comisiones opacas. El problema es de <b>demanda</b> (sesgos de comportamiento), no de oferta.') +
        p('<b>Remedios:</b> simplificar el certificado, que la mejor oferta del SCOMP sea la ganadora por defecto (con <i>opt-out</i>), eliminar el remate y la oferta externa, y limitar las comisiones. Es arquitectura de la decisión (opciones por defecto), no más competidores.'))
    ] };
  }

  // ============ GLP ============
  function glp() {
    const c0 = 600, c1 = 300, p0 = 950, p1 = 750;
    const m0 = p0 - c0, m1 = p1 - c1, pt = (p0 - p1) / (c0 - c1);
    const enunciado = p('En el mercado de GLP, según el estudio de gas (EM06-2020) y tus apuntes, el costo del producto cayó de unos 600 a unos 300 pesos por kg a fines de 2014, mientras que el precio de venta pasó de 950 a 750 pesos por kg. Hay tres mayoristas parecidos entre sí, sin entrada nueva.');
    return { titulo: 'GLP: los precios suben como cohete y bajan como pluma', enunciado, partes: [
      Q('Calcule el margen por kg antes y después, y su variación.', [['Margen inicial', m0], ['Margen final', m1], ['Variación', m1 - m0]],
        eq(R`m_0=${p0}-${c0}=${m0},\qquad m_1=${p1}-${c1}=${m1},\qquad \Delta m=${m1 - m0}`) +
        p(`El margen sube de ${L(m0 / p0 * 100, 1)} % a ${L(m1 / p1 * 100, 1)} % del precio.`)),
      Q('Calcule el traspaso (pass-through) de la baja de costos al precio.', [['Traspaso', pt]],
        eq(R`\text{traspaso}=\frac{\Delta p}{\Delta c}=\frac{${p0 - p1}}{${c0 - c1}}=${L(pt, 3)}`) +
        p('En competencia con costos constantes y demanda lineal esperaríamos un traspaso alto; aquí solo dos tercios del ahorro llegan al precio, y los márgenes no volvieron a su nivel inicial. Es el patrón <i>rockets and feathers</i>.')),
      Q('¿Qué muestra el test de Borenstein y Shepard (1996) y por qué es evidencia de baja competencia?', [],
        p('En juegos repetidos, el margen que sostiene un acuerdo (tácito o explícito) crece con el valor esperado de las rentas futuras: los márgenes suben cuando se espera que la demanda crezca o que los costos bajen. Los resultados del estudio fueron consistentes con baja intensidad competitiva (pero no son prueba de colusión). Se suman factores estructurales que facilitan la coordinación: concentración alta, empresas simétricas, contacto multimercado, demanda estable y pedidos pequeños y frecuentes (que permiten detectar desvíos), además de contratos verticales de exclusividad que cierran la entrada.'))
    ] };
  }
})();
