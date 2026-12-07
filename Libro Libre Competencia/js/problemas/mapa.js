// IO empírica: casos de "¿qué modelo usaría, qué identifica y qué limitaciones tiene?"
(function () {
  const D = DASH, p = D.par;
  const Q = (enun, resp, sol) => ({ enun, resp, sol });
  const lista = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';

  DASH.addFamilia({
    id: 'mapaie', nombre: 'Elegir el modelo',
    casos: [
      { nombre: 'Seis situaciones: ¿qué modelo, qué identifica y qué limitaciones?', sel: {} },
      { nombre: 'Un mismo mercado, tres modelos: qué responde cada uno', sel: { t: 2 } }
    ],
    gen(sel) { return sel.t === 2 ? tres() : seis(); }
  });

  function seis() {
    const enunciado = p('Para cada situación identifique la pregunta, el modelo más adecuado, qué variación exógena se necesita, qué se puede concluir y qué <b>limitaciones</b> tiene la respuesta. El objetivo es razonar como lo haría un economista de una autoridad de competencia.');
    return { titulo: 'Casos de IO empírica', enunciado, partes: [
      Q('<b>Cemento regional.</b> Se dispone de precios y cantidades mensuales de un cemento homogéneo en una región (cuatro productores) y de costos de energía y flete por período. Se sospecha poder de mercado.', [],
        p('<b>Modelo:</b> bien homogéneo con datos agregados: estimar demanda y oferta con 2SLS y un parámetro de conducta (Bresnahan) o Cournot (Genesove y Mullin).') +
        lista(['<b>Variación necesaria:</b> costos de energía y flete como instrumentos de la demanda; desplazadores de demanda que roten su pendiente (precios de sustitutos, ciclo de la construcción).', '<b>Qué se concluye:</b> elasticidad de la demanda, costo marginal implícito y si la conducta está más cerca de competencia, Cournot o colusión.', '<b>Limitaciones:</b> si los desplazadores solo mueven la demanda en paralelo, competencia con costos crecientes y colusión son indistinguibles; Corts (1999): con colusión tácita las firmas responden poco a los shocks y el parámetro subestima el poder de mercado; no hay sustitución entre marcas ni dinámica de capacidad.'])),
      Q('<b>Cereales.</b> Se tienen ventas y precios semanales por marca y tienda, características del producto y costos de ingredientes.', [],
        p('<b>Modelo:</b> demanda de productos diferenciados: logit como benchmark, luego anidado o coeficientes aleatorios (BLP/Nevo) con efectos fijos por marca y período, y demografía de los hogares.') +
        lista(['<b>Variación necesaria:</b> instrumentos para el precio: precios en otros mercados geográficos (Hausman), costos, características de los rivales (BLP).', '<b>Qué se concluye:</b> elasticidades propias y cruzadas, márgenes y costos implícitos bajo Bertrand uniproducto o multiproducto, o colusión (Nevo); qué fracción del margen se debe a diferenciación, multiproducto o colusión.', '<b>Limitaciones:</b> logit impone IIA; BLP necesita instrumentos fuertes y optimiza una función no convexa (óptimos locales); la conducta se contrasta con costos independientes y es sensible a errores en la demanda.'])),
      Q('<b>Fusión entre dos marcas de cerveza.</b> La autoridad debe estimar si subirán los precios; hay ventas por marca, precios y costos aproximados.', [],
        p('<b>Modelo:</b> primero un cribado con razones de desvío y GUPPI/UPP; si hay riesgo, simulación de fusión con una demanda estimada (logit anidado o BLP) y costos recuperados de la CPO.') +
        lista(['<b>Variación necesaria:</b> la misma de la estimación de demanda; para la razón de desvío, datos de sustitución (encuestas, cambios de precio, entrada).', '<b>Qué se concluye:</b> alza de precios de primer orden y efecto sobre el consumidor; eficiencias necesarias para compensar.', '<b>Limitaciones:</b> el resultado depende de la forma funcional de la demanda y de la conducta supuesta; no incluye entrada ni reposicionamiento; se supone estática la competencia. Los análisis de primer orden (UPP) son una cota, no una predicción del equilibrio.'])),
      Q('<b>Cartel de vitaminas.</b> Se conocen las fechas de inicio y término del cartel, y la entrada de productores chinos cambió el número de oferentes. Se pide el sobreprecio.', [],
        p('<b>Modelo:</b> pass-through y conducta (Igami y Sugaya): estimar el traspaso de costos por subperíodos con instrumentos de costos y demanda (elasticidad y curvatura), e invertir para recuperar la conducta; estudio de evento en torno a la entrada y al fin del cartel; estimar la restricción de incentivos.') +
        lista(['<b>Variación necesaria:</b> shocks de costos (insumos químicos, energía, flete), entrada exógena, fechas del cartel.', '<b>Qué se concluye:</b> parámetro de conducta por período, sobreprecio frente al contrafactual competitivo y sostenibilidad ($\\beta^*$).', '<b>Limitaciones:</b> el traspaso depende de la curvatura de la demanda (lineal vs. isoelástica); con pocos períodos las estimaciones son imprecisas; el contrafactual supone que el resto del mercado no cambia.'])),
      Q('<b>Productividad de plantas.</b> Un panel de plantas manufactureras con producción, trabajo, capital, materiales e inversión. ¿Cómo estimar la productividad y los markups?', [],
        p('<b>Modelo:</b> función de producción con función de control: Olley–Pakes (inversión), Levinsohn–Petrin (materiales) o Ackerberg–Caves–Frazer (corrección de colinealidad); luego markups $\\mu=\\theta_m/\\alpha_m$ (De Loecker y Warzynski).') +
        lista(['<b>Variación necesaria:</b> panel con proxy monótono de la productividad y supuestos de temporalidad de la elección de insumos.', '<b>Qué se concluye:</b> elasticidades del producto, productividad por planta y su evolución; markups por planta.', '<b>Limitaciones:</b> monotonicidad (inversión positiva en OP); colinealidad funcional (LP, resuelta por ACF); selección por salida; y con ingresos en lugar de cantidades, los markups pueden mezclarse con diferencias de precios y de demanda (crítica posterior a los markups estimados con funciones de producción, descrita en términos generales).'])),
      Q('<b>Subsidio aleatorio a entrantes.</b> Un proyecto puede subsidiar al azar a potenciales comerciantes de un mercado agrícola para variar el número de oferentes.', [],
        p('<b>Modelo:</b> experimento aleatorio más modelo estructural de conducta (Bergquist y Dinerstein): shocks de costos para el traspaso, descuentos a consumidores para la curvatura de la demanda y entrada subsidiada para el número de firmas.') +
        lista(['<b>Variación necesaria:</b> asignación aleatoria; datos de precios y cantidades por mercado.', '<b>Qué se concluye:</b> traspaso, conducta (aquí cercana a colusión) y bienestar bajo escenarios contrafactuales (de colusión a Cournot).', '<b>Limitaciones:</b> costo y escala del experimento; validez externa (Kenia, maíz); los efectos de entrada dependen de contactos sociales y costos fijos; el modelo estructural impone supuestos sobre la conducta.']))
    ] };
  }

  function tres() {
    const enunciado = p('Un mismo mercado puede abordarse con distintos modelos. Compare qué pregunta responde cada uno y qué puede salir mal.');
    return { titulo: 'Tres modelos para un mismo mercado', enunciado, partes: [
      Q('Compare el parámetro de conducta de Bresnahan, la matriz $\\Omega$ de Nevo y el pass-through de Igami y Sugaya: ¿qué datos usa cada uno y qué asume?', [],
        '<table class="cmp"><thead><tr><th></th><th>Bresnahan</th><th>Matriz $\\Omega$ (Nevo)</th><th>Pass-through</th></tr></thead><tbody><tr><td>Producto</td><td>Homogéneo</td><td>Diferenciado</td><td>Homogéneo (o diferenciado con cuidado)</td></tr><tr><td>Datos</td><td>Agregados de mercado</td><td>Cuotas y precios por producto</td><td>Precios y costos por período</td></tr><tr><td>Variación clave</td><td>Rotaciones de la demanda</td><td>Costos independientes</td><td>Shocks de costos y entrada</td></tr><tr><td>Qué estima</td><td>$\\lambda\\in[0,1]$</td><td>Hipótesis de conducta (Bertrand, multiproducto, colusión)</td><td>$\\omega_t$ por período</td></tr><tr><td>Supuesto crítico</td><td>Conducta estática (Corts)</td><td>Demanda bien estimada</td><td>Curvatura de la demanda</td></tr><tr><td>Si falla</td><td>Subestima poder de mercado con colusión tácita</td><td>Confunde elasticidad y conducta</td><td>Conclusiones absurdas si la curvatura es incorrecta</td></tr></tbody></table>'),
      Q('Si solo tengo precios y cantidades agregadas, ¿puedo estimar sustitución entre marcas? ¿Y cuál sería el paso siguiente?', [],
        p('No: con datos agregados del mercado solo se identifica la elasticidad del mercado, no los patrones de sustitución entre productos. Para estimarlos se necesitan <b>cuotas por producto</b> (y características). Mientras tanto se pueden usar <b>razones de desvío</b> de encuestas o de cambios de precio como cribado de una fusión (GUPPI) y comprobar la sensibilidad del resultado a la elasticidad supuesta.')),
      Q('Dos estudios estiman distinto parámetro de conducta en el mismo mercado: uno con demanda lineal y otro con isoelástica. ¿Qué explica la diferencia y cómo se zanja?', [],
        p('La conducta se infiere de relaciones (margen, traspaso) que dependen de la <b>curvatura</b> de la demanda; con formas funcionales distintas el mismo dato implica conductas distintas (ver el ejercicio de pass-through). Se zanja con variación exógena que identifique la curvatura (descuentos aleatorios, shocks de demanda) o con una forma más flexible, y reportando la sensibilidad. La lección: <b>un parámetro estimado es un resultado del modelo, no solo del dato</b>.'))
    ] };
  }
})();
