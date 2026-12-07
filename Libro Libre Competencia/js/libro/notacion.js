// Notación por capítulo ("Símbolos de este capítulo") y glosario general.
(function () {
  const D = DASH, N = D.notacion = {};
  const n = (id, ...xs) => { N[id] = xs; };

  n('firma', ['$q$, $Q$', 'cantidad producida por una firma / total del mercado'], ['$C(q)$', 'costo total de producir $q$'], ['$F$', 'costo fijo: se paga aunque no se produzca'], ['$AC=C/q$', 'costo medio (por unidad)'], ['$MC=C\'(q)$', 'costo marginal: lo que cuesta producir una unidad más'], ['$S=AC/MC$', 'medida de escala; $S>1$ economías de escala'], ['MES', 'escala mínima eficiente: la producción que minimiza el costo medio'], ['$SC$', 'grado de economías de alcance']);
  n('cperfecta', ['$p$', 'precio'], ['$q$, $Q$', 'cantidad de una firma / del mercado'], ['$C(q)$, $MC$', 'costo total y costo marginal'], ['CVMe', 'costo variable medio (costo variable por unidad)'], ['$EC$, $EP$, $W$', 'excedente del consumidor, del productor y bienestar total ($W=EC+EP$)'], ['$t$', 'impuesto por unidad'], ['$\\varepsilon_s$, $\\varepsilon_d$', 'elasticidad de la oferta y de la demanda: cuánto cambia la cantidad (en %) cuando el precio cambia 1 %']);
  n('monopolio', ['$P(Q)$', 'demanda inversa: el precio al que se vende $Q$'], ['$IMg$', 'ingreso marginal: lo que aporta vender una unidad más (menor que el precio, porque hay que bajar el precio a todas)'], ['$CMg$, $c$', 'costo marginal (constante $c$ en los ejemplos)'], ['$a$, $b$', 'intercepto y pendiente de la demanda lineal $P=a-bQ$'], ['$\\varepsilon$', 'elasticidad precio de la demanda (en valor absoluto)'], ['$L$', 'índice de Lerner $=(P-c)/P$: cuánto del precio es margen'], ['$PM$', 'peso muerto: bienestar que se pierde']);
  n('monopsonio', ['$w(L)=\\alpha+\\beta L$', 'oferta de trabajo: salario necesario para contratar $L$'], ['$VPM=A-cL$', 'valor del producto marginal: lo que aporta el último trabajador'], ['$ME$', 'gasto marginal: lo que cuesta contratar uno más (incluye subir el salario a todos)'], ['$D(p)$, $S(p)$', 'demanda de mercado y oferta de la franja competitiva'], ['$s_d$', 'participación de mercado de la firma dominante'], ['$\\varepsilon_S$', 'elasticidad de la oferta de la franja']);
  n('oligopolio', ['$n$', 'número de firmas'], ['$q_i$, $Q_{-i}$', 'cantidad de la firma $i$ / de todas las demás'], ['$a$, $b$, $c$', 'demanda $P=a-bQ$ y costo marginal'], ['$s_i$', 'participación de mercado de la firma $i$'], ['$\\varepsilon$', 'elasticidad de la demanda de mercado'], ['HHI', 'índice de Herfindahl–Hirschman $=\\sum s_i^2\\cdot10000$'], ['Nash', 'equilibrio en que nadie quiere cambiar su decisión dada la de los demás']);
  n('diferenciacion', ['$\\theta$', 'costo de transporte (qué tanto le molesta al consumidor un producto lejano a su gusto)'], ['$x$', 'ubicación o característica del producto'], ['$s_j$', 'participación de mercado del producto $j$'], ['$\\varepsilon_{jj}$, $\\varepsilon_{jk}$', 'elasticidad propia y cruzada de la demanda'], ['$\\sigma$', 'grado de sustituibilidad']);
  n('capacidades', ['$K_i$', 'capacidad de producción de la firma $i$'], ['$c_0$', 'costo de instalar una unidad de capacidad'], ['SFE', 'equilibrio en funciones de oferta (las firmas anuncian cuánto ofrecen a cada precio)']);
  n('comparacion', ['$Q$, $P$', 'cantidad y precio de equilibrio'], ['$W$', 'bienestar total'], ['$\\pi$', 'beneficio']);
  n('poder', ['$L$', 'índice de Lerner'], ['$\\varepsilon$', 'elasticidad de la demanda'], ['$s_i$', 'participación de mercado'], ['HHI', 'índice de concentración (0 a 10.000)'], ['$CR_k$', 'razón de concentración: participación conjunta de las $k$ mayores firmas'], ['ECD', 'estructura–conducta–desempeño']);
  n('mapaie', ['NEIO', 'nueva organización industrial empírica'], ['IIA', 'independencia de alternativas irrelevantes'], ['BLP', 'Berry, Levinsohn y Pakes: modelo de coeficientes aleatorios'], ['IV', 'variables instrumentales'], ['GMM', 'método generalizado de momentos']);
  n('empirica', ['$\\lambda$', 'parámetro de conducta de Bresnahan: 0 competencia, $1/N$ Cournot, 1 colusión'], ['$Q=x\'\\beta+\\alpha p+\\varepsilon$', 'demanda: $x$ son desplazadores y $\\alpha<0$ el efecto del precio'], ['$mc=r\'\\gamma+\\lambda Q+\\omega$', 'oferta: costo marginal con desplazadores de costo $r$'], ['2SLS', 'mínimos cuadrados en dos etapas']);
  n('logit', ['$u_{ij}$', 'utilidad del consumidor $i$ si elige el producto $j$'], ['$\\delta_j$', 'utilidad media del producto $j$ (calidad menos precio)'], ['$\\varepsilon_{ij}$', 'gusto personal no observado'], ['$\\alpha$', 'sensibilidad al precio'], ['$\\xi_j$', 'calidad no observada por el econometrista'], ['$s_j$, $s_0$', 'participación del producto $j$ / del bien externo (no comprar)'], ['$M$', 'tamaño del mercado potencial']);
  n('nested', ['$\\sigma$', 'correlación dentro del nido, entre 0 y 1'], ['$g$', 'nido (grupo de sustitutos cercanos)'], ['$s_{j|g}$', 'participación de $j$ dentro de su nido'], ['$D_g$', 'valor inclusivo del nido $g$']);
  n('blp', ['$\\theta_1$, $\\theta_2$', 'parámetros lineales y no lineales (heterogeneidad)'], ['$D_i$, $\\nu_i$', 'demografía observada y gusto aleatorio del consumidor $i$'], ['$\\Pi$, $\\Sigma$', 'cuánto varían los gustos con la demografía / al azar'], ['$Z$', 'instrumentos'], ['$W$', 'matriz de ponderación de GMM']);
  n('condif', ['$\\Omega$', 'matriz de propiedad y sustitución: qué derivadas internaliza cada firma'], ['$mc$', 'costo marginal'], ['$D_{jk}$', 'razón de desvío de $j$ a $k$'], ['GUPPI', 'presión alcista de precios, en %']);
  n('gmm', ['$w_i$', 'datos de la observación $i$'], ['$\\theta$, $\\theta_0$', 'parámetros a estimar y su valor verdadero ($k$ de ellos)'], ['$g(w_i,\\theta)$', 'vector de $\\ell$ condiciones de momento: valen cero en $\\theta_0$'], ['$g_n(\\theta)$', 'promedio muestral de $g$'], ['$\\ell$, $k$', 'número de momentos y de parámetros; $\\ell>k$ es sobreidentificación'], ['$W$', 'matriz de ponderación: cuánto pesa cada momento'], ['$Q_n(\\theta)$', 'objetivo $g_n\'Wg_n$: distancia ponderada de los momentos a cero'], ['$G$', 'derivada esperada de los momentos respecto de los parámetros: cuánta información aportan'], ['$\\Omega$', 'varianza de los momentos: su ruido. $W^*=\\Omega^{-1}$ es la ponderación óptima'], ['$P_Z$', 'proyección sobre los instrumentos, $Z(Z\'Z)^{-1}Z\'$'], ['$J$', 'estadístico de Hansen: $n\\,g_n\'\\hat\\Omega^{-1}g_n\\sim\\chi^2_{\\ell-k}$'], ['$C$', 'test de diferencia en $J$: evalúa un subconjunto de instrumentos'], ['CUE', 'GMM con $\\Omega$ recalculada dentro del objetivo']);
  n('herramientas', ['$J$', 'estadístico de sobreidentificación'], ['$Z$', 'instrumentos'], ['$W$', 'matriz de ponderación'], ['$\\kappa$', 'módulo de contracción: mide qué tan rápido converge la iteración']);
  n('produccion', ['$y$, $l$, $k$, $m$', 'logaritmos de producto, trabajo, capital y materiales'], ['$\\omega$', 'productividad que la firma conoce y el econometrista no'], ['$\\varepsilon$', 'error de medición'], ['$\\mu$', 'markup (margen sobre costo)']);
  n('aplicaciones', ['$\\omega_t$', 'parámetro de conducta en el período $t$'], ['$\\beta^*$', 'factor de descuento crítico para sostener la colusión']);
  n('colusion', ['$\\delta$', 'factor de descuento: cuánto vale hoy 1 peso de mañana (entre 0 y 1)'], ['$\\pi^M_i$', 'beneficio por período de cada firma si todas cooperan (colusión)'], ['$\\pi^D$', 'beneficio del período en que una firma se desvía (traiciona)'], ['$\\pi^N$', 'beneficio por período en el equilibrio competitivo de Nash'], ['$\\delta^*$', 'factor de descuento mínimo para que la colusión se sostenga'], ['$\\rho$, $F$, $G$', 'probabilidad de detección, multa y ganancia de la colusión']);
  n('fusiones', ['$s_i$', 'participación de mercado'], ['HHI, $\\Delta HHI$', 'índice de concentración y su cambio por la fusión'], ['SSNIP', 'alza pequeña pero significativa y no transitoria del precio (5–10 %)'], ['$CL$', 'pérdida crítica de ventas'], ['$m$', 'margen $(p-c)/p$'], ['$D_{12}$', 'razón de desvío del producto 1 al 2'], ['GUPPI', 'presión alcista de precios']);
  n('verticales', ['$w$', 'precio mayorista (de la firma aguas arriba a la de aguas abajo)'], ['$p$', 'precio minorista'], ['$c$', 'costo de producción'], ['$T$, $F$', 'tarifa fija en una tarifa en dos partes']);
  n('chicago', ['RPM', 'precio de reventa impuesto'], ['AEC', 'competidor igualmente eficiente']);
  n('exclusion', ['$\\lambda$', 'probabilidad de que el entrante sea eficiente'], ['$c_I$, $c_E$', 'costo del incumbente / del entrante'], ['$v$', 'valoración del bien por el comprador'], ['AEC', 'test del competidor igualmente eficiente']);
  n('estrategia', ['$q_L$', 'producción límite que disuade la entrada'], ['$F$', 'costo fijo de entrada'], ['$\\pi_M$, $\\pi_D$', 'beneficio de monopolio y de duopolio'], ['$t$, $d$', 'alza de costo impuesta a la franja / al propio costo'], ['AVC', 'costo variable medio']);
  n('bundling', ['$v_A$, $v_B$', 'valoración del consumidor por los bienes $A$ y $B$'], ['$p_{AB}$', 'precio del paquete'], ['$\\rho$', 'correlación entre las valoraciones']);
  n('tying', ['$A$, $B$', 'bien atador y bien atado'], ['$u$, $w$', 'precios de los bienes en el modelo de Greenlee']);
  n('musthave', ['$\\alpha$', 'importancia relativa del bien must-have'], ['$s$', 'costo de compra por tienda (shopping cost)']);
  n('ambiental', ['$e$', 'emisiones'], ['$B(e)$', 'beneficio privado de emitir'], ['$d(e)$', 'daño de emitir'], ['$t$', 'impuesto a la emisión'], ['$\\tau$', 'permiso o cuota de emisiones']);
  n('permisos', ['$e_i$', 'emisiones de la firma $i$'], ['$\\bar e$', 'total de permisos'], ['$p_e$', 'precio del permiso']);
  n('transporte', ['$t$', 'impuesto o precio de congestión'], ['$B(\\cdot)$', 'beneficio privado']);
  n('natural', ['$AC$, $MC$', 'costo medio y marginal'], ['$\\lambda$', 'costo sombra de los fondos'], ['$\\varepsilon_i$', 'elasticidad del servicio $i$']);
  n('mecanismos', ['$\\theta$', 'tipo (costo privado) de la firma'], ['$t(\\cdot)$', 'transferencia'], ['VCG', 'mecanismo de Vickrey–Clarke–Groves']);
  n('clima', ['$N$', 'número de países'], ['$\\tau$', 'arancel a los que no participan'], ['$e$', 'emisiones']);
  n('chile', ['DL 211', 'ley chilena de libre competencia'], ['FNE', 'Fiscalía Nacional Económica'], ['TDLC', 'Tribunal de Defensa de la Libre Competencia']);
  n('estudios', ['HHI', 'índice de concentración'], ['FNE', 'Fiscalía Nacional Económica']);
  n('informacion', ['$q$', 'calidad del producto'], ['$m$', 'cuánto más valora el comprador la calidad que el vendedor'], ['$s$', 'costo de búsqueda'], ['$A$', 'gasto en publicidad'], ['$\\varepsilon_A$, $\\varepsilon_p$', 'elasticidad de la demanda a la publicidad / al precio']);
  n('durables', ['$\\delta$', 'factor de descuento'], ['$v$', 'valoración del servicio por período'], ['$p_1$, $p_2$', 'precios del primer y segundo período'], ['$v^*$', 'consumidor marginal que compra en el primer período']);
  n('innovacion', ['$c$, $c\'$', 'costo antes y después de la innovación'], ['$T$', 'duración de la patente (años)'], ['$r$', 'tasa de descuento'], ['$\\Delta$', 'reducción de costo por unidad']);
  n('comercio', ['$\\tau$', 'costo de transporte por unidad exportada'], ['$s$', 'subsidio por unidad exportada'], ['$W$', 'bienestar nacional']);

  // Glosario general
  D.GLOSARIO = [
    ['Letras griegas', [
      ['$\\alpha$', 'Sensibilidad de la demanda al precio (en logit); salario de reserva (monopsonio).'],
      ['$\\beta$', 'Pendiente (oferta de trabajo), o coeficiente de las características en la utilidad.'],
      ['$\\delta$', '<b>Factor de descuento</b>: cuánto vale hoy una unidad de beneficio que se recibe mañana. $\\delta=1/(1+r)$ con $r$ la tasa de interés. Cerca de 1: las firmas son pacientes. En logit, $\\delta_j$ es la utilidad media del producto $j$ (distinto uso: se aclara en cada capítulo).'],
      ['$\\varepsilon$', '<b>Elasticidad</b> de la demanda: cuánto cae la cantidad (en %) si el precio sube 1 %. $\\varepsilon=2$: un alza de 1 % baja la cantidad 2 %. En los modelos de elección discreta, $\\varepsilon_{ij}$ es además el gusto no observado del consumidor.'],
      ['$\\lambda$', 'Parámetro de conducta (Bresnahan); probabilidad de que el entrante sea eficiente (exclusión); costo sombra de fondos públicos (Ramsey).'],
      ['$\\mu$', 'Markup o margen sobre costo; en BLP, la parte de la utilidad que depende de heterogeneidad.'],
      ['$\\pi$', 'Beneficio por período ($\\pi^M$ monopolio, $\\pi^N$ Nash, $\\pi^D$ desvío).'],
      ['$\\rho$', 'Probabilidad de detección (multas); correlación (bundling).'],
      ['$\\sigma$', 'Correlación dentro del nido (logit anidado); sustituibilidad.'],
      ['$\\tau$', 'Costo de transporte o arancel; permiso de emisión.'],
      ['$\\theta$', 'Parámetros a estimar; costo de transporte (Hotelling); tipo privado (mecanismos).'],
      ['$\\xi$', 'Calidad del producto que el econometrista no observa.'],
      ['$\\Omega$', 'Matriz de propiedad y sustitución en la CPO de oferta.'],
      ['$\\Delta$', 'Cambio de una variable (ej.: $\\Delta HHI$).']]],
    ['Conceptos y siglas', [
      ['CMg / MC', 'Costo marginal: el costo de producir una unidad adicional.'],
      ['IMg / MR', 'Ingreso marginal: el ingreso adicional por vender una unidad más.'],
      ['Lerner ($L$)', '$(P-CMg)/P$: la fracción del precio que es margen. Va de 0 (competencia) a $1/\\varepsilon$ (monopolio).'],
      ['HHI', 'Suma de los cuadrados de las participaciones de mercado ($\\times10.000$). 10.000 es monopolio; $10.000/n$ con $n$ firmas iguales.'],
      ['Nash', 'Equilibrio en que cada firma elige lo mejor dado lo que hacen las demás; nadie quiere cambiar.'],
      ['Estrategia gatillo', 'Cooperar mientras todos cooperen y, si alguien se desvía, competir para siempre. El "gatillo" es la amenaza de volver a competir.'],
      ['SSNIP / monopolista hipotético', 'Test para definir mercados: ¿un monopolista de estos productos subiría el precio 5–10 % de forma rentable?'],
      ['GUPPI / UPP', 'Medidas de cuánto presionan al alza el precio los incentivos tras una fusión.'],
      ['IIA', 'Propiedad del logit: la razón entre dos participaciones no depende de otras alternativas (sustitución proporcional).'],
      ['IV, 2SLS, GMM', 'Métodos econométricos para corregir la endogeneidad del precio.'],
      ['AEC', 'Competidor igualmente eficiente: test para evaluar descuentos y precios.'],
      ['VCG', 'Mecanismo que induce a los participantes a decir la verdad.'],
      ['FNE / TDLC', 'Fiscalía Nacional Económica (investiga) / Tribunal de Defensa de la Libre Competencia (resuelve).'],
      ['DL 211', 'Ley chilena de libre competencia.']]]
  ];

  D.register({
    id: 'glosario', seccion: 'Inicio', titulo: 'Notación y glosario',
    render(root) {
      const el = D.el;
      root.append(el('div', { class: 'cap-sup' }, 'Inicio'), el('h2', { class: 't' }, 'Notación y glosario'),
        el('p', { class: 'lead' }, 'Los símbolos cambian de significado según el capítulo (por ejemplo, $\\delta$ es el factor de descuento en colusión y la utilidad media en logit). Aquí está el significado más frecuente de cada uno. Cada capítulo también trae su propio recuadro "Símbolos de este capítulo".'));
      D.GLOSARIO.forEach(([tit, filas]) => {
        root.append(el('h3', { style: 'margin-top:20px' }, tit),
          el('div', { class: 'card' }, el('table', { class: 'cmp' }, el('tbody', {}, ...filas.map(([s, t]) => el('tr', {}, el('td', { style: 'width:22%;font-weight:600' }, s), el('td', { html: t })))))));
      });
      D.mate(root);
    }
  });
})();
