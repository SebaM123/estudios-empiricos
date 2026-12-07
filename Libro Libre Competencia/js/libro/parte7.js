// Parte VII: institucionalidad en Chile. Basado en el libro de estudio FNE (capítulos 08 y 08b) y los documentos oficiales que ahí se resumen.
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Datos institucionales y cifras tomados de tus apuntes (libro de estudio FNE), que a su vez marcan varias cifras como "verificar". Confirma umbrales, plazos, topes y porcentajes en el DL 211 (bcn.cl) y en fne.gob.cl antes de citarlos.</p>';

  C.chile = `
    <h5>Origen y autor</h5>
    <p>El marco legal es el Decreto Ley N.° 211 (1973), cuyo texto refundido rige hoy. La reforma principal fue la Ley 20.945 (2016), que, según tus apuntes, introdujo el control de fusiones obligatorio y previo, aumentó las sanciones y permitió a la FNE iniciar estudios de mercado. La guía de fusiones horizontales de la FNE es de 2022 y es la fuente de los umbrales de concentración.</p>
    <h5>Idea central</h5>
    <p>Tres instituciones: la FNE investiga, controla fusiones, hace estudios y promueve la competencia; el TDLC juzga y resuelve consultas; la Corte Suprema conoce las reclamaciones. La teoría de este libro se aplica en cada una.</p>
    <h5>Qué significa</h5>
    <p>La colusión de núcleo duro se sanciona <i>per se</i>; el resto de las conductas (restricciones verticales, abuso de posición dominante, predación) se evalúa por sus efectos. En fusiones, los umbrales de HHI son un filtro, no una presunción.</p>
    <h5>Supuestos y límites</h5>
    <p>Varias cifras (umbrales de notificación, plazos, topes de multas, porcentajes de delación) cambian por resolución o ley; confirma las vigentes.</p>${nota}`;

  C.estudios = `
    <h5>Origen y autor</h5>
    <p>Desde la reforma de 2016, la letra p) del artículo 39 del DL 211 permite a la FNE iniciar estudios de mercado: análisis sectoriales de oficio que diagnostican problemas de competencia y concluyen con recomendaciones. Los once estudios (2017–2026) y sus informes finales están publicados en fne.gob.cl; tus apuntes los resumen y los vinculan con la teoría. Algunos contaron con la asesoría de economistas (por ejemplo, Juan Pablo Montero y Eduardo Saavedra en el estudio de gas, según tus apuntes).</p>
    <h5>Idea central</h5>
    <p>Un estudio parte de una hipótesis de falta de competencia, reúne datos propios, identifica limitantes y recomienda cambios regulatorios. No sanciona.</p>
    <h5>Qué significa</h5>
    <p>Muestra cómo se usa la economía en la práctica: problemas de agencia (medicamentos, textos escolares, compras públicas), sesgos del consumidor (rentas vitalicias, mercado fúnebre), barreras legales (notarios), colusión tácita y contratos verticales (gas).</p>
    <h5>Supuestos y límites</h5>
    <p>Los estudios dependen de la calidad de los datos disponibles; las cifras de impacto son estimaciones con supuestos explícitos.</p>${nota}`;

  const PVII = 'VIII. Institucionalidad en Chile';

  D.addCap({
    id: 'chile', parte: PVII, titulo: 'El sistema de libre competencia en Chile', ctx: 'chile',
    fams: ['fne'],
    sims: [{ nombre: 'Filtro de concentración de la FNE', modulo: 'sim_filtro' }],
    contenido: R`
<h3>18.1 Instituciones</h3>
<table class="cmp"><thead><tr><th>Institución</th><th>Rol</th></tr></thead><tbody>
<tr><td><b>FNE</b> (Fiscalía Nacional Económica)</td><td>Servicio público que investiga y persigue las infracciones ante el TDLC, revisa las operaciones de concentración, realiza estudios de mercado y promueve la competencia (<i>advocacy</i>).</td></tr>
<tr><td><b>TDLC</b> (Tribunal de Defensa de la Libre Competencia)</td><td>Tribunal especial e independiente: conoce y sanciona infracciones, resuelve consultas y recursos contra decisiones de la FNE en fusiones, y puede dictar recomendaciones normativas.</td></tr>
<tr><td><b>Corte Suprema</b></td><td>Conoce las reclamaciones contra las sentencias del TDLC.</td></tr></tbody></table>
<p>Los procedimientos ante el TDLC son <i>contenciosos</i> (demanda de la FNE o de un particular), <i>no contenciosos</i> (consultas de empresas sobre actos que pretenden realizar) y de <i>potestades normativas</i>.</p>

<h3>18.2 Los ilícitos del artículo 3</h3>
<p>La regla general sanciona todo hecho, acto o convención que impida, restrinja o entorpezca la libre competencia, o que tienda a producir esos efectos. Los ejemplos enumerados:</p>
<ul>
<li><b>a) Acuerdos entre competidores</b> (colusión): fijar precios, limitar producción, asignar zonas o cuotas, afectar licitaciones.</li>
<li><b>b) Abuso de posición dominante</b>: explotación abusiva o exclusión de rivales.</li>
<li><b>c) Prácticas predatorias</b> o de competencia desleal para alcanzar o mantener una posición dominante.</li>
<li><b>d) Participación cruzada</b> de directores o ejecutivos en empresas competidoras (<i>interlocking</i>), sobre ciertos umbrales.</li>
</ul>
<div class="res"><b>Estándar de análisis.</b> La colusión de núcleo duro se sanciona <i>per se</i> (basta acreditar el acuerdo). El resto de las conductas (restricciones verticales, abuso de posición dominante, predación) se evalúa en general con un análisis de efectos (regla de la razón), lo que conecta con la Parte VI del libro.</div>

<h3>18.3 Colusión: prueba, sanciones y delación</h3>
<ul>
<li><b>Prueba:</b> acuerdos explícitos (correos, actas) o prueba indirecta (precios paralelos no explicados por costos o demanda, comunicaciones, intercambio de información).</li>
<li><b>Sanciones administrativas:</b> multa de hasta el 30 % de las ventas de la línea involucrada o hasta el doble del beneficio; si no se puede determinar ninguno, hasta 60.000 UTA (verificar topes vigentes).</li>
<li><b>Sanciones penales:</b> presidio de 3 años y 1 día a 10 años; inhabilitación para cargos de dirección y para contratar con el Estado; la FNE tiene el monopolio de la acción penal.</li>
<li><b>Prescripción:</b> 5 años para colusión; 3 años para las demás infracciones.</li>
<li><b>Delación compensada:</b> el primero que aporta antecedentes precisos obtiene exención de multa y de responsabilidad penal; los siguientes pueden obtener una reducción. Es una carrera: solo el primero obtiene el mayor beneficio.</li>
</ul>

<h3>18.4 Control de fusiones</h3>
<p>Desde 2017 hay un régimen de <b>notificación obligatoria y previa</b> (suspensiva) si se cumplen los umbrales de ventas. Procedimiento: una <b>Fase 1</b> (del orden de 30 días hábiles) en que la FNE aprueba, aprueba con medidas o inicia la <b>Fase 2</b> (hasta 90 días hábiles, prorrogables): aprobación, aprobación con medidas o prohibición. Se puede reclamar ante el TDLC y la Corte Suprema (verificar plazos y umbrales vigentes).</p>
<h4>Cómo analiza la FNE (Guía 2022, según tus apuntes)</h4>
<ol>
<li><b>Mercado relevante</b> (producto, geográfico y temporal) con el test del monopolista hipotético (SSNIP).</li>
<li><b>Concentración</b> (HHI y $\Delta HHI$) como filtro inicial.</li>
<li><b>Efectos horizontales</b> unilaterales (razones de desvío, UPP/GUPPI) y coordinados.</li>
<li><b>Efectos verticales y de conglomerado.</b></li>
<li><b>Entrada:</b> probable, oportuna (en general no más de dos años) y suficiente.</li>
<li><b>Eficiencias:</b> suficientes, oportunas, traspasables al consumidor, propias de la operación y verificables.</li>
<li><b>Poder de negociación de los clientes</b> y <b>empresa en crisis</b> (requisitos copulativos).</li>
<li><b>Medidas de mitigación:</b> desinversiones, acceso a insumos, límites contractuales.</li>
</ol>
<h4>Umbrales de concentración</h4>
<table class="cmp"><thead><tr><th>HHI posoperación</th><th>Condición para descartar un análisis más profundo</th></tr></thead><tbody>
<tr><td>$<1.500$</td><td>Sin condiciones adicionales</td></tr>
<tr><td>Entre $1.500$ y $2.500$</td><td>$\Delta HHI<200$</td></tr>
<tr><td>$>2.500$</td><td>$\Delta HHI<100$</td></tr></tbody></table>
<p>Son un <b>filtro, no una presunción de ilicitud</b>: si se igualan o superan, o hay circunstancias especiales (un <i>maverick</i>, competidores cercanos, estructura propensa a la coordinación), se analiza con mayor detención.</p>

<h3>18.5 Estudios de mercado y <i>advocacy</i></h3>
<p>Además de sancionar, la FNE puede hacer estudios de mercado y promover la competencia ante otros organismos. Se tratan en el capítulo {{cap:estudios}}.</p>`
  });

  D.addCap({
    id: 'estudios', parte: PVII, titulo: 'Estudios de mercado de la FNE', ctx: 'estudios',
    fams: ['estudios'],
    contenido: R`
<h3>19.1 Qué es y cómo se hace un estudio</h3>
<p>Un estudio de mercado es un análisis sectorial de oficio que diagnostica problemas de competencia y recomienda cambios; no sanciona. Etapas típicas: (1) <b>lanzamiento</b> con una hipótesis de falta de competencia, (2) <b>recolección de información</b> (oficios, encuestas, <i>focus groups</i>, bases administrativas), (3) <b>análisis</b> del diagnóstico y las <i>limitantes</i>, (4) <b>informe preliminar</b> abierto a comentarios, (5) <b>informe final</b> con recomendaciones. Estructura repetida: objeto y alcance; diagnóstico (concentración, precios, márgenes, calidad); tres limitantes a la competencia; recomendaciones.</p>

<h3>19.2 Los once estudios y su lección económica</h3>
<table class="cmp"><thead><tr><th>Estudio (año de inicio)</th><th>Problema central</th><th>Concepto del libro</th></tr></thead><tbody>
<tr><td>1. Rentas vitalicias (2017)</td><td>Pensionados eligen mal; comisiones opacas</td><td>Demanda mal informada; economía del comportamiento</td></tr>
<tr><td>2. Notarios (2017)</td><td>Barreras legales a la entrada; precios regulados que no se respetan</td><td>Monopolio legal; regulación de entrada y de conducta</td></tr>
<tr><td>3. Medicamentos (2018)</td><td>El médico decide y el paciente paga; competencia por la receta</td><td>Problema de agencia; discriminación de precios; poder de negociación</td></tr>
<tr><td>4. Textos escolares (2018)</td><td>Licitaciones que desalientan la entrada; el colegio elige y el apoderado paga</td><td>Diseño de licitaciones; agencia; venta atada</td></tr>
<tr><td>5. Compras públicas (2019)</td><td>Pocos oferentes; convenio marco sin competencia real; tratos directos mal justificados</td><td>Definición de mercado; diseño de licitaciones</td></tr>
<tr><td>6. Gas (2020)</td><td>Tres mayoristas simétricos; márgenes rígidos a la baja; exclusividades</td><td>Colusión tácita; contratos verticales (Partes IV y VI)</td></tr>
<tr><td>7. Mercado fúnebre (2021)</td><td>Alta dispersión de precios y márgenes altos; sesgos del consumidor</td><td>Poder de mercado con demanda sesgada</td></tr>
<tr><td>8. Hospedaje</td><td>Plataformas (OTA) y arriendos de corto plazo</td><td>Plataformas y mercados de dos lados</td></tr>
<tr><td>9. Educación superior</td><td>Pregrado, 2007–2023</td><td>Información y elección del estudiante</td></tr>
<tr><td>10. Comercio electrónico</td><td>Bienes durables</td><td>Plataformas y competencia en línea</td></tr>
<tr><td>11. Medicamentos II (2026)</td><td>Persiste la baja penetración de bioequivalentes</td><td>Seguimiento del estudio 3</td></tr></tbody></table>

<h3>19.3 Cuatro estudios en detalle</h3>
<h4>Rentas vitalicias: demanda, no oferta</h4>
<p>El mercado parece competitivo (unas 15 compañías, baja concentración), pero el pensionado elige una sola vez en la vida con un sistema complejo. La cuota de mercado no sigue al precio (la compañía con 2,3 % de las mejores ofertas se quedó con 15,8 % de las rentas). Remedios: simplificar el certificado, que la mejor oferta sea la ganadora por defecto y limitar las comisiones. Impacto estimado: pensiones 2,4 % más altas (USD 61 millones anuales) si se elige la mejor oferta homogénea.</p>
<h4>Notarios: monopolio legal</h4>
<p>Derechos exclusivos, número fijo de notarías, precios por decreto desde 1998 y regulación detallada que impide usar tecnologías digitales. Margen operacional del 39 % frente a 23 % de un benchmark; costo total estimado de USD 138 a 149 millones al año (88 % a 95 % de los ingresos). Recomienda libre entrada, flexibilidad comercial, regulación tecnológica actualizable y un fiscalizador técnico nacional.</p>
<h4>Medicamentos: quién decide no paga</h4>
<p>El médico elige la marca y el paciente paga. Los laboratorios compiten por la receta (visitadores, fidelización), no por precio, y cada marca recetada se vuelve casi un monopolio. Las cadenas de farmacias pagan más que las clínicas (70 % más que el sector público, en idénticos productos) porque deben tener lo que los pacientes traen recetado y no pueden amenazar creíblemente con dejar de comprarlo: es <b>discriminación de precios por poder de negociación</b>. La política de intercambiabilidad no basta; se propone reforzar la prescripción por principio activo y facilitar la entrada de genéricos.</p>
<h4>Gas licuado: colusión tácita y contratos verticales</h4>
<p>Tres mayoristas parecidos, sin entrada nueva, contacto multimercado y pedidos frecuentes. Los precios "suben como cohete y bajan como pluma": el costo cayó de unos 600 a 300 pesos por kg, el precio de 950 a 750 pesos y el margen subió. El test de Borenstein y Shepard (1996) es consistente con baja intensidad competitiva. Los contratos mayorista–minorista traen exclusividad con salidas costosas, que cierran la entrada.</p>

<h3>19.4 Cómo se razona un estudio</h3>
<ol>
<li>¿La <b>estructura</b> (concentración, simetría, barreras) facilita el poder de mercado?</li>
<li>¿Los <b>precios y márgenes</b> responden a costos y demanda como en competencia?</li>
<li>¿Quién <b>decide</b> y quién <b>paga</b> (agencia)? ¿Hay sesgos o costos de búsqueda?</li>
<li>¿La <b>regulación</b> crea barreras o impide innovar?</li>
<li>¿Qué <b>política</b> ataca la causa: entrada, información, diseño de la licitación, arquitectura de la decisión?</li>
</ol>`
  });
})();
