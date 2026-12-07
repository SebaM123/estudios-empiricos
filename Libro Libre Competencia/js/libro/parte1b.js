// Complementos de competencia: capacidades y funciones de oferta (Parte I), bundling y discriminación avanzada (Parte I) y relaciones verticales (Parte V).
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Autores, fechas y obras según tus apuntes (ApunteFalla y guía final) y mi conocimiento; verifica las citas antes de usarlas en un trabajo formal.</p>';

  C.capacidades = `
    <h5>Origen y autor</h5>
    <p>Francis Edgeworth (1897) mostró que con restricciones de capacidad el equilibrio de Bertrand puede no existir en estrategias puras. David Kreps y José Scheinkman (<i>RAND Journal of Economics</i>, 1983) resolvieron la tensión: si las firmas eligen capacidad y luego precio, el resultado es el de Cournot. Klemperer y Meyer (<i>Econometrica</i>, 1989) introdujeron el equilibrio en funciones de oferta. Tus apuntes citan también a Montez y Schutz (2021) sobre cuándo el resultado de Cournot se sostiene.</p>
    <h5>Idea central</h5>
    <p>La capacidad es un compromiso: restringirla antes de competir en precios suaviza la competencia. Con funciones de oferta, el compromiso es intermedio entre cantidad y precio.</p>
    <h5>Qué significa</h5>
    <p>Justifica usar Cournot cuando la capacidad es difícil de ampliar rápidamente (energía, transporte, cemento) y explica por qué las firmas "sobreinvierten" o "subinvierten" en capacidad estratégicamente.</p>${nota}`;

  C.bundling = `
    <h5>Origen y autor</h5>
    <p>La discriminación de precios por bundling viene de Stigler (1963) y Adams y Yellen (1976). McAfee, McMillan y Whinston (<i>QJE</i>, 1989) mostraron que el bundling mixto domina al puro en la mayoría de los casos. Armstrong y Vickers (<i>REStud</i>, 2010) estudian el efecto procompetitivo del bundling con one-stop shopping; Crawford y Yurukoglu (<i>AER</i>, 2012) los efectos de vender à la carte en televisión; Ellison (<i>QJE</i>, 2005) los add-ons; Sagl (2024) y Rhodes y Zhou (<i>AER</i>, 2024) los precios personalizados.</p>
    <h5>Idea central</h5>
    <p>El bundling ayuda al monopolista cuando reduce la dispersión de la valoración del paquete respecto de las valoraciones individuales. Su efecto en el bienestar depende de si aumenta la cobertura o solo la extracción de rentas.</p>
    <h5>Qué significa</h5>
    <p>La discriminación tiene un motivo de extracción de rentas y un motivo competitivo. Puede perjudicar al consumidor (extracción) o beneficiarlo (competencia más intensa), por lo que se analiza caso a caso.</p>${nota}`;

  C.verticales = `
    <h5>Origen y autor</h5>
    <p>La doble marginalización fue analizada por Spengler (1950). Horn y Wolinsky (<i>RAND Journal of Economics</i>, 1988) formalizaron la negociación bilateral en redes; el equilibrio de negociación de Nash entre pares ("Nash en Nash") se usa en la evaluación de fusiones y en mercados como la televisión de pago. Hart y Tirole (<i>Brookings Papers</i>, 1990) mostraron el problema de oportunismo de un proveedor que hace ofertas secretas. Segal y Whinston (2000) y Whinston (2006) sistematizan las restricciones verticales.</p>
    <h5>Idea central</h5>
    <p>Cada eslabón agrega su margen sin internalizar el efecto sobre el otro; las tarifas en dos partes, la integración y ciertas restricciones verticales lo corrigen. Con ofertas secretas, el proveedor pierde parte de su poder.</p>
    <h5>Qué significa</h5>
    <p>Muchas restricciones verticales son eficientes porque resuelven doble marginalización o problemas de compromiso; el análisis de competencia debe distinguirlas de las prácticas excluyentes.</p>${nota}`;

  // orden dentro de la Parte I: "Un mismo mercado" queda al final
  const comp = D.caps.find(c => c.id === 'comparacion'); if (comp) comp.orden = 99;

  D.addCap({
    id: 'capacidades', parte: 'I. Estructuras de mercado', orden: 1, titulo: 'Capacidades y funciones de oferta', ctx: 'capacidades',
    fams: ['capacidades'],
    sims: [{ nombre: 'Contracción de Cournot (referencia)', modulo: 'sim_contraccion' }],
    contenido: R`
<h3>6.1 El problema de Bertrand con capacidades</h3>
<p>Bertrand con producto homogéneo y capacidad ilimitada da $P=c$ (capítulo {{cap:oligopolio}}). Pero en la práctica la capacidad es limitada y se decide antes de competir. Si la capacidad de cada firma es tan pequeña que no puede abastecer todo el mercado, la rival no tiene incentivos a bajar el precio hasta el costo (Edgeworth, 1897), y puede no existir un equilibrio en estrategias puras.</p>

<h3>6.2 Kreps y Scheinkman (1983)</h3>
<p>Juego en dos etapas: (1) las firmas eligen capacidades $k_i$ (costo $c_0$ por unidad); (2) compiten en precios, con <i>racionamiento eficiente</i> (los consumidores de mayor valoración compran primero al precio más bajo). Con demanda $D(p)=1-p$ y costo marginal cero:</p>
<ul>
<li><b>Etapa 2.</b> Si las capacidades no exceden el nivel de Cournot, el precio de equilibrio es el que vacía el mercado: $p=1-k_1-k_2$.</li>
<li><b>Etapa 1.</b> Cada firma maximiza $(1-k_i-k_j-c_0)k_i$, con mejor respuesta $k_i=\frac{1-c_0-k_j}{2}$ y equilibrio simétrico $k^*=\frac{1-c_0}{3}$, precio $p^*=\frac{1+2c_0}{3}$.</li>
</ul>
<div class="res"><b>Resultado.</b> El juego de capacidad y luego precio entrega el <b>mismo equilibrio que Cournot</b> con costo marginal $c_0$. Cournot se justifica como la versión reducida de un juego donde la capacidad se compromete antes de fijar los precios.</div>
<p>El resultado depende del racionamiento (con racionamiento proporcional puede no cumplirse) y del costo de capacidad. Montez y Schutz (2021), según tus apuntes, estudian cuándo el resultado de Cournot se sostiene o se rompe bajo otras secuencias y costos.</p>

<h3>6.3 Equilibrio en funciones de oferta</h3>
<p>Cada firma elige una <b>función de oferta</b> $q_i(p)$, qué cantidad ofrece a cada precio, antes de conocer la demanda; el precio vacía el mercado. Es un compromiso intermedio entre Cournot (cantidad fija) y Bertrand (precio fijo). Con incertidumbre de demanda (Klemperer y Meyer, 1989), el equilibrio tiene precios entre ambos extremos; es el modelo natural de los mercados eléctricos y de las subastas de precio uniforme.</p>

<h3>6.4 Para qué sirve</h3>
<p>Elegir el modelo de oligopolio no es neutral: en industrias donde la capacidad es lenta y cara de cambiar (cemento, electricidad, gas), Cournot es la mejor descripción; donde la capacidad es flexible, Bertrand con diferenciación. La autoridad suele mirar la capacidad ociosa y la entrada de capacidad como determinantes del poder de mercado.</p>`
  });

  D.addCap({
    id: 'bundling', parte: 'VI. Estrategias de precios y conductas unilaterales', orden: -1, titulo: 'Bundling y discriminación de precios avanzada', ctx: 'bundling',
    fams: ['bundling'],
    sims: [{ nombre: 'Bundling según la correlación', modulo: 'sim_bundling' }],
    contenido: R`
<h3>7.1 ¿Cuándo daña la discriminación?</h3>
<p>Los tres grados de discriminación (capítulo 2) tienen dos motivos: <b>extraer rentas</b> (reduce el bienestar del consumidor) y <b>competir</b> (intensifica la competencia entre firmas y puede bajar precios). Con la economía digital, las firmas pueden personalizar precios con datos.</p>

<h3>7.2 Bundling en monopolio</h3>
<p>Un monopolista de dos bienes con costo cero y valoraciones $v_A,v_B\sim U[0,1]$. Venta separada: $p_A=p_B=1/2$, beneficio $1/2$. Con <b>bundling puro</b> vende solo el paquete; el efecto depende de la correlación entre valoraciones:</p>
<table class="cmp"><thead><tr><th>Correlación</th><th>Valoración del paquete</th><th>Venta separada</th><th>Bundling puro</th><th>Efecto</th></tr></thead><tbody>
<tr><td>Independientes</td><td>triangular en $[0,2]$</td><td>$0{,}5$</td><td>$0{,}544$ ($p=\sqrt{2/3}$)</td><td>Sube el beneficio; el mixto lo mejora más</td></tr>
<tr><td>Positiva perfecta</td><td>uniforme en $[0,2]$</td><td>$0{,}5$</td><td>$0{,}5$ ($p=1$)</td><td>No agrega nada</td></tr>
<tr><td>Negativa perfecta</td><td>constante $=1$</td><td>$0{,}5$</td><td>$1$ ($p=1$)</td><td>Extrae todo el excedente</td></tr></tbody></table>
<p>Intuición: el bundling reduce la <i>dispersión</i> de la valoración del paquete respecto de las valoraciones individuales; si la dispersión baja, el monopolista cobra más cerca de la valoración media. Con <b>bundling mixto</b> (vende $A$, $B$ y el paquete) el monopolista atiende también a quienes valoran mucho un solo bien (McAfee, McMillan y Whinston, 1989): domina al bundling puro en la mayoría de los contextos.</p>
<p>Efectos sobre el bienestar: la cobertura puede subir (se atiende a más consumidores), pero el excedente del consumidor puede caer a cero (correlación negativa).</p>

<h3>7.3 Bundling y competencia</h3>
<ul>
<li><b>Armstrong y Vickers (2010):</b> con consumidores que compran en una sola tienda (<i>one-stop shopping</i>), el bundling funciona como una integración parcial que puede <i>intensificar</i> la competencia minorista.</li>
<li><b>Crawford y Yurukoglu (2012):</b> en televisión, vender los canales à la carte (desempaquetar) puede mejorar el bienestar directo del consumidor, pero modifica las negociaciones mayoristas (Nash en Nash entre programadores y distribuidores) y puede subir los precios aguas arriba.</li>
</ul>

<h3>7.4 Add-ons y precios personalizados</h3>
<ul>
<li><b>Add-on pricing</b> (Ellison, 2005): las tiendas publican un precio base bajo para atraer tráfico y fijan un recargo por el producto de calidad; crea una selección adversa intencional que extrae rentas. La transparencia del precio de los add-ons suele mejorar el bienestar.</li>
<li><b>Precios personalizados</b> (Sagl, 2024, según tus apuntes): en el mercado de camionetas de Estados Unidos, la personalización explica cerca de una cuarta parte de la dispersión de precios; hay ganadores y perdedores. Rhodes y Zhou (2024) estudian cómo la personalización cambia la cobertura del mercado.</li>
</ul>
<p>Para la política de competencia, estas prácticas se evalúan por sus efectos: pueden ser competitivas (precios más bajos para algunos) o explotadoras (mayor extracción).</p>`
  });

  D.addCap({
    id: 'verticales', parte: 'VI. Estrategias de precios y conductas unilaterales', orden: -1, titulo: 'Relaciones verticales: doble marginalización y negociación', ctx: 'verticales',
    fams: ['vertical'],
    sims: [{ nombre: 'Doble marginalización', modulo: 'sim_vertical' }],
    contenido: R`
<h3>10.0 Por qué antes de las conductas de exclusión</h3>
<p>Los capítulos siguientes tratan restricciones verticales que pueden excluir rivales. Este capítulo parte de la base: relaciones proveedor–distribuidor sin exclusión, donde ya aparecen incentivos que las restricciones verticales corrigen.</p>

<h3>V.1 Doble marginalización</h3>
<p>Un proveedor $U$ (costo $c$) vende a un distribuidor $D$ con demanda final $Q=a-p$. Con un precio mayorista lineal $w$ fijado por $U$:</p>
$$p(w)=\frac{a+w}{2},\quad q(w)=\frac{a-w}{2},\quad w^*=\frac{a+c}{2},\quad p^*=\frac{3a+c}{4},\quad q^*=\frac{a-c}{4}$$
<p>Frente al monopolio integrado ($p^M=\frac{a+c}2$, $q^M=\frac{a-c}{2}$), el precio es mayor y la cantidad menor: ambos eslabones agregan su margen sin internalizar el efecto sobre el otro. Pierden la cadena y el consumidor.</p>

<h3>V.2 Negociación y poder</h3>
<p>Con <b>negociación de Nash</b> sobre $w$ y peso $\beta$ para $U$: $w=\frac{\beta a+(2-\beta)c}{2}$. Con $\beta=1$, todo el poder está en $U$ (caso anterior); con $\beta=0$, $w=c$ (se elimina la doble marginalización). En redes de negociación, Horn y Wolinsky (1988) muestran que el resultado de cada negociación depende de las alternativas externas y de las demás negociaciones (externalidades de red); en la práctica se usa el supuesto "Nash en Nash" (cada par negocia dado lo que acuerdan los demás).</p>

<h3>V.3 Tarifas en dos partes y otras soluciones</h3>
<ul>
<li><b>Tarifa en dos partes</b> $(w,F)$: con $w=c$ el distribuidor fija el precio integrado y $U$ extrae la renta con $F$; con negociación, $F=\beta\frac{(a-c)^2}{4}$. El poder de negociación solo afecta el reparto.</li>
<li><b>Integración vertical:</b> resultado idéntico al integrado.</li>
<li><b>Restricciones verticales</b> (precio máximo de reventa, descuentos por volumen): reducen el margen del distribuidor y pueden replicar el resultado de una tarifa en dos partes.</li>
</ul>
<div class="res"><b>Lección para la política.</b> Muchas restricciones verticales <i>bajan</i> los precios al eliminar la doble marginalización. Por eso, a diferencia de la colusión, no se sancionan <i>per se</i> y se analizan por sus efectos (capítulo de la crítica de Chicago).</div>

<h3>V.4 Contratos secretos y oportunismo (Hart y Tirole, 1990)</h3>
<p>$M$ ofrece a dos distribuidores ubicados en los extremos de una ciudad de Hotelling contratos $(w_i,F_i)$ tómalo-o-déjalo. Con ofertas <b>públicas</b> y mercado cubierto, el margen de cada distribuidor es $t$ (independiente de $w$), por lo que $M$ fija $w=c_M$ y extrae todo con $F=t/2$: $p=c_M+c_R+t$ y $\Pi_M=t$.</p>
<p>Con ofertas <b>privadas</b> y creencias pasivas, $M$ tiene incentivos a ofrecer en secreto mejores términos a un distribuidor (baja su costo marginal y vende más): cualquier $w>c_M$ es vulnerable a esa desviación oportunista; la estructura robusta es $w=c_M$. El proveedor, sin compromiso, pierde parte de su poder; una exclusividad o integración vertical restauran el compromiso, lo que da una justificación eficiente a esas prácticas (Segal y Whinston, 2000).</p>`
  });
})();
