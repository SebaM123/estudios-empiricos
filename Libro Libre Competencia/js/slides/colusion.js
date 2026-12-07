DASH.slides = DASH.slides || {};
DASH.slides.colusion = {
  titulo: 'Colusión', subtitulo: 'Juegos repetidos, estrategia gatillo y castigos',
  slides: [
    { sec: 'El problema' },
    { t: 'Qué es colusión y por qué importa', b: [
      { ul: ['<b>Colusión</b>: firmas competidoras dejan de competir y se coordinan (precios, cantidades, reparto de clientes o zonas).',
        '<b>Cartel</b>: acuerdo explícito. <b>Colusión tácita</b>: sin acuerdo, cada firma entiende que no le conviene competir con fuerza.',
        'Los consumidores pagan sobre el precio competitivo <a>sin ganancia de eficiencia</a>: es la conducta más perseguida.',
        'Dificultad central: aunque el acuerdo conviene a todas, <a>cada firma tiene incentivos a traicionarlo</a>.'] },
      { nota: 'Pregunta del tema: ¿qué hace que el acuerdo se sostenga a pesar de ese incentivo?' }] },
    { t: 'Tres beneficios por período', b: [
      { p: 'Para una firma $i$, por período (por ejemplo, por año):' },
      { ul: ['$\\pi^M_i$: beneficio si <b>todas cooperan</b> (el beneficio de monopolio repartido).',
        '$\\pi^D$: beneficio en el período en que la firma <b>se desvía</b> y las demás aún cooperan.',
        '$\\pi^N$: beneficio cuando <b>todas compiten</b> (equilibrio de Nash).'] },
      { res: '$\\pi^D>\\pi^M_i>\\pi^N$: traicionar da la mayor ganancia por una vez; cooperar, una buena ganancia sostenida; competir, la menor.' },
      { ej: 'Bertrand con 2 firmas y costo cero; el monopolio ganaría 100: $\\pi^M_i=50$, $\\pi^D\\approx100$ (baja apenas el precio y se queda con todo), $\\pi^N=0$.' }] },
    { t: 'Un solo período: dilema del prisionero', b: [
      { tab: { h: ['', 'Rival coopera', 'Rival se desvía'], r: [['Coopera', '$(50,\\ 50)$', '$(0,\\ 100)$'], ['Se desvía', '$(100,\\ 0)$', '$(0,\\ 0)$']] } },
      { ul: ['Desviarse es mejor <i>sin importar</i> lo que haga el rival ($100>50$ y $0=0$).', 'Único equilibrio: ambas se desvían. La colusión no se sostiene.',
        'Para sostenerla las firmas deben enfrentarse <a>muchas veces</a>: traicionar hoy se paga mañana.'] }] },
    { sec: 'Juego repetido' },
    { t: 'El factor de descuento $\\delta$', b: [
      { eq: '\\delta=\\frac{1}{1+r}\\in(0,1)' },
      { ul: ['$r$: tasa de interés (o de descuento). Con $r=10\\%$, $\\delta\\approx0{,}91$: un peso de mañana vale 91 centavos hoy.',
        '$\\delta$ cercano a 1: firmas <b>pacientes</b>; cercano a 0: <b>impacientes</b>.', 'También: probabilidad de que el negocio continúe mañana.'] }] },
    { t: 'Valor de un flujo para siempre', b: [
      { p: 'Si la firma recibe $\\pi$ cada período, el valor hoy es una serie geométrica:' },
      { eq: 'V=\\pi+\\delta\\pi+\\delta^2\\pi+\\cdots=\\pi\\,(1+\\delta+\\delta^2+\\cdots)=\\frac{\\pi}{1-\\delta}' },
      { p: 'Porque $S=1+\\delta+\\delta^2+\\cdots$ cumple $S=1+\\delta S$, de donde $S=1/(1-\\delta)$ (con $\\delta<1$).' },
      { ej: '$\\delta=0{,}9$ y $\\pi=50$: $V=50/0{,}1=500$.' }] },
    { t: 'Estrategia gatillo (grim trigger)', b: [
      { ul: ['Mientras todas hayan cooperado siempre: <b>cooperar</b> (precio de colusión).', 'Si alguien se desvía alguna vez: <b>competir para siempre</b> (equilibrio de Nash).'] },
      { p: 'El «gatillo» es la amenaza: una sola traición dispara el castigo permanente. Hay que verificar cuándo a una firma le conviene seguir la regla.' }] },
    { t: 'Cooperar vs. desviarse', b: [
      { cols: [[{ p: '<b>Cooperar</b> (hoy y siempre)' }, { eq: 'V^C=\\frac{\\pi^M_i}{1-\\delta}' }], [{ p: '<b>Desviarse</b> hoy' }, { eq: 'V^D=\\pi^D+\\delta\\,\\frac{\\pi^N}{1-\\delta}' }]] },
      { p: 'Hoy gana $\\pi^D$; desde mañana, el castigo da $\\pi^N$ por período, descontado.' },
      { p: 'Cooperar conviene si $V^C\\ge V^D$.' }] },
    { t: 'Derivación del umbral $\\delta^*$', b: [
      { eq: '\\frac{\\pi^M_i}{1-\\delta}\\ge\\pi^D+\\frac{\\delta\\pi^N}{1-\\delta}' },
      { eq: '\\pi^M_i\\ge(1-\\delta)\\pi^D+\\delta\\pi^N' },
      { eq: '\\delta\\,(\\pi^D-\\pi^N)\\ge\\pi^D-\\pi^M_i' },
      { res: '$\\displaystyle\\delta\\ge\\delta^*=\\frac{\\pi^D-\\pi^M_i}{\\pi^D-\\pi^N}$' },
      { nota: 'Se multiplicó por $(1-\\delta)>0$ y luego se agruparon los términos con $\\delta$; como $\\pi^D>\\pi^N$, se divide sin cambiar el sentido.' }] },
    { t: 'Cómo leer $\\delta^*$', b: [
      { ul: ['Numerador $\\pi^D-\\pi^M_i$: lo que gana por traicionar hoy (la <b>tentación</b>).', 'Denominador $\\pi^D-\\pi^N$: la <b>caída total</b> entre traicionar y competir.',
        'Más tentación respecto del castigo $\\Rightarrow$ mayor $\\delta^*$ $\\Rightarrow$ más difícil sostener el acuerdo.', 'La colusión se sostiene si las firmas son lo bastante pacientes: $\\delta\\ge\\delta^*$.'] }] },
    { sec: 'Ejemplos' },
    { t: 'Ejemplo 1: Bertrand con $n$ firmas', b: [
      { p: 'Cada firma: $\\pi^M_i=\\Pi^M/n$, $\\pi^D\\approx\\Pi^M$ (baja apenas el precio y captura todo), $\\pi^N=0$.' },
      { eq: '\\delta^*=\\frac{\\Pi^M-\\Pi^M/n}{\\Pi^M-0}=1-\\frac1n' },
      { tab: { h: ['$n$', '2', '3', '5', '10'], r: [['$\\delta^*$', '0,50', '0,67', '0,80', '0,90']] } },
      { p: '<a>Más firmas, más difícil colucionar</a>: cada una recibe una porción menor del botín y la tentación es la misma.' },
      { ej: '$n=2$, monopolio $=100$. Con $\\delta=0{,}6$: cooperar vale $50/0{,}4=125>100$. Con $\\delta=0{,}4$: $83<100$ y se desvía.' }] },
    { t: 'Ejemplo 2: Cournot con 2 firmas (derivación de $\\pi^D$)', b: [
      { p: '$P=a-bQ$, costo marginal $c$, $K=(a-c)^2/b$. Cantidad de monopolio: $(a-c)/2b$; cada firma coopera produciendo la mitad, $q^M=\\frac{a-c}{4b}$.' },
      { eq: '\\pi^M_i=\\Big(a-c-b\\tfrac{a-c}{2b}\\Big)\\tfrac{a-c}{4b}=\\frac K8' },
      { p: 'Si se desvía, elige su mejor respuesta a $q^M$: $q^D=\\frac{a-c-bq^M}{2b}=\\frac{3(a-c)}{8b}$. El precio pasa a $a-b(q^D+q^M)=a-\\tfrac58(a-c)$:' },
      { eq: '\\pi^D=\\tfrac38(a-c)\\cdot\\tfrac{3(a-c)}{8b}=\\frac{9K}{64},\\qquad \\pi^N=\\frac K9\\ \\text{(Cournot)}' }] },
    { t: 'Ejemplo 2: resultado', b: [
      { eq: '\\delta^*=\\frac{\\tfrac9{64}-\\tfrac18}{\\tfrac9{64}-\\tfrac19}=\\frac{1/64}{17/576}=\\frac{9}{17}\\approx0{,}53' },
      { nota: 'El castigo es más suave en Cournot ($\\pi^N=K/9>0$) que en Bertrand ($\\pi^N=0$): por eso $\\delta^*$ resulta algo mayor que el $1/2$ de Bertrand con 2 firmas, aunque la tentación de desviarse sea menor.' }] },
    { t: 'Ejemplo 3: firmas asimétricas', b: [
      { p: 'Bertrand con cuotas $s_i$ en el acuerdo: $\\pi^M_i=s_i\\Pi^M$, $\\pi^D\\approx\\Pi^M$, $\\pi^N=0$.' },
      { eq: '\\delta^*_i=\\frac{\\Pi^M-s_i\\Pi^M}{\\Pi^M}=1-s_i' },
      { res: 'La firma con <b>menor cuota</b> es el <a>eslabón débil</a>: mayor tentación y la primera en romper el acuerdo.' }] },
    { sec: 'Qué facilita la colusión' },
    { t: 'Factores que facilitan la colusión', b: [
      { cols: [[{ ul: ['Pocas firmas ($\\delta^*$ menor)', 'Transparencia de precios (se detecta rápido la traición)', 'Demanda estable y creciente', 'Interacción frecuente', 'Contacto en varios mercados'] }],
        [{ ul: ['Barreras a la entrada', 'Firmas simétricas', 'Prácticas facilitadoras: intercambio de información, cláusulas de cliente más favorecido, liderazgo de precios'] }]] },
      { nota: 'En contra: innovación, entrada, diferencias grandes de costo, shocks de demanda (confunden traición con ruido).' }] },
    { sec: 'Más allá del gatillo' },
    { t: 'Teorema popular y multiplicidad de equilibrios', b: [
      { ul: ['Friedman (1971): con $\\delta$ alto, el gatillo sostiene la colusión.', '<b>Teorema popular</b> (<i>folk theorem</i>): si $\\delta$ es alto, <i>cualquier</i> beneficio entre el de Nash y el de monopolio es de equilibrio.',
        'Hay <a>muchos equilibrios</a>: la teoría no dice cuál se elige; la colusión tácita puede ser parcial.'] }] },
    { t: 'Castigos finitos y vigilancia imperfecta', b: [
      { ul: ['<b>Castigos finitos</b> ($T$ períodos): deben ser lo bastante largos para disuadir. <b>Abreu (1986)</b>: los castigos óptimos sostienen la colusión con menor $\\delta$.',
        '<b>Green y Porter (1984)</b>: si las acciones no se observan, una caída de ventas puede ser traición o shock. El acuerdo castiga cuando las ventas caen bajo un umbral.',
        'Consecuencia: <a>guerras de precios dentro de un cartel</a> que funciona; no prueban que no haya cartel.'] }] },
    { sec: 'Detección y multas' },
    { t: 'Multas óptimas (Becker, 1968)', b: [
      { p: '$G$: ganancia de la colusión (sobreprecio acumulado); $\\rho$: probabilidad de detección y prueba; $F$: multa.' },
      { res: 'No conviene colucionar si $\\rho\\,F\\ge G$.' },
      { p: 'Como $\\rho$ es pequeña (la colusión es secreta), $F$ debe ser grande: múltiplo del sobreprecio o de las ventas.' }] },
    { t: 'Delación compensada (clemencia)', b: [
      { ul: ['Reducción o exoneración de multa a la primera firma que confiesa y entrega pruebas.', 'Convierte al cartel en un <b>dilema del prisionero entre sus propios miembros</b>.', 'Rompe la confianza, aumenta la probabilidad de detección y hace menos estable el cartel.'] }] },
    { t: 'Cuándo sirve el modelo y límites', b: [
      { ul: ['El gatillo es un <b>modelo de referencia</b>: los carteles reales usan castigos más suaves y reparto de cuotas, pero la lógica (tentación frente a castigo futuro) es la misma.',
        'Supone observación perfecta, sin entrada y con demanda estable.', 'No explica <i>cómo</i> se acuerdan los precios, solo si el acuerdo se sostiene.'] }] },
    { t: 'Ideas clave', b: [
      { ol: ['$\\pi^D>\\pi^M_i>\\pi^N$: hay tentación de traicionar.', '$\\delta$ mide paciencia: $\\delta^*=\\dfrac{\\pi^D-\\pi^M_i}{\\pi^D-\\pi^N}$.', 'Bertrand: $\\delta^*=1-1/n$. Cournot ($n=2$): $9/17$.',
        'La firma pequeña es el eslabón débil: $\\delta^*_i=1-s_i$.', 'Multas $\\rho F\\ge G$ y delación desestabilizan carteles.'] }] }
  ]
};
