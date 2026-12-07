// Contexto de cada modelo: origen y autor, idea central, qué significa, límites y lecturas.
// Se muestra con el botón "Contexto del modelo y autor" (por capítulo) o "Contexto y autor" (por escenario).
// Claves: id del capítulo, o "idCapítulo:Nombre del escenario".
(function () {
  const ctx = (o) => `
    <h5>Origen y autor</h5>${o.origen}
    <h5>Idea central</h5>${o.idea}
    <h5>Qué significa</h5>${o.significa}
    ${o.limites ? '<h5>Supuestos y límites</h5>' + o.limites : ''}
    ${o.lecturas ? '<h5>Para leer más</h5>' + o.lecturas : ''}`;
  const nota = '<p class="nota">Autores, fechas y obras según mi conocimiento; verifica las citas antes de usarlas en un trabajo formal.</p>';

  DASH.contextos = {

    // ========================= UN MISMO MERCADO =========================
    mismo: ctx({
      origen: '<p>Es un ejercicio de método más que un modelo de un autor: la economía industrial moderna (Tirole, <i>The Theory of Industrial Organization</i>, 1988) enseña los modelos de oligopolio comparándolos sobre un mismo mercado, para aislar qué parte del resultado viene de la estructura y qué parte de los datos.</p>',
      idea: '<p>Se fija la demanda y los costos y se cambia solo lo estratégico: ¿las firmas toman el precio como dado?, ¿eligen precio o cantidad?, ¿deciden a la vez o en secuencia?, ¿cuántas son?, ¿se coordinan?</p>',
      significa: '<p>El poder de mercado no es una propiedad del producto sino de la interacción. El mismo mercado puede dar $P=c$ (Bertrand), un margen intermedio (Cournot, Stackelberg) o el precio de monopolio (cartel). Esa jerarquía es lo que la autoridad de competencia intenta evaluar al mirar concentración, barreras y capacidad de reacción.</p>',
      limites: '<p>Demanda lineal, costos marginales constantes y producto homogéneo. Los órdenes de magnitud dependen de esas formas funcionales; las conclusiones cualitativas (ranking de cantidades, precios y bienestar) son más robustas.</p>',
      lecturas: '<p>Tirole (1988), caps. 5 y 6; Vives (1999), <i>Oligopoly Pricing</i>.</p>' + nota
    }),
    'mismo:Competencia perfecta': ctx({
      origen: '<p>La idea de que los precios coordinan sin que nadie los fije viene de Adam Smith (1776, la "mano invisible"). Walras (1874) la formalizó en equilibrio general y Marshall (1890) popularizó las curvas de oferta y demanda y los excedentes. Dupuit (1844) ya había definido el beneficio del consumidor y la pérdida por un impuesto. Arrow y Debreu (1954) demostraron las condiciones bajo las cuales el equilibrio existe, y de ahí sale el primer teorema del bienestar.</p>',
      idea: '<p>Cuando nadie puede influir en el precio, cada firma produce hasta que el precio iguala al costo marginal. Con entrada libre, el beneficio económico es cero.</p>',
      significa: '<p>Es el estándar de eficiencia: se maximiza el excedente total. Todas las demás estructuras se miden como una desviación de este benchmark, y el "peso muerto" es precisamente cuánto excedente se pierde por no estar aquí.</p>',
      limites: '<p>Exige muchos oferentes pequeños, producto homogéneo, información perfecta y libre entrada. Rara vez se cumple del todo, pero es útil como punto de comparación y como límite del oligopolio cuando $n\\to\\infty$.</p>'
    }),
    'mismo:Monopolio': ctx({
      origen: '<p>Cournot (1838) resolvió por primera vez el problema del monopolista con una función de demanda: igualar ingreso marginal a costo marginal. Abba Lerner (1934) propuso el índice que lleva su nombre para medir el poder de monopolio. Arnold Harberger (1954) estimó empíricamente el peso muerto del monopolio (el "triángulo de Harberger") y concluyó que era pequeño; Gordon Tullock (1967) y Richard Posner (1975) argumentaron que el costo social real es mayor, porque las firmas gastan recursos en obtener y defender sus rentas.</p>',
      idea: '<p>El monopolista restringe la cantidad para vender a un precio mayor que el costo marginal. Su margen es inversamente proporcional a la elasticidad: $L=1/\\varepsilon$.</p>',
      significa: '<p>Hay un conflicto entre eficiencia y distribución: el monopolista captura renta (transferencia desde el consumidor) y además destruye excedente (peso muerto). Las políticas típicas son regular precios, imponer impuestos o subsidios, o promover entrada.</p>',
      limites: '<p>Supone que el monopolista conoce su demanda y no enfrenta amenaza de entrada. En la práctica, la amenaza de entrada o el poder de compra de los clientes disciplinan el precio.</p>',
      lecturas: '<p>Lerner (1934); Harberger (1954); Posner (1975).</p>' + nota
    }),
    'mismo:Cournot (2 firmas)': ctx({
      origen: '<p>Antoine Augustin Cournot (1801–1877), matemático y economista francés, publicó en 1838 las <i>Recherches sur les principes mathématiques de la théorie des richesses</i>. Su ejemplo era un duopolio de manantiales de agua mineral. Fue la primera formulación matemática de un equilibrio estratégico: más de un siglo después Nash (1950) lo generalizó, y por eso hoy se habla de "equilibrio de Cournot–Nash".</p>',
      idea: '<p>Cada firma elige su cantidad creyendo que la de la rival está dada. El equilibrio es el punto donde las dos funciones de mejor respuesta se cruzan: nadie quiere cambiar.</p>',
      significa: '<p>Las firmas ignoran que producir más baja el precio que reciben las demás (una externalidad). Por eso producen más que el monopolista pero menos que en competencia: el resultado está entre ambos. Se interpreta bien cuando la cantidad es una decisión de capacidad difícil de revertir.</p>',
      limites: '<p>El supuesto de "cantidades dadas por la rival" es discutible si se interpreta literalmente; Kreps y Scheinkman (1983) lo rescatan mostrando que si las firmas eligen capacidad y luego precio, el resultado coincide con Cournot.</p>',
      lecturas: '<p>Cournot (1838); Kreps y Scheinkman (1983, <i>RAND Journal of Economics</i>).</p>' + nota
    }),
    'mismo:Cournot (más firmas)': ctx({
      origen: '<p>El propio Cournot (1838) mostró que a medida que aumenta el número de firmas el precio converge al competitivo. La relación entre concentración y margen, $L=HHI/\\varepsilon$, es la base teórica de los índices de concentración: Herfindahl (1950) y Hirschman (1945) propusieron la suma de cuadrados de participaciones. Mankiw y Whinston (1986) estudiaron la entrada libre con costos fijos y mostraron que puede haber <i>exceso de entrada</i> respecto al óptimo social.</p>',
      idea: '<p>Con $n$ firmas idénticas, $P=(a+nc)/(n+1)$: el margen cae con $n$ y el HHI es $10000/n$. Con entrada libre y costo fijo, el número de firmas se determina porque el beneficio operativo debe cubrir el costo fijo.</p>',
      significa: '<p>Más firmas, menor precio y mayor excedente del consumidor: justifica la preocupación por fusiones y la política de fomento a la entrada. Pero con costos fijos, más entrada puede duplicar costos fijos y bajar el bienestar total.</p>',
      limites: '<p>Se supone simetría y que la entrada es una decisión simultánea. El número de entrantes real depende de barreras, de ventajas de costo y del tipo de competencia posterior.</p>',
      lecturas: '<p>Mankiw y Whinston (1986, <i>RAND</i>).</p>' + nota
    }),
    'mismo:Bertrand': ctx({
      origen: '<p>Joseph Bertrand (1822–1900), matemático francés. En 1883 escribió una reseña crítica de la obra de Cournot (y de Walras) en el <i>Journal des Savants</i>. Allí argumentó que las firmas compiten en precios, no en cantidades, y que en ese caso el resultado es $P=c$ incluso con solo dos firmas. Edgeworth (1897) mostró que con límites de capacidad el equilibrio puede no existir en estrategias puras, y Kreps y Scheinkman (1983) resolvieron la tensión entre ambos enfoques.</p>',
      idea: '<p>Con producto homogéneo, quien fija el precio más bajo se lleva a todos los consumidores. Eso empuja el precio hacia el costo marginal: la "paradoja de Bertrand".</p>',
      significa: '<p>Con dos firmas idénticas basta competir en precios para eliminar el poder de mercado. La paradoja dice más sobre el modelo que sobre la realidad: en los mercados reales hay diferenciación, capacidad limitada, costos de cambio o contratos, y por eso se observan márgenes positivos.</p>',
      limites: '<p>Producto homogéneo, sin restricciones de capacidad ni costos de búsqueda. Si los costos difieren, el precio es el de la rival ineficiente (precio límite).</p>',
      lecturas: '<p>Bertrand (1883); Edgeworth (1897); Kreps y Scheinkman (1983).</p>' + nota
    }),
    'mismo:Stackelberg': ctx({
      origen: '<p>Heinrich von Stackelberg (1905–1946), economista alemán. En <i>Marktform und Gleichgewicht</i> (1934) analizó mercados donde una firma mueve antes que la otra. La lógica de resolver "desde atrás hacia adelante" fue formalizada después por Selten (1965, 1975) con el equilibrio perfecto en subjuegos. Spence (1977) y Dixit (1980) usaron la misma idea para analizar la disuasión de entrada por medio de capacidad o inversión previa; Bain (1956) había planteado antes el precio límite.</p>',
      idea: '<p>El líder se compromete primero; el seguidor observa y responde. Como el líder anticipa la reacción, elige su cantidad sabiendo cómo moverá a la rival.</p>',
      significa: '<p>El <i>compromiso</i> tiene valor: producir primero y de forma irreversible fuerza a la rival a achicarse. Es la base de las estrategias de entrada y de disuasión de entrada: la incumbente invierte en capacidad para amenazar creíblemente.</p>',
      limites: '<p>Requiere que el compromiso sea creíble y observable. Si el líder puede cambiar su decisión después, la ventaja del primer movimiento desaparece.</p>',
      lecturas: '<p>Dixit (1980, <i>Economic Journal</i>); Spence (1977, <i>Bell Journal</i>).</p>' + nota
    }),
    'mismo:Colusión (cartel)': ctx({
      origen: '<p>George Stigler (1964), "A Theory of Oligopoly" (<i>Journal of Political Economy</i>), planteó que un cartel es estable si la ganancia de desviarse es menor que el costo de ser descubierto y castigado. James Friedman (1971) formalizó la idea con juegos repetidos y estrategias gatillo (<i>Review of Economic Studies</i>). Después vinieron Green y Porter (1984) con monitoreo imperfecto, Abreu (1986) con castigos óptimos y Gary Becker (1968) con la economía de las multas.</p>',
      idea: '<p>Si las firmas son pacientes, la amenaza de volver a competir "para siempre" puede sostener un precio más alto que el de Nash. La condición es que el factor de descuento $\\delta$ supere un umbral $\\delta^*$.</p>',
      significa: '<p>Ninguna firma necesita contratos: basta con que el equilibrio repetido sostenga el acuerdo. Es el fundamento de por qué la colusión tácita puede ser un problema, y por qué la política de competencia mira factores que facilitan la coordinación (pocas firmas, transparencia, productos homogéneos, contacto frecuente).</p>',
      limites: '<p>Supone observación perfecta de las desviaciones y castigos creíbles. Con información imperfecta aparecen guerras de precios, y con muchas firmas la colusión se vuelve inviable.</p>',
      lecturas: '<p>Stigler (1964); Friedman (1971); Motta (2004), <i>Competition Policy: Theory and Practice</i>.</p>' + nota
    }),
    'mismo:Comparación': ctx({
      origen: '<p>Es una síntesis: ordena los resultados de Cournot, Bertrand y Stackelberg frente a los dos extremos (competencia perfecta y monopolio), como en los textos clásicos de organización industrial.</p>',
      idea: '<p>El ranking de cantidades y precios depende de la variable estratégica y del timing; el de bienestar es inverso al del poder de mercado.</p>',
      significa: '<p>Sirve como mapa para razonar casos: ¿en qué estructura estamos y qué esperaríamos de una fusión, un cambio de costos o una colusión?</p>'
    }),

    // ========================= COMPETENCIA PERFECTA =========================
    cperfecta: ctx({
      origen: '<p>El análisis de oferta y demanda en equilibrio parcial viene de Alfred Marshall (<i>Principles of Economics</i>, 1890). Los excedentes del consumidor y del productor y el peso muerto de un impuesto ya aparecían en Jules Dupuit (1844); Arnold Harberger (1954) popularizó el "triángulo" para medir pérdidas de bienestar. La incidencia de un impuesto, quién lo paga realmente, es un resultado clásico de la teoría de precios.</p>',
      idea: '<p>Los mercados competitivos asignan eficientemente. Una intervención (impuesto, precio máximo) mueve el equilibrio y genera una pérdida de excedente social, cuyo tamaño depende de las elasticidades.</p>',
      significa: '<p>La incidencia no depende de a quién se le cobra legalmente el impuesto sino de las elasticidades: lo paga más quien tiene la curva menos elástica. Un precio máximo bajo el equilibrio genera escasez, mercados paralelos y pérdida de eficiencia. En el largo plazo, con entrada libre, el precio vuelve al mínimo del costo medio.</p>',
      limites: '<p>Equilibrio parcial: ignora efectos sobre otros mercados. Con costos de ajuste o rendimientos distintos de los supuestos, el largo plazo cambia.</p>',
      lecturas: '<p>Marshall (1890); Harberger (1954); Mas-Colell, Whinston y Green (1995), caps. 10 y 11.</p>' + nota
    }),

    // ========================= COURNOT =========================
    cournot: ctx({
      origen: '<p>Antoine Augustin Cournot (1801–1877) formuló el duopolio de cantidades en 1838. Es el primer modelo de oligopolio y el antecedente directo del equilibrio de Nash.</p>',
      idea: '<p>Cada firma maximiza su beneficio tomando la cantidad de las demás como dada. Las funciones de mejor respuesta son decrecientes (sustitutos estratégicos).</p>',
      significa: '<p>Resultado intermedio entre monopolio y competencia. Es la base para analizar concentración: $L=HHI/\\varepsilon$ y la lógica de los umbrales de fusiones.</p>',
      limites: '<p>Producto homogéneo y decisiones simultáneas. Con costos distintos, la firma eficiente gana participación.</p>',
      lecturas: '<p>Cournot (1838); Tirole (1988), cap. 5.</p>' + nota
    }),

    // ========================= BERTRAND =========================
    bertrand: ctx({
      origen: '<p>Joseph Bertrand (1883) criticó a Cournot y planteó competencia en precios. La versión con producto diferenciado lineal se popularizó con Shubik y Levitan (1980) y Singh y Vives (1984), que la usaron para comparar competencia en precios y en cantidades.</p>',
      idea: '<p>Con producto homogéneo, $P=c$. Con diferenciación, las mejores respuestas en precios son crecientes (complementos estratégicos) y el equilibrio tiene margen positivo.</p>',
      significa: '<p>La diferenciación es una fuente de poder de mercado: cada marca tiene clientela propia. La proximidad de los sustitutos determina el margen y el efecto de una fusión.</p>',
      limites: '<p>Demanda lineal y simétrica; en la práctica las elasticidades cruzadas son asimétricas y hay que estimarlas.</p>',
      lecturas: '<p>Singh y Vives (1984, <i>RAND</i>); Dixit (1979, <i>Bell Journal</i>).</p>' + nota
    }),

    // ========================= HOTELLING =========================
    hotelling: ctx({
      origen: '<p>Harold Hotelling (1895–1973) publicó "Stability in Competition" en el <i>Economic Journal</i> (1929). Su "ciudad lineal" es el modelo canónico de diferenciación horizontal. D\'Aspremont, Gabszewicz y Thisse (1979) mostraron que con costo de transporte lineal el equilibrio de precios puede no existir cuando las firmas están muy cerca, y que con costo cuadrático las firmas se alejan lo más posible: el "principio de máxima diferenciación", opuesto a la conclusión original de Hotelling (mínima diferenciación).</p>',
      idea: '<p>Los consumidores están distribuidos en un segmento y pagan un costo por alejarse de la marca que compran. Cada firma elige precio dado el de la rival; el consumidor indiferente define las demandas.</p>',
      significa: '<p>Mientras mayor sea el costo de transporte (preferencia por una variedad), mayor es el margen: la diferenciación suaviza la competencia en precios. También explica por qué las firmas se alejan para no competir tan duro.</p>',
      limites: '<p>Dos firmas, mercado cubierto y consumidores uniformes. Salop (1979) lo extiende a una ciudad circular con $n$ firmas.</p>',
      lecturas: '<p>Hotelling (1929); d\'Aspremont, Gabszewicz y Thisse (1979, <i>Econometrica</i>); Salop (1979).</p>' + nota
    }),

    // ========================= DISCRIMINACIÓN =========================
    discr: ctx({
      origen: '<p>Arthur Pigou (<i>The Economics of Welfare</i>, 1920) clasificó la discriminación de precios en tres grados. Joan Robinson (<i>The Economics of Imperfect Competition</i>, 1933) desarrolló el análisis de la de tercer grado. Mussa y Rosen (1978) analizaron la de segundo grado con menús por calidad; Varian (1985) y Schmalensee (1981) estudiaron sus efectos sobre bienestar.</p>',
      idea: '<p>Un monopolista con información sobre grupos de consumidores cobra más a quienes tienen menor elasticidad (regla del margen inverso). Con discriminación perfecta captura todo el excedente.</p>',
      significa: '<p>El efecto sobre el bienestar es ambiguo: la discriminación de tercer grado con demanda lineal y mercados ya atendidos no cambia el producto y reduce el bienestar; la perfecta es eficiente pero deja al consumidor sin excedente. Es un ejemplo de por qué la política de competencia evalúa los <i>efectos</i> de una práctica y no su forma.</p>',
      limites: '<p>Requiere identificar grupos y evitar reventa entre ellos. En el derecho de competencia suele evaluarse bajo la figura del abuso de posición dominante, según sus efectos.</p>',
      lecturas: '<p>Pigou (1920); Robinson (1933); Varian (1985).</p>' + nota
    }),

    // ========================= PRODUCTOS DIFERENCIADOS =========================
    difmercado: ctx({
      origen: '<p>La diferenciación de producto en economía parte con Chamberlin (<i>The Theory of Monopolistic Competition</i>, 1933) y Robinson (1933). El modelo lineal de Bertrand con productos diferenciados es el estándar para analizar fusiones y se asocia con Shubik y Levitan (1980), Dixit (1979) y Singh y Vives (1984).</p>',
      idea: '<p>La demanda de cada marca depende de su precio y del de la rival: $q_i=\\alpha-\\beta p_i+\\gamma p_j$. La competencia en precios deja un margen positivo que depende de qué tan sustitutos sean los productos.</p>',
      significa: '<p>Es el modelo de trabajo de la evaluación de fusiones entre marcas: permite calcular cuánto sube el precio cuando desaparece la rival más cercana (efecto unilateral).</p>',
      limites: '<p>Demanda lineal y simétrica. En la práctica se estiman elasticidades y desvíos con datos (modelos logit, BLP).</p>',
      lecturas: '<p>Singh y Vives (1984); Nevo (2000, <i>RAND</i>) sobre simulación de fusiones.</p>' + nota
    }),
    'difmercado:Bertrand diferenciado (Nash)': ctx({
      origen: '<p>Ver el contexto del capítulo: Shubik y Levitan (1980), Dixit (1979) y Singh y Vives (1984).</p>',
      idea: '<p>Cada firma tiene poder sobre "su" demanda: la regla de Lerner $L=1/\\varepsilon_{ii}$ aplica con la elasticidad propia, dada la reacción de la rival.</p>',
      significa: '<p>Aunque los productos sean parecidos, ninguna firma tiene toda la demanda, pero tampoco toda la competencia: el margen refleja el grado de diferenciación.</p>'
    }),
    'difmercado:Estática comparativa': ctx({
      origen: '<p>Es el ejercicio estándar de la teoría de precios: ver cómo cambia el equilibrio cuando cambia un parámetro (costo, sustituibilidad). En fusiones y en regulación se usa para anticipar el traspaso de costos a precios (<i>pass-through</i>).</p>',
      idea: '<p>El traspaso de un aumento de costo es $\\beta/(2\\beta-\\gamma)$: menor que 100 % porque cada firma recorta margen para no perder clientela.</p>',
      significa: '<p>El traspaso de costos e impuestos a precios depende de la competencia y de la forma de la demanda: es un dato clave para evaluar el daño al consumidor de un impuesto, un shock de costos o una colusión.</p>'
    }),
    'difmercado:Comparación': ctx({
      origen: '<p>Síntesis: ordena Bertrand, liderazgo de precios y colusión/fusión frente a $p=c$, como en los textos de organización industrial.</p>',
      idea: '<p>Los precios suben con la coordinación, y el bienestar cae.</p>',
      significa: '<p>Con productos diferenciados el poder de mercado ya existe en Nash; fusión y colusión lo amplifican hasta el precio conjunto.</p>'
    }),
    'difmercado:Fusión: efectos unilaterales y UPP': ctx({
      origen: '<p>Farrell y Shapiro (2010) propusieron el UPP (<i>upward pricing pressure</i>) como alternativa a la definición de mercado en el análisis de fusiones (<i>B.E. Journal of Theoretical Economics</i>). Salop y Moresi (2009) introdujeron el GUPPI, una versión que no requiere medir el costo marginal relevante. Se usan como filtro antes de simular la fusión con un modelo estructural.</p>',
      idea: '<p>Tras la fusión, la firma internaliza que parte de las ventas que pierde al subir un precio van a su otro producto (razón de desvío). Eso aumenta el incentivo a subir el precio en proporción a $D\\cdot$margen.</p>',
      significa: '<p>Si el GUPPI es bajo (típicamente se usa un umbral cercano al 5 %), la preocupación por efectos unilaterales es menor. Si es alto, hay presión alcista relevante y la operación debe analizarse con más detalle o con remedios.</p>',
      limites: '<p>Es una medida de primer orden y no incluye reacciones de los rivales ni eficiencias; no reemplaza una simulación completa.</p>',
      lecturas: '<p>Farrell y Shapiro (2010); Salop y Moresi (2009).</p>' + nota
    }),
    'difmercado:Colusión': ctx({
      origen: '<p>Ver el contexto de colusión en "Un mismo mercado". Con productos diferenciados la sostenibilidad se estudia con juegos repetidos; ver Motta (2004).</p>',
      idea: '<p>Se compara el beneficio de cooperar, desviarse y volver a Nash. La diferenciación afecta a la vez la ganancia de desviarse y el castigo.</p>',
      significa: '<p>El efecto neto de la diferenciación sobre la colusión es ambiguo: depende de los parámetros del modelo.</p>'
    }),
    'difmercado:Liderazgo en precios (Stackelberg)': ctx({
      origen: '<p>Gal-Or (1985) mostró que cuando las mejores respuestas son crecientes (precios) conviene mover segundo, lo opuesto a Stackelberg en cantidades. Deneckere y Kovenock (1992) estudiaron el liderazgo de precios con capacidades.</p>',
      idea: '<p>El líder sube su precio porque sabe que el seguidor lo acompañará; el seguidor aprovecha y fija un precio algo menor.</p>',
      significa: '<p>Es un modelo de liderazgo de precios y de colusión tácita: una firma sube el precio primero y las otras la siguen, sin acuerdo explícito.</p>',
      lecturas: '<p>Gal-Or (1985, <i>International Economic Review</i>).</p>' + nota
    }),

    // ========================= FUSIONES Y COLUSIÓN =========================
    fusiones: ctx({
      origen: '<p>El control de fusiones horizontales descansa en una larga tradición. Williamson (1968, <i>AER</i>) planteó la defensa de eficiencias, y Salant, Switzer y Reynolds (1983, <i>QJE</i>) mostraron la paradoja de que fusionarse puede ser poco rentable en Cournot. Deneckere y Davidson (1985) mostraron que con productos diferenciados y competencia en precios las fusiones sí son rentables. Para colusión, ver Stigler (1964) y Friedman (1971).</p>',
      idea: '<p>Una fusión reduce el número de rivales independientes. Puede elevar el precio sin necesidad de acuerdo (efecto unilateral), facilitar la coordinación (efecto coordinado) o generar eficiencias que compensen.</p>',
      significa: '<p>El análisis típico sigue un orden: definir el mercado relevante, medir concentración (HHI), evaluar efectos unilaterales y coordinados, la entrada, y las eficiencias. La autoridad puede aprobar, condicionar con remedios o prohibir.</p>',
      limites: '<p>Modelos estilizados: en la práctica se calibran con datos de precios, participaciones y elasticidades.</p>',
      lecturas: '<p>Motta (2004), caps. 3 y 5; Guías de Fusiones Horizontales de la FNE (revisar versión vigente).</p>' + nota
    }),
    'fusiones:Concentración (HHI)': ctx({
      origen: '<p>Hirschman (1945) y Herfindahl (1950) propusieron de forma independiente el índice que suma los cuadrados de las participaciones. Fue incorporado a las guías de fusiones de EE. UU. en los años ochenta y hoy es el filtro estándar de concentración.</p>',
      idea: '<p>Pondera más a las firmas grandes. Un mercado con 4 firmas iguales tiene $HHI=2500$; con una sola, $10000$.</p>',
      significa: '<p>Sirve como filtro para detectar operaciones que merecen mirada detallada; el $\\Delta HHI=2s_1s_2$ mide cuánto aumenta la concentración. No es una prueba de daño: es un indicador de alerta.</p>'
    }),
    'fusiones:Efecto unilateral': ctx({
      origen: '<p>Salant, Switzer y Reynolds (1983) mostraron la paradoja de las fusiones en Cournot. Perry y Porter (1985) y Farrell y Shapiro (1990) completaron la teoría de efectos unilaterales con capacidad y con estudios de bienestar.</p>',
      idea: '<p>Al fusionarse, la firma internaliza el efecto de su producción sobre el beneficio del socio y reduce su producción conjunta; las rivales responden en parte expandiéndose.</p>',
      significa: '<p>La fusión puede subir el precio sin colusión. Y puede beneficiar más a los rivales que a quienes se fusionan, lo que explica por qué las operaciones pequeñas no son atractivas en Cournot.</p>'
    }),
    'fusiones:Eficiencias requeridas': ctx({
      origen: '<p>Oliver Williamson (1968, <i>American Economic Review</i>) planteó el "tradeoff" entre poder de mercado y ahorros de costo: una fusión con eficiencias puede mejorar el bienestar total aunque eleve el precio. Las guías modernas son más exigentes y piden que las eficiencias beneficien al consumidor.</p>',
      idea: '<p>Se calcula cuánto debe bajar el costo marginal de la fusionada para neutralizar el alza de precio.</p>',
      significa: '<p>Las eficiencias requeridas suelen ser muy grandes, y deben ser verificables, específicas de la fusión y traspasadas a precios.</p>'
    }),
    'fusiones:Mercado relevante (pérdida crítica)': ctx({
      origen: '<p>El test del monopolista hipotético (SSNIP) viene de las guías de fusiones de EE. UU. de 1982. Harris y Simons (1989) formalizaron la pérdida crítica. El caso <i>United States v. E.I. du Pont de Nemours</i> (1956, el caso del celofán) dio origen a la "falacia del celofán": medir sustituibilidad a precios ya elevados por poder de mercado sobreestima el mercado.</p>',
      idea: '<p>Un conjunto de productos es un mercado relevante si un monopolista hipotético podría subir el precio 5–10 % de forma rentable. Eso ocurre si la pérdida efectiva de ventas es menor que la pérdida crítica $CL=\\Delta p/(\\Delta p+m)$.</p>',
      significa: '<p>El mercado relevante es una herramienta para ordenar el análisis de poder de mercado; no es un fin en sí mismo y cada vez más se complementa con medidas directas como el UPP.</p>'
    }),
    'fusiones:Bertrand con $n$ firmas': ctx({
      origen: '<p>Friedman (1971) mostró que el castigo de reversión al equilibrio estático para siempre puede sostener colusión si $\\delta$ es suficientemente alto. En Bertrand homogéneo el umbral es $1-1/n$.</p>',
      idea: '<p>Se compara el valor de cooperar para siempre con el de desviarse una vez y recibir el castigo.</p>',
      significa: '<p>Más firmas o cuotas asimétricas hacen la colusión más difícil; el eslabón débil es la firma con menor cuota.</p>'
    }),
    'fusiones:Cournot con $n$ firmas': ctx({
      origen: '<p>El mismo argumento de juegos repetidos aplicado a Cournot: el castigo es más suave que en Bertrand, y el umbral $\\delta^*=9/17$ con dos firmas es un resultado clásico en los textos de organización industrial.</p>',
      idea: '<p>La tentación de desviarse (producir más que la cuota) se compara con el valor presente de los beneficios futuros de cartel.</p>',
      significa: '<p>La colusión es más difícil con más firmas.</p>'
    }),
    'fusiones:Castigos finitos': ctx({
      origen: '<p>Abreu (1986, 1988) estudió castigos óptimos más severos que la reversión a Nash. Los castigos finitos aparecen también en Green y Porter (1984), con "guerras de precios" temporales tras señales de desvío.</p>',
      idea: '<p>Un castigo de duración $T$ y luego retorno a la cooperación sostiene la colusión si $T$ es suficientemente largo.</p>',
      significa: '<p>En la práctica los carteles alternan períodos de cooperación y de guerras de precios, lo que sirve como evidencia para la autoridad.</p>'
    }),
    'fusiones:Detección y multas': ctx({
      origen: '<p>Gary Becker (1968, "Crime and Punishment", <i>Journal of Political Economy</i>) planteó que la multa óptima iguala el beneficio de la infracción a la multa esperada, de modo que con baja probabilidad de detección las multas deben ser muy altas. Motta y Polo (2003) estudiaron los programas de clemencia.</p>',
      idea: '<p>La multa esperada $\\rho F$ debe superar la ganancia por coludir.</p>',
      significa: '<p>La política contra carteles combina multas elevadas, mayores probabilidades de detección (investigación, delación) y programas de cumplimiento. La delación compensada rompe la confianza entre los miembros del cartel.</p>',
      lecturas: '<p>Becker (1968); Motta y Polo (2003, <i>International Journal of Industrial Organization</i>).</p>' + nota
    })
  };
})();
