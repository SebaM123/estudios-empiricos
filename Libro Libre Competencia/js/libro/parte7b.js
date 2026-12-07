// Parte VII (complemento): resto de los estudios de mercado de la FNE.
(function () {
  const D = DASH, R = String.raw;
  const ch = D.caps.find(c => c.id === 'estudios');
  if (!ch) return;
  ch.fams = ['estudios', 'estudios2'];
  ch.contenido += R`
<h3>19.5 Otros estudios en detalle</h3>
<h4>Textos escolares (2018): agencia y licitaciones</h4>
<p>Un mismo texto cuesta hasta 30 veces más en el mercado privado que en el público, sin diferencia de calidad en el paquete estándar. El IHH es cercano a 5.000 en ambos mercados. <b>Mercado público:</b> los participantes por ítem bajaron de 5,2 (2015) a 2,7 (2017); plazos de desarrollo e impresión demasiado cortos, licitación conjunta de contenido e impresión y alto costo de entrada. <b>Mercado privado:</b> quien elige (el colegio) no paga (problema de agencia, texto como bien de confianza), altos costos de búsqueda y debilitamiento del mercado de usados por la venta conjunta de textos y cuadernos. Recomendaciones: ampliar plazos, separar contenido e impresión, una plataforma de información y que el colegio internalice el costo.</p>
<h4>Compras públicas (2019): quien elige no paga</h4>
<p>Unos USD 10.000 millones al año adjudicados 55 % por licitación, 25 % por convenio marco y 20 % por trato directo. Hallazgos: en el 25 % de las licitaciones participa un solo oferente; en el convenio marco, el 78 % de los que se presentan entra (no hay competencia por la cancha) y no hay regla para elegir proveedor; el 58 % de los tratos directos no cumplía el estándar de justificación. Ahorro potencial de USD 290 a 855 millones al año (según tus apuntes). Recomendaciones: facultades normativas para ChileCompra, digitalización total, mejor definición de mercados y una regla clara en el convenio marco.</p>
<h4>Mercado fúnebre (2021–2023): sesgos y baja cotización</h4>
<p>Más de 850 funerarias; precio mediano de 782.428 pesos sin sepultación; markup medio de 1,77 sobre el costo marginal (hasta 3 en un mercado); piso de precios anclado a los beneficios mortuorios que el cliente no ve; dispersión de 467.000 pesos en funerales similares. La política central: que los consumidores coticen más. Si el 75 % de quienes cotizan una sola vez cotizara al menos dos, los precios caerían hasta 17 %; si lo hiciera el 90 %, hasta 29 %.</p>
<h4>Educación superior (2024–2026): información y decisión</h4>
<p>Pregrado 2007–2023. Los indicadores tradicionales (IHH, aranceles que subieron 26,4 % real entre 2010 y 2024, markups con la metodología de De Loecker–Eeckhout y funciones de producción tipo ACF) parecen mostrar poca competencia, pero tienen explicaciones alternativas (financiamiento, regulación de calidad, diferencias de calidad). Lo claro es que muchos estudiantes entran a carreras con <b>valor presente neto negativo</b>. Remedios: orientación vocacional, transparencia con un hito informativo obligatorio y revisión de barreras regulatorias (régimen estatal, aporte fiscal directo histórico, títulos y grados).</p>
<h4>Comercio electrónico (2024–2026): plataformas</h4>
<p>Ventas cercanas a USD 10.000 millones en 2025. Pocas plataformas (1P: Falabella 40–50 %; 3P: Mercado Libre 60–70 % en 2024). El 78 % de los consumidores cotiza en más de una plataforma (multihoming); los vendedores dependen de una sola (singlehoming). Riesgos analizados: influencia sobre la conducta comercial de los vendedores (KAM, algoritmos de precios, <i>Buy Box</i>), paridad de precios mediante mecanismos funcionalmente equivalentes y <i>self-preferencing</i> (sin evidencia robusta de sesgo sistemático).</p>
<h4>Hospedaje (2024) y medicamentos II (2026)</h4>
<p>El estudio de hospedaje analiza plataformas (OTA) y arriendos de corto plazo; el de medicamentos II, iniciado en junio de 2026, parte de que, pese a los avances posteriores a 2020, persiste la baja penetración de los bioequivalentes (continuación del estudio 3). Para ambos, consulta los informes en fne.gob.cl.</p>`;
})();
