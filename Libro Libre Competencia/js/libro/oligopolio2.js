// Capítulo de oligopolio ampliado: reemplaza el contenido del capítulo 'oligopolio'. Se carga después de intros/resumenes/notacion.
(function () {
  const D = DASH, R = String.raw;
  const cap = D.caps.find(c => c.id === 'oligopolio');
  if (!cap) return;
  const nota = '<p class="nota">Capítulo ampliado a partir de tus apuntes de Montero (Cournot, Bertrand, Stackelberg, Kreps–Scheinkman, SFE) y teoría estándar (Cournot, Bertrand, von Stackelberg, Singh y Vives, Mankiw y Whinston, Bulow, Geanakoplos y Klemperer). Los números de los ejemplos son ilustrativos; verifica las citas antes de usarlas en un trabajo formal.</p>';

  cap.fams = ['cournot', 'bertrand', 'oligopolio2'];
  cap.casos = undefined;
  cap.sims = (cap.sims || []).concat([{ nombre: 'Entrada libre y número de firmas', modulo: 'sim_oligopolio2' }]);
  cap.contenido = R`
<h3>OL.1 Qué es un oligopolio y qué lo define</h3>
<p>Un <b>oligopolio</b> es un mercado con pocas firmas. Lo característico es la <b>interdependencia estratégica</b>: el beneficio de cada firma depende de lo que hagan las demás, así que cada una debe anticipar a sus rivales. Esa situación se estudia con teoría de juegos. El concepto central es el <b>equilibrio de Nash</b>: un conjunto de decisiones, una por firma, tal que cada una es la mejor respuesta a las de las demás; nadie quiere cambiar dado lo que hacen los otros.</p>
<p>Los resultados dependen de cuatro ingredientes del modelo:</p>
<table class="cmp"><thead><tr><th>Ingrediente</th><th>Opciones</th><th>Por qué importa</th></tr></thead><tbody>
<tr><td><b>Variable estratégica</b></td><td>Cantidad (Cournot) o precio (Bertrand)</td><td>Con cantidad, el precio se ajusta para vaciar el mercado; con precios, cada firma pelea por clientes</td></tr>
<tr><td><b>Orden de decisión</b></td><td>Simultáneo o secuencial (Stackelberg)</td><td>Mover primero da compromiso</td></tr>
<tr><td><b>Número y simetría de firmas</b></td><td>$n$ firmas; costos iguales o distintos</td><td>Determina el margen y las participaciones</td></tr>
<tr><td><b>Producto</b></td><td>Homogéneo o diferenciado</td><td>La diferenciación debilita la competencia en precios</td></tr></tbody></table>
<p><b>Sustitutos y complementos estratégicos.</b> Si cuando el rival sube su variable estratégica la mejor respuesta es <i>bajar</i> la propia, son <b>sustitutos estratégicos</b> (típico de las cantidades en Cournot); si es <i>subirla</i>, son <b>complementos estratégicos</b> (típico de los precios con productos diferenciados). La distinción decide cuándo conviene comprometerse con una acción agresiva (OL.6).</p>

<h3>OL.2 Cournot: competir en cantidades</h3>
<p>Cournot (1838): cada firma elige cuánto producir, a la vez que las demás, y el precio se ajusta para vender todo lo producido. Con $n$ firmas, demanda $P=a-bQ$ y costo marginal $c_i$, la firma $i$ resuelve $\max_{q_i}\ \big(a-b(q_i+Q_{-i})-c_i\big)q_i$, con $Q_{-i}$ la producción de las demás. La condición de primer orden da la <b>mejor respuesta</b></p>
$$q_i=\frac{a-c_i-bQ_{-i}}{2b}$$
<p>decreciente: si las rivales producen más, $i$ produce menos. Con <b>costos iguales</b> y simetría, $q^*=\frac{a-c}{(n+1)b}$:</p>
$$Q^*=\frac{n}{n+1}\cdot\frac{a-c}b,\qquad P^*=c+\frac{a-c}{n+1},\qquad \pi^*=\frac{(a-c)^2}{(n+1)^2\,b}$$
<p>Con $a=100$, $b=1$, $c=20$:</p>
<table class="cmp"><thead><tr><th>$n$</th><th>Cantidad total</th><th>Precio</th><th>Beneficio por firma</th><th>Lerner</th></tr></thead><tbody>
<tr><td>1 (monopolio)</td><td>40</td><td>60</td><td>1.600</td><td>0,67</td></tr><tr><td>2</td><td>53,3</td><td>46,7</td><td>711</td><td>0,57</td></tr><tr><td>3</td><td>60</td><td>40</td><td>400</td><td>0,50</td></tr><tr><td>4</td><td>64</td><td>36</td><td>256</td><td>0,44</td></tr><tr><td>10</td><td>72,7</td><td>27,3</td><td>52,9</td><td>0,27</td></tr><tr><td>$\infty$ (competencia)</td><td>80</td><td>20</td><td>0</td><td>0</td></tr></tbody></table>
<p>El precio cae y la cantidad sube con $n$, pero siempre queda sobre el costo mientras $n$ sea finito.</p>
<h4>Poder de mercado en Cournot</h4>
<p>De la condición de primer orden, $\dfrac{P-c_i}{P}=\dfrac{s_i}{\varepsilon}$ con $s_i=q_i/Q$ la participación y $\varepsilon$ la elasticidad de la demanda de mercado: <b>el margen de cada firma es su participación dividida por la elasticidad</b>. Ponderando por participaciones, el margen promedio es $\bar L=\dfrac{HHI}{\varepsilon}$. Con firmas idénticas, $L=\frac1{n\varepsilon}$. Por eso el HHI se usa como filtro en fusiones.</p>
<h4>Costos distintos</h4>
<p>Con costos $c_i$, $Q^*=\frac{na-\sum_ic_i}{(n+1)b}$ y $q_i^*=\frac{a-c_i}b-Q^*$: la firma de menor costo produce más y tiene mayor participación y margen. <b>Ejemplo:</b> $a=100$, $b=1$, $c_1=20$, $c_2=30$: $Q^*=\frac{200-50}3=50$, $q_1=30$, $q_2=20$, $P=50$, beneficios $900$ y $400$. Participaciones $0{,}6$ y $0{,}4$, $HHI=0{,}52$ ($5\,200$). Como $\varepsilon=P/(bQ)=1$, $\bar L=HHI/\varepsilon=0{,}52$, que coincide con $0{,}6\cdot\frac{30}{50}+0{,}4\cdot\frac{20}{50}$. Si el costo de una firma es muy alto ($c_i\ge\frac{a+\sum_{j\ne i}c_j}{n}$), su cantidad de equilibrio sería cero: sale del mercado.</p>
<h4>Traspaso de costos en oligopolio</h4>
<p>Si el costo común sube $\Delta c$, $P^*=c+\frac{a-c}{n+1}$ sube $\frac{n}{n+1}\Delta c$. Con $n=1$ es $\frac12$ (monopolio); con $n\to\infty$ es 1 (competencia). <b>Más firmas, mayor traspaso</b> (capítulo {{cap:monopolio}}).</p>

<h3>OL.3 Estabilidad y mejores respuestas</h3>
<p>En el plano $(q_1,q_2)$, las <b>curvas de mejor respuesta</b> $q_i=\frac{a-c-bq_j}{2b}$ tienen pendiente $-\frac12$: se cortan en el equilibrio de Nash. Como la pendiente es menor que 1 en valor absoluto, el equilibrio es <b>estable</b>: si las firmas parten de cualquier punto y responden alternadamente, convergen al equilibrio (mapeo contractivo con constante $\frac12$; ver el simulador de la parte empírica). Con $n$ firmas la pendiente de cada mejor respuesta frente a la producción agregada de las demás sigue siendo $-\frac12$, pero el efecto conjunto de varias rivales hace que el equilibrio sea más sensible: con $n\ge4$ la dinámica ingenua puede no converger, aunque el equilibrio de Nash exista.</p>

<h3>OL.4 Bertrand: competir en precios</h3>
<p>Bertrand (1883): las firmas eligen precios a la vez. Con <b>producto homogéneo</b> y costos iguales, quien fija el menor precio se queda con todo el mercado; el único equilibrio es $P=c$ incluso con dos firmas. Es la <b>paradoja de Bertrand</b>: con dos firmas ya se obtiene competencia perfecta, lo que no se observa en la práctica. Con costos distintos ($c_1\lt c_2$), la firma eficiente fija $p=c_2-\epsilon$ (<b>precio límite</b>) y se queda con todo el mercado, ganando $(c_2-c_1)Q$.</p>
<p><b>Cómo se debilita la paradoja:</b></p>
<ul>
<li><b>Capacidad limitada</b> (Edgeworth, 1897): una firma no puede abastecer a todos y la rival tiene demanda residual. Kreps y Scheinkman (1983): si las firmas eligen primero capacidad y luego precio, el resultado es el de Cournot (capítulo {{cap:capacidades}}).</li>
<li><b>Diferenciación de productos:</b> cada firma tiene clientes que no se van por una diferencia pequeña de precio.</li>
<li><b>Interacción repetida:</b> la colusión tácita puede sostenerse (capítulo {{cap:colusion}}).</li>
</ul>
<p><b>Bertrand con productos diferenciados.</b> Demandas $q_i=\alpha-\beta p_i+\gamma p_j$ con $\beta\gt\gamma\ge0$ (sustitutos). La mejor respuesta $p_i=\frac{\alpha+\beta c+\gamma p_j}{2\beta}$ tiene pendiente $\frac\gamma{2\beta}\gt0$: los precios son <b>complementos estratégicos</b>. En el equilibrio simétrico $p^*=\frac{\alpha+\beta c}{2\beta-\gamma}$. <b>Ejemplo:</b> $\alpha=20$, $\beta=2$, $\gamma=1$, $c=5$: $p^*=\frac{30}{3}=10$, $q^*=10$ y $\pi=50$ por firma. Hay margen positivo por diferenciación. Ojo: en esta parametrización la demanda <i>agregada</i> también cambia con $\gamma$ (con $\gamma\to\beta$ el mercado se vuelve inelástico), así que no sirve para ver el efecto puro de la cercanía. Para eso se normaliza el tamaño del mercado, como en OL.5 (con sustitución $g$, el precio de Bertrand tiende al costo cuando $g\to1$).</p>

<h3>OL.5 ¿Cournot o Bertrand? Cuál es más competitivo</h3>
<p>Con producto diferenciado y la misma demanda, las dos variables estratégicas dan resultados distintos. Con demanda inversa $p_i=a-q_i-gq_j$ (sustitución $g\in[0,1]$) y costo $c$:</p>
$$p^{C}=\frac{a+(1+g)c}{2+g},\qquad p^{B}=\frac{(1-g)a+c}{2-g}$$
<p>Con $a=10$, $c=2$:</p>
<table class="cmp"><thead><tr><th>Sustitución $g$</th><th>Precio Cournot</th><th>Precio Bertrand</th></tr></thead><tbody>
<tr><td>0 (independientes)</td><td>6,00</td><td>6,00</td></tr><tr><td>0,5</td><td>5,20</td><td>4,67</td></tr><tr><td>0,9</td><td>4,76</td><td>2,73</td></tr><tr><td>1 (homogéneo)</td><td>4,67</td><td>2,00 (= $c$)</td></tr></tbody></table>
<div class="res"><b>Resultado (Singh y Vives, 1984).</b> Con productos sustitutos, <b>Bertrand es más competitivo que Cournot</b>: precios menores, mayor cantidad y menor beneficio. La diferencia crece con la sustitución. Con productos independientes ($g=0$) son idénticos (monopolios separados).</div>
<p><b>Cuándo usar cada modelo.</b> Cournot cuando la capacidad o la producción se decide antes y los precios se ajustan (commodities, minería, cemento, electricidad). Bertrand con diferenciación cuando se fijan precios y la capacidad es flexible. Si hay duda, el modelo de dos etapas de Kreps y Scheinkman (capacidad y luego precio) justifica Cournot.</p>

<h3>OL.6 Stackelberg y el valor del compromiso</h3>
<p>Stackelberg (1934): una firma, la <b>líder</b>, elige su cantidad primero; la seguidora observa y responde. Se resuelve por <b>inducción hacia atrás</b>: primero la reacción de la seguidora, $q_F(q_L)=\frac{a-c_F-bq_L}{2b}$, y luego la líder elige sabiendo cómo reaccionará. Con costos iguales, $q_L=\frac{a-c}{2b}$ y $q_F=\frac{a-c}{4b}$. En el ejemplo, la líder produce 40, la seguidora 20, el precio es 40 y las ganancias son 800 y 400 (en Cournot, 26,7 cada una y 711). La líder gana más y la seguidora menos: <b>mover primero y no poder volver atrás tiene valor</b>.</p>
<h4>Disuasión de entrada</h4>
<p>Si el entrante enfrenta un costo fijo $F$, la líder puede <b>sobreproducir</b> hasta dejarle beneficio cero. La cantidad límite es $q^{lim}=\frac{a-c}b-2\sqrt{F/b}$. <b>Ejemplo:</b> con $F=100$, $q^{lim}=80-20=60$: si la líder produce 60, la seguidora entrante produciría 10 y ganaría $(30-20)\cdot10-100=0$. Disuadir le da a la líder $(40-20)\cdot60=1\,200$, mayor que los $800$ de acomodar la entrada (con la seguidora ganando $400-100=300$ y entrando). Ver el capítulo {{cap:estrategia}}.</p>
<h4>Compromiso y tipo de interacción</h4>
<p>Bulow, Geanakoplos y Klemperer (1985): con <b>sustitutos estratégicos</b> (cantidades), un compromiso que vuelve a la firma <i>más agresiva</i> (por ejemplo, invertir en capacidad) provoca que la rival se repliegue, y conviene. Con <b>complementos estratégicos</b> (precios), un compromiso agresivo provoca una respuesta agresiva de la rival, y conviene más bien parecer <i>blanda</i>. Esa es la base de la clasificación de estrategias de Fudenberg y Tirole (el "top dog" y el "puppy dog").</p>

<h3>OL.7 Entrada libre: ¿cuántas firmas?</h3>
<p>Con un costo fijo $F$ de entrar y Cournot simétrico, entran firmas mientras el beneficio cubra el costo: $\pi^*(n)=\frac{(a-c)^2}{(n+1)^2b}\ge F$, de donde</p>
$$n^{libre}=\frac{a-c}{\sqrt{bF}}-1$$
<p>Con $a-c=80$, $b=1$ y $F=100$: $n^{libre}=\frac{80}{10}-1=7$. Pero el <b>número socialmente óptimo</b> es menor: el excedente total es $W(n)=(a-c)Q-\frac b2Q^2-nF$ con $Q=\frac{n(a-c)}{(n+1)b}$.</p>
<table class="cmp"><thead><tr><th>$n$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>7</th></tr></thead><tbody><tr><td>$W(n)$</td><td>2.300</td><td>2.644</td><td><b>2.700</b></td><td>2.672</td><td>2.611</td><td>2.450</td></tr></tbody></table>
<div class="res"><b>Entrada excesiva (Mankiw y Whinston, 1986).</b> El óptimo es $n=3$, pero la entrada libre llega a $n=7$. Cada entrante ignora que <b>le quita ventas a las demás firmas</b> (efecto de robo de negocio) y que su beneficio privado supera su aporte social. Implicancia: bajar las barreras no siempre mejora el bienestar cuando hay costos fijos grandes; la política debe mirar el tamaño del costo fijo (regulación de entrada en mercados con escala).</div>

<h3>OL.8 Poder de mercado y política de competencia</h3>
<ul>
<li><b>Concentración.</b> $L=\frac{HHI}\varepsilon$: más concentración, más poder. Pero el modelo supone que el único margen es por pocas firmas; con diferenciación importa la cercanía (capítulo {{cap:condif}}).</li>
<li><b>Fusiones.</b> Con Cournot, una fusión de 3 a 2 sin sinergias no es rentable para las partes, y sube el precio (capítulo {{cap:fusiones}}).</li>
<li><b>Colusión.</b> Las estructuras de oligopolio simétrico son las que más facilitan coordinar (capítulos {{cap:colusion}} y {{cap:colusion2}}). Con Cournot de 2 firmas y demanda lineal, el $\delta^*$ de la estrategia gatillo es $\frac9{17}$.</li>
<li><b>Barreras a la entrada y capacidad.</b> En industrias donde la capacidad se compromete (cemento, energía), el resultado se parece a Cournot y las autoridades miran la capacidad ociosa y la entrada de capacidad.</li>
<li><b>Estudios de mercado.</b> Un oligopolio con pocas firmas simétricas, sin entrada y con contacto frecuente (por ejemplo, el gas licuado) es candidato a colusión tácita (capítulo {{cap:estudios}}).</li>
</ul>

<h3>OL.9 Comparación de estructuras</h3>
<p>Con demanda lineal y costos iguales, en unidades de $(a-c)/b$:</p>
<table class="cmp"><thead><tr><th>Estructura</th><th>Cantidad total $Q$</th><th>Precio $P$</th><th>Beneficio de la industria</th></tr></thead><tbody>
<tr><td>Competencia perfecta / Bertrand</td><td>$1$</td><td>$c$</td><td>$0$</td></tr>
<tr><td>Cournot, $n$ firmas</td><td>$\frac n{n+1}$</td><td>$c+\frac{a-c}{n+1}$</td><td>$\frac n{(n+1)^2}(a-c)^2/b$</td></tr>
<tr><td>Stackelberg (líder y seguidora)</td><td>$\frac34$</td><td>$\frac{a+3c}4$</td><td>$\frac3{16}(a-c)^2/b$</td></tr>
<tr><td>Cournot, 2 firmas</td><td>$\frac23$</td><td>$\frac{a+2c}3$</td><td>$\frac29(a-c)^2/b$</td></tr>
<tr><td>Monopolio / cartel</td><td>$\frac12$</td><td>$\frac{a+c}2$</td><td>$\frac14(a-c)^2/b$</td></tr></tbody></table>
<p>Al pasar de competencia a monopolio, la cantidad y el bienestar disminuyen; el precio y los beneficios aumentan.</p>

<h3>OL.10 Checklist y una frase</h3>
<ol>
<li>¿La variable estratégica es cantidad (capacidad comprometida) o precio?</li>
<li>¿Las decisiones son simultáneas o hay un líder?</li>
<li>¿Cuántas firmas hay, qué costos tienen y qué participaciones resultan?</li>
<li>¿El producto es homogéneo o diferenciado? ¿Qué tan cercanos son los sustitutos?</li>
<li>¿Hay barreras a la entrada o costos fijos? ¿La entrada libre es excesiva?</li>
</ol>
<div class="res"><b>En una frase.</b> En oligopolio el precio queda entre el competitivo y el monopólico según cuántas firmas hay, qué variable eligen y qué tan diferenciados son los productos; el margen de cada firma es su participación sobre la elasticidad, mover primero da ventaja, y la entrada libre puede traer más firmas de las socialmente convenientes.</div>${nota}`;

  const add = (o, k, v) => { if (o) o[k] = v; };
  add(D.resumenes, 'oligopolio', ['Cournot con $n$ firmas: $P=c+\\frac{a-c}{n+1}$; el margen de cada firma es $s_i/\\varepsilon$ y el promedio $HHI/\\varepsilon$. El traspaso de costos es $\\frac n{n+1}$.', 'Bertrand homogéneo da $P=c$ con dos firmas (paradoja); la capacidad, la diferenciación y la repetición la debilitan. Con productos sustitutos, Bertrand es más competitivo que Cournot.', 'Stackelberg: la líder produce más y gana más; con costo fijo de entrada puede disuadir produciendo $q^{lim}=\\frac{a-c}b-2\\sqrt{F/b}$.', 'Entrada libre en Cournot: $n=\\frac{a-c}{\\sqrt{bF}}-1$, mayor que el óptimo social (entrada excesiva). Elegir el modelo importa: capacidad comprometida es Cournot; precios con diferenciación es Bertrand.']);
  add(D.notacion, 'oligopolio', [['$n$', 'número de firmas'], ['$q_i$, $Q_{-i}$', 'cantidad de la firma $i$ y de todas las demás'], ['$a$, $b$', 'demanda lineal $P=a-bQ$'], ['$s_i$', 'participación de $i$, $q_i/Q$'], ['HHI', 'suma de cuadrados de participaciones'], ['$g$', 'grado de sustitución entre productos'], ['$F$', 'costo fijo de entrada'], ['$q^{lim}$', 'cantidad límite que disuade la entrada'], ['Sustitutos estratégicos', 'si el rival sube su acción, la mejor respuesta es bajar la propia']]);
})();
