// Capítulo de monopolio ampliado: reemplaza el contenido breve del capítulo 'monopolio'. Se carga después de intros/resumenes/notacion.
(function () {
  const D = DASH, R = String.raw;
  const cap = D.caps.find(c => c.id === 'monopolio');
  if (!cap) return;
  const nota = '<p class="nota">Capítulo ampliado a partir de teoría estándar (Cournot, Lerner, Harberger, Posner, Weyl y Fabinger, Baumol) y de tus apuntes de Montero (monopolio local de Hotelling) y del estudio de mercado de la FNE sobre notarios. Los números de los ejemplos son ilustrativos; verifica las citas antes de usarlas en un trabajo formal.</p>';

  cap.fams = ['discr', 'monopolio2'];
  cap.casos = undefined;
  cap.sims = [{ nombre: 'Monopolio y precio máximo', modulo: (cap.sims && cap.sims[0] && cap.sims[0].modulo) || 'sim_monopolio' }, { nombre: 'Monopolio con impuesto: precio, traspaso y peso muerto', modulo: 'sim_monopolio2' }];
  cap.contenido = R`
<h3>MO.1 Qué es un monopolio y de dónde viene su poder</h3>
<p>Un <b>monopolio</b> es un mercado con un único oferente. Lo importante para la política de competencia es el <b>poder de mercado</b>: la capacidad de fijar el precio sobre el costo marginal de forma rentable. Un monopolio puro es el caso límite; una firma con poder en un mercado con rivales pequeños (firma dominante) se estudia en el capítulo {{cap:monopsonio}}.</p>
<table class="cmp"><thead><tr><th>Fuente del poder</th><th>Ejemplos</th><th>Cómo se mantiene</th></tr></thead><tbody>
<tr><td><b>Legal</b></td><td>Patentes, concesiones, notarios, licencias exclusivas</td><td>La ley impide la entrada</td></tr>
<tr><td><b>Costos</b> (monopolio natural)</td><td>Redes de agua, electricidad, distribución de gas</td><td>Costos fijos altos y costo medio decreciente: una firma sirve el mercado al menor costo</td></tr>
<tr><td><b>Control de un insumo</b></td><td>Una mina, una infraestructura esencial</td><td>Los rivales no acceden al insumo</td></tr>
<tr><td><b>Estratégica</b></td><td>Precios límite, capacidad en exceso, contratos de exclusividad</td><td>Costos hundidos y conductas que disuaden la entrada (capítulos {{cap:estrategia}} y {{cap:exclusion}})</td></tr>
<tr><td><b>Geográfica</b></td><td>Un solo local en un pueblo, una sola farmacia en una comuna</td><td>Costos de transporte (capítulo {{cap:diferenciacion}})</td></tr></tbody></table>
<p>En el <b>derecho de la competencia</b> el monopolio en sí no se sanciona: se sanciona el <b>abuso</b> de una posición dominante (por ejemplo, excluir rivales). Un monopolio legal se regula o se reforma por ley.</p>

<h3>MO.2 El problema del monopolista</h3>
<p>El monopolista enfrenta toda la demanda del mercado, $P(Q)$ (la <b>demanda inversa</b>), y sabe que para vender más debe bajar el precio <i>a todos</i> sus clientes. Elige la cantidad $Q$ que maximiza</p>
$$\max_Q\ \Pi=P(Q)\,Q-C(Q)\qquad\Longrightarrow\qquad \underbrace{P(Q)+P'(Q)\,Q}_{IMg}=CMg(Q)$$
<p>El <b>ingreso marginal</b> $IMg$ es lo que aporta vender una unidad más: se vende a $P$, pero obliga a bajar el precio de las unidades anteriores en $P'$. Por eso $IMg\lt P$ y el monopolista produce donde el precio <b>supera</b> el costo marginal. La condición de segundo orden exige que el $IMg$ cruce el $CMg$ desde arriba.</p>
<p><b>Caso lineal</b> ($P=a-bQ$, costo marginal $c$): $IMg=a-2bQ$ y</p>
$$Q^M=\frac{a-c}{2b},\qquad P^M=\frac{a+c}2,\qquad \Pi^M=\frac{(a-c)^2}{4b}$$
<p><b>Ejemplo</b> ($a=100$, $b=1$, $c=20$): competencia $P=20$, $Q=80$. Monopolio $Q=40$ (la mitad), $P=60$ (el triple del costo), $\Pi=1\,600$, excedente del consumidor $800$ y excedente total $2\,400$ (frente a $3\,200$ en competencia).</p>
<p><b>Costo marginal creciente.</b> Con $C(q)=cq+\frac d2q^2$ ($CMg=c+dq$), $IMg=CMg$ da $Q^M=\frac{a-c}{2b+d}$. Lo único que cambia es que el costo sube al producir más, lo que reduce la cantidad y el margen de equilibrio. <b>El monopolista no tiene curva de oferta</b>: su cantidad depende de la forma de la demanda, no solo del costo.</p>

<h3>MO.3 Regla de Lerner y elasticidad</h3>
<p>La <b>elasticidad precio de la demanda</b> $\varepsilon=-\frac{dQ}{dP}\frac PQ$ mide cuánto cae la cantidad (en %) cuando el precio sube 1 %. Como $P'Q=-P/\varepsilon$, el ingreso marginal es $IMg=P(1-\frac1\varepsilon)$ y la condición de primer orden queda</p>
$$P\Big(1-\frac1\varepsilon\Big)=c\quad\Longrightarrow\quad L\equiv\frac{P-c}{P}=\frac1\varepsilon$$
<p>El <b>índice de Lerner</b> $L$ es la fracción del precio que es margen. El margen del monopolista es <b>inverso a la elasticidad</b>: con $\varepsilon=2$, $L=50\,\%$ y $P=2c$; con $\varepsilon=4$, $L=25\,\%$ y $P=\frac43c$. Si la demanda tiene elasticidad constante, $P=\frac{\varepsilon}{\varepsilon-1}c$ (por ejemplo, $\varepsilon=3$ da $P=1{,}5c$). Consecuencias:</p>
<ul>
<li><b>Nunca opera en el tramo inelástico</b> ($\varepsilon\le1$): el ingreso marginal sería negativo y no podría igualarse al costo marginal.</li>
<li>Una demanda más inelástica (clientes cautivos, pocos sustitutos) da más poder. Es la razón de que la definición de mercado y la medición de sustitutos importen tanto en competencia.</li>
<li>Es una medida de poder de mercado en <b>cualquier</b> estructura: $L=\frac{HHI}{\varepsilon}$ en Cournot; en monopolio $HHI=1$.</li>
</ul>

<h3>MO.4 Estática comparativa: costos, impuestos y traspaso</h3>
<p>¿Cuánto de un aumento de costo $\Delta c$ (o de un impuesto específico $t$ por unidad) pasa al precio? El <b>traspaso</b> $\rho=\frac{dP}{dc}$ depende de la <b>curvatura</b> de la demanda:</p>
<table class="cmp"><thead><tr><th>Demanda</th><th>Precio del monopolista</th><th>Traspaso $\rho$</th></tr></thead><tbody>
<tr><td>Lineal $P=a-bQ$</td><td>$P=\frac{a+c}2$</td><td>$\frac12$: el precio sube la mitad del costo</td></tr>
<tr><td>Elasticidad constante $\varepsilon$</td><td>$P=\frac{\varepsilon}{\varepsilon-1}c$</td><td>$\frac{\varepsilon}{\varepsilon-1}\gt1$: el precio sube <b>más</b> que el costo</td></tr>
<tr><td>Competencia (costo constante)</td><td>$P=c$</td><td>$1$</td></tr></tbody></table>
<p><b>Ejemplo con impuesto</b> ($a=100$, $b=1$, $c=20$, $t=10$): el costo efectivo es $30$. Con demanda lineal, $P$ pasa de $60$ a $65$ (traspaso de $50\,\%$), $Q$ cae de $40$ a $35$, la recaudación es $10\cdot35=350$ y el monopolista absorbe la otra mitad. Con elasticidad constante $\varepsilon=3$ y $c=20$: $P=30$; con un impuesto $t=3$, $P=\frac{3\cdot23}{2}=34{,}5$: el precio sube $4{,}5$, es decir <b>150 %</b> del impuesto: los consumidores pagan más que el impuesto.</p>
<p>Esto tiene implicancias de política: el efecto de un impuesto, de un aumento de costos o de una devaluación sobre los precios finales no se puede inferir sin conocer la curvatura de la demanda, y cambia el análisis de fusiones y de incidencia tributaria.</p>

<h3>MO.5 Costo social del monopolio</h3>
<p>El monopolio genera una <b>transferencia</b> del consumidor al productor (paga más por lo que sigue comprando) y un <b>peso muerto</b>: unidades que valen más que su costo no se transan porque el monopolista las restringe. Con demanda lineal:</p>
$$PM=\tfrac12\,(P^M-c)\,(Q^C-Q^M)=\frac{(a-c)^2}{8b}$$
<p>En el ejemplo, $\frac12\cdot40\cdot40=800$, la mitad del beneficio del monopolista. Una <b>aproximación general</b> (Harberger, 1954) para un margen pequeño es</p>
$$PM\approx\tfrac12\,\varepsilon\,L^2\,P\,Q$$
<p>En el ejemplo, $\varepsilon=1{,}5$, $L=\frac{40}{60}=\frac23$ y $PQ=2\,400$ dan $\frac12\cdot1{,}5\cdot\frac49\cdot2\,400=800$. <b>Cuánto importa:</b> Harberger estimó que el peso muerto agregado era pequeño como proporción del PIB; Posner (1975) argumentó que el costo es mayor porque las firmas gastan recursos para <b>obtener y proteger</b> la posición monopólica (<i>rent-seeking</i>, Tullock), y que esos recursos también se pierden: el costo social tiende al beneficio monopólico completo. Leibenstein agrega la <b>ineficiencia X</b>: sin presión competitiva, los costos son más altos de lo necesario. Los efectos dinámicos (menos innovación, menor calidad) pueden ser más importantes que el triángulo estático.</p>

<h3>MO.6 Varias plantas y varios productos</h3>
<p><b>Multiplanta.</b> El monopolista iguala el ingreso marginal al costo marginal de <b>cada</b> planta: $IMg(Q)=CMg_1(q_1)=CMg_2(q_2)$. <b>Ejemplo:</b> $P=100-Q$ ($IMg=100-2Q$), $CMg_1=q_1$ y $CMg_2=2q_2$: $q_1=2q_2$, $Q=1{,}5q_1$ y $100-3q_1=q_1$ da $q_1=25$, $q_2=12{,}5$, $Q=37{,}5$ y $P=62{,}5$. Se produce más donde el costo marginal es menor.</p>
<p><b>Multiproducto.</b> Con dos productos, el monopolista internaliza cómo el precio de uno afecta la demanda del otro. Si son <b>sustitutos</b>, subir el precio de $A$ desvía ventas a $B$ (que es suyo): los precios son más altos que si $A$ y $B$ los vendieran firmas independientes. Si son <b>complementos</b>, ocurre lo contrario. Es la lógica de los efectos unilaterales de una fusión (capítulo {{cap:fusiones}}): una fusión de sustitutos replica el comportamiento de un multiproducto.</p>

<h3>MO.7 Calidad, publicidad e innovación</h3>
<ul>
<li><b>Calidad</b> (Spence, 1975): el monopolista escoge la calidad según la valoración del consumidor <i>marginal</i>, no la del promedio, así que puede ofrecer más o menos calidad que la eficiente según cómo varíe la valoración entre consumidores.</li>
<li><b>Innovación.</b> Arrow (1962): un monopolista tiene <b>menos</b> incentivo a innovar que una firma competitiva, porque ya gana rentas y una innovación las reemplaza parcialmente (<i>efecto de reemplazo</i>). Schumpeter argumenta lo contrario: las rentas financian la I+D. La evidencia es mixta (capítulo {{cap:innovacion}}).</li>
<li><b>Bienes durables.</b> El monopolista compite contra su propio precio futuro (Coase): no puede comprometerse a mantener un precio alto (capítulo {{cap:durables}}).</li>
</ul>

<h3>MO.8 Amenaza de entrada y mercados contestables</h3>
<p>Aun siendo el único oferente, una firma puede verse obligada a cobrar cerca del costo si la entrada es fácil. Baumol, Panzar y Willig (1982) formalizaron los <b>mercados contestables</b>: sin costos hundidos, un entrante puede "entrar y salir" (<i>hit-and-run</i>) y el monopolista debe fijar un precio que no deje espacio a la entrada. Con costos hundidos, el entrante necesita que el precio post-entrada cubra el costo fijo, y el incumbente puede usar <b>precios límite</b> o capacidad para disuadir (capítulo {{cap:estrategia}}). Para la política: la medida relevante no es cuántas firmas hay, sino <b>cuán contestable</b> es el mercado.</p>

<h3>MO.9 Regulación del monopolio</h3>
<ul>
<li><b>Precio máximo</b> $\bar p$. Si $c\le\bar p\lt P^M$, el monopolista produce $Q=(a-\bar p)/b$ (la demanda es la restricción): sube la cantidad y baja el peso muerto. <b>Ejemplo:</b> $\bar p=40$: $Q=60$, beneficio $1\,200$, excedente del consumidor $1\,800$, total $3\,000$ (frente a $2\,400$). Con $\bar p=c=20$ se alcanza el óptimo ($Q=80$, total $3\,200$) pero el monopolista no gana renta; con $\bar p\lt c$ no cubre costos y deja de producir. Hay que regular conociendo bien los costos.</li>
<li><b>Monopolio natural</b> (costo medio decreciente): fijar $P=CMg$ deja pérdidas; se usan subsidios, <b>tarifas en dos partes</b>, <b>precios de Ramsey</b> ($\frac{p_i-c_i}{p_i}=\frac\lambda{\varepsilon_i}$) o precios al costo medio (capítulo {{cap:natural}}).</li>
<li><b>Problema de información</b>: el regulador no conoce los costos. Los esquemas por tope de precios (<i>price cap</i>) dan incentivos a reducir costos; los de tasa de retorno dan incentivos a sobreinvertir (Averch–Johnson). Con información privada se usan mecanismos como los del capítulo {{cap:mecanismos}}.</li>
<li><b>Reforma de entrada</b>: abrir un monopolio legal (por ejemplo, notarios) puede bajar precios sin regular directamente; ver el caso de notarios.</li>
</ul>

<h3>MO.10 Discriminación de precios</h3>
<p>Un monopolista puede aumentar su beneficio cobrando distinto a distintos clientes (primer, segundo y tercer grado, versiones, tarifas en dos partes, bundling). Esa práctica tiene su propio capítulo: {{cap:discgrados}}. La conclusión que conviene recordar aquí: <b>la discriminación perfecta elimina el peso muerto pero deja todo el excedente al monopolista</b>; la de tercer grado solo mejora el bienestar si aumenta el producto total.</p>

<h3>MO.11 Medición y límites del modelo</h3>
<ul>
<li><b>Cómo se mide el poder</b>: el Lerner $L=\frac{P-c}{P}$ requiere el costo marginal, que no se observa; se estima con la elasticidad ($L=1/\varepsilon$ en monopolio) o con funciones de producción (markups de De Loecker y Eeckhout; capítulo {{cap:produccion}}).</li>
<li><b>Límites:</b> el modelo es estático (sin entrada, sin innovación), supone un único mercado, un precio uniforme y conocimiento de la demanda por parte de la firma. Un precio alto no prueba por sí solo poder: puede reflejar costos altos o calidad.</li>
<li><b>No es lo mismo ser monopolio que abusar:</b> la política de competencia mira conductas, y las barreras y su durabilidad deciden si un monopolio es persistente.</li>
</ul>

<h3>MO.12 Checklist y una frase</h3>
<ol>
<li>¿De dónde viene el poder: ley, costos, insumo, estrategia o geografía?</li>
<li>¿Qué elasticidad enfrenta la firma? ¿Qué margen implica ($L=1/\varepsilon$)?</li>
<li>¿Qué tan contestable es el mercado: costos hundidos, regulación, acceso?</li>
<li>¿Cuánto cuesta socialmente (peso muerto, rent-seeking, X-ineficiencia, menor innovación)?</li>
<li>¿Qué remedio corresponde: abrir la entrada, regular el precio, tarifa en dos partes, nada?</li>
</ol>
<div class="res"><b>En una frase.</b> El monopolista restringe la cantidad hasta que el ingreso marginal iguala el costo marginal, cobra un margen inverso a la elasticidad de la demanda, traspasa los costos según la curvatura de la demanda, genera un peso muerto y rentas que a veces se gastan en proteger la posición, y su poder depende de qué tan contestable sea el mercado.</div>${nota}`;

  const add = (o, k, v) => { if (o) o[k] = v; };
  add(D.intros, 'monopolio', {
    q: 'El <b>monopolio</b>: un único oferente que enfrenta toda la demanda del mercado y elige cantidad o precio para maximizar su beneficio.',
    p: 'Es el caso límite del poder de mercado y el punto de partida de todo el análisis: define el margen, el peso muerto y la forma de medir el poder. Sus resultados (Lerner, traspaso, regulación) se reutilizan en oligopolio, fusiones y regulación.',
    c: 'Responde: ¿cuánto produce y cobra un monopolista? ¿Cuánto del costo traspasa al precio? ¿Cuánto cuesta socialmente? ¿Cómo se regula o se evita?',
    r: [['cperfecta', 'el benchmark de eficiencia'], ['oligopolio', 'cuando hay pocos rivales'], ['discgrados', 'discriminación de precios'], ['natural', 'monopolio natural y regulación'], ['poder', 'medición del poder de mercado']]
  });
  add(D.resumenes, 'monopolio', ['El monopolista iguala $IMg=CMg$; como $IMg\\lt P$, produce menos y cobra más que lo eficiente: $L=\\frac{P-c}{P}=\\frac1\\varepsilon$.', 'El traspaso de costos depende de la curvatura de la demanda: $\\frac12$ en lineal y $\\frac\\varepsilon{\\varepsilon-1}\\gt1$ con elasticidad constante.', 'El costo social es el peso muerto ($\\approx\\frac12\\varepsilon L^2PQ$) más las rentas gastadas en obtener la posición (rent-seeking) y la ineficiencia X.', 'Remedios: abrir la entrada, precio máximo (óptimo en $\\bar p=c$ pero sin renta), tarifas en dos partes o Ramsey en monopolio natural.']);
  add(D.notacion, 'monopolio', [['$P(Q)$', 'demanda inversa: precio al que se vende $Q$'], ['$IMg$, $CMg$', 'ingreso marginal y costo marginal'], ['$\\varepsilon$', 'elasticidad precio de la demanda'], ['$L$', 'índice de Lerner, $(P-c)/P$'], ['$\\rho$', 'traspaso de costos al precio, $dP/dc$'], ['$t$', 'impuesto específico por unidad'], ['PM', 'peso muerto: pérdida de excedente total'], ['$\\bar p$', 'precio máximo regulado']]);
})();
