// Parte I (estructuras de mercado) y capítulos de colusión y fusiones. Texto del libro, en lenguaje académico y conciso.
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const join = (...pares) => pares.map(([t, k]) => `<p><b>${t}</b></p>${C[k] || ''}`).join('<hr>');
  C.monopolio = join(['Monopolio', 'mismo:Monopolio'], ['Discriminación de precios', 'discr']);
  C.oligopolio = join(['Cournot', 'mismo:Cournot (2 firmas)'], ['Bertrand', 'mismo:Bertrand'], ['Stackelberg', 'mismo:Stackelberg']);
  C.diferenciacion = join(['Productos diferenciados', 'difmercado'], ['Hotelling', 'hotelling']);
  C.comparacion = C.mismo;
  C.colusion = join(['Colusión', 'mismo:Colusión (cartel)'], ['Detección y multas', 'fusiones:Detección y multas']);

  const PI = 'I. Estructuras de mercado';

  // =============================================================
  D.addCap({
    id: 'cperfecta', parte: PI, titulo: 'Competencia perfecta', ctx: 'cperfecta',
    fams: ['cperfecta'],
    sims: [{ nombre: 'Oferta, demanda, impuesto y precio máximo', modulo: 'sim_cp' }],
    contenido: R`
<h3>1.1 Supuestos</h3>
<p>Un mercado es perfectamente competitivo si (i) hay tantas firmas y consumidores que ninguno influye en el precio (<i>tomadores de precio</i>), (ii) el producto es homogéneo, (iii) hay libre entrada y salida y (iv) la información es completa. Es una idealización, pero fija el estándar de eficiencia contra el cual se mide cualquier otra estructura.</p>

<h3>1.2 La firma competitiva</h3>
<p>La firma toma el precio $p$ como dado y elige $q$ para maximizar beneficios:</p>
$$\max_q\ \pi=pq-C(q)\quad\Rightarrow\quad p=CMg(q)\qquad(\text{CSO: } CMg'(q)\ge0)$$
<p>La firma produce donde el precio iguala al costo marginal, siempre que cubra su costo variable medio. Por tanto, la <b>oferta de corto plazo</b> es la rama creciente del $CMg$ por sobre el mínimo del $CVMe$, y la oferta de mercado es la suma horizontal de las ofertas individuales. El equilibrio de corto plazo resuelve $Q^D(p^*)=Q^S(p^*)$.</p>
<div class="def"><b>Ejemplo.</b> Con $C(q)=F+\tfrac k2q^2$ se tiene $CMg=kq$, oferta individual $q=p/k$, oferta de mercado $Q^S=np/k$ y, con demanda $Q=A-Bp$, el precio es $p^*=A/(B+n/k)$.</div>

<h3>1.3 Largo plazo y entrada libre</h3>
<p>Si $\pi>0$ entran firmas y si $\pi<0$ salen. En el largo plazo $\pi=0$, es decir, $p=CMe_{\min}$, y cada firma opera a la <i>escala eficiente</i> $q^{ME}$ que minimiza el costo medio. La oferta de largo plazo es horizontal (industria de costos constantes) y el número de firmas se ajusta a la demanda: $N=Q/q^{ME}$. Con el ejemplo anterior, $q^{ME}=\sqrt{2F/k}$ y $p^{LP}=\sqrt{2Fk}$.</p>
<p>Un aumento de la demanda sube el precio en el corto plazo (las firmas ganan rentas) pero, en el largo plazo, atrae entrada y el precio vuelve a $p^{LP}$.</p>

<h3>1.4 Excedentes y eficiencia</h3>
$$EC=\int_0^{Q}P(q)\,dq-pQ,\qquad EP=pQ-\int_0^{Q}CMg(q)\,dq,\qquad W=EC+EP$$
<div class="res"><b>Primer teorema del bienestar.</b> En ausencia de externalidades, el equilibrio competitivo maximiza $W$: $P=CMg$ en cada margen, no se pierde ninguna transacción mutuamente beneficiosa.</div>

<h3>1.5 Intervenciones: impuesto y precio máximo</h3>
<p><b>Impuesto específico $t$.</b> Introduce una cuña $p_c-p_p=t$ entre el precio que paga el consumidor y el que recibe el productor. La cantidad cae y se genera un peso muerto aproximado $\tfrac12t\,\Delta Q$. La incidencia depende de las elasticidades, no de quién paga legalmente:</p>
$$\frac{p_c-p^*}{t}=\frac{\varepsilon_s}{\varepsilon_s+|\varepsilon_d|}$$
<p>Es decir, el lado más inelástico carga la mayor parte. Si la oferta es perfectamente elástica (costos constantes), el consumidor paga todo.</p>
<p><b>Precio máximo $\bar p<p^*$.</b> Genera escasez $Q^D(\bar p)-Q^S(\bar p)>0$, mercados paralelos y una pérdida de eficiencia: aun con racionamiento eficiente se pierden las unidades entre $Q^S(\bar p)$ y $Q^*$.</p>

<h3>1.6 Límites</h3>
<p>El modelo falla cuando hay poder de mercado, externalidades, información asimétrica o bienes públicos. Los capítulos siguientes parten del caso opuesto, el monopolio, y de ahí pasan a estructuras intermedias.</p>`
  });

  // =============================================================
  D.addCap({
    id: 'monopolio', parte: PI, titulo: 'Monopolio y discriminación de precios', ctx: 'monopolio',
    fams: ['discr'],
    sims: [{ nombre: 'Monopolio y precio máximo', modulo: 'sim_mono' }],
    contenido: R`
<h3>2.1 El problema del monopolista</h3>
<p>Un único oferente enfrenta la demanda de mercado $P(Q)$ y elige $Q$ para maximizar beneficios, internalizando que vender más baja el precio:</p>
$$\max_Q\ \Pi=P(Q)\,Q-C(Q)\quad\Rightarrow\quad \underbrace{P(Q)+P'(Q)\,Q}_{IMg}=CMg(Q)$$
<p>Con demanda lineal $P=a-bQ$ y $CMg=c$: $IMg=a-2bQ$, luego</p>
$$Q^M=\frac{a-c}{2b},\qquad P^M=\frac{a+c}{2},\qquad \Pi^M=\frac{(a-c)^2}{4b}$$
<p>El monopolista vende la mitad de la cantidad competitiva y cobra sobre el costo marginal.</p>

<h3>2.2 Regla de Lerner y elasticidad</h3>
<p>Reordenando la condición de primer orden se obtiene el índice de Lerner:</p>
$$\frac{P-c}{P}=\frac{1}{\varepsilon}$$
<p>El margen es inverso a la elasticidad de la demanda. El monopolista nunca opera en el tramo inelástico ($\varepsilon\le1$ implicaría $IMg\le0<c$). Es la medida más simple de poder de mercado.</p>

<h3>2.3 Costo social</h3>
<p>El monopolio genera una <b>transferencia</b> del consumidor al productor y un <b>peso muerto</b>: se dejan de transar unidades cuyo valor supera su costo.</p>
$$PM=\tfrac12\,(P^M-c)\,(Q^C-Q^M)=\frac{(a-c)^2}{8b}$$
<p>Harberger (1954) estimó que esta pérdida es pequeña como proporción del PIB; Posner (1975) argumentó que el costo social real incluye los recursos gastados en obtener y proteger la renta.</p>

<h3>2.4 Regulación</h3>
<ul>
<li><b>Precio máximo.</b> Si $c\le\bar p<P^M$, el monopolista produce $Q=(a-\bar p)/b$: sube la cantidad y baja el peso muerto. Con $\bar p=c$ se alcanza el óptimo, pero el monopolista no gana renta.</li>
<li><b>Monopolio natural</b> (costos medios decrecientes): fijar $P=CMg$ deja pérdidas; se usan subsidios, tarifas en dos partes o precios de Ramsey, $\frac{p_i-c_i}{p_i}=\frac{\lambda}{\varepsilon_i}$.</li>
</ul>

<h3>2.5 Discriminación de precios</h3>
<p>Si el monopolista distingue consumidores y evita la reventa, cobra precios distintos (Pigou, 1920).</p>
<ul>
<li><b>Primer grado (perfecta):</b> cada unidad se vende a la máxima disposición a pagar. $P=c$ en el margen, no hay peso muerto y el consumidor no tiene excedente.</li>
<li><b>Segundo grado:</b> menús por cantidad o calidad para que cada tipo se autoseleccione.</li>
<li><b>Tercer grado:</b> precios distintos por grupo observable. En cada grupo se aplica la regla de Lerner, de modo que paga más el grupo menos elástico:</li>
</ul>
$$\frac{p_k-c}{p_k}=\frac{1}{\varepsilon_k}$$
<div class="res"><b>Bienestar.</b> La discriminación de tercer grado solo puede aumentar el bienestar si aumenta el producto total (Robinson, 1933; Schmalensee, 1981). Con demandas lineales y ambos mercados atendidos, el producto no cambia y el bienestar cae.</div>`
  });

  // =============================================================
  D.addCap({
    id: 'oligopolio', parte: PI, titulo: 'Oligopolio: Cournot, Bertrand y Stackelberg', ctx: 'oligopolio',
    fams: ['cournot', 'bertrand'],
    sims: [{ nombre: 'Cournot', modulo: 'cournot' }, { nombre: 'Bertrand homogéneo', modulo: 'bertrand', opts: { modo: 'hom' } }, { nombre: 'Stackelberg', modulo: 'stackelberg' }],
    contenido: R`
<h3>3.1 Interdependencia estratégica</h3>
<p>En un oligopolio, el beneficio de cada firma depende de lo que hagan las demás. El análisis usa el <i>equilibrio de Nash</i>: cada firma elige su mejor respuesta dada la de las rivales. Los resultados dependen de cuatro ingredientes: la <b>variable estratégica</b> (cantidad o precio), el <b>orden</b> de las decisiones, el <b>número</b> de firmas y la <b>información</b>.</p>

<h3>3.2 Cournot: competencia en cantidades</h3>
<p>Con $n$ firmas, demanda $P=a-bQ$ y costos marginales $c_i$, la firma $i$ resuelve</p>
$$\max_{q_i}\ \pi_i=\big(a-b(q_i+Q_{-i})-c_i\big)q_i\ \Rightarrow\ q_i=\frac{a-c_i-bQ_{-i}}{2b}$$
<p>Las mejores respuestas son decrecientes (<i>sustitutos estratégicos</i>). Sumando las condiciones de primer orden:</p>
$$Q^*=\frac{na-\sum_ic_i}{(n+1)\,b},\qquad q_i^*=\frac{a-c_i}{b}-Q^*,\qquad \text{con costos iguales: } P^*=\frac{a+nc}{n+1}$$
<div class="res"><b>Poder de mercado.</b> De la CPO, $\frac{P-c_i}{P}=\frac{s_i}{\varepsilon}$, y ponderando por participaciones: $\bar L=\frac{HHI}{\varepsilon}$. Con $n\to\infty$ se converge a competencia perfecta.</div>

<h3>3.3 Bertrand: competencia en precios</h3>
<p>Con producto homogéneo, quien fija el menor precio se queda con todo el mercado, así que cada firma quiere bajar el precio de la rival mientras haya margen. Con costos iguales, el equilibrio es $P=c$ aun con dos firmas: la <b>paradoja de Bertrand</b>. Con costos distintos ($c_1<c_2$), el precio es el de la rival ineficiente, $P=\min\{c_2,P^M\}$ (<i>precio límite</i>), y la firma eficiente obtiene $\pi_1=(c_2-c_1)Q$.</p>
<p>La paradoja se debilita con restricciones de capacidad (Edgeworth, 1897): Kreps y Scheinkman (1983) muestran que si las firmas eligen capacidad y luego precio, el resultado coincide con Cournot.</p>

<h3>3.4 Stackelberg: movimiento secuencial</h3>
<p>La firma líder elige primero y el seguidor responde. Se resuelve por inducción hacia atrás: primero la reacción del seguidor, luego el problema del líder.</p>
$$q_F(q_L)=\frac{a-c_F-bq_L}{2b},\qquad q_L=\frac{a-2c_L+c_F}{2b},\qquad q_F=\frac{a-3c_F+2c_L}{4b}$$
<p>El líder produce más que en Cournot y el seguidor menos: el <i>compromiso</i> tiene valor. Con un costo fijo de entrada $F$, el líder puede sobreproducir hasta la cantidad límite $q^{lim}=\frac{a-c_F}{b}-2\sqrt{F/b}$ para disuadir la entrada.</p>

<h3>3.5 Resumen con demanda lineal y costos iguales</h3>
<p>En unidades de $(a-c)/b$ para las cantidades:</p>
<table class="cmp"><thead><tr><th>Estructura</th><th>$Q$</th><th>$P$</th><th>Beneficio industria</th></tr></thead><tbody>
<tr><td>Competencia perfecta / Bertrand</td><td>$1$</td><td>$c$</td><td>$0$</td></tr>
<tr><td>Stackelberg</td><td>$3/4$</td><td>$(a+3c)/4$</td><td>$\tfrac{3}{16}(a-c)^2/b$</td></tr>
<tr><td>Cournot (2 firmas)</td><td>$2/3$</td><td>$(a+2c)/3$</td><td>$\tfrac29(a-c)^2/b$</td></tr>
<tr><td>Monopolio / cartel</td><td>$1/2$</td><td>$(a+c)/2$</td><td>$\tfrac14(a-c)^2/b$</td></tr></tbody></table>
<p>Cantidad y bienestar disminuyen, y precio y beneficios aumentan, al pasar de competencia a monopolio.</p>`
  });

  // =============================================================
  D.addCap({
    id: 'diferenciacion', parte: PI, titulo: 'Diferenciación de productos', ctx: 'diferenciacion',
    fams: ['difmercado', 'hotelling'],
    sims: [{ nombre: 'Bertrand diferenciado', modulo: 'bertrand', opts: { modo: 'dif' } }, { nombre: 'Hotelling', modulo: 'sim_hot' }],
    contenido: R`
<h3>4.1 Por qué importa la diferenciación</h3>
<p>En casi todos los mercados los productos no son idénticos. La diferenciación puede ser <b>horizontal</b> (los consumidores discrepan sobre cuál variedad es mejor: sabor, ubicación, marca) o <b>vertical</b> (todos coinciden en que una variedad es mejor: calidad). Con productos diferenciados, la competencia en precios no elimina el margen y cada firma tiene cierto poder de mercado.</p>

<h3>4.2 Bertrand con productos diferenciados</h3>
<p>Con demandas lineales simétricas $q_i=\alpha-\beta p_i+\gamma p_j$ ($\beta>\gamma\ge0$) y costo marginal $c$, la firma $i$ resuelve</p>
$$\max_{p_i}\ (p_i-c)(\alpha-\beta p_i+\gamma p_j)\ \Rightarrow\ p_i=\frac{\alpha+\beta c+\gamma p_j}{2\beta}$$
<p>Los precios son <i>complementos estratégicos</i>: si la rival sube el precio, me conviene subir el mío. El equilibrio simétrico es</p>
$$p^*=\frac{\alpha+\beta c}{2\beta-\gamma},\qquad q^*=\alpha-(\beta-\gamma)p^*,\qquad \frac{p^*-c}{p^*}=\frac{1}{\varepsilon_{ii}}\ \ (\varepsilon_{ii}=\beta p^*/q^*)$$
<p>Si las firmas se coordinan (colusión o fusión) el precio común es $p^C=\frac{\alpha+(\beta-\gamma)c}{2(\beta-\gamma)}>p^*$. La <b>razón de desvío</b> $D=\gamma/\beta$ mide qué fracción de las ventas que pierdo al subir mi precio van a la otra marca; mientras mayor es, mayor es la presión alcista de una fusión entre ambas.</p>

<h3>4.3 Hotelling: la ciudad lineal</h3>
<p>Los consumidores se distribuyen uniformemente en $[0,1]$ y pagan un costo de transporte por alejarse de la firma. Con firmas en $a$ y $1-b$ y costo cuadrático $t\,d^2$, el consumidor indiferente es</p>
$$\hat x=\frac{1+a-b}{2}+\frac{p_2-p_1}{2tL},\qquad L=1-a-b$$
<p>Cada firma maximiza $(p_i-c)D_i$, con $D_1=\hat x$, $D_2=1-\hat x$. El equilibrio es</p>
$$p_1^*=c+tL\Big(1+\frac d3\Big),\qquad p_2^*=c+tL\Big(1-\frac d3\Big),\qquad d=a-b$$
<p>Con firmas en los extremos ($a=b=0$): $p^*=c+t$ y $\pi^*=t/2$. El margen crece con $t$: la diferenciación suaviza la competencia y, cuando $t\to0$, se vuelve a Bertrand.</p>
<div class="res"><b>Localización.</b> Hotelling (1929) concluyó que las firmas se agruparían en el centro; d'Aspremont, Gabszewicz y Thisse (1979) mostraron que con costo cuadrático ocurre lo contrario: se alejan para relajar la competencia en precios (máxima diferenciación).</div>

<h3>4.4 Diferenciación vertical</h3>
<p>Si los consumidores valoran distinto la calidad, las firmas se diferencian en calidad para segmentar el mercado y reducir la competencia en precios (Shaked y Sutton, 1982; Mussa y Rosen, 1978). Es una de las razones por las que las firmas lanzan versiones básicas y premium aunque la tecnología sea la misma.</p>`
  });

  // =============================================================
  D.addCap({
    id: 'comparacion', parte: PI, titulo: 'Un mismo mercado, distintas estructuras', ctx: 'comparacion',
    fams: ['mismo'],
    sims: [{ nombre: 'Stackelberg y comparación', modulo: 'stackelberg' }, { nombre: 'Cournot', modulo: 'cournot' }],
    contenido: R`
<h3>5.1 El método</h3>
<p>La forma más clara de entender qué aporta cada estructura es resolver <b>el mismo mercado</b> (misma demanda, mismos costos) bajo cada una. Lo único que cambia es lo estratégico: ¿toman las firmas el precio como dado?, ¿eligen cantidad o precio?, ¿deciden a la vez o en secuencia?, ¿cuántas son?, ¿se coordinan?</p>

<h3>5.2 Resultados con demanda lineal y costos iguales</h3>
<p>Sea $A=a-c$. Las cantidades totales, los precios y los excedentes (en unidades de $A^2/b$) son:</p>
<table class="cmp"><thead><tr><th>Estructura</th><th>$Q$</th><th>$P$</th><th>Benef.</th><th>$EC$</th><th>$W$</th><th>Peso muerto</th></tr></thead><tbody>
<tr><td>Competencia perfecta</td><td>$A/b$</td><td>$c$</td><td>$0$</td><td>$1/2$</td><td>$1/2$</td><td>$0$</td></tr>
<tr><td>Bertrand (2 firmas)</td><td>$A/b$</td><td>$c$</td><td>$0$</td><td>$1/2$</td><td>$1/2$</td><td>$0$</td></tr>
<tr><td>Stackelberg</td><td>$3A/4b$</td><td>$c+A/4$</td><td>$3/16$</td><td>$9/32$</td><td>$15/32$</td><td>$1/32$</td></tr>
<tr><td>Cournot (2 firmas)</td><td>$2A/3b$</td><td>$c+A/3$</td><td>$2/9$</td><td>$2/9$</td><td>$4/9$</td><td>$1/18$</td></tr>
<tr><td>Monopolio / cartel</td><td>$A/2b$</td><td>$c+A/2$</td><td>$1/4$</td><td>$1/8$</td><td>$3/8$</td><td>$1/8$</td></tr></tbody></table>

<h3>5.3 Lecciones</h3>
<ul>
<li><b>La variable estratégica importa.</b> Con las mismas firmas, Bertrand da $P=c$ y Cournot da un margen positivo.</li>
<li><b>El compromiso vale.</b> Mover primero (Stackelberg) aumenta la producción del líder, baja el precio y sube el bienestar respecto de Cournot.</li>
<li><b>El número de firmas.</b> Con Cournot, más firmas llevan el precio al costo marginal.</li>
<li><b>La coordinación es el peor resultado.</b> El cartel replica el monopolio, con el menor excedente del consumidor.</li>
<li><b>Costos asimétricos.</b> En Bertrand el precio es el costo de la rival; en Cournot la firma eficiente gana participación; en competencia perfecta el precio es el costo mínimo.</li>
</ul>

<h3>5.4 Para la práctica</h3>
<p>La autoridad no observa la estructura sino sus señales: concentración (HHI), márgenes, capacidad de reacción y barreras de entrada. Los ejercicios de este capítulo recorren las preguntas típicas (precio, cantidad, excedentes, shocks de costo, impuestos, fusiones y colusión) bajo cada escenario.</p>`
  });

  // =============================================================
  const PIII = 'IV. Colusión', PIV = 'V. Fusiones';
  D.addCap({
    id: 'colusion', parte: PIII, titulo: 'Colusión: juegos repetidos, castigos y multas', ctx: 'colusion',
    fams: ['fusiones'], casos: { fusiones: [1] },
    contenido: R`
<h3>6.1 El problema de la colusión</h3>
<p>Un cartel mejora los beneficios de todas las firmas pero cada una tiene incentivos a desviarse. En un juego estático el único equilibrio es el no cooperativo; en un juego repetido, la amenaza de volver a competir puede sostener la cooperación (Friedman, 1971).</p>

<h3>6.2 Estrategia gatillo</h3>
<p>Cada firma coopera mientras todas hayan cooperado; si alguna se desvía, se vuelve al equilibrio de Nash para siempre. Con factor de descuento $\delta$, la colusión se sostiene si</p>
$$\frac{\pi^M_i}{1-\delta}\ \ge\ \pi^D+\frac{\delta\,\pi^N}{1-\delta}\ \iff\ \delta\ge\delta^*=\frac{\pi^D-\pi^M_i}{\pi^D-\pi^N}$$
<ul>
<li><b>Bertrand homogéneo con $n$ firmas:</b> $\delta^*=1-\frac1n$.</li>
<li><b>Cournot con 2 firmas, demanda lineal:</b> $\delta^*=\frac{9}{17}$.</li>
<li>Con cuotas desiguales $s_i$, $\delta_i^*=1-s_i$: la firma con menor cuota es el eslabón débil.</li>
</ul>

<h3>6.3 Factores que facilitan la colusión</h3>
<p>Pocas firmas, productos homogéneos, demanda estable, transparencia de precios, contacto frecuente entre firmas, barreras a la entrada y firmas simétricas. En sentido contrario, la innovación y la entrada la dificultan.</p>

<h3>6.4 Castigos y monitoreo imperfecto</h3>
<p>Un castigo puede ser finito ($T$ períodos): debe ser lo bastante largo para disuadir (Abreu, 1986). Cuando las desviaciones no se observan perfectamente, aparecen guerras de precios incluso dentro del cartel (Green y Porter, 1984), lo que sirve como evidencia en investigaciones.</p>

<h3>6.5 Detección, multas y delación</h3>
<p>La multa óptima iguala la ganancia a la multa esperada (Becker, 1968): $\rho F\ge G$. Como la probabilidad de detección $\rho$ es baja, las multas deben ser altas. La <b>delación compensada</b> (clemencia) rompe la confianza entre los miembros: cada firma tiene incentivos a denunciar primero, y el cartel deja de ser estable.</p>`
  });
  D.addCap({
    id: 'fusiones', parte: PIV, titulo: 'Control de fusiones', ctx: 'fusiones',
    fams: ['fusiones'], casos: { fusiones: [0] },
    contenido: R`
<h3>7.1 Qué evalúa la autoridad</h3>
<p>Una fusión horizontal reduce el número de rivales. El análisis sigue un orden: (1) definir el <b>mercado relevante</b>, (2) medir la <b>concentración</b>, (3) evaluar los <b>efectos unilaterales</b> y <b>coordinados</b>, (4) considerar la <b>entrada</b> y el poder de compra y (5) ponderar las <b>eficiencias</b>.</p>

<h3>7.2 Mercado relevante</h3>
<p>El <i>test del monopolista hipotético</i>: un conjunto de productos es un mercado relevante si un monopolista de todos ellos podría subir el precio entre 5 % y 10 % de forma rentable (SSNIP). Eso ocurre si la pérdida efectiva de ventas es menor que la pérdida crítica:</p>
$$CL=\frac{\Delta p}{\Delta p+m},\qquad m=\frac{p-c}{p}$$
<p>Hay que partir del precio competitivo; si no, se cae en la <i>falacia del celofán</i>.</p>

<h3>7.3 Concentración</h3>
$$HHI=\sum_i s_i^2\cdot 10000,\qquad \Delta HHI=2\,s_1s_2\cdot10000$$
<p>Con Cournot, $\bar L=HHI/\varepsilon$, lo que justifica el HHI como filtro. Los umbrales para exigir un análisis más detallado se fijan en las guías de cada autoridad; en la guía de la FNE (según tus apuntes, 2022) son: HHI posterior menor que 1.500 sin condiciones; entre 1.500 y 2.500 con $\Delta HHI<200$; sobre 2.500 con $\Delta HHI<100$ (verifica la vigencia; ver el capítulo sobre el sistema chileno).</p>

<h3>7.4 Efectos unilaterales</h3>
<p>Aun sin colusión, la firma fusionada internaliza que subir su precio desvía ventas hacia su otro producto. En Cournot, una fusión sin sinergias solo es rentable para los partícipes si involucra una fracción grande de la industria (paradoja de Salant, Switzer y Reynolds). Con productos diferenciados, la presión alcista se mide con la razón de desvío y el GUPPI: $GUPPI_1=D_{12}\cdot\frac{p_2-c_2}{p_1}$.</p>

<h3>7.5 Efectos coordinados y eficiencias</h3>
<p>La fusión puede facilitar la colusión al reducir el número de firmas o eliminar a una firma disruptiva (<i>maverick</i>). Las eficiencias deben ser verificables, específicas de la fusión y traspasadas al consumidor; en Cournot el ahorro de costos necesario para evitar el alza de precio es $\Delta c=\frac{a-c}{n+1}$, normalmente muy alto.</p>`
  });
})();
