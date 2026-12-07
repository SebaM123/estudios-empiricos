// Capítulo: discriminación de precios, los tres grados y las prácticas (versioning, tarifas en dos partes, bundling, cupones...).
// Se carga después de intros/resumenes/notacion para agregar sus entradas.
(function () {
  const D = DASH, R = String.raw, PVI = 'VI. Estrategias de precios y conductas unilaterales';
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Capítulo nuevo: el modelo de Mussa–Rosen sale de tus apuntes de Montero (ApunteFalla); el resto es teoría estándar (Pigou, Robinson, Schmalensee, Oi, Maskin–Riley, Tirole, Varian y Carlton–Perloff). Los números de los ejemplos son ilustrativos; verifica las citas antes de usarlas en un trabajo formal.</p>';

  C.discgrados = `
    <h5>Origen y autor</h5>
    <p>La clasificación en tres grados es de Arthur Pigou (<i>The Economics of Welfare</i>, 1920). Joan Robinson (1933) estudió la discriminación de tercer grado y Schmalensee (1981) y Varian (1985) fijaron las condiciones bajo las cuales cambia el bienestar. Oi (1971) analizó la tarifa en dos partes en el parque Disneylandia como ejemplo clásico. Mussa y Rosen (<i>Journal of Economic Theory</i>, 1978) formalizaron la discriminación por calidad con selección adversa, y Maskin y Riley (1984) la de precios no lineales por cantidad. Stigler (1963) y Adams y Yellen (1976) introdujeron el bundling como discriminación; McAfee, McMillan y Whinston (<i>QJE</i>, 1989) mostraron que el bundling mixto domina al puro. Para oligopolio, Stole (1995) y Rhodes y Zhou (<i>AER</i>, 2024).</p>
    <h5>Idea central</h5>
    <p>Un vendedor con poder de mercado quiere cobrar a cada cliente lo que está dispuesto a pagar. Como no conoce esa disposición, usa tres vías: <b>cobrar distinto por lo que observa</b> (tercer grado), <b>dejar que el cliente se autoseleccione</b> entre opciones (segundo grado) o <b>acercarse a conocer a cada cliente</b> (primer grado).</p>
    <h5>Qué significa</h5>
    <p>Casi todas las prácticas comerciales que ve una autoridad (versiones, descuentos por volumen, planes con cargo fijo, paquetes, ofertas, precios personalizados) son discriminación de precios. Entender el grado dice qué motivo tienen y cómo afectan al bienestar.</p>${nota}`;

  D.addCap({
    id: 'discgrados', parte: PVI, orden: -2, titulo: 'Discriminación de precios: los tres grados y sus prácticas', ctx: 'discgrados',
    fams: ['discgrados'],
    sims: [{ nombre: 'Versioning: menú de calidades', modulo: 'sim_versioning' }, { nombre: 'Tarifa en dos partes', modulo: 'sim_dospartes' }],
    contenido: R`
<h3>DP.1 Qué es y qué se necesita</h3>
<p>Hay <b>discriminación de precios</b> cuando un mismo vendedor cobra precios distintos por unidades de costo igual (o cuando la razón precio–costo difiere entre ventas). No es lo mismo que "precios distintos por costos distintos": una diferencia de precio explicada por el costo de servir a un cliente no es discriminación.</p>
<p>Para discriminar se necesitan tres cosas:</p>
<ol>
<li><b>Poder de mercado.</b> Si el precio lo fija la competencia, un vendedor que cobra más pierde a sus clientes. Por eso la discriminación aparece en monopolio y en oligopolio con diferenciación.</li>
<li><b>Información o un mecanismo para separar a los clientes.</b> O se observa una característica correlacionada con la disposición a pagar (edad, lugar, tipo de cliente), o se diseña un menú para que cada tipo se revele al elegir.</li>
<li><b>Impedir la reventa (arbitraje).</b> Si quien compra barato puede revender al que paga más, el precio se uniforma. Los servicios (consultas, pasajes con nombre) se discriminan más fácilmente que los bienes durables transferibles.</li>
</ol>
<h4>Los tres grados</h4>
<table class="cmp"><thead><tr><th>Grado</th><th>Cómo se separa a los clientes</th><th>Qué se cobra</th><th>Ejemplos de práctica</th></tr></thead><tbody>
<tr><td><b>Primero</b> (perfecta)</td><td>Se conoce la disposición a pagar de cada cliente</td><td>A cada uno su valoración, por cada unidad</td><td>Negociación caso a caso; precios personalizados con datos; subastas</td></tr>
<tr><td><b>Segundo</b> (autoselección)</td><td>El vendedor ofrece un <i>menú</i> y cada cliente elige el suyo</td><td>Precio según calidad, cantidad o paquete elegidos</td><td>Versiones (económica y premium), bienes dañados, descuentos por volumen, tarifas con cargo fijo, bundling</td></tr>
<tr><td><b>Tercero</b> (por grupos)</td><td>Se observa una característica del cliente</td><td>Un precio por grupo</td><td>Descuentos a estudiantes o adultos mayores; precios por región; tarifas de aerolíneas por tipo de ruta</td></tr></tbody></table>
<p><b>Intertemporal.</b> Además, el tiempo sirve de variable de separación: quien está dispuesto a pagar más compra antes (lanzamientos, ofertas, cupones).</p>

<h3>DP.2 Primer grado: discriminación perfecta</h3>
<p>Demanda lineal $P=a-Q$ y costo marginal $c$. Con <b>precio único</b>, el monopolista iguala ingreso marginal y costo marginal:</p>
$$a-2Q=c\ \Rightarrow\ Q^M=\frac{a-c}2,\quad P^M=\frac{a+c}2,\quad \pi^M=\frac{(a-c)^2}4$$
<p>El excedente del consumidor es $\frac{(a-c)^2}8$ y la pérdida de peso muerto, $\frac{(a-c)^2}8$. Con <b>discriminación perfecta</b>, cada unidad se vende a la disposición marginal a pagar, de modo que se produce hasta que el precio iguala el costo marginal:</p>
$$Q^{PD}=a-c,\qquad \pi^{PD}=\frac{(a-c)^2}2=W^{max},\qquad CS=0$$
<div class="res"><b>Resultado.</b> La discriminación perfecta es <b>eficiente</b> (no hay peso muerto: se produce lo mismo que en competencia) pero <b>distributivamente extrema</b>: todo el excedente va al vendedor. Con $a=10$ y $c=2$: el precio único da $Q=4$, $\pi=16$, $CS=8$ y peso muerto 8; la discriminación perfecta da $Q=8$ y $\pi=32$.</div>
<p>Es un límite teórico: en la práctica se aproxima con negociación individual, subastas o precios personalizados con datos (ver DP.8). La conclusión útil para una autoridad: <b>eficiencia no es lo mismo que bienestar del consumidor</b>; una práctica puede aumentar el excedente total y dejar peor a los consumidores.</p>

<h3>DP.3 Segundo grado I: calidad y versioning (Mussa–Rosen)</h3>
<p>El vendedor no ve el tipo del cliente, pero puede ofrecer <b>versiones</b> de distinta calidad $q$. Un cliente de tipo $\theta$ (cuánto valora la calidad) que compra calidad $q$ a precio $p$ obtiene $U=\theta q-p$. Producir calidad $q$ cuesta $C(q)=\tfrac12q^2$. Cada cliente compra a lo más una unidad.</p>
<h4>Dos tipos</h4>
<p>Hay una proporción $\lambda$ de tipo bajo $\theta_L$ y $1-\lambda$ de tipo alto $\theta_H$. El vendedor ofrece dos contratos $(q_L,p_L)$ y $(q_H,p_H)$ sujetos a dos tipos de restricción:</p>
<ul>
<li><b>Participación (PC):</b> cada tipo prefiere comprar a no comprar, $U_i\ge0$.</li>
<li><b>Compatibilidad de incentivos (IC):</b> cada tipo prefiere <i>su</i> contrato al del otro, $\theta_iq_i-p_i\ge\theta_iq_j-p_j$.</li>
</ul>
<p><b>Cuáles atan.</b> El tipo alto es el tentado de "disfrazarse" de bajo, porque valora más la calidad y aun así pagaría menos. Entonces atan $PC_L$ (el bajo queda en utilidad cero) e $IC_H$ (el alto queda indiferente entre su contrato y el del bajo):</p>
$$p_L=\theta_Lq_L,\qquad p_H=\theta_Hq_H-(\theta_H-\theta_L)q_L$$
<p>La utilidad del tipo alto es $U_H=(\theta_H-\theta_L)q_L$: una <b>renta de información</b> que crece con la calidad que se le ofrece al tipo bajo. Sustituyendo en el beneficio, $\lambda(p_L-\tfrac12q_L^2)+(1-\lambda)(p_H-\tfrac12q_H^2)$, y maximizando:</p>
$$q_H=\theta_H\qquad\text{(sin distorsión arriba)},\qquad q_L=\theta_L-\frac{1-\lambda}{\lambda}(\theta_H-\theta_L)\ \lt\ \theta_L\qquad\text{(distorsión hacia abajo)}$$
<div class="res"><b>Las dos reglas de Mussa–Rosen.</b> (i) <b>No hay distorsión en el tope:</b> el tipo más alto recibe la calidad eficiente. (ii) <b>Se distorsiona hacia abajo la calidad de los demás</b> para que la versión baja sea poco atractiva para el tipo alto y poder cobrarle más. Si $\lambda$ es chico, conviene <b>excluir</b> al tipo bajo ($q_L=0$): $q_L\gt0$ exige $\lambda\gt\frac{(1-\lambda)(\theta_H-\theta_L)}{\theta_L}$.</div>
<p><b>Ejemplo:</b> $\theta_L=1$, $\theta_H=2$, $\lambda=0{,}6$. Con información perfecta: $q_L=1$, $q_H=2$, beneficio $1{,}1$. Con información privada: $q_L=1-\frac{0{,}4}{0{,}6}=\frac13$, $q_H=2$, $p_L=\frac13$, $p_H=2\cdot2-\frac13=\frac{11}3$, beneficio $\frac56\approx0{,}833$. La información privada le cuesta al vendedor $0{,}267$ y le da una renta de $\frac13$ al tipo alto.</p>
<h4>Continuo de tipos</h4>
<p>Con $\theta\sim U[0,1]$, $C(q)=\frac12q^2$, el monopolista fija $q(\theta)=\max\{2\theta-1,\,0\}$: se <b>excluye</b> a los tipos bajo $\theta^*=\frac12$, la calidad de todos los demás está por debajo de la eficiente $q=\theta$ salvo en $\theta=1$, y la renta del tipo $\theta$ es $U(\theta)=\int_{\theta^*}^{\theta}q(s)\,ds=(\theta-\tfrac12)^2$. El beneficio es $\frac1{12}$, el bienestar $\frac18$ (frente a $\frac16$ eficiente) y el excedente de los consumidores $\frac1{24}$. La clave es el <b>valor virtual</b> $\theta-\frac{1-F(\theta)}{f(\theta)}=2\theta-1$: cuánto se puede cobrar al tipo $\theta$ después de descontar la renta que hay que dejar a los de arriba.</p>
<h4>Versioning y bienes dañados</h4>
<p>La teoría explica por qué las empresas ofrecen versiones "básica" y "premium", y por qué a veces <b>dañan</b> a propósito la versión barata (limitan funciones, velocidad, uso). Eso no ahorra costos: es una forma de hacer menos atractiva la versión barata para el tipo que paga más. Es la distorsión hacia abajo de la calidad baja. Ejemplos de manual: software con versiones personal y profesional, pasajes con y sin cambios, productos con "modo económico".</p>

<h3>DP.4 Segundo grado II: tarifas en dos partes y precios no lineales</h3>
<p>Una <b>tarifa en dos partes</b> cobra un cargo fijo $F$ por acceder y un precio $p$ por unidad. Si todos los clientes fueran iguales (demanda $q=a-p$), el monopolista fija $p=c$ (eficiente) y $F$ igual al excedente del consumidor, $\frac{(a-c)^2}2$: replica la discriminación perfecta. El obstáculo es que <b>los clientes difieren</b>.</p>
<p><b>Dos grupos</b> de igual tamaño, con demandas $q_L=a_L-p$ y $q_H=a_H-p$. Con un único contrato, el cargo fijo no puede superar el excedente del tipo bajo, $F=\frac{(a_L-p)^2}2$, para que ambos compren. El beneficio es</p>
$$\Pi(p)=(a_L-p)^2+(p-c)\,(a_L+a_H-2p)$$
<p>Derivando, $\Pi'(p)=(a_H-a_L)-2(p-c)$, de modo que, si se sirve a ambos grupos,</p>
$$p^*=c+\frac{a_H-a_L}2\ \gt\ c$$
<p>El precio por unidad queda <b>sobre</b> el costo marginal. La razón: subir $p$ un poco le saca renta al tipo alto (que consume más unidades) a costa de bajar el cargo fijo máximo que acepta el tipo bajo, un efecto de segundo orden cerca de $p=c$.</p>
<p><b>Ejemplo:</b> $a_L=8$, $a_H=10$, $c=2$. Con $p=c=2$ y $F=18$ el beneficio es $36$. El óptimo conjunto es $p^*=3$, $F=12{,}5$ y beneficio $37$. Excluir al tipo bajo y cobrar solo al alto con $p=2$ da $32$: aquí conviene servir a ambos.</p>
<p><b>Descuentos por volumen</b> (precios no lineales): el precio por unidad baja con la cantidad. Es la misma lógica: el cliente que compra más (valora más) se autoselecciona en un tramo más barato por unidad pero paga más en total. Con muchos tipos, el gasto óptimo $T(q)$ resulta de un problema como el de Mussa–Rosen aplicado a cantidades (Maskin y Riley, 1984): <b>no hay distorsión en el tope y la cantidad del resto queda por debajo de la eficiente</b>.</p>
<p><b>Uso en la práctica:</b> membresías (cargo fijo más precio bajo por unidad), planes de telefonía y datos, suscripción más cargo por uso, parques de entretención. Para una autoridad, un cargo fijo alto con precio marginal bajo puede dificultar cambiarse de proveedor.</p>

<h3>DP.5 Segundo grado III: bundling</h3>
<p>El <b>bundling</b> es una forma de autoselección: el cliente elige entre comprar los bienes por separado o el paquete. Funciona cuando reduce la <b>dispersión de la valoración del paquete</b> respecto de las valoraciones individuales, de modo que un solo precio de paquete lo aceptan más clientes (capítulo {{cap:bundling}}). Con valoraciones negativamente correlacionadas el paquete extrae casi todo el excedente; con positivas no ayuda; el <b>bundling mixto</b> (vender también por separado) domina al puro en la mayoría de los casos.</p>

<h3>DP.6 Tercer grado: precios por grupo</h3>
<p>El vendedor observa el grupo $k$ y fija un precio por grupo. En cada uno se aplica la regla de Lerner (monopolista que maximiza por separado):</p>
$$\frac{p_k-c}{p_k}=\frac1{\varepsilon_k}$$
<p>Paga más el grupo <b>menos elástico</b> (menos sustitutos, mayor necesidad). Con demandas lineales $q_k=A_k-p_k$ y costo $c$: $p_k=\frac{A_k+c}2$.</p>
<p><b>Ejemplo:</b> $A_1=10$, $A_2=6$, $c=2$. Con discriminación: $p_1=6$, $p_2=4$, $q_1=4$, $q_2=2$ (total 6), beneficio $20$. Con precio único: $p=5$, $q_1=5$, $q_2=1$ (total 6), beneficio $18$.</p>
<table class="cmp"><thead><tr><th></th><th>Precio único</th><th>Discriminación</th></tr></thead><tbody>
<tr><td>Precio grupo 1 · grupo 2</td><td>5 · 5</td><td>6 · 4</td></tr><tr><td>Cantidad total</td><td>6</td><td>6</td></tr>
<tr><td>Beneficio</td><td>18</td><td>20</td></tr><tr><td>Excedente del consumidor</td><td>13</td><td>10</td></tr><tr><td>Bienestar total</td><td>31</td><td>30</td></tr></tbody></table>
<div class="res"><b>Regla de bienestar (Robinson, 1933; Schmalensee, 1981).</b> Para que la discriminación de tercer grado <b>aumente</b> el bienestar, el producto total debe <b>aumentar</b>. Con demandas lineales y todos los mercados atendidos con precio único, el producto no cambia y el bienestar <b>cae</b> (aquí 31 a 30): se asigna peor la misma cantidad entre grupos. El bienestar puede subir cuando la discriminación <b>abre un mercado</b> que no se atendería con precio único (por ejemplo, un grupo muy poco dispuesto a pagar) o cuando las demandas son convexas.</div>
<p><b>Quién gana y quién pierde:</b> el grupo de baja disposición a pagar (más elástico) gana, y el de alta disposición pierde. Por eso un descuento para estudiantes puede ser benigno, mientras que cobrar más a clientes cautivos puede ser abusivo.</p>

<h3>DP.7 Discriminación intertemporal</h3>
<p>Los clientes que valoran más suelen comprar antes o ser menos pacientes. Con valoraciones $v_H=10$ y $v_L=6$ y un factor de descuento $\delta=0{,}8$, el vendedor puede cobrar $6$ en el período 2 al tipo bajo. Pero el tipo alto esperará si le conviene: compra hoy solo si $10-p_1\ge\delta(10-6)$, es decir $p_1\le10-0{,}8\cdot4=6{,}8$. El vendedor <b>no puede cobrar 10 en el período 1</b> porque los de valoración alta esperarían la oferta. Es el problema de Coase en bienes durables (capítulo {{cap:durables}}): el vendedor compite contra su propio precio futuro.</p>
<p>Prácticas relacionadas: <b>lanzamientos escalonados</b> (primero el producto caro), <b>ofertas</b> y liquidaciones, <b>cupones</b> (el cliente sensible al precio paga el costo de buscarlos), reembolsos y programas de fidelidad. El costo en tiempo del cupón es la "variable de separación".</p>

<h3>DP.8 Discriminación con competencia</h3>
<p>En oligopolio la discriminación tiene <b>dos motivos opuestos</b>: la <b>extracción de rentas</b> (daña al consumidor) y la <b>competencia</b> (cada firma quiere quitarle a los clientes del rival, lo que baja los precios). Cuál domina depende del contexto.</p>
<ul>
<li><b>Precios personalizados</b> (Rhodes y Zhou, 2024): en un entorno tipo Hotelling, la personalización puede aumentar o reducir el bienestar según su efecto sobre la cobertura del mercado. Sagl (2024) encuentra, en camionetas, que la personalización explica cerca de una cuarta parte de la dispersión de precios.</li>
<li><b>Add-ons</b> (Ellison, 2005): un precio base bajo atrae tráfico y los adicionales caros extraen renta de los menos sensibles; la transparencia suele ayudar.</li>
<li><b>Aerolíneas</b> (Borenstein y Rose, 1994): la dispersión de tarifas es mayor donde hay más competencia en la ruta, lo que es consistente con el motivo competitivo.</li>
</ul>

<h3>DP.9 Tabla de prácticas</h3>
<table class="cmp"><thead><tr><th>Práctica</th><th>Grado</th><th>Cómo separa</th><th>Efecto típico</th><th>Qué mira la autoridad</th></tr></thead><tbody>
<tr><td>Versiones (económica, premium); bienes dañados</td><td>2.º (calidad)</td><td>Autoselección según valoración de la calidad</td><td>Rentas para el vendedor; algunos clientes de bajo valor son servidos</td><td>Si la versión barata es dañada a propósito; si impide el acceso de pequeños</td></tr>
<tr><td>Tarifa en dos partes; membresías</td><td>2.º (cantidad)</td><td>Quien usa más paga más en total</td><td>Eficiencia en el margen; extrae excedente con el cargo fijo</td><td>Efectos de encierro del cargo fijo</td></tr>
<tr><td>Descuentos por volumen</td><td>2.º (cantidad)</td><td>Quien compra más elige el tramo barato</td><td>Puede aumentar la cantidad; si es condicional, puede excluir</td><td>Descuentos retroactivos o de lealtad (exclusión de rivales)</td></tr>
<tr><td>Bundling puro o mixto</td><td>2.º (paquete)</td><td>Reduce dispersión de valoraciones</td><td>Más extracción, o más cobertura</td><td>Mercados con poder y efectos de exclusión (tying)</td></tr>
<tr><td>Descuentos a estudiantes, adultos mayores; precios por región</td><td>3.º</td><td>Característica observable</td><td>Gana el grupo elástico, pierde el inelástico; bienestar según la producción</td><td>Si es discriminación arbitraria entre clientes en igual situación</td></tr>
<tr><td>Cupones, ofertas, lanzamientos escalonados</td><td>Intertemporal</td><td>Paciencia y costo de buscar</td><td>Reduce el precio para los sensibles</td><td>Rara vez problemático por sí mismo</td></tr>
<tr><td>Precios personalizados con datos</td><td>1.º (aproximado)</td><td>Información granular</td><td>Más extracción; puede ampliar la cobertura</td><td>Transparencia, sesgos por grupos protegidos</td></tr></tbody></table>

<h3>DP.10 Cómo evaluar un caso</h3>
<ol>
<li><b>¿Hay poder de mercado?</b> Sin él, la diferencia de precios no se mantiene.</li>
<li><b>¿Qué grado es?</b> ¿Se separa por una característica observable, por un menú o por datos individuales?</li>
<li><b>¿Es una diferencia de costos?</b> Si el costo de servir difiere, no es discriminación.</li>
<li><b>¿Quién gana y quién pierde?</b> Compara producto total (tercer grado), cobertura (primer y segundo) y distribución.</li>
<li><b>¿Hay un efecto de exclusión?</b> Un descuento condicionado a la exclusividad, o un paquete que ata un mercado competitivo, se analiza como conducta excluyente (capítulos de exclusividad y tying).</li>
<li><b>¿Hay justificaciones?</b> Eficiencia (recuperar costos fijos), servicio a clientes que no se atenderían con precio único, competencia entre rivales.</li>
</ol>

<h3>DP.11 En una frase</h3>
<div class="res">Discriminar es cobrar a cada cliente cerca de lo que valora: observando algo de él (3.º), dejándolo elegir de un menú (2.º, versiones, dos partes, paquetes, volumen) o conociéndolo (1.º). Es eficiente solo si aumenta la cantidad total, siempre favorece al vendedor, y puede ser buena o mala para los consumidores según si aumenta la cobertura o solo la extracción. Con competencia, además, puede bajar precios.</div>`
  });

  // Entradas de introducción, resumen y símbolos
  const add = (o, k, v) => { if (o) o[k] = v; };
  add(D.intros, 'discgrados', {
    q: 'La <b>discriminación de precios</b>: cobrar precios distintos por unidades del mismo bien, según lo que cada cliente está dispuesto a pagar. Se clasifica en tres grados y se aplica con versiones, descuentos, tarifas con cargo fijo, paquetes y ofertas.',
    p: 'Casi toda práctica de precios que ve una autoridad es discriminación: planes, versiones, descuentos por volumen, cupones. Para evaluarlas hay que saber qué grado es, qué la hace posible y si aumenta la cantidad total o solo la extracción de rentas.',
    c: 'Responde: ¿cuándo y cómo puede un vendedor cobrar distinto? ¿Quién gana y quién pierde? ¿Es eficiente, justo, o excluyente?',
    r: [['monopolio', 'el monopolio de precio único del que parte todo'], ['bundling', 'el empaquetamiento en detalle'], ['exclusion', 'cuando el descuento se vuelve exclusión'], ['durables', 'la discriminación intertemporal (Coase)']]
  });
  add(D.resumenes, 'discgrados', ['Tres grados: perfecta (1.º), autoselección con un menú (2.º) y por grupos observables (3.º); se requiere poder de mercado, separar a los clientes y evitar la reventa.', 'La discriminación perfecta es eficiente pero deja todo el excedente al vendedor; la de tercer grado solo mejora el bienestar si aumenta el producto total.', 'Mussa–Rosen: no hay distorsión en el tope y se distorsiona hacia abajo la calidad de los otros tipos; se deja una renta de información al tipo alto.', 'Tarifa en dos partes: $p\\gt c$ cuando los clientes difieren; descuentos por volumen aplican la misma lógica. Con competencia, discriminar tiene un motivo competitivo y uno de extracción de rentas.']);
  add(D.notacion, 'discgrados', [['$\\theta$', 'tipo del cliente: cuánto valora la calidad'], ['$q$, $p$', 'calidad (o cantidad) y precio de una versión'], ['$\\lambda$', 'proporción de clientes de tipo bajo'], ['$U_i$', 'utilidad (renta) del tipo $i$'], ['PC, IC', 'restricción de participación y de compatibilidad de incentivos'], ['$F$', 'cargo fijo de una tarifa en dos partes'], ['$\\varepsilon_k$', 'elasticidad de la demanda del grupo $k$'], ['$\\delta$', 'factor de descuento (paciencia)']]);

  // el capítulo de monopolio y el de bundling remiten a este
  const mon = D.caps.find(c => c.id === 'monopolio');
  if (mon && typeof mon.contenido === 'string') mon.contenido = mon.contenido.replace(/(<h3>\s*[0-9A-Z]+\.[0-9]+\s+Discriminación de precios<\/h3>)/, '$1\n<p class="nota">Aquí va un resumen; el capítulo {{cap:discgrados}} desarrolla los tres grados, el versioning (Mussa–Rosen), las tarifas en dos partes y las demás prácticas.</p>');
})();
