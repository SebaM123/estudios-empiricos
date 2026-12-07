// Introducción de contexto al comienzo de cada capítulo: qué es, por qué se estudia, qué pregunta responde y cómo se conecta.
(function () {
  const D = DASH;
  const I = D.intros = {};
  const add = (id, q, p, c, r) => { I[id] = { q, p, c, r: r || [] }; };

  // ---------------- I. Estructuras de mercado ----------------
  add('cperfecta',
    'Un mercado con muchos compradores y vendedores pequeños, producto idéntico y libre entrada. Nadie influye en el precio: todos lo toman como dado.',
    'Es el <b>punto de comparación</b> de toda la materia. En competencia perfecta el precio iguala al costo marginal y el excedente total es el máximo posible; cualquier mercado que se aleje de ahí pierde bienestar, y esa pérdida es lo que la política de competencia busca evitar.',
    'Responde: ¿cuánto bienestar se pierde cuando el mercado no es competitivo? y ¿qué efecto tienen un impuesto, un subsidio o un precio máximo en un mercado competitivo?',
    [['monopolio', 'el otro extremo: una sola firma'], ['oligopolio', 'el caso intermedio de pocas firmas']]);
  add('monopolio',
    'Un mercado con una sola firma, que fija el precio. La <b>discriminación de precios</b> es cobrar precios distintos a distintos clientes (o por distintas unidades) por el mismo producto.',
    'Es la fuente del concepto de <b>poder de mercado</b>: la firma cobra sobre su costo marginal y produce menos que lo eficiente. La discriminación importa porque es muy frecuente (descuentos, tarifas por tramos, precios por segmento) y, según el caso, puede aumentar o reducir el bienestar.',
    'Responde: ¿cuánto sube el precio y cuánto se pierde con un monopolio? ¿Cuándo conviene discriminar y es dañino para los consumidores?',
    [['cperfecta', 'sirve de referencia'], ['bundling', 'discriminación más sofisticada: paquetes y precios personalizados (Parte VI)']]);
  add('oligopolio',
    'Mercados con pocas firmas cuyas decisiones se afectan entre sí. Los tres modelos básicos difieren en la variable que eligen: cantidades (<b>Cournot</b>), precios (<b>Bertrand</b>) o quién mueve primero (<b>Stackelberg</b>).',
    'La mayoría de los mercados reales están entre competencia perfecta y monopolio. El resultado cambia mucho según el modelo, por lo que saber cuál describe mejor a una industria es la base para evaluar fusiones, colusión y entrada.',
    'Responde: ¿qué pasa con los precios si hay $n$ firmas, si una se fusiona o si una lidera? ¿Cuál es el efecto de la competencia en cantidades vs. precios?',
    [['diferenciacion', 'qué cambia si los productos no son idénticos'], ['comparacion', 'los tres modelos aplicados a un mismo mercado']]);
  add('diferenciacion',
    'Productos que no son idénticos: difieren en marca, calidad, ubicación o variedad. Los consumidores los ven como sustitutos imperfectos.',
    'Con productos idénticos, Bertrand predice precio igual al costo con solo dos firmas (paradoja de Bertrand), lo que no se observa. La diferenciación explica los márgenes positivos y es el supuesto detrás de los modelos modernos de demanda y de simulación de fusiones.',
    'Responde: ¿cuánto compiten dos productos cercanos? ¿Dónde se ubican las firmas (Hotelling)? ¿Por qué la entrada de un competidor puede, a veces, subir los precios?',
    [['oligopolio', 'el caso de productos homogéneos'], ['logit', 'cómo se mide la diferenciación con datos']]);
  add('capacidades',
    'Firmas que no pueden vender cuanto quieran porque tienen una capacidad limitada, y que compiten luego en precios o con funciones de oferta.',
    'La capacidad rompe la paradoja de Bertrand: con capacidad limitada una firma no puede abastecer todo el mercado, de modo que el rival tiene demanda residual y los precios quedan sobre el costo. Es clave en industrias como la electricidad.',
    'Responde: ¿cómo compiten firmas con capacidad limitada? ¿Es mejor modelar la competencia en cantidades o en precios? (Kreps–Scheinkman: la elección previa de capacidad lleva al resultado de Cournot).',
    [['oligopolio', 'Cournot y Bertrand sin restricción de capacidad']]);
  add('bundling',
    'Un conjunto de estrategias de precios que van más allá del precio único. <b>Bundling</b> es vender dos o más bienes juntos en un paquete (puro, si solo se vende el paquete; mixto, si también se venden por separado). Los <b>add-ons</b> son extras con un precio base bajo, y el <b>precio personalizado</b> fija un precio distinto a cada cliente usando sus datos.',
    'Se hace para <b>capturar más excedente del consumidor</b>. Cuando los clientes valoran distinto cada bien, vender un paquete reduce la dispersión de las valoraciones y permite cobrar más (el paquete "promedia" lo que cada uno valora). Los add-ons y el precio personalizado buscan lo mismo con otra herramienta. Importa en competencia porque estas prácticas pueden ser eficientes o pueden usarse para dañar a rivales.',
    'Responde: ¿cuándo conviene a una firma vender por paquete y cuándo por separado? ¿Cómo cambia el efecto sobre el bienestar? Es la base teórica para entender la venta atada (tying) en conductas unilaterales.',
    [['monopolio', 'la discriminación de precios simple, que este capítulo extiende'], ['exclusion', 'rebates y exclusividad, la otra cara de las estrategias de precios'], ['tying', 'cuando el paquete se usa para excluir a rivales']]);
  add('comparacion',
    'Un ejercicio de comparación: se toma <b>un mismo mercado</b> (misma demanda y mismos costos) y se calcula el equilibrio bajo competencia perfecta, monopolio, Cournot, Bertrand y Stackelberg.',
    'Al mantener todo igual, solo cambia la estructura, y se ve qué efecto tiene sobre precio, cantidad, excedentes y bienestar. Es el tipo de pregunta más frecuente en pruebas y ayuda a ordenar lo aprendido en los capítulos anteriores.',
    'Responde: ¿cuál es el orden de precios y bienestar entre estructuras? ¿Qué se pierde por cada paso de competencia a monopolio?',
    [['cperfecta', 'desde competencia perfecta'], ['oligopolio', 'a los modelos de oligopolio']]);


  add('monopsonio',
    'Dos formas de poder que el monopolio no cubre. El <b>monopsonio</b> es el poder de un <i>comprador</i> (un empleador único, un retailer grande) que paga menos que el precio competitivo. La <b>firma dominante con franja competitiva</b> es un mercado con una firma grande y muchas pequeñas que toman el precio.',
    'El poder de mercado también se ejerce comprando barato, y afecta a trabajadores y proveedores, no solo a consumidores. Y con una firma grande la cuota por sí sola no mide el poder: depende de cuánto puedan expandirse las pequeñas y de la facilidad de entrada.',
    'Responde: ¿cuánto recorta el salario un empleador único? ¿Puede un salario mínimo aumentar el empleo? ¿Cuánto poder tiene una firma con 60 % de cuota si la franja responde al precio?',
    [['monopolio', 'el poder del vendedor'], ['estrategia', 'cómo la dominante puede dañar a la franja'], ['poder', 'el índice de Lerner y la elasticidad']]);
  add('estrategia',
    'Acciones con que una firma con poder busca cambiar la conducta futura de sus rivales: <b>depredación</b> (precios bajo costo para sacar al rival), <b>precio límite</b> (precio o producción que disuade la entrada) y <b>elevar los costos de los rivales</b>.',
    'Es la parte de la política de competencia más difícil: una baja de precios puede ser competencia legítima o depredación. Los modelos muestran cuándo estas estrategias son racionales (la crítica de McGee) y cuándo la amenaza es creíble (compromiso, reputación), y ordenan la evidencia a buscar.',
    'Responde: ¿es racional depredar? ¿Cuándo conviene disuadir la entrada y cuándo acomodarla? ¿Qué daño causa un contrato que encarece los insumos de los rivales aunque no baje ningún precio?',
    [['monopsonio', 'el modelo de firma dominante que se usa aquí'], ['capacidades', 'capacidad como compromiso'], ['exclusion', 'exclusión por contratos'], ['chile', 'su tratamiento en Chile']]);


  add('firma',
    'La <b>firma</b> es la organización que transforma insumos en productos; este capítulo revisa su objetivo, su propiedad y control, las fusiones como forma de crecer, y los conceptos de costo (fijo, hundido, marginal, medio) con sus economías de escala y de alcance.',
    'Casi todo lo que sigue (precios, entrada, depredación, regulación, fusiones) usa costos. Sin una definición clara de qué cuenta como costo no se pueden aplicar las pruebas de precio frente a costo ni evaluar las eficiencias que alegan las partes de una fusión.',
    'Responde: ¿cuántas firmas caben en un mercado dada su escala mínima eficiente? ¿Por qué se fusionan las firmas y qué dice la evidencia? ¿Cuándo hay un monopolio natural?',
    [['cperfecta', 'el supuesto de competencia perfecta usa estos costos'], ['fusiones', 'evaluación de fusiones'], ['natural', 'regulación del monopolio natural']]);
  add('informacion',
    'Los mercados con <b>información imperfecta</b>: la calidad no es observable (mercado de limones), los precios son costosos de comparar (búsqueda) y la publicidad informa o persuade.',
    'En competencia perfecta se supone información completa. Cuando falta, los buenos productos pueden salir del mercado, una pequeña fricción puede llevar el precio al nivel de monopolio y las firmas con diferenciación ganan poder aunque sean muchas.',
    'Responde: ¿por qué se desarma un mercado de autos usados? ¿Cuánto cuesta no poder comparar precios? ¿Cuánto debe gastar una firma en publicidad?',
    [['diferenciacion', 'diferenciación y poder de mercado'], ['transporte', 'certificación e inspecciones'], ['mecanismos', 'diseño de reglas con información privada']]);
  add('durables',
    'Un <b>bien durable</b> da servicio por varios períodos; quien lo vende hoy compite con lo que venderá mañana.',
    'Explica por qué un monopolista de bienes durables pierde parte de su poder (conjetura de Coase) y por qué las firmas arriendan, ofrecen garantías de precio o limitan la reventa. Estas prácticas son ambiguas para la política de competencia.',
    'Responde: ¿por qué el precio de un bien durable cae en el tiempo? ¿Conviene vender o arrendar?',
    [['monopolio', 'el monopolio estático de referencia'], ['chicago', 'restricciones de reventa']]);
  add('innovacion',
    '<b>Patentes e innovación</b>: el conocimiento es un bien público, y la patente (un monopolio temporal) premia al inventor a costa de un poder de mercado durante su vigencia.',
    'La competencia se juega también en la innovación. Las políticas de propiedad intelectual y de fusiones deben equilibrar la eficiencia estática (precios bajos hoy) con la dinámica (más invenciones mañana).',
    'Responde: ¿cuánto del valor social captura el inventor? ¿Quién innova más, un monopolista o una firma competitiva (efecto de reemplazo de Arrow)? ¿Qué instrumentos alternativos hay?',
    [['monopolio', 'el poder de mercado temporal'], ['fusiones', 'fusiones en industrias de I+D']]);
  add('comercio',
    'La <b>economía internacional de la competencia</b>: comercio con costos de transporte y barreras, dumping (vender más barato afuera), mercados grises y política comercial estratégica.',
    'El comercio disciplina a los monopolios locales, pero también permite discriminar precios entre países y usar subsidios como arma estratégica. Las leyes antidumping se cruzan con la política de competencia.',
    'Responde: ¿es dañino el dumping? ¿Mejora el bienestar un subsidio a la exportación? ¿Qué hace el comercio con el poder de mercado local?',
    [['oligopolio', 'competencia a la Cournot entre países'], ['chicago', 'restricciones a la reventa']]);

  // ---------------- II. Poder de mercado ----------------
  add('poder',
    'El <b>poder de mercado</b> es la capacidad de una firma de cobrar de forma rentable un precio sobre su costo marginal. Se mide con el índice de Lerner, la elasticidad de la demanda y los índices de concentración (HHI).',
    'Es el concepto central del derecho de la competencia: lo que se sanciona o controla es el abuso o la adquisición de poder de mercado. Pero no se observa directamente (el costo marginal no es público), por eso se necesitan indicadores y modelos para estimarlo.',
    'Responde: ¿cómo se mide el poder de mercado? ¿Qué dice y qué no dice la concentración? ¿Por qué un HHI alto no implica necesariamente márgenes altos?',
    [['fusiones', 'donde la concentración se usa como filtro'], ['mapaie', 'cómo se estima con datos']]);

  // ---------------- III. IO empírica ----------------
  add('mapaie',
    'La <b>IO empírica</b> usa datos de precios, cantidades y costos para estimar lo que los modelos teóricos solo suponen: demanda, costos, márgenes y conducta de las firmas.',
    'La teoría dice que el margen depende de elasticidades y de la conducta, pero esos objetos no se observan. Una autoridad o un perito necesita números: cuánto subirán los precios con una fusión, cuánto sobrecobró un cartel, si el mercado es competitivo. Este capítulo ordena los métodos y ayuda a elegir cuál usar.',
    'Responde: ¿qué método corresponde a cada pregunta y a cada tipo de datos? ¿Con qué supuestos y limitaciones?',
    [['empirica', 'el punto de partida con bienes homogéneos'], ['logit', 'los modelos de demanda con bienes diferenciados']]);
  add('empirica',
    'La <b>nueva IO empírica</b> (NEIO) estima conjuntamente la demanda y la oferta de una industria, y trata la conducta de las firmas (competencia, Cournot, colusión) como un parámetro a estimar.',
    'Nació como respuesta a las regresiones entre industrias (estructura–conducta–desempeño), que ignoraban que concentración y márgenes se determinan juntos. Permite inferir el costo marginal y el poder de mercado sin observar los costos.',
    'Responde: ¿cuál es la elasticidad de la demanda y qué conducta es consistente con los datos? Se usa en mercados de bien homogéneo (cemento, azúcar, combustibles).',
    [['mapaie', 'visión general de los métodos'], ['logit', 'cuando los productos son diferenciados']]);
  add('logit',
    'El modelo de <b>elección discreta</b> más simple: cada consumidor elige una alternativa entre varias (o ninguna), y la parte no observada de su utilidad tiene distribución de valor extremo. Entrega cuotas de mercado en forma cerrada.',
    'Cuando los productos son diferenciados, la elasticidad del mercado no basta: se necesita saber cómo sustituyen los consumidores entre productos. El logit da una primera respuesta, con pocos parámetros y estimable por regresión, y es el punto de partida de modelos más complejos.',
    'Responde: ¿cuál es la elasticidad propia y cruzada de cada producto? ¿Qué margen y costo implican? ¿Cuánto vale la variedad para los consumidores?',
    [['nested', 'cuando hay grupos de sustitutos cercanos'], ['blp', 'cuando hay heterogeneidad entre consumidores']]);
  add('nested',
    'Una extensión del logit en que las alternativas se agrupan en <b>nidos</b> de sustitutos cercanos, de modo que los consumidores que dejan una alternativa tienden a elegir otra del mismo nido.',
    'Corrige la mayor debilidad del logit (la IIA, que impone una sustitución proporcional a las cuotas) sin perder la simplicidad de estimación. Se usa en transporte (auto vs. transporte público) y cuando hay segmentos claros de producto.',
    'Responde: ¿quién sustituye a quién? Es decisivo en fusiones, donde importa si las marcas fusionadas son sustitutos cercanos.',
    [['logit', 'el modelo que este capítulo extiende'], ['blp', 'una alternativa sin nidos definidos de antemano']]);
  add('blp',
    'El modelo de <b>coeficientes aleatorios</b> de Berry, Levinsohn y Pakes (1995): los consumidores difieren en su sensibilidad al precio y a las características, y se estima con datos agregados por producto y mercado.',
    'Es la herramienta estándar de la IO estructural: permite patrones de sustitución realistas (quien deja un producto caro va a otro caro) sin definir nidos, y entrega elasticidades por par de productos. A cambio, exige más datos, instrumentos fuertes y cómputo.',
    'Responde: ¿cómo sustituyen los consumidores según las características de los productos? Se usa para simular fusiones entre marcas diferenciadas.',
    [['logit', 'el caso especial sin heterogeneidad'], ['herramientas', 'los métodos numéricos que sostienen la estimación']]);
  add('condif',
    'La etapa de <b>oferta</b> de los modelos estructurales: con la demanda estimada y una hipótesis de conducta, se recuperan márgenes y costos, y se simula qué pasa si cambia la propiedad de los productos.',
    'Una autoridad no observa los costos marginales. Con esta etapa puede inferirlos, contrastar si el mercado se comporta como competitivo o colusivo y predecir el efecto de una fusión antes de que ocurra.',
    'Responde: ¿cuánto de los márgenes se debe a diferenciación, a oferta multiproducto o a colusión? ¿Cuánto subirán los precios tras una fusión y qué eficiencias la compensarían?',
    [['fusiones', 'el análisis de fusiones desde la autoridad'], ['aplicaciones', 'casos de conducta y colusión']]);
  add('gmm',
    'El <b>método generalizado de momentos</b>: una forma de estimar parámetros exigiendo que ciertas condiciones teóricas (por ejemplo, que el instrumento no se correlacione con el error) se cumplan en los datos.',
    'MCO, variables instrumentales, 2SLS y BLP son casos particulares del mismo método. Entenderlo una vez permite leer cualquier estimación estructural: qué se supone, qué se pondera, cómo se contrasta y por qué un instrumento débil o inválido arruina el resultado.',
    'Responde: ¿qué supuesto identifica el parámetro? ¿Cómo se combinan varios instrumentos? ¿Cómo se sabe si son compatibles entre sí (test $J$) y si son suficientemente informativos?',
    [['logit', 'el primer modelo de demanda que se estima con IV/GMM lineal'], ['blp', 'donde GMM se usa de forma no lineal'], ['herramientas', 'instrumentos, integración numérica y optimización']]);
  add('herramientas',
    'Las técnicas econométricas y numéricas detrás de los modelos anteriores: variables instrumentales, GMM, integración numérica, contracciones y optimización.',
    'Sin ellas los modelos no se pueden estimar: el precio es endógeno, las integrales no tienen forma cerrada y la función objetivo es no lineal. Entenderlas ayuda a saber qué puede fallar en un resultado.',
    'Responde: ¿por qué hacen falta instrumentos y cómo se juzga su calidad? ¿Cómo se aproximan integrales y se resuelven sistemas no lineales?',
    [['blp', 'donde todo esto se usa en conjunto']]);
  add('produccion',
    'La estimación de <b>funciones de producción</b> a nivel de firma o planta, para medir productividad y, con ella, márgenes (markups).',
    'La productividad es la otra cara del poder de mercado: la entrada, la apertura comercial y las fusiones afectan la eficiencia de las firmas. Pero estimarla es difícil: las firmas eligen sus insumos sabiendo su productividad, lo que sesga los métodos simples.',
    'Responde: ¿cómo cambian la productividad y los markups con una política o un shock? Se aplica a paneles de plantas manufactureras.',
    [['poder', 'markups y poder de mercado'], ['aplicaciones', 'otros usos de la estimación estructural']]);
  add('aplicaciones',
    'Casos concretos donde se identifican conducta y colusión con los métodos anteriores: pass-through de costos, experimentos, contacto entre mercados y el efecto de fusiones ya ocurridas.',
    'Muestra cómo se combinan modelo y variación exógena para responder preguntas reales: ¿había colusión?, ¿cuánto sobrecobró el cartel?, ¿mejoró el bienestar una fusión?',
    'Responde: ¿qué evidencia permite distinguir competencia de colusión y cuantificar el daño?',
    [['colusion', 'la teoría de la colusión'], ['mapaie', 'cómo elegir el método']]);

  // ---------------- IV a VI ----------------
  add('colusion',
    'Un acuerdo, explícito o tácito, entre competidores para fijar precios, repartirse el mercado o limitar la producción (<b>cartel</b>). En términos de teoría de juegos, es un equilibrio de un juego repetido.',
    'Es la conducta más dañina y más perseguida: los consumidores pagan un sobreprecio sin ningún beneficio de eficiencia. Entender cuándo es sostenible (¿conviene desviarse hoy a cambio de ser castigado mañana?) permite diseñar la detección, las multas y la delación compensada.',
    'Responde: ¿para qué tasa de descuento es sostenible un cartel? ¿Qué factores lo facilitan? ¿Qué multa lo disuade?',
    [['fusiones', 'los efectos coordinados de una fusión'], ['aplicaciones', 'cómo se identifica y cuantifica empíricamente'], ['chile', 'su tratamiento en Chile']]);
  add('fusiones',
    'El <b>control de fusiones</b>: la autoridad revisa las operaciones de concentración (compras, uniones) y las aprueba, condiciona o prohíbe según su efecto sobre la competencia.',
    'Se revisa antes de que ocurran porque deshacer una fusión después es muy difícil. La pregunta es si la operación crea o refuerza poder de mercado, y si las eficiencias que alegan las partes compensan.',
    'Responde: ¿cuál es el mercado relevante? ¿Cuánto sube la concentración? ¿Habrá alzas de precio unilaterales o coordinadas? ¿Qué eficiencias son creíbles?',
    [['poder', 'las medidas de concentración'], ['condif', 'simulación de fusiones con demanda estimada'], ['chile', 'el procedimiento de la FNE y el TDLC']]);
  add('verticales',
    'Las <b>relaciones verticales</b> son las que se dan entre firmas en etapas distintas de la cadena (fabricante y distribuidor). Un problema típico es la <b>doble marginalización</b>: cada eslabón cobra su margen y el precio final queda demasiado alto.',
    'Es la base para entender por qué existen contratos, restricciones e integración vertical. Muchas de estas prácticas mejoran la eficiencia y otras excluyen; para distinguirlas hay que entender primero cómo se fija el precio en la cadena y cómo se reparte el excedente.',
    'Responde: ¿por qué una cadena de monopolios cobra más que un monopolio integrado? ¿Cómo lo resuelven las tarifas en dos partes y la negociación?',
    [['chicago', 'restricciones verticales y su crítica'], ['exclusion', 'cuando la relación vertical se usa para excluir']]);
  add('chicago',
    'Las <b>restricciones verticales</b> son cláusulas en contratos entre eslabones de la cadena (precio de reventa, exclusividad territorial o de compra). La <b>crítica de Chicago</b> sostiene que un monopolista no puede ganar extendiendo su poder a otro mercado ("un solo monopolio").',
    'Es el punto de partida histórico del análisis de conductas unilaterales: durante décadas se pensó que estas prácticas eran casi siempre eficientes. La literatura posterior mostró bajo qué condiciones sí pueden dañar la competencia.',
    'Responde: ¿cuándo una restricción vertical es eficiente y cuándo es exclusoria? ¿Qué rol tienen las externalidades entre distribuidores?',
    [['verticales', 'el marco de precios en la cadena'], ['exclusion', 'las teorías de daño posteriores']]);
  add('exclusion',
    'Prácticas con que una firma dominante busca <b>impedir la entrada o el crecimiento de rivales</b>: contratos de exclusividad y descuentos (<i>rebates</i>) condicionados a comprar solo a ella.',
    'Se estudian porque son frecuentes y ambiguas: un descuento puede ser competencia legítima o una forma de bloquear al rival. La teoría muestra cuándo la exclusión es rentable (por ejemplo, por fallas de coordinación entre compradores) y entrega pruebas para distinguirla.',
    'Responde: ¿cuándo un contrato exclusivo o un descuento excluye? ¿Cómo se analiza un caso (test del competidor igualmente eficiente, precio efectivo)?',
    [['chicago', 'la crítica que estas teorías responden'], ['tying', 'otra forma de exclusión']]);
  add('tying',
    'La <b>venta atada</b> (<i>tying</i>) es condicionar la compra de un producto a la de otro; el <b>bundling</b> es venderlos juntos. Se usan para extender el poder de un mercado a otro.',
    'Puede tener justificación (eficiencia, calidad, ahorro de costos) o puede ser un medio de exclusión. La teoría (Whinston, Greenlee y otros) identifica cuándo el atado hace rentable excluir a un rival en el mercado atado.',
    'Responde: ¿el atado daña a los consumidores o es una estrategia de precios eficiente? ¿Cómo se decide en un caso?',
    [['bundling', 'la teoría de paquetes como estrategia de precios'], ['exclusion', 'otras conductas exclusorias']]);
  add('musthave',
    'Un producto <b>must-have</b> es uno que un comercio no puede dejar de tener porque sus clientes lo exigen (una marca líder), lo que da gran poder de negociación al proveedor. <b>Loss leading</b> es vender un producto bajo su costo para atraer clientes.',
    'Explican por qué los precios mayoristas y minoristas no siempre reflejan costos y por qué ciertas prácticas de supermercados o plataformas no son necesariamente dañinas ni necesariamente eficientes. Es la última pieza del marco de conductas unilaterales.',
    'Responde: ¿cómo se reparte el excedente entre un proveedor indispensable y un minorista? ¿Cuándo vender bajo costo es competencia y cuándo depredación?',
    [['verticales', 'la negociación en la cadena'], ['chile', 'los casos de la FNE']]);

  // ---------------- VII. Regulación y medio ambiente ----------------
  add('ambiental',
    'Una <b>externalidad</b> es un costo (o beneficio) que una actividad impone a terceros y que quien la realiza no paga, como la contaminación. La política ambiental la corrige con un <b>impuesto</b> (precio) o una <b>cuota</b> (cantidad).',
    'Es otra falla de mercado, distinta a la falta de competencia, pero comparte herramientas con ella: costos de abatimiento, información privada y eficiencia de los instrumentos. Aparece con frecuencia junto a la regulación de mercados concentrados.',
    'Responde: ¿conviene un impuesto o una cuota cuando el regulador no conoce los costos de las empresas? (Weitzman).',
    [['permisos', 'cuotas transables'], ['mecanismos', 'diseño con información privada']]);
  add('permisos',
    'Un sistema de <b>permisos transables</b>: el regulador fija un total de emisiones, reparte permisos y las firmas los compran y venden entre sí.',
    'Logra el abatimiento al menor costo sin que el regulador conozca los costos individuales. Pero si una firma es grande en el mercado de permisos tiene poder de mercado, y si la regulación es parcial puede haber fugas a otras regiones.',
    'Responde: ¿importa la asignación inicial? ¿Qué pasa si una firma domina el mercado de permisos? ¿Cuánto se pierde por la fuga de emisiones?',
    [['ambiental', 'impuesto vs. cuota'], ['poder', 'poder de mercado en este mercado de permisos']]);
  add('transporte',
    'La regulación del transporte urbano y de los vehículos: externalidades (congestión, contaminación), instrumentos (tarifas, restricción vehicular) y control técnico con incentivos mal alineados.',
    'Aplica a un sector real las ideas de externalidades y de mecanismos. Muestra, por ejemplo, que un sistema de revisiones técnicas con inspectores privados puede ser eludido por corrupción, y qué tan bien funcionan las restricciones vehiculares.',
    'Responde: ¿qué instrumento corrige mejor la congestión y la contaminación? ¿Qué falla cuando el inspector cobra del propio regulado?',
    [['ambiental', 'la teoría de externalidades'], ['mecanismos', 'incentivos con información privada']]);
  add('natural',
    'Un <b>monopolio natural</b> es un mercado donde una sola firma produce al menor costo (por costos fijos altos), como las redes de agua, electricidad o transmisión.',
    'La competencia no es viable ni deseable, pero un monopolio sin regulación cobra de más. La regulación debe fijar precios que cubran los costos sin dejar a la empresa con pérdidas ni con rentas excesivas.',
    'Responde: ¿qué precio fijar cuando el costo marginal es menor que el medio? (Ramsey–Boiteux). ¿Cómo regular si el regulador no conoce los costos?',
    [['monopolio', 'el monopolio sin regulación'], ['mecanismos', 'la regulación con información asimétrica']]);
  add('mecanismos',
    'El <b>diseño de mecanismos</b> estudia cómo fijar reglas (impuestos, subastas, transferencias) cuando los participantes tienen información privada que el regulador no ve.',
    'Casi toda regulación enfrenta este problema: las firmas conocen sus costos y no los revelan. El diseño correcto induce a decir la verdad (Groves/VCG) y debe considerar que los fondos públicos tienen un costo.',
    'Responde: ¿cómo diseñar una subasta o un esquema de pagos que revele los costos? ¿Qué ocurre con las rentas de las empresas (windfall)?',
    [['natural', 'regulación con costos desconocidos'], ['ambiental', 'regulación ambiental con información privada']]);
  add('clima',
    'La cooperación para limitar el cambio climático: un <b>bien público global</b> donde cada país prefiere que otros reduzcan sus emisiones (<i>free-riding</i>).',
    'Es un problema de acción colectiva, similar a la colusión pero a la inversa: se busca sostener la cooperación. Los clubes climáticos (Nordhaus), la elección entre precios y cantidades y la cooperación dinámica son propuestas para lograrlo.',
    'Responde: ¿qué estructura de acuerdo es estable? ¿Sirven los aranceles a los que no participan? ¿Cómo se sostiene la cooperación en el tiempo?',
    [['colusion', 'la lógica de juegos repetidos'], ['ambiental', 'instrumentos de política']]);

  // ---------------- VIII. Chile ----------------
  add('chile',
    'El sistema chileno de libre competencia: el DL 211, la <b>FNE</b> (que investiga y acusa) y el <b>TDLC</b> (que resuelve), con ilícitos como la colusión y el abuso de posición dominante.',
    'Es donde la teoría se convierte en decisiones. Conocer los ilícitos, la carga de la prueba, las sanciones y el procedimiento de control de fusiones permite aplicar el análisis económico a casos reales.',
    'Responde: ¿qué conductas son ilícitas en Chile y cómo se prueban? ¿Cómo se revisan las fusiones y qué hace la FNE además de acusar?',
    [['colusion', 'teoría de la colusión'], ['fusiones', 'teoría del control de fusiones'], ['estudios', 'estudios de mercado de la FNE']]);
  add('estudios',
    'Los <b>estudios de mercado</b> de la FNE: análisis de sectores completos (por ejemplo, farmacias, notarías, hospedaje) que terminan en recomendaciones de política y no en sanciones.',
    'Muestran cómo se aplica el razonamiento económico a un mercado concreto: se define el mercado, se miden la concentración y las barreras, se identifican conductas y se proponen cambios.',
    'Responde: ¿cómo se analiza un mercado antes de decidir si hay un problema de competencia y qué medidas proponer?',
    [['chile', 'el marco institucional'], ['poder', 'las herramientas de medición']]);
})();
