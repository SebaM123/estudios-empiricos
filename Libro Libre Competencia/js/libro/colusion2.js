// Capítulo nuevo: colusión avanzada (demanda, información, monitoreo, evidencia, algoritmos, detección y daños). Va después del de colusión.
(function () {
  const D = DASH, R = String.raw, PIII = 'IV. Colusión';
  const base = D.caps.find(c => c.id === 'colusion');
  const parte = base ? base.parte : PIII;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Capítulo nuevo basado en tus apuntes de Montero (ApunteFalla: Rotemberg–Saloner, Green–Porter, Maskin–Tirole, Athey–Bagwell, Harrington–Skrzypacz, Calvano, Assad, Wang) y en teoría estándar (Abreu, Becker, Harrington). Los números de los ejemplos son ilustrativos; verifica las citas antes de usarlas en un trabajo formal.</p>';

  C.colusion2 = `
    <h5>Origen y autor</h5>
    <p>Rotemberg y Saloner (<i>AER</i>, 1986) estudiaron cómo la demanda fluctuante afecta la colusión; Green y Porter (<i>Econometrica</i>, 1984), cómo el monitoreo imperfecto produce guerras de precios dentro de un cartel. Porter (1983) y Ellison (1994) contrastaron estas teorías con el cartel ferroviario de Estados Unidos (Joint Executive Committee). Maskin y Tirole (<i>Econometrica</i>, 1988) mostraron ciclos de precios de Edgeworth. Athey y Bagwell (2001, 2004, 2008) estudian colusión con información privada de costos; Harrington y Skrzypacz (2007, 2011), cómo se organizan los carteles con monitoreo imperfecto. Para algoritmos, Calvano, Calzolari, Denicolò y Pastorello (<i>AER</i>, 2020) y Assad et al. (2024).</p>
    <h5>Idea central</h5>
    <p>La colusión real no es un juego repetido perfecto. Las firmas no ven los precios de las demás, la demanda fluctúa, los costos son privados y las autoridades persiguen el cartel. Cada obstáculo cambia <i>cuándo</i> se sostiene la colusión, <i>cómo luce</i> y <i>cómo se detecta</i>.</p>
    <h5>Qué significa</h5>
    <p>Permite interpretar la evidencia: guerras de precios, rotación de cuotas, precios rígidos o paralelos, y pensar qué políticas (delación, transparencia, multas) debilitan o fortalecen un acuerdo.</p>${nota}`;

  D.addCap({
    id: 'colusion2', parte, orden: 1, titulo: 'Colusión avanzada: demanda, información, evidencia y detección', ctx: 'colusion2',
    fams: ['colusion2'],
    sims: [{ nombre: 'Colusión: paciencia, número de firmas y rezago de detección', modulo: 'sim_colusion' }],
    contenido: R`
<h3>CO.1 Qué no explica el modelo básico</h3>
<p>El modelo del capítulo {{cap:colusion}} dice que la colusión se sostiene si $\delta\ge\delta^*=\frac{\pi^D-\pi^C}{\pi^D-\pi^N}$. Es un buen punto de partida, pero supone demanda constante, información perfecta sobre lo que hace cada firma, castigos creíbles e instantáneos y firmas idénticas. Este capítulo relaja esos supuestos, uno por uno, y pregunta: <b>¿cuándo es más difícil coludir?</b> <b>¿cómo luce un cartel?</b> <b>¿cómo se detecta?</b></p>

<h3>CO.2 Cuánto tarda el castigo: el rezago de detección</h3>
<p>Si una desviación se detecta con rezago de $L$ períodos, el desviador goza $\pi^D$ durante $L$ períodos antes de ser castigado. Con Bertrand homogéneo, $n$ firmas que se reparten un beneficio de monopolio normalizado a 1, $\pi^C=1/n$, $\pi^D\approx1$ y $\pi^N=0$, la condición de no desviación es</p>
$$\frac1n\ \ge\ 1-\delta^L\quad\Longleftrightarrow\quad\delta\ \ge\ \Big(1-\frac1n\Big)^{1/L}$$
<p>Con $n=3$: $L=1$ da $\delta^*=0{,}67$, $L=3$ da $0{,}87$ y $L=6$ da $0{,}94$. <b>Un rezago largo hace casi imposible coludir con firmas impacientes.</b> Por eso los carteles invierten en monitoreo (CO.6) y por eso la transparencia de precios en tiempo real, pensada para informar al consumidor, puede facilitar la colusión (acortando $L$).</p>

<h3>CO.3 Demanda fluctuante: Rotemberg y Saloner (1986)</h3>
<p>Dos firmas compiten en precios en forma repetida. En cada período la demanda es baja (beneficio de monopolio $\Pi_1$) o alta ($\Pi_2\gt\Pi_1$), con probabilidad $\tfrac12$ cada una y observable. Cada firma obtiene la mitad del beneficio colusivo. Sea $W=\frac\delta{1-\delta}\cdot\frac{\Pi_1+\Pi_2}4$ el valor esperado por firma de seguir en el cartel desde mañana. Desviarse en el estado $s$ da $\Pi_s$ hoy en lugar de $\Pi_s/2$: gana $\Pi_s/2$ y pierde $W$. La condición $\Pi_s/2\le W$ es más exigente en el <b>estado alto</b>:</p>
$$\delta\ \ge\ \delta^*=\frac{2\Pi_2}{3\Pi_2+\Pi_1}$$
<p><b>Ejemplo:</b> $\Pi_1=40$, $\Pi_2=100$ dan $\delta^*=\frac{200}{340}=0{,}59$. Si $\delta=0{,}5$, el precio de monopolio no se sostiene en el estado alto. El cartel debe <b>bajar el precio en el boom</b> hasta que el beneficio conjunto sea $x$ tal que $x/2\le\frac\delta{1-\delta}\cdot\frac{\Pi_1+x}4$, es decir $x\le\frac{\delta\,\Pi_1}{2-3\delta}=\frac{0{,}5\cdot40}{0{,}5}=40$. En lugar de 100, el cartel obtiene 40 en el estado alto.</p>
<div class="res"><b>Predicción (Rotemberg–Saloner).</b> Los márgenes de un cartel son <b>contracíclicos</b>: la colusión es más difícil en los booms, porque la tentación de desviarse es mayor. Con información completa no hay guerras de precios en equilibrio: el precio simplemente es más bajo en la expansión.</div>

<h3>CO.4 Información imperfecta: Green y Porter (1984)</h3>
<p>Ahora las firmas <b>no observan</b> el precio del rival; solo ven sus propias ventas, que pueden caer por un shock de demanda (probabilidad $\alpha$ de demanda cero) o por una desviación del rival. Para disuadir, el cartel castiga cada vez que las ventas son bajas: una <b>guerra de precios</b> (Bertrand) de $T$ períodos, y luego vuelve a colusión. Con $V^C$ el valor de estar en colusión y $V^B=\delta^TV^C$ el valor del castigo:</p>
$$V^C=\frac{(1-\alpha)\,\Pi^m/2}{1-(1-\alpha)\delta-\alpha\,\delta^{T+1}}$$
<p>La condición de no desviación, $\delta(V^C-V^B)\ge\Pi^m/2$, equivale a</p>
$$1\le2(1-\alpha)\delta+(2\alpha-1)\delta^{T+1}$$
<ul>
<li><b>Necesariamente $\alpha\lt\frac12$:</b> si una demanda baja es muy frecuente, el castigo se activa tan seguido que no hay valor en cooperar.</li>
<li>El cartel escoge el <b>castigo más corto</b> que disuade: uno más largo reduce el valor de cooperar. <b>Ejemplo:</b> $\alpha=0{,}2$ y $\delta=0{,}9$: con $T=1$ el lado derecho es $0{,}95\lt1$ (no basta); con $T=2$ es $1{,}003\ge1$. Mínimo $T=2$. El valor de colusión baja a $2{,}98\,\Pi^m$ (con monitoreo perfecto sería $5\,\Pi^m$): el ruido le cuesta al cartel cerca del 40 %.</li>
<li><b>Predicción:</b> hay guerras de precios <b>en equilibrio</b>, más probables en <b>recesiones</b>, sin que nadie se haya desviado.</li>
</ul>
<table class="cmp"><thead><tr><th></th><th>Rotemberg–Saloner (1986)</th><th>Green–Porter (1984)</th></tr></thead><tbody>
<tr><td>Información</td><td>Completa; demanda observable</td><td>Imperfecta: no se observa el precio del rival</td></tr>
<tr><td>Cuándo es más difícil coludir</td><td>En <b>booms</b> (más tentación)</td><td>En <b>recesiones</b> (señales confunden)</td></tr>
<tr><td>Guerras de precios</td><td>No hay</td><td>Sí, en equilibrio</td></tr>
<tr><td>Evidencia</td><td>Márgenes contracíclicos</td><td>Rupturas del cartel tras demandas bajas</td></tr></tbody></table>
<p>Porter (1983) y Ellison (1994) usan el cartel ferroviario de Estados Unidos (según tus apuntes) y encuentran que la inestabilidad de la demanda puede romper la colusión sin desviaciones deliberadas. Por eso <b>una guerra de precios no prueba que no haya cartel</b>.</p>

<h3>CO.5 Ciclos de Edgeworth (Maskin y Tirole, 1988)</h3>
<p>Cuando los precios se ajustan en forma discreta y secuencial, el equilibrio markoviano puede ser un <b>ciclo</b>: las firmas recortan precios de a poco (guerra de precios) hasta que alguien <b>restaura</b> el precio de golpe y los demás lo siguen. Es observable en gasolineras. El que lidera la restauración asume un costo (vende menos hasta que lo sigan), así que el <b>compromiso de precios</b> (por ejemplo, fijarlos por 24 horas, como en <i>Fuelwatch</i>, Perth) alarga la fase baja y reparte el liderazgo entre más firmas (Wang, 2009). No es colusión por sí mismo, pero se confunde con ella.</p>

<h3>CO.6 Cómo operan los carteles</h3>
<p>Los carteles resuelven el problema del monitoreo con instituciones, no con confianza. Según tus apuntes (Harrington y Skrzypacz, 2007 y 2011):</p>
<ul>
<li><b>Cuotas en lugar de precios.</b> Si los precios son bilaterales y secretos, se monitorean <b>volúmenes</b>: cada firma reporta sus ventas (ácido cítrico, aminoácidos).</li>
<li><b>Reportes y auditoría.</b> En el cartel de aminoácidos (Ajinomoto, Sewon, ADM) se elaboraban mensualmente <i>scorecards</i> con las ventas de cada firma, consolidadas en planillas y repartidas en reuniones trimestrales. Una firma independiente puede auditar las cifras.</li>
<li><b>Castigos automáticos y asimétricos.</b> Con monitoreo imperfecto los castigos simétricos fallan (nadie sabe quién se desvió). Se usan sistemas de <b>recompra</b> (quien excede su cuota compra producto a quienes quedaron bajo la suya) o <b>transferencias por unidad</b> (cartel de lisina: por cada unidad vendida se paga una transferencia $z$ repartida entre las demás, lo que encarece vender de más).</li>
<li><b>Reuniones y comunicación</b> para repartir cuotas, intercambiar información y resolver disputas.</li>
</ul>
<p><b>Con información privada de costos</b> (Athey y Bagwell, 2001, 2004, 2008): la colusión óptima usa <b>favores de cuota</b>: hoy te cedo más mercado, mañana me toca a mí. No hay pagos colaterales (dejarían evidencia). La comunicación facilita (permite mejores repartos) y dificulta (revelar costos aumenta el incentivo individual a desviarse). El cartel enfrenta un dilema entre <b>eficiencia asignativa</b> (producir quien tiene menor costo) y <b>sostenibilidad</b>. <b>Huella observable:</b> rotación de cuotas o de liderazgo en precios.</p>

<h3>CO.7 Colusión explícita y tácita: qué se puede perseguir</h3>
<ul>
<li><b>Explícita:</b> hay un acuerdo (comunicaciones, reuniones, repartos). Se prueba con evidencia directa (documentos, testimonios de delatores).</li>
<li><b>Tácita (paralelismo consciente):</b> las firmas se coordinan sin comunicarse. En la mayoría de las jurisdicciones <b>no es ilegal por sí sola</b>: el paralelismo de precios es consistente con competencia (reaccionar a un costo común). Se necesitan <b>factores adicionales</b> (<i>plus factors</i>): comunicaciones previas, conducta contraria al interés propio sin el acuerdo (por ejemplo, subir precios con exceso de capacidad), intercambio de información sensible.</li>
<li><b>Prácticas facilitadoras:</b> intercambio de información de precios futuros, señales públicas de precios, cláusulas de igualación de precios con clientes y subcontratación entre rivales. Pueden sancionarse como acuerdos o como abuso aun sin cartel formal.</li>
<li><b>Estructura del DL 211 (Chile):</b> sanciona acuerdos entre competidores; la delación compensada y las multas están en el capítulo {{cap:chile}}.</li>
</ul>

<h3>CO.8 Algoritmos y colusión</h3>
<p>Calvano et al. (2020) muestran que algoritmos de aprendizaje por refuerzo, sin comunicación ni instrucciones, aprenden a fijar precios supracompetitivos y a castigar desvíos. Assad et al. (2024), con gasolineras alemanas: el margen sube hasta 38 % en duopolios donde ambas estaciones adoptan algoritmos, y recién un año después. Amazon y <i>Project Nessie</i> (FTC): un algoritmo subía precios cuando predecía que los rivales seguirían. <b>Lecciones:</b> la transparencia y la velocidad de reacción son factores facilitadores; el derecho prohíbe <i>acuerdos</i>, pero la colusión algorítmica tácita es una zona gris; se discute auditar algoritmos y regular su diseño (por ejemplo, el mecanismo de <i>Buy Box</i>).</p>

<h3>CO.9 Detección: filtros y evidencia</h3>
<table class="cmp"><thead><tr><th>Tipo de filtro</th><th>Qué mira</th><th>Señal de alerta</th><th>Falsos positivos</th></tr></thead><tbody>
<tr><td><b>Estructural</b></td><td>Concentración, barreras, homogeneidad, transparencia, asociaciones gremiales</td><td>Pocas firmas simétricas con producto homogéneo</td><td>Muchos mercados lo cumplen sin cartel</td></tr>
<tr><td><b>Conductual (precios)</b></td><td>Paralelismo, rigidez, alza coordinada tras un shock, baja de la varianza de precios, asimetría de traspaso</td><td>Precios que "suben como cohete y bajan como pluma"</td><td>Costos comunes, costos de menú</td></tr>
<tr><td><b>Licitaciones</b></td><td>Patrones de ofertas, rotación de ganadores, ofertas de cortesía, precios que caen cuando entra un tercero</td><td>Distribución de ofertas inusual</td><td>Capacidades distintas</td></tr>
<tr><td><b>Datos de comunicación</b></td><td>Reuniones, llamadas, documentos</td><td>Pruebas directas</td><td>Contactos legítimos (asociaciones)</td></tr></tbody></table>
<p>Los filtros <b>no prueban</b> colusión: seleccionan casos a investigar. Un diseño más sólido compara el comportamiento con un contrafactual (modelo de oferta con conducta competitiva frente a colusiva; capítulo {{cap:aplicaciones}}).</p>

<h3>CO.10 Delación compensada como juego</h3>
<p>Suponga dos firmas en un cartel. Si ninguna confiesa, cada una paga en valor esperado $\rho F=0{,}2\cdot100=20$. Si una confiesa (la delatora no paga y entrega pruebas), la otra paga la multa completa $F=100$. Si ambas confiesan, se reparten la reducción y pagan 50 cada una.</p>
<table class="cmp"><thead><tr><th>Firma 1 \ Firma 2</th><th>Callar</th><th>Confesar</th></tr></thead><tbody>
<tr><td><b>Callar</b></td><td>$-20$ ; $-20$</td><td>$-100$ ; $0$</td></tr>
<tr><td><b>Confesar</b></td><td>$0$ ; $-100$</td><td>$-50$ ; $-50$</td></tr></tbody></table>
<p><b>Confesar es estrategia dominante</b> (0 frente a $-20$ si el otro calla; $-50$ frente a $-100$ si el otro confiesa): es un <b>dilema del prisionero entre los miembros del cartel</b>. Por eso la delación desestabiliza el acuerdo: aumenta la probabilidad de detección y rompe la confianza. Diseño: el beneficio debe ser mayor para el <b>primero</b> (carrera por delatar), excluir al líder o instigador y mantener multas altas (si la multa es baja, no conviene delatar).</p>

<h3>CO.11 Sobreprecio, daños y multas</h3>
<p>El <b>sobreprecio</b> es la diferencia entre el precio con cartel y el precio contrafactual. Se estima con (i) comparación <i>antes–durante–después</i> del cartel, (ii) comparación con mercados no afectados (<i>yardstick</i>) o (iii) modelos estructurales. <b>Ejemplo:</b> precio con cartel $130$ y sin cartel $100$: sobreprecio $=\frac{30}{100}=30\,\%$ (o $23\,\%$ del precio cartelizado). Con una cantidad de $1\,000$ por período, el daño directo es $30\cdot1\,000=30\,000$.</p>
<p><b>Multa óptima</b> (Becker): $\rho F\ge G$, es decir $F\ge G/\rho$. Con $G=30\,000$ y $\rho=0{,}2$, $F\ge150\,000$: una multa de cinco veces el sobreprecio acumulado. Las multas reales se fijan sobre las ventas afectadas porque la ganancia es difícil de medir. Hay también <b>daños privados</b> (compradores directos e indirectos, con <i>pass-through</i>) y sanciones a personas naturales.</p>

<h3>CO.12 Checklist y una frase</h3>
<ol>
<li>¿Qué hace sostenible el acuerdo: paciencia, pocas firmas, monitoreo rápido, castigo creíble?</li>
<li>¿Cómo observan las firmas lo que hacen las demás? ¿Con qué rezago?</li>
<li>¿Qué predice la teoría sobre precios en booms y recesiones (R–S frente a G–P)?</li>
<li>¿Hay evidencia directa o solo paralelismo? ¿Hay <i>plus factors</i>?</li>
<li>¿Qué política debilita el cartel: delación, transparencia (cuidado), multas, estructura?</li>
</ol>
<div class="res"><b>En una frase.</b> Un cartel sobrevive mientras la ganancia de cooperar supere la de desviarse, con un castigo rápido y creíble. La demanda fluctuante, el monitoreo imperfecto y la información privada cambian cuándo y cómo se sostiene, y la delación compensada ataca su fundamento: la confianza entre sus miembros.</div>`
  });

  const add = (o, k, v) => { if (o) o[k] = v; };
  add(D.intros, 'colusion2', {
    q: 'Los <b>modelos avanzados de colusión</b>: demanda fluctuante, monitoreo imperfecto, información privada, cómo operan los carteles reales y cómo se detectan.',
    p: 'El modelo básico no explica guerras de precios, rotación de cuotas ni por qué los carteles invierten en reportes y auditorías. Estos modelos conectan la teoría con la evidencia que ve una autoridad.',
    c: 'Responde: ¿cuándo es más difícil coludir (booms o recesiones)? ¿Por qué hay guerras de precios dentro de un cartel? ¿Qué evidencia prueba colusión? ¿Cómo desestabiliza la delación a un cartel?',
    r: [['colusion', 'el modelo básico (gatillo, $\\delta^*$)'], ['aplicaciones', 'estimación de conducta y cuantificación'], ['estrategia', 'ciclos de precios y depredación'], ['chile', 'delación compensada y sanciones']]
  });
  add(D.resumenes, 'colusion2', ['Un rezago de detección largo eleva el $\\delta^*$ requerido: $\\delta\\ge(1-1/n)^{1/L}$; por eso los carteles monitorean y la transparencia puede facilitar la colusión.', 'Rotemberg–Saloner: la colusión es más difícil en booms (márgenes contracíclicos). Green–Porter: con señales ruidosas hay guerras de precios en equilibrio, más probables en recesiones.', 'Los carteles usan cuotas, reportes, auditoría y castigos automáticos (recompra, transferencias por unidad); con información privada, favores de cuota.', 'Delación: confesar es dominante, un dilema del prisionero entre los miembros. Multa óptima $F\\ge G/\\rho$; el paralelismo solo no prueba colusión.']);
  add(D.notacion, 'colusion2', [['$L$', 'rezago de detección (períodos antes del castigo)'], ['$\\Pi_1,\\Pi_2$', 'beneficio de monopolio con demanda baja y alta'], ['$\\alpha$', 'probabilidad de demanda baja (señal ruidosa)'], ['$T$', 'duración del castigo (guerra de precios)'], ['$V^C,V^B$', 'valor de la fase colusiva y de la fase de castigo'], ['$\\rho$, $F$, $G$', 'probabilidad de detección, multa y ganancia del cartel'], ['Plus factors', 'hechos adicionales al paralelismo que apuntan a coordinación'], ['Scorecard', 'tabla de ventas por firma usada para monitorear el cartel']]);
  if (base && !(base.sims && base.sims.length)) base.sims = [{ nombre: 'Colusión: paciencia, número de firmas y rezago de detección', modulo: 'sim_colusion' }];
  if (base && typeof base.contenido === 'string' && !/colusion2/.test(base.contenido)) base.contenido += '\n<p class="nota">Este capítulo continúa en {{cap:colusion2}}: demanda fluctuante, monitoreo imperfecto, cómo operan los carteles, detección y delación como juego.</p>';
})();
