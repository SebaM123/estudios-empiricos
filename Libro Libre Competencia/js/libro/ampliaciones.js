// Versiones ampliadas y explicadas de los capítulos más breves: cada símbolo se define, cada paso se justifica y hay ejemplos numéricos.
(function () {
  const D = DASH, R = String.raw;
  const set = (id, html) => { const c = D.caps.find(x => x.id === id); if (c) c.contenido = html; };

  // ===================== COLUSIÓN =====================
  set('colusion', R`
<h3>1.1 Qué es colusión y por qué es un problema económico</h3>
<p>Hay <b>colusión</b> cuando firmas competidoras dejan de competir entre sí y se coordinan para subir precios, limitar la producción o repartirse clientes o zonas. Un <b>cartel</b> es el caso explícito: las firmas se ponen de acuerdo. La colusión puede ser también <b>tácita</b>: sin acordar nada, las firmas entienden que les conviene no competir con fuerza.</p>
<p>Los consumidores pagan un precio sobre el competitivo sin recibir nada a cambio (no hay mejora de eficiencia), por eso es la conducta más perseguida por las autoridades. Pero tiene una dificultad intrínseca que la teoría explica: aunque a todas las firmas les conviene el acuerdo, <b>cada una tiene incentivos a traicionarlo</b>. La pregunta de este capítulo es: ¿qué hace que el acuerdo se sostenga a pesar de eso?</p>

<h3>1.2 Tres beneficios que hay que distinguir</h3>
<p>Todo el análisis usa tres cifras de beneficio <i>por período</i> (por ejemplo, por año) para una firma $i$:</p>
<ul>
<li>$\pi^M_i$ (la "M" es de monopolio o colusión): lo que gana cada firma si todas <b>cooperan</b> y fijan el precio de colusión. Es la parte que le toca de los beneficios de monopolio.</li>
<li>$\pi^D$ (la "D" es de desvío): lo que gana la firma <b>en el período en que traiciona</b> mientras las demás todavía cooperan (por ejemplo, bajando un poco su precio para quedarse con casi todo el mercado). Es mayor que $\pi^M_i$: por eso tiene incentivos a desviarse.</li>
<li>$\pi^N$ (la "N" es de Nash): lo que gana cada firma cuando <b>todas compiten</b> sin acuerdo (el equilibrio no cooperativo). Es menor que $\pi^M_i$.</li>
</ul>
<div class="def"><b>Orden clave:</b> $\pi^D>\pi^M_i>\pi^N$. Traicionar da la mayor ganancia por una vez; cooperar da una buena ganancia sostenida; competir da la menor.</div>
<p><b>Ejemplo.</b> Dos firmas idénticas venden un producto homogéneo con costo cero. El mercado como monopolio ganaría 100 por período. Si cooperan, cada una gana $\pi^M_i=50$. Si una baja apenas su precio, se queda con todo el mercado: $\pi^D\approx100$. Si ambas compiten en precios (Bertrand), el precio cae al costo y $\pi^N=0$.</p>

<h3>1.3 Por qué en un juego de una sola vez la colusión no se sostiene</h3>
<p>Si las firmas interactúan una sola vez, desviarse es siempre mejor ($\pi^D>\pi^M_i$), sin importar lo que haga el rival. El único equilibrio es el competitivo: es el <b>dilema del prisionero</b>. Para que la cooperación sea posible hace falta que las firmas se enfrenten <i>muchas veces</i>, de modo que traicionar hoy se pague mañana.</p>

<h3>1.4 El factor de descuento $\delta$</h3>
<p>Cuando hay muchos períodos, hay que comparar beneficios de hoy con beneficios de mañana. El <b>factor de descuento</b> $\delta$ (letra griega "delta", entre 0 y 1) es cuánto vale hoy un peso que se recibe mañana:</p>
$$\delta=\frac{1}{1+r}$$
<p>donde $r$ es la tasa de interés (o la tasa a la que la firma descuenta el futuro). Si $r=10\%$, $\delta\approx0{,}91$: un peso de mañana vale 91 centavos hoy. Interpretación: <b>$\delta$ cercano a 1</b> = firmas pacientes, que valoran casi igual el futuro que el presente; <b>$\delta$ cercano a 0</b> = firmas impacientes, que solo piensan en hoy. También puede entenderse como la probabilidad de que el negocio siga mañana (si hay riesgo de que el mercado desaparezca, el futuro vale menos).</p>
<p><b>Valor presente de un flujo constante.</b> Si una firma recibe $\pi$ en cada período para siempre, el valor de ese flujo hoy es</p>
$$\pi+\delta\pi+\delta^2\pi+\dots=\frac{\pi}{1-\delta}$$
<p>(suma de una serie geométrica). Con $\delta=0{,}9$, un beneficio de 50 por período vale $50/0{,}1=500$ hoy.</p>

<h3>1.5 La estrategia gatillo (<i>grim trigger</i>)</h3>
<p>Es la forma más simple de sostener la colusión. Cada firma sigue esta regla:</p>
<ul>
<li>mientras todas hayan cooperado siempre, <b>coopera</b> (cobra el precio de colusión);</li>
<li>si alguna vez alguna firma se desvía, <b>vuelve a competir para siempre</b> (equilibrio de Nash en todos los períodos siguientes).</li>
</ul>
<p>El "gatillo" es la amenaza: una sola traición dispara el castigo permanente. La pregunta es cuándo a una firma le conviene seguir la regla (cooperar) en vez de traicionar.</p>
<p><b>Comparación de valores.</b> Supón que hoy la firma decide si cooperar o desviarse, y que lo que haga hoy lo verá el rival.</p>
<ul>
<li><b>Si coopera:</b> gana $\pi^M_i$ hoy y en todos los períodos siguientes: $\dfrac{\pi^M_i}{1-\delta}$.</li>
<li><b>Si se desvía:</b> gana $\pi^D$ hoy, y desde mañana vuelve la competencia, con $\pi^N$ por período: $\pi^D+\delta\dfrac{\pi^N}{1-\delta}$.</li>
</ul>
<p>Cooperar conviene si lo primero es al menos lo segundo:</p>
$$\frac{\pi^M_i}{1-\delta}\ \ge\ \pi^D+\frac{\delta\,\pi^N}{1-\delta}$$
<p>Multiplicando por $(1-\delta)$ y ordenando se obtiene el resultado central:</p>
<div class="res">$$\delta\ \ge\ \delta^*=\frac{\pi^D-\pi^M_i}{\pi^D-\pi^N}$$</div>
<p>Lee $\delta^*$ así: el numerador $\pi^D-\pi^M_i$ es <b>lo que gana la firma por traicionar hoy</b> (la tentación); el denominador $\pi^D-\pi^N$ es el <b>tamaño total de la caída</b> entre traicionar y competir. Mientras mayor la tentación respecto de la pérdida del castigo, mayor $\delta^*$ y más difícil sostener el acuerdo. La colusión se sostiene si las firmas son lo bastante pacientes: $\delta\ge\delta^*$.</p>

<h3>1.6 Tres ejemplos de $\delta^*$</h3>
<p><b>(a) Bertrand con producto homogéneo y $n$ firmas.</b> Cada una gana $\pi^M_i=\Pi^M/n$ si coopera (el beneficio de monopolio repartido), $\pi^D\approx\Pi^M$ si baja un poco el precio (se queda con todo) y $\pi^N=0$. Entonces</p>
$$\delta^*=\frac{\Pi^M-\Pi^M/n}{\Pi^M-0}=1-\frac1n$$
<p>Con $n=2$, $\delta^*=0{,}5$; con $n=5$, $0{,}8$; con $n=10$, $0{,}9$. <b>Mientras más firmas, más difícil colucionar</b>: cada una recibe una porción menor del botín y la tentación de quedarse con todo es la misma. Es por eso que los carteles suelen ser de pocas firmas. En el ejemplo con $n=2$ y beneficio de monopolio 100: cooperar con $\delta=0{,}6$ vale $50/0{,}4=125$ y desviarse vale $100$: coopera. Con $\delta=0{,}4$, cooperar vale $83$ y desviarse $100$: no coopera.</p>
<p><b>(b) Cournot con dos firmas y demanda lineal $P=a-bQ$, costo marginal $c$.</b> Sea $K=(a-c)^2/b$. Cada firma gana $\pi^M_i=K/8$ si coopera (cada una produce la mitad de la cantidad de monopolio). Si se desvía, produce su mejor respuesta a la cantidad del rival y gana $\pi^D=9K/64$. En el equilibrio de Cournot gana $\pi^N=K/9$. Entonces</p>
$$\delta^*=\frac{\tfrac{9}{64}-\tfrac18}{\tfrac{9}{64}-\tfrac19}=\frac{9}{17}\approx0{,}53$$
<p>(con cantidades la tentación es menor que con precios, porque al desviarse no se captura todo el mercado).</p>
<p><b>(c) Firmas asimétricas.</b> Con Bertrand y cuotas desiguales $s_i$ (la porción que le toca a cada firma en el acuerdo), $\pi^M_i=s_i\Pi^M$ y $\pi^D\approx\Pi^M$, de modo que $\delta^*_i=1-s_i$. <b>La firma con menor cuota es el eslabón débil</b>: tiene la mayor tentación de traicionar y es la primera que rompe.</p>

<h3>1.7 Qué significa $\delta$ en la práctica: factores que facilitan la colusión</h3>
<p>Casi todos los factores que facilitan la colusión se leen con la fórmula de $\delta^*$ y con la idea de que hay que poder <b>detectar</b> la traición para castigarla:</p>
<ul>
<li><b>Pocas firmas:</b> baja $\delta^*$ (ejemplo anterior) y facilita ponerse de acuerdo y vigilarse.</li>
<li><b>Productos homogéneos:</b> si el producto es igual, quien baja el precio se lleva todo el mercado (mayor tentación, pero también más fácil detectar la traición por la caída de ventas); la diferenciación reduce la tentación pero dificulta fijar un precio común.</li>
<li><b>Transparencia de precios:</b> si los precios son públicos, la traición se detecta rápido y el castigo llega antes; esto sube el valor de cooperar (equivale a un $\delta$ más alto, porque el beneficio del desvío dura menos).</li>
<li><b>Demanda estable y creciente:</b> si se espera que el mercado crezca, el futuro vale más y la amenaza del castigo pesa más. Si la demanda es muy volátil, es difícil distinguir una traición de una caída natural de las ventas.</li>
<li><b>Interacción frecuente</b> (contratos que se renuevan cada mes) y <b>contacto en varios mercados</b> (si las firmas se enfrentan en varios mercados, traicionar en uno expone a castigo en todos).</li>
<li><b>Barreras a la entrada:</b> si entran nuevas firmas, el acuerdo se rompe (el entrante no está atado a él).</li>
<li><b>Firmas simétricas</b> (costos y cuotas parecidos), pues todas tienen intereses parecidos.</li>
<li><b>Prácticas que facilitan:</b> intercambio de información, cláusulas de cliente más favorecido, liderazgo de precios (capítulo {{cap:estrategia}}).</li>
</ul>
<p>En sentido contrario: la innovación, la entrada, firmas con diferencias grandes de costo y shocks de demanda dificultan la colusión.</p>

<h3>1.8 El teorema popular (<i>folk theorem</i>) y la multiplicidad de equilibrios</h3>
<p>Friedman (1971) mostró que con firmas lo bastante pacientes, la estrategia gatillo sostiene la colusión. El <b>teorema popular</b> generaliza: cuando $\delta$ es alto, <i>cualquier</i> beneficio entre el de Nash y el de monopolio puede sostenerse como equilibrio de un juego repetido. Es decir, hay <b>muchos equilibrios</b> y la teoría no dice cuál se elige. Por eso la colusión tácita observada puede ocurrir a niveles de precio parcialmente cooperativos, no necesariamente el de monopolio.</p>

<h3>1.9 Otros castigos y vigilancia imperfecta</h3>
<ul>
<li><b>Castigos finitos.</b> En la práctica, las firmas no compiten para siempre: castigan por $T$ períodos y luego vuelven a cooperar. El castigo debe ser lo bastante largo para quitar el incentivo de traicionar. <b>Abreu (1986)</b> mostró que los castigos más severos posibles (incluso con pérdidas) sostienen la colusión con un $\delta$ menor.</li>
<li><b>Vigilancia imperfecta (Green y Porter, 1984).</b> Si cada firma no observa lo que hacen las demás y solo ve su propia demanda, una caída de ventas puede deberse a una traición o a un shock de demanda. Para disuadir, el acuerdo exige castigar cada vez que las ventas caen bajo un umbral; así, <b>ocurren guerras de precios incluso dentro de un cartel que funciona bien</b>. Por eso las guerras de precios no prueban que no haya cartel; son parte de cómo se sostiene.</li>
</ul>

<h3>1.10 Detección, multas y delación compensada</h3>
<p>Desde el punto de vista de la autoridad, la pregunta es cómo hacer que no valga la pena colucionar. Gary Becker (1968) planteó que el castigo esperado debe superar la ganancia del delito. Sea $G$ la ganancia de la colusión (el sobreprecio acumulado), $\rho$ la probabilidad de que la autoridad la detecte y la pruebe, y $F$ la multa. El cartel no conviene si</p>
$$\rho\,F\ \ge\ G$$
<p>Como $\rho$ es pequeña (la colusión es secreta y difícil de probar), $F$ debe ser grande, y por eso las multas se fijan como un múltiplo del sobreprecio o de las ventas.</p>
<p>La <b>delación compensada</b> (también llamada clemencia o <i>leniency</i>) ofrece una reducción o exoneración de multa a la primera firma del cartel que confiese y entregue pruebas. Su efecto es convertir al cartel en un dilema del prisionero entre los propios miembros: cada firma sabe que, si otra denuncia primero, ella pagará la multa completa. Esto <b>rompe la confianza</b> en que se basa el acuerdo, aumenta la probabilidad de detección y hace menos sostenible el cartel. Es hoy uno de los instrumentos más efectivos de la autoridad (ver el capítulo sobre el sistema chileno, {{cap:chile}}).</p>

<h3>1.11 Cuándo tiene sentido este análisis y limitaciones</h3>
<ul>
<li>La estrategia gatillo es un <b>modelo de referencia</b>: los carteles reales usan castigos más suaves, negociaciones y reparto de cuotas, pero la lógica (la tentación frente al castigo futuro) es la misma.</li>
<li>El modelo supone que las firmas observan perfectamente las acciones de las demás, no hay entrada y la demanda es estable. Cuando eso falla, la colusión es más difícil.</li>
<li>No explica cómo se acuerdan los precios (comunicación), solo si el acuerdo se sostiene.</li>
<li>La evidencia empírica sobre colusión (qué precios se observan, cuánto sobrecobran los carteles, cómo se estiman las pérdidas) se trata en el capítulo {{cap:aplicaciones}}.</li>
</ul>`);

  // ===================== FUSIONES =====================
  set('fusiones', R`
<h3>1.1 Qué es una fusión y qué se evalúa</h3>
<p>Una <b>fusión</b> (o concentración) ocurre cuando dos o más firmas se integran o una compra a otra. Es <b>horizontal</b> si las firmas compiten entre sí (ejemplo: dos cadenas de farmacias), <b>vertical</b> si una compra a su proveedor o cliente, y de <b>conglomerado</b> si los negocios no están relacionados. Las autoridades de competencia se preocupan sobre todo por las horizontales, porque eliminan a un competidor.</p>
<p>La razón de controlar las fusiones <i>antes</i> de que ocurran es práctica: deshacer una fusión después es muy difícil, y el daño a los consumidores ya habría ocurrido. El análisis sigue cinco pasos:</p>
<ol>
<li>Definir el <b>mercado relevante</b> (¿entre quiénes compiten las partes?).</li>
<li>Medir la <b>concentración</b> y cuánto cambia.</li>
<li>Evaluar los <b>efectos unilaterales</b> (la firma fusionada sube el precio por sí sola) y los <b>coordinados</b> (la fusión facilita la colusión).</li>
<li>Considerar la <b>entrada</b> de nuevos competidores y el poder de compra de los clientes.</li>
<li>Ponderar las <b>eficiencias</b> (ahorros de costo que benefician a los consumidores).</li>
</ol>

<h3>1.2 Mercado relevante y el test del monopolista hipotético</h3>
<p>El <b>mercado relevante</b> es el conjunto de productos (y zonas geográficas) que ejercen presión competitiva entre sí. Si se define muy estrecho, todo parece concentrado; muy amplio, nada lo parece. Para decidirlo se usa el <b>test del monopolista hipotético</b>, también llamado <b>SSNIP</b> (<i>small but significant non-transitory increase in price</i>): se parte de un producto y se pregunta si un <i>monopolista hipotético</i> que controlara ese producto (y los que se le agreguen) podría <b>subir el precio entre 5 % y 10 % de forma rentable</b>. Si no, los clientes se irían a otros productos y estos deben incluirse en el mercado; se repite hasta que el alza sea rentable.</p>
<p><b>Pérdida crítica.</b> Subir el precio tiene un efecto bueno (más margen por unidad) y uno malo (se pierden ventas). Sea $m=(p-c)/p$ el margen (como fracción del precio), $x$ el alza del precio (como fracción, 0,05 para 5 %) y $\ell$ la fracción de las ventas que se pierde. Antes de subir, el beneficio es $p\,m\,q$. Después: el margen por unidad es $p(m+x)$ y las ventas $q(1-\ell)$. El alza es rentable si $p(m+x)q(1-\ell)\ge p\,m\,q$, es decir, si</p>
$$\ell\ \le\ CL=\frac{x}{x+m}$$
<p>$CL$ es la <b>pérdida crítica</b>: la mayor pérdida de ventas que tolera el monopolista. <b>Ejemplo:</b> con margen $m=40\%$ y alza $x=5\%$, $CL=0{,}05/0{,}45=11{,}1\%$. Si se estima que el alza haría perder menos de 11,1 % de las ventas, es rentable y el producto es un mercado relevante por sí solo; si la pérdida real es mayor, hay que ampliar el mercado. Mientras mayor el margen, menor la pérdida crítica y más fácil es que el mercado sea estrecho.</p>
<p><b>Advertencia (falacia del celofán).</b> El test debe partir del precio <i>competitivo</i>. Si el precio actual ya es de monopolio, los clientes ya están tan cerca de sustituir que cualquier alza adicional parecerá no rentable, y se concluirá erradamente que el mercado es amplio.</p>

<h3>1.3 Concentración: HHI y su cambio</h3>
<p>El <b>índice de Herfindahl–Hirschman</b> (HHI) suma los cuadrados de las participaciones de mercado $s_i$ de todas las firmas, expresadas en porcentaje:</p>
$$HHI=\sum_i s_i^2\quad(\text{con }s_i\text{ en \%}),\qquad HHI\in(0,10.000]$$
<p>Un monopolio tiene $HHI=100^2=10.000$; $n$ firmas iguales tienen $10.000/n$. <b>Ejemplo:</b> participaciones 30, 30, 20 y 20 dan $900+900+400+400=2.600$. Si las dos firmas de 20 % se fusionan, la nueva firma tiene 40 %: $900+900+1.600=3.400$. El cambio es</p>
$$\Delta HHI=2\,s_1s_2\quad(\text{con las }s\text{ en \%}):\ 2\cdot20\cdot20=800$$
<p>(porque $(s_1+s_2)^2-s_1^2-s_2^2=2s_1s_2$). Es útil porque solo depende de las dos firmas que se fusionan.</p>
<p><b>Por qué se usa.</b> Con competencia a la Cournot, el margen promedio ponderado por participaciones es $HHI/\varepsilon$ (con el HHI en fracción y $\varepsilon$ la elasticidad de la demanda): más concentración, más margen. Esto justifica usar el HHI como <i>filtro</i>: una fusión que deja el HHI bajo y lo cambia poco se aprueba rápido; una que lo deja alto y lo sube mucho exige análisis detallado. Los umbrales los fija cada autoridad; en la guía de la FNE (según tus apuntes, 2022) son: HHI posterior menor que 1.500, sin condiciones; entre 1.500 y 2.500 con $\Delta HHI<200$; sobre 2.500 con $\Delta HHI<100$. Verifica su vigencia antes de citarlos.</p>

<h3>1.4 Efectos unilaterales</h3>
<p>Son los efectos que aparecen <b>aun sin ninguna colusión</b>. La idea: antes de la fusión, si la firma A sube su precio, pierde clientes que se van a B. Tras la fusión, parte de esos clientes se va a un producto que ahora es de la misma dueña, de modo que subir el precio cuesta menos. La firma fusionada internaliza que el producto de la otra captura parte de lo que pierde, y el precio sube.</p>
<ul>
<li><b>Competencia en cantidades (Cournot) con producto homogéneo.</b> Una fusión sin ahorros de costo puede ser <i>no rentable</i> para las partes: al fusionarse, producen menos y las rivales aumentan su producción y ganan participación (paradoja de Salant, Switzer y Reynolds, 1983). Con demanda lineal, solo es rentable si participa una fracción muy grande de la industria (del orden de 80 % de las firmas; de memoria). En la práctica, las fusiones que se proponen sí son rentables, lo que sugiere que traen eficiencias, o que la competencia no es a la Cournot.</li>
<li><b>Productos diferenciados.</b> La presión alcista depende de cuánto de lo que pierde un producto va al otro. Se mide con la <b>razón de desvío</b> $D_{12}$: la fracción de los clientes que abandonan el producto 1 cuando sube su precio y que se van al producto 2. Mientras mayor $D_{12}$ y mayor el margen del producto 2, mayor la presión. Una primera aproximación es el <b>GUPPI</b> (<i>gross upward pricing pressure index</i>):</li>
</ul>
$$GUPPI_1=D_{12}\cdot\frac{p_2-c_2}{p_1}$$
<p><b>Ejemplo:</b> si $D_{12}=20\%$, $p_1=p_2$ y el margen de 2 es $50\%$ del precio, $GUPPI_1=0{,}2\cdot0{,}5=10\%$: la fusión empuja el precio de 1 un 10 % al alza, antes de considerar eficiencias. Un GUPPI sobre 5 %–10 % suele considerarse señal de preocupación (umbral orientativo, de memoria). Estimar la razón de desvío con datos es lo que hacen los modelos del capítulo {{cap:condif}}.</p>

<h3>1.5 Efectos coordinados</h3>
<p>La fusión puede <b>facilitar la colusión</b> (capítulo {{cap:colusion}}): con menos firmas, es más fácil ponerse de acuerdo y vigilarse (menor $\delta^*$); o si desaparece una <b>firma disruptiva</b> (<i>maverick</i>), que competía con agresividad y rompía los acuerdos tácitos. Se evalúan los factores que facilitan la colusión en ese mercado.</p>

<h3>1.6 Entrada y poder de compra</h3>
<p>Aun si una fusión eleva la concentración, el precio no sube si la entrada es fácil, rápida y suficiente (el entrante potencial disciplina a la fusionada). La autoridad exige que la entrada sea <b>probable, oportuna y suficiente</b>. Además, los clientes grandes pueden tener <b>poder compensatorio</b> (amenazar con comprar a otro o integrarse hacia atrás) y limitar el alza.</p>

<h3>1.7 Eficiencias</h3>
<p>Las partes pueden alegar que la fusión baja costos (economías de escala o alcance, mejor gestión, eliminación de duplicaciones; capítulo {{cap:firma}}). Para que cuenten, las eficiencias deben ser: (i) <b>verificables</b> (no promesas vagas), (ii) <b>específicas de la fusión</b> (no alcanzables por otros medios menos dañinos) y (iii) <b>traspasadas al consumidor</b> (que lleguen a precios menores y no solo a mayores beneficios). Según tus apuntes, en Cournot el ahorro de costo marginal necesario para evitar que el precio suba es $\Delta c=\frac{a-c}{n+1}$, normalmente muy alto, de modo que las eficiencias rara vez compensan por sí solas una fusión que eleva mucho la concentración.</p>

<h3>1.8 Cuándo tiene sentido este análisis y limitaciones</h3>
<ul>
<li>Es un análisis <b>de primer orden</b>: filtros rápidos (HHI, GUPPI) para decidir qué fusiones merecen estudio detallado, y modelos estructurales (simulación) para las que lo ameritan.</li>
<li>Los umbrales son orientativos, no reglas legales de aprobación o rechazo.</li>
<li>Supone que los productos y los costos no cambian tras la fusión; en la práctica hay reposicionamiento, entrada y cambios de calidad.</li>
<li>Para el procedimiento en Chile, ver el capítulo {{cap:chile}}.</li>
</ul>`);

  // ===================== OLIGOPOLIO =====================
  set('oligopolio', R`
<h3>1.1 Qué es un oligopolio y por qué es distinto</h3>
<p>Un <b>oligopolio</b> es un mercado con pocas firmas. Lo característico es la <b>interdependencia</b>: el beneficio de cada firma depende de lo que hagan las demás, de modo que cada una debe anticipar las decisiones de las rivales. En competencia perfecta o monopolio no existe ese problema (en el primero nadie influye; en el segundo no hay rivales).</p>
<p>El concepto central es el <b>equilibrio de Nash</b>: un conjunto de decisiones (una por firma) tal que cada una es la <i>mejor respuesta</i> a las de las demás. Nadie quiere cambiar, dado lo que hacen los otros. Los resultados dependen de cuatro ingredientes del modelo: la <b>variable estratégica</b> (cantidades o precios), el <b>orden</b> en que se decide (simultáneo o secuencial), el <b>número</b> de firmas y la <b>información</b> que tiene cada una.</p>

<h3>1.2 Cournot: competir en cantidades</h3>
<p><b>Cournot (1838)</b> supone que cada firma elige cuánto producir, a la vez que las demás, y el precio se ajusta para vender todo lo producido. Sea $n$ el número de firmas, $q_i$ la producción de la firma $i$ y $Q_{-i}$ la producción de todas las demás. La demanda es lineal, $P=a-bQ$ (con $a$ el precio máximo y $b$ cuánto cae el precio por unidad de producción total) y el costo marginal de $i$ es $c_i$. La firma $i$ resuelve</p>
$$\max_{q_i}\ \pi_i=\big(a-b(q_i+Q_{-i})-c_i\big)\,q_i$$
<p>La condición de primer orden es $a-bQ_{-i}-2bq_i-c_i=0$, es decir, la <b>mejor respuesta</b></p>
$$q_i=\frac{a-c_i-bQ_{-i}}{2b}$$
<p>Es decreciente: si las rivales producen más, $i$ produce menos (se dice que las cantidades son <i>sustitutos estratégicos</i>). En equilibrio todas las firmas están en su mejor respuesta a la vez. Sumando las condiciones de las $n$ firmas:</p>
$$Q^*=\frac{na-\sum_ic_i}{(n+1)\,b},\qquad q_i^*=\frac{a-c_i}{b}-Q^*,\qquad \text{con costos iguales: }P^*=\frac{a+nc}{n+1}$$
<p><b>Ejemplo numérico</b> con $a=100$, $b=1$, $c=20$ y $n=2$: $Q^*=2\cdot80/3=53{,}3$, cada firma produce $26{,}7$, el precio es $P^*=46{,}7$ y cada una gana $(46{,}7-20)\cdot26{,}7=711$. Un monopolio produciría $40$ y cobraría $60$; la competencia perfecta daría $Q=80$ y $P=20$. Cournot queda entre ambos.</p>
<div class="res"><b>Poder de mercado en Cournot.</b> De la condición de primer orden se obtiene $\dfrac{P-c_i}{P}=\dfrac{s_i}{\varepsilon}$, con $s_i=q_i/Q$ la participación de la firma $i$ y $\varepsilon$ la elasticidad de la demanda de mercado: el margen de cada firma es su participación dividida por la elasticidad. Ponderando por participaciones, el margen promedio es $\bar L=HHI/\varepsilon$. Con $n\to\infty$ se converge a competencia perfecta.</div>

<h3>1.3 Bertrand: competir en precios</h3>
<p><b>Bertrand (1883)</b> supone que las firmas eligen precios simultáneamente. Con producto <b>homogéneo</b>, los consumidores compran a la firma más barata: quien fija el menor precio se queda con todo el mercado. Entonces cada firma quiere <i>bajar un poquito</i> el precio de la rival mientras haya margen. Con costos iguales, el único equilibrio es $P=c$ incluso con dos firmas: la <b>paradoja de Bertrand</b> (con dos firmas ya hay competencia perfecta, lo que no se observa en la práctica).</p>
<p>Con costos distintos ($c_1<c_2$), la firma eficiente fija un precio apenas bajo el costo de la rival, $P=\min\{c_2,P^M\}$ (<i>precio límite</i>), y se queda con todo el mercado, ganando $\pi_1=(c_2-c_1)Q$.</p>
<p><b>Cómo se debilita la paradoja:</b> con <b>capacidad limitada</b> (Edgeworth, 1897) una firma no puede abastecer todo el mercado y la rival tiene demanda residual; Kreps y Scheinkman (1983) mostraron que si las firmas eligen primero capacidad y luego precio, el resultado coincide con Cournot (capítulo {{cap:capacidades}}). También se debilita con <b>diferenciación</b> de productos (capítulo {{cap:diferenciacion}}).</p>

<h3>1.4 Stackelberg: movimiento secuencial</h3>
<p><b>Stackelberg (1934)</b>: una firma, la <b>líder</b>, elige su cantidad primero; la <b>seguidora</b> observa y responde. Se resuelve por <b>inducción hacia atrás</b>: primero se calcula la reacción de la seguidora (que es su mejor respuesta de Cournot) y luego la líder elige sabiendo cómo reaccionará.</p>
$$q_F(q_L)=\frac{a-c_F-bq_L}{2b},\qquad q_L=\frac{a-2c_L+c_F}{2b},\qquad q_F=\frac{a-3c_F+2c_L}{4b}$$
<p>Con costos iguales: $q_L=\dfrac{a-c}{2b}$ y $q_F=\dfrac{a-c}{4b}$. En el ejemplo ($a=100$, $b=1$, $c=20$): la líder produce 40, la seguidora 20, el precio es 40; la líder gana 800 y la seguidora 400. La líder produce <b>más</b> que en Cournot (26,7) y gana más; la seguidora, menos. El <i>compromiso</i> (mover primero y no poder volver atrás) tiene valor.</p>
<p>Con un costo fijo de entrada $F$ el líder puede sobreproducir para disuadir la entrada: la <b>cantidad límite</b> $q^{lim}=\frac{a-c_F}{b}-2\sqrt{F/b}$ deja al entrante sin beneficios (capítulo {{cap:estrategia}}).</p>

<h3>1.5 Resumen con demanda lineal y costos iguales</h3>
<p>Para comparar las estructuras de forma ordenada, se expresan las cantidades en unidades de $(a-c)/b$:</p>
<table class="cmp"><thead><tr><th>Estructura</th><th>Cantidad total $Q$</th><th>Precio $P$</th><th>Beneficio de la industria</th></tr></thead><tbody>
<tr><td>Competencia perfecta / Bertrand</td><td>$1$</td><td>$c$</td><td>$0$</td></tr>
<tr><td>Stackelberg</td><td>$3/4$</td><td>$(a+3c)/4$</td><td>$\tfrac{3}{16}(a-c)^2/b$</td></tr>
<tr><td>Cournot (2 firmas)</td><td>$2/3$</td><td>$(a+2c)/3$</td><td>$\tfrac29(a-c)^2/b$</td></tr>
<tr><td>Monopolio / cartel</td><td>$1/2$</td><td>$(a+c)/2$</td><td>$\tfrac14(a-c)^2/b$</td></tr></tbody></table>
<p>Al pasar de competencia a monopolio la cantidad y el bienestar disminuyen y el precio y los beneficios aumentan.</p>

<h3>1.6 Cuándo usar cada modelo</h3>
<ul>
<li><b>Cournot:</b> cuando la capacidad o la producción se decide antes y los precios se ajustan (commodities, minería, energía).</li>
<li><b>Bertrand:</b> cuando las firmas pueden ajustar la oferta fácilmente a la demanda y compiten fijando precios (servicios, bienes con capacidad flexible).</li>
<li><b>Stackelberg:</b> cuando una firma es claramente líder (dominante o con compromiso verificable).</li>
</ul>
<p>Limitaciones: son modelos estáticos de una sola decisión; no incluyen entrada, innovación ni castigo entre períodos (para eso, ver colusión, capítulo {{cap:colusion}}).</p>`);

  // ===================== MONOPOLIO =====================
  set('monopolio', R`
<h3>1.1 El problema del monopolista</h3>
<p>Un <b>monopolio</b> es un mercado con un único oferente. A diferencia de la firma competitiva, que toma el precio como dado, el monopolista enfrenta toda la demanda del mercado, $P(Q)$ (la <b>demanda inversa</b>: el precio al que se vende $Q$ unidades). Sabe que para vender más debe bajar el precio <i>a todos los clientes</i>. Elige $Q$ para maximizar</p>
$$\max_Q\ \Pi=P(Q)\,Q-C(Q)$$
<p>La condición de primer orden es</p>
$$\underbrace{P(Q)+P'(Q)\,Q}_{IMg}=CMg(Q)$$
<p>El <b>ingreso marginal</b> $IMg$ es lo que aporta vender una unidad más. Es <i>menor que el precio</i>: la unidad adicional se vende a $P$, pero obliga a bajar el precio de las demás ($P'<0$), lo que resta $P'Q$. El monopolista produce donde el ingreso marginal iguala al costo marginal, no donde lo hace el precio (que es lo que haría una firma competitiva).</p>
<p><b>Caso lineal.</b> Con demanda $P=a-bQ$ y costo marginal constante $c$: $IMg=a-2bQ$, y</p>
$$Q^M=\frac{a-c}{2b},\qquad P^M=\frac{a+c}{2},\qquad \Pi^M=\frac{(a-c)^2}{4b}$$
<p><b>Ejemplo:</b> $a=100$, $b=1$, $c=20$. Competencia: $P=20$, $Q=80$. Monopolio: $Q=40$ (la mitad), $P=60$ (el triple del costo), $\Pi=1.600$.</p>

<h3>1.2 Regla de Lerner y elasticidad</h3>
<p>La <b>elasticidad precio de la demanda</b> $\varepsilon=-\frac{dQ}{dP}\frac PQ$ mide cuánto cae la cantidad (en %) cuando el precio sube 1 %. $\varepsilon=2$ significa que un alza de 1 % reduce la cantidad en 2 %. Como $P'Q=-P/\varepsilon$, la condición de primer orden se reordena así:</p>
$$P\Big(1-\frac1\varepsilon\Big)=c\quad\Longrightarrow\quad \frac{P-c}{P}=\frac{1}{\varepsilon}$$
<p>El lado izquierdo es el <b>índice de Lerner</b> $L$: la fracción del precio que es margen. Dice que <b>el margen del monopolista es inverso a la elasticidad</b>: si la demanda es muy sensible al precio (elasticidad alta), cobra poco sobre el costo; si es poco sensible, cobra mucho. También implica que nunca opera donde $\varepsilon\le1$ (el tramo inelástico), pues el ingreso marginal sería negativo y no podría igualar al costo marginal. Es la medida más simple de poder de mercado.</p>

<h3>1.3 Costo social del monopolio</h3>
<p>El monopolio genera dos efectos sobre el bienestar. Una <b>transferencia</b> del consumidor al productor (paga más por lo que sigue comprando) y un <b>peso muerto</b>: unidades que valen más para el consumidor que lo que cuestan de producir ($P>c$) no se transan porque el monopolista las restringe. El peso muerto es el triángulo entre la demanda y el costo, entre $Q^M$ y la cantidad competitiva $Q^C$:</p>
$$PM=\tfrac12\,(P^M-c)\,(Q^C-Q^M)=\frac{(a-c)^2}{8b}$$
<p>En el ejemplo: $\tfrac12(60-20)(80-40)=800$, la mitad del beneficio del monopolista (1.600). Harberger (1954) estimó que esta pérdida es pequeña como proporción del PIB; Posner (1975) argumentó que el costo real es mayor, porque las firmas gastan recursos en obtener y proteger la posición monopólica (<i>rent-seeking</i>), lo que se pierde también.</p>

<h3>1.4 Regulación del monopolio</h3>
<ul>
<li><b>Precio máximo.</b> Si se fija $\bar p$ con $c\le\bar p<P^M$, el monopolista ya no ve que subir el precio sea gratis: produce $Q=(a-\bar p)/b$, aumenta la cantidad y baja el peso muerto. Con $\bar p=c$ se alcanza el óptimo, pero el monopolista no obtiene renta (y no cubriría costos fijos si los hubiera).</li>
<li><b>Monopolio natural</b> (costo medio decreciente, por costos fijos altos): fijar $P=CMg$ deja pérdidas. Se usan subsidios, tarifas en dos partes o precios de Ramsey, $\frac{p_i-c_i}{p_i}=\frac{\lambda}{\varepsilon_i}$ (capítulo {{cap:natural}}).</li>
</ul>

<h3>1.5 Discriminación de precios</h3>
<p>La <b>discriminación de precios</b> es cobrar precios distintos a distintos clientes (o por distintas unidades) por el mismo producto, no justificados por diferencias de costo. Requiere poder de mercado, saber distinguir a los clientes y evitar la reventa (Pigou, 1920 distinguió tres grados):</p>
<ul>
<li><b>Primer grado (perfecta):</b> cada unidad se vende a la máxima disposición a pagar de cada cliente. Se produce hasta $P=c$ en el margen, no hay peso muerto y el consumidor se queda sin excedente (todo es renta del productor). Es un ideal, no se observa.</li>
<li><b>Segundo grado:</b> se ofrece un <i>menú</i> (por cantidad o calidad) y cada tipo de cliente elige el suyo. Ejemplos: tarifas por tramos de consumo, descuentos por volumen, clase económica y ejecutiva.</li>
<li><b>Tercer grado:</b> precios distintos por <i>grupo observable</i> (estudiantes, edad, región). En cada grupo $k$ se aplica la regla de Lerner con su propia elasticidad: paga más el grupo <b>menos elástico</b>.</li>
</ul>
$$\frac{p_k-c}{p_k}=\frac{1}{\varepsilon_k}$$
<div class="res"><b>Bienestar.</b> La discriminación de tercer grado solo puede aumentar el bienestar si aumenta el producto total (Robinson, 1933; Schmalensee, 1981): por ejemplo, si permite atender a un grupo que sin discriminar quedaría fuera del mercado. Con demandas lineales y ambos mercados atendidos, el producto total no cambia y el bienestar cae.</div>
<p>La discriminación de precios más sofisticada (paquetes, extras, precios personalizados) está en el capítulo {{cap:bundling}}.</p>

<h3>1.6 Cuándo tiene sentido este modelo y límites</h3>
<p>Aplica a mercados con una sola firma o una firma con enorme poder (sin sustitutos cercanos ni amenaza de entrada). Es el extremo opuesto de la competencia perfecta y el punto de referencia de poder de mercado. Límites: ignora entrada potencial, innovación y regulación; en la práctica casi todos los mercados tienen algo de competencia (capítulo {{cap:monopsonio}}, firma dominante con franja).</p>`);

  // ===================== COMPETENCIA PERFECTA =====================
  set('cperfecta', R`
<h3>1.1 Qué es y qué supone</h3>
<p>Un mercado es <b>perfectamente competitivo</b> si se cumplen cuatro condiciones: (i) hay tantas firmas y consumidores que ninguno influye en el precio (todos son <b>tomadores de precio</b>); (ii) el producto es <b>homogéneo</b> (idéntico entre firmas); (iii) hay <b>libre entrada y salida</b>; y (iv) la <b>información es completa</b> (todos conocen precios y calidad). Es una idealización: casi ningún mercado la cumple, pero fija el estándar de eficiencia contra el cual se mide cualquier otra estructura.</p>

<h3>1.2 La firma competitiva</h3>
<p>Como la firma toma el precio $p$ como dado, elige cuánto producir $q$ para maximizar beneficios, $\pi=pq-C(q)$. La condición de primer orden es</p>
$$p=CMg(q)$$
<p>(con la condición de segundo orden de que el costo marginal sea creciente). La firma produce hasta donde el <b>precio iguala el costo marginal</b>: producir una unidad más cuesta $CMg$ y se vende a $p$; conviene mientras $p>CMg$. Esta regla funciona siempre que el precio cubra el <b>costo variable medio</b> (CVMe); si no, conviene cerrar. Por eso la <b>oferta de corto plazo</b> de la firma es la rama creciente del $CMg$ sobre el mínimo del CVMe, y la <b>oferta de mercado</b> es la suma horizontal de las ofertas individuales. El equilibrio resuelve $Q^D(p^*)=Q^S(p^*)$.</p>
<div class="def"><b>Ejemplo.</b> Con $C(q)=F+\tfrac k2q^2$: $CMg=kq$, la oferta individual es $q=p/k$, con $n$ firmas la oferta de mercado es $Q^S=np/k$ y, con demanda $Q=A-Bp$, el precio de equilibrio es $p^*=A/(B+n/k)$.</div>

<h3>1.3 Largo plazo y entrada libre</h3>
<p>Si las firmas ganan beneficios positivos ($\pi>0$), entran otras; si pierden, salen. En el largo plazo los beneficios son cero: $p=CMe_{\min}$ (el costo medio mínimo), y cada firma opera a la <b>escala eficiente</b> $q^{ME}$ que lo minimiza. La oferta de largo plazo es horizontal (industria de costos constantes) y el número de firmas se ajusta a la demanda: $N=Q/q^{ME}$. En el ejemplo, $q^{ME}=\sqrt{2F/k}$ y $p^{LP}=\sqrt{2Fk}$.</p>
<p>Un aumento de la demanda sube el precio en el corto plazo (las firmas ganan rentas) pero, en el largo plazo, atrae entrada y el precio vuelve a $p^{LP}$: la competencia disciplina los precios y no deja rentas persistentes.</p>

<h3>1.4 Excedentes y eficiencia</h3>
<p>El <b>excedente del consumidor</b> ($EC$) es lo que los consumidores valoran lo que compran menos lo que pagan; el <b>del productor</b> ($EP$), lo que reciben menos el costo; la suma es el <b>bienestar</b> $W$:</p>
$$EC=\int_0^{Q}P(q)\,dq-pQ,\qquad EP=pQ-\int_0^{Q}CMg(q)\,dq,\qquad W=EC+EP$$
<div class="res"><b>Primer teorema del bienestar.</b> En ausencia de externalidades, el equilibrio competitivo maximiza $W$: en cada unidad, $P=CMg$, es decir, lo que el consumidor valora la unidad iguala lo que cuesta producirla. No hay ninguna transacción mutuamente beneficiosa que se deje de hacer.</div>

<h3>1.5 Intervenciones: impuesto y precio máximo</h3>
<p><b>Impuesto específico $t$ por unidad.</b> Crea una cuña entre el precio que paga el consumidor $p_c$ y el que recibe el productor $p_p$: $p_c-p_p=t$. La cantidad cae y se genera un peso muerto aproximado de $\tfrac12t\,\Delta Q$ (las transacciones que dejan de ocurrir). Importante: <b>la incidencia</b> (quién soporta el impuesto) <b>no depende de quién lo paga legalmente</b>, sino de las elasticidades:</p>
$$\frac{p_c-p^*}{t}=\frac{\varepsilon_s}{\varepsilon_s+|\varepsilon_d|}$$
<p>donde $p^*$ es el precio antes del impuesto, $\varepsilon_s$ la elasticidad de la oferta y $|\varepsilon_d|$ la de la demanda en valor absoluto. Lo carga más el lado <b>más inelástico</b> (el que tiene menos alternativas). <b>Ejemplo:</b> si $\varepsilon_s=1$ y $|\varepsilon_d|=3$, el consumidor paga $1/(1+3)=25\%$ del impuesto y el productor 75 %. Si la oferta es perfectamente elástica (costos constantes), el consumidor paga todo.</p>
<p><b>Precio máximo $\bar p<p^*$.</b> A ese precio la cantidad demandada supera a la ofrecida: hay <b>escasez</b> $Q^D(\bar p)-Q^S(\bar p)>0$, aparecen mercados paralelos y se pierde eficiencia, pues se dejan de producir las unidades entre $Q^S(\bar p)$ y $Q^*$ cuyo valor supera su costo, aun si el racionamiento fuera eficiente.</p>

<h3>1.6 Cuándo tiene sentido y límites</h3>
<p>El modelo es útil como <b>benchmark</b> y para mercados con muchísimas firmas pequeñas (productos agrícolas, ciertos commodities). Falla cuando hay poder de mercado, externalidades, información asimétrica o bienes públicos. Los capítulos siguientes parten del caso opuesto, el monopolio, y de ahí pasan a las estructuras intermedias.</p>`);

  // ===================== PODER DE MERCADO =====================
  set('poder', R`
<h3>1.1 Qué es el poder de mercado</h3>
<p>Una firma tiene <b>poder de mercado</b> si puede cobrar de forma rentable un precio superior a su costo marginal. En competencia perfecta es cero (cada firma toma el precio); en monopolio es máximo. Es el concepto central del derecho de la competencia: lo que se controla es la adquisición o el ejercicio de poder de mercado. Pero no se observa directamente (el costo marginal no es público), por eso se necesitan indicadores.</p>

<h3>1.2 El índice de Lerner y la elasticidad</h3>
<p>El <b>índice de Lerner</b> $L=\dfrac{P-CMg}{P}$ es la fracción del precio que es margen: 0 en competencia perfecta, hasta $1/\varepsilon$ en monopolio. De la condición de primer orden de cada estructura (capítulos anteriores) sale que el margen es inverso a una elasticidad:</p>
<table class="cmp"><thead><tr><th>Estructura</th><th>Índice de Lerner</th></tr></thead><tbody>
<tr><td>Competencia perfecta</td><td>$0$</td></tr>
<tr><td>Monopolio</td><td>$1/\varepsilon$</td></tr>
<tr><td>Cournot (firma $i$)</td><td>$s_i/\varepsilon$</td></tr>
<tr><td>Cournot, $n$ firmas iguales</td><td>$1/(n\varepsilon)$</td></tr>
<tr><td>Bertrand con diferenciación</td><td>$1/\varepsilon_{ii}$ (elasticidad propia de la firma)</td></tr>
<tr><td>Colusión perfecta</td><td>$1/\varepsilon$ (como monopolio)</td></tr></tbody></table>
<p>Aquí $\varepsilon$ es la elasticidad de la demanda de <i>mercado</i>, $s_i$ la participación de la firma $i$ y $\varepsilon_{ii}$ la elasticidad de la demanda de la propia firma (cuánto cae su cantidad si sube su precio, manteniendo fijos los precios de las rivales). La elasticidad que importa para el margen no es la del mercado sino la que <i>enfrenta la firma</i>: con productos diferenciados es mayor (hay sustitutos cercanos) y por eso el margen es menor que el de un monopolio de todo el mercado.</p>

<h3>1.3 Concentración</h3>
<p>Los indicadores más usados son la <b>razón de concentración</b> $CR_k=\sum_{i\le k}s_i$ (la participación conjunta de las $k$ mayores firmas) y el <b>índice de Herfindahl–Hirschman</b>:</p>
$$HHI=\sum_{i=1}^{n}s_i^2\cdot 10000,\qquad n_{eq}=\frac{10000}{HHI}$$
<p>(con las $s_i$ como fracciones; también se escribe con porcentajes, sin el 10.000). Con $n$ firmas iguales $HHI=10000/n$; con una sola, $10000$. El <b>número equivalente</b> $n_{eq}$ es el número de firmas iguales que daría el mismo índice. Una fusión entre las firmas $1$ y $2$ eleva el índice en $\Delta HHI=2s_1s_2\cdot10000$.</p>
<div class="res"><b>Resultado (Cowling y Waterson, 1976).</b> En Cournot, el margen de cada firma es $L_i=s_i/\varepsilon$. Ponderando por participaciones, $\bar L=\sum_is_iL_i=\sum_is_i^2/\varepsilon=HHI/\varepsilon$ (con el HHI en fracción). Dicho en palabras: el margen promedio de la industria es proporcional al HHI. Este resultado justifica el uso del HHI como filtro de poder de mercado.</div>

<h3>1.4 El paradigma estructura–conducta–desempeño (ECD) y sus críticas</h3>
<p>El enfoque tradicional de la organización industrial (Bain, años 1950) supone que la <b>estructura</b> del mercado (concentración, barreras de entrada) determina la <b>conducta</b> de las firmas (fijación de precios, publicidad) y esta, el <b>desempeño</b> (márgenes, beneficios). La estimación típica es una regresión entre industrias $n$:</p>
$$\ln PCM_n=\beta_0+\beta_1H_n+\beta_2\ln\varepsilon_n+x_n'\beta_3+u_n$$
<p>donde $PCM$ es el margen precio–costo, $H$ la concentración, $\varepsilon$ la elasticidad y $x$ otros controles. Críticas principales: (i) los márgenes no se observan y los contables no son márgenes económicos; (ii) la concentración es <b>endógena</b> (por ejemplo, las firmas eficientes crecen y se concentran, Demsetz, 1973); (iii) un cambio del HHI puede reflejar cambios en costos o demanda y no poder de mercado; (iv) las industrias difieren en demasiadas dimensiones. La respuesta fue la IO empírica moderna (Parte III).</p>

<h3>1.5 Cómo se mide en la práctica</h3>
<p>Como el costo marginal no se observa, la IO empírica moderna lo <b>infiere</b> del comportamiento óptimo (por ejemplo, $c=P(1-1/\varepsilon)$ bajo monopolio) y estima la demanda con instrumentos. En el capítulo {{cap:mapaie}} se explica qué método corresponde a cada caso.</p>`);
})();
