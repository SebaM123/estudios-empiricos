// Parte III: mapa de la IO empírica (evolución, qué modelo para qué caso, limitaciones). Va primero en la parte.
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Combina tus apuntes (ApunteOrg) con mi conocimiento general de la literatura; fechas y referencias de memoria: verifícalas antes de citarlas. Las críticas más recientes (por ejemplo, a los markups estimados con funciones de producción) están descritas en términos generales.</p>';

  C.mapaie = `
    <h5>Origen y autor</h5>
    <p>Es un capítulo de orientación, no un modelo de un autor. Organiza la evolución de la literatura: del paradigma estructura–conducta–desempeño (Bain, 1951, 1956) a la nueva IO empírica (Bresnahan, 1982; Porter, 1983), la estimación de demanda con elección discreta (McFadden; Berry, 1994; Berry, Levinsohn y Pakes, 1995; Nevo, 2001), la estimación de funciones de producción (Olley y Pakes, 1996; Levinsohn y Petrin, 2003; Ackerberg, Caves y Frazer, 2015) y la combinación de experimentos con modelos estructurales (Bergquist y Dinerstein, 2020). Haile (2022), citado en tus apuntes, discute qué es un modelo y qué es identificación.</p>
    <h5>Idea central</h5>
    <p>No hay un modelo "mejor": cada uno responde una pregunta con ciertos datos y supuestos. Elegir bien exige saber qué se observa, qué variación exógena hay y qué pregunta se quiere responder (demanda, costos, conducta, productividad, bienestar o un contrafactual).</p>
    <h5>Qué significa</h5>
    <p>Un resultado empírico vale lo que valen sus supuestos de identificación y su forma funcional. Por eso cada capítulo de esta parte termina en sus limitaciones.</p>${nota}`;

  D.addCap({
    id: 'mapaie', parte: 'III. IO empírica', orden: -1, titulo: 'Mapa de la IO empírica: evolución, qué modelo usar y limitaciones', ctx: 'mapaie',
    fams: ['mapaie'],
    sims: [{ nombre: 'Selector de modelo', modulo: 'sim_selector' }],
    contenido: R`
<h3>0.1 Cómo evolucionó el campo</h3>
<p>La IO empírica se movió de correlaciones entre industrias hacia modelos que explicitan cómo se forman precios y cantidades. Cada etapa corrigió una limitación de la anterior y creó nuevas.</p>
<table class="cmp"><thead><tr><th>Etapa</th><th>Idea</th><th>Qué corrigió</th><th>Limitación que dejó</th></tr></thead><tbody>
<tr><td><b>1. Estructura–conducta–desempeño</b> (Bain, 1950s)</td><td>Regresar márgenes contra concentración entre industrias</td><td>Primer vínculo empírico entre estructura y poder de mercado</td><td>Márgenes contables no son económicos; la concentración es endógena (Demsetz, 1973); crítica de Lucas: los parámetros cambian con la estructura</td></tr>
<tr><td><b>2. Nueva IO empírica</b> (Bresnahan 1982, Porter 1983)</td><td>Estimar demanda y oferta de una industria; la conducta como parámetro</td><td>Usa el comportamiento óptimo para <i>inferir</i> costos y márgenes</td><td>Identificación exigente (rotaciones de la demanda); Corts (1999): mide variación, no nivel, en contextos dinámicos</td></tr>
<tr><td><b>3. Demanda con elección discreta</b> (McFadden; Berry 1994; BLP 1995; Nevo 2001)</td><td>Modelar la elección entre productos diferenciados con características</td><td>Permite elasticidades y sustitución por producto; contrafactuales (fusiones)</td><td>Logit impone IIA; BLP exige datos por producto, buenos instrumentos y mucho cómputo; la conducta se supone o se contrasta</td></tr>
<tr><td><b>4. Funciones de producción</b> (OP 1996, LP 2003, ACF 2015)</td><td>Estimar productividad con funciones de control</td><td>Maneja la simultaneidad entre insumos y productividad</td><td>Supuestos de monotonicidad y temporalidad; colinealidad funcional (ACF); la interpretación de markups depende de supuestos</td></tr>
<tr><td><b>5. Experimentos y pass-through</b> (Bergquist y Dinerstein 2020; Igami y Sugaya 2022)</td><td>Usar variación exógena (aleatoria o natural) para identificar conducta y demanda</td><td>Identificación más creíble</td><td>Costo, validez externa y que dependen de supuestos sobre la curvatura de la demanda</td></tr></tbody></table>
<p>El hilo común: <b>un resultado empírico es la combinación de un modelo y de variación exógena</b> (Haile, 2022). Un modelo es un conjunto de estructuras admisibles; la identificación dice si los datos distinguen entre ellas.</p>

<h3>0.2 Cuál modelo usar según el caso</h3>
<table class="cmp"><thead><tr><th>Caso (producto y datos)</th><th>Pregunta</th><th>Modelo</th><th>Qué necesita</th><th>Qué no puede hacer</th></tr></thead><tbody>
<tr><td>Bien <b>homogéneo</b>, datos agregados de mercado (precio, cantidad)</td><td>Elasticidad de la demanda; ¿competencia o colusión?</td><td>Oferta y demanda simultáneas por 2SLS; parámetro de conducta (Bresnahan) o Cournot</td><td>Desplazadores de costos y de demanda; rotaciones de la demanda</td><td>Sustitución entre marcas; distinguir colusión dinámica (Corts)</td></tr>
<tr><td>Producto <b>diferenciado</b>, ventas y precios por producto y mercado</td><td>Elasticidades propias y cruzadas</td><td>Logit → logit anidado → coeficientes aleatorios (BLP)</td><td>Cuotas, precios, características; instrumentos (costos, rivales, Hausman)</td><td>Logit: patrones de sustitución realistas (IIA); BLP: no sustituye una buena identificación</td></tr>
<tr><td>Diferenciado, sospecha de colusión o poder de mercado</td><td>¿Qué conducta es consistente con los datos?</td><td>Demanda + matriz $\Omega$ (Nevo): contrastar costos implícitos por hipótesis</td><td>Información independiente de costos o desplazadores de costos</td><td>Probar la conducta si la demanda está mal estimada</td></tr>
<tr><td>Fusión entre dos marcas</td><td>¿Cuánto suben los precios?</td><td>Cribado: razón de desvío, GUPPI/UPP; luego simulación con demanda estimada</td><td>Razones de desvío, márgenes; demanda y costos</td><td>Entrada, reposicionamiento y eficiencias (salvo que se modelen)</td></tr>
<tr><td>Cartel con fechas conocidas o shocks exógenos</td><td>Sobreprecio; sostenibilidad</td><td>Pass-through y conducta (Igami y Sugaya); estimación de la restricción IC; estudios de evento</td><td>Shocks de costos, entrada, demanda; datos por período</td><td>Evitar la dependencia de la curvatura de la demanda</td></tr>
<tr><td>Panel de plantas o firmas</td><td>Productividad; markups</td><td>Funciones de producción (OP, LP, ACF) y markups tipo De Loecker–Warzynski</td><td>Panel con insumos, producto, proxy (inversión o materiales)</td><td>Separar markups de otras diferencias si faltan precios o cantidades</td></tr>
<tr><td>Una política que se puede aleatorizar o un shock natural</td><td>Efecto causal sobre precios y conducta</td><td>Experimento más modelo estructural (Bergquist y Dinerstein)</td><td>Diseño, costo, tamaño muestral</td><td>Extrapolar fuera del contexto sin modelo</td></tr></tbody></table>

<h3>0.3 Escalera de complejidad en la demanda</h3>
<table class="cmp"><thead><tr><th></th><th>MCO/2SLS lineal</th><th>Logit</th><th>Logit anidado</th><th>BLP</th></tr></thead><tbody>
<tr><td>Datos</td><td>Agregados de mercado</td><td>Cuotas por producto</td><td>Cuotas y agrupaciones</td><td>Cuotas, características, a veces demografía</td></tr>
<tr><td>Sustitución</td><td>Solo agregada</td><td>IIA (proporcional a cuotas)</td><td>Mayor dentro del nido</td><td>Flexible: depende de características</td></tr>
<tr><td>Parámetros</td><td>Pocos</td><td>Pocos</td><td>Uno más ($\sigma$)</td><td>Muchos; no lineales</td></tr>
<tr><td>Estimación</td><td>2SLS</td><td>2SLS (inversión de Berry en forma cerrada)</td><td>2SLS con instrumento para la cuota intra-nido</td><td>GMM con contracción y optimización no lineal</td></tr>
<tr><td>Riesgo principal</td><td>Forma funcional</td><td>Sustitución irreal</td><td>Elección arbitraria de nidos</td><td>Instrumentos débiles, óptimos locales, cómputo</td></tr></tbody></table>
<p>Regla práctica: <b>empezar simple</b> (logit, 2SLS) para tener un benchmark y ver qué mueve los resultados, y subir de complejidad solo si el patrón de sustitución importa para la pregunta (por ejemplo, en una fusión entre marcas cercanas).</p>

<h3>0.4 Limitaciones que atraviesan todos los modelos</h3>
<ul>
<li><b>Endogeneidad:</b> el precio responde a la calidad no observada y a shocks; sin instrumentos válidos, MCO es sesgado. Instrumentos débiles dan estimadores poco confiables.</li>
<li><b>Forma funcional:</b> la curvatura de la demanda determina el traspaso de costos y el efecto de una fusión; resultados distintos con demanda lineal o isoelástica.</li>
<li><b>Conducta supuesta:</b> el costo marginal inferido depende de la hipótesis de conducta; un error en la demanda o en la conducta se confunde con colusión.</li>
<li><b>Dinámica:</b> modelos estáticos ignoran entrada, inversión, aprendizaje y colusión dinámica (Corts, 1999).</li>
<li><b>Datos:</b> agregación, mercados mal definidos, falta de precios y cantidades (se usan ingresos), selección de la muestra (sobrevivientes).</li>
<li><b>Interpretación causal:</b> un parámetro identificado bajo ciertos supuestos no es un hecho de la naturaleza; hay que comprobar robustez a supuestos alternativos.</li>
<li><b>Validez externa:</b> un experimento mide un efecto en un contexto; extrapolar exige un modelo.</li>
</ul>

<h3>0.5 Cómo usar los capítulos siguientes</h3>
<ol>
<li><b>NEIO con bienes homogéneos:</b> oferta y demanda simultáneas, parámetro de conducta y la crítica de Corts.</li>
<li><b>Logit:</b> el modelo base de elección discreta, con su derivación, IIA, elasticidades y bienestar.</li>
<li><b>Logit anidado:</b> cuando hay segmentos claros (por ejemplo, modos de transporte).</li>
<li><b>Coeficientes aleatorios (BLP):</b> heterogeneidad de consumidores, contracción y GMM.</li>
<li><b>Oferta, conducta y fusiones con diferenciación:</b> costos implícitos, contraste de conducta y simulación.</li>
<li><b>Herramientas, funciones de producción y aplicaciones:</b> instrumentos, GMM, métodos numéricos, productividad y casos de conducta y colusión.</li>
</ol>
<p>Cada modelo de demanda empieza con <i>cuándo tiene sentido</i> y termina con <i>sus limitaciones</i>. Usa el <i>selector</i> de esta pestaña para ver qué modelo recomienda cada combinación de producto, datos, variación exógena y pregunta.</p>`
  });
})();
