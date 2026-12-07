// Capítulos nuevos (siguiendo el orden de Carlton y Perloff): monopsonio y firma dominante; depredación, precio límite y estrategias contra rivales.
(function () {
  const D = DASH, R = String.raw, C = D.contextos || (D.contextos = {});
  const PV = 'VI. Estrategias de precios y conductas unilaterales', P1 = 'I. Estructuras de mercado';
  const nota = '<p class="nota">Este capítulo no sale de tus apuntes: está escrito a partir de la teoría estándar de IO (el orden de temas sigue a Carlton y Perloff, <i>Modern Industrial Organization</i>). Las referencias y las citas de normas están escritas de memoria: verifícalas antes de citarlas.</p>';

  // ================= MONOPSONIO Y FIRMA DOMINANTE =================
  C.monopsonio = `
    <h5>Origen y autor</h5>
    <p>El término <i>monopsonio</i> es de Joan Robinson (1933), en <i>The Economics of Imperfect Competition</i>. El modelo de la firma dominante con franja competitiva viene de Forchheimer (1908) y fue formalizado por Stigler (1965); Landes y Posner (1981) derivaron la fórmula del índice de Lerner que usa cuota, elasticidad de la demanda y elasticidad de la oferta de la franja. Salop y Scheffman (1983) lo usaron para mostrar cuándo elevar los costos de los rivales es rentable.</p>
    <h5>Idea central</h5>
    <p>El poder de mercado no es solo vender caro: también es <b>comprar barato</b> (monopsonio) y, en un mercado con una firma grande y muchas pequeñas, depende de cuánto pueden responder las pequeñas (la franja).</p>
    <h5>Qué significa</h5>
    <p>Con monopsonio, la firma contrata menos y paga menos que lo eficiente; el resultado es el espejo del monopolio. Con firma dominante, tener una cuota alta no basta: si la franja responde mucho al precio, el poder es pequeño.</p>
    <h5>Supuestos y límites</h5>
    <p>Los modelos son estáticos y suponen que la franja toma precios y que la dominante conoce su demanda residual. No explican por qué una firma llegó a ser dominante ni modelan la entrada, que es lo que realmente limita el poder en el largo plazo.</p>
    <h5>Para leer más</h5><p>Robinson (1933); Stigler (1965); Landes y Posner (1981); Salop y Scheffman (1983); Carlton y Perloff (2015), cap. 4 (de memoria).</p>${nota}`;

  D.addCap({
    id: 'monopsonio', parte: P1, orden: -3, titulo: 'Monopsonio y firma dominante', ctx: 'monopsonio',
    fams: ['monopsonio', 'dominante'],
    sims: [{ nombre: 'Monopsonio y salario mínimo', modulo: 'sim_monopsonio' }, { nombre: 'Firma dominante', modulo: 'sim_dominante' }],
    contenido: R`
<h3>1.1 Dos formas de poder que el monopolio no cubre</h3>
<p>El capítulo anterior trató al <b>vendedor</b> con poder de mercado. Aquí hay dos extensiones: (i) un <b>comprador</b> con poder (monopsonio), y (ii) un mercado con <b>una firma grande y una franja de firmas pequeñas</b> que toman precios (firma dominante). Ambas aparecen en casos reales: empleadores únicos en un pueblo, supermercados frente a proveedores, o una empresa con cuota alta rodeada de competidores pequeños.</p>

<h3>1.2 Monopsonio: el comprador con poder</h3>
<p>Un monopsonista enfrenta una <b>oferta con pendiente positiva</b>: para contratar más debe subir el precio (el salario) a todos. Sea la oferta de trabajo $w(L)=\alpha+\beta L$ y el valor del producto marginal (VPM) $A-cL$, la demanda de trabajo en competencia. El <b>gasto total</b> es $wL$ y el <b>gasto marginal</b> es</p>
$$ME(L)=\frac{d(wL)}{dL}=w+L\,w'(L)=\alpha+2\beta L>w(L)$$
<p>porque contratar a un trabajador adicional obliga a subir el salario a todos los ya contratados. El monopsonista contrata hasta que el VPM iguala al gasto marginal:</p>
$$A-cL_m=\alpha+2\beta L_m\ \Rightarrow\ L_m=\frac{A-\alpha}{c+2\beta},\qquad w_m=\alpha+\beta L_m$$
<p>En competencia, el VPM iguala al salario: $L_c=\frac{A-\alpha}{c+\beta}>L_m$ y $w_c=\alpha+\beta L_c>w_m$. El monopsonio contrata <b>menos</b> y paga <b>menos</b>.</p>
<div class="res"><b>Regla del mark-down.</b> Como $VPM=ME=w+Lw'$, se tiene $\dfrac{VPM-w}{w}=\dfrac{1}{\varepsilon_S}$, donde $\varepsilon_S=\frac{dL}{dw}\frac{w}{L}$ es la elasticidad de la oferta. Es el espejo de la regla de Lerner: cuanto más inelástica la oferta, mayor el recorte al salario.</div>

<h3>1.3 Pérdida de eficiencia y salario mínimo</h3>
<p>La pérdida de bienestar es el triángulo entre el VPM y la oferta, entre $L_m$ y $L_c$: $DWL=\tfrac12\beta L_m\,(L_c-L_m)$. Las rentas se transfieren del trabajador a la firma.</p>
<p>Un resultado contraintuitivo: un <b>salario mínimo</b> $\bar w$ entre $w_m$ y $w_c$ <i>aumenta</i> el empleo. El monopsonista enfrenta un salario fijo, deja de tener un gasto marginal creciente hasta $L(\bar w)=(\bar w-\alpha)/\beta$, y contrata más. Si $\bar w>w_c$, el empleo cae porque ahora domina la demanda. El efecto depende de dónde esté el mínimo relativo al salario competitivo.</p>

<h3>1.4 Monopsonio en competencia y poder de compra</h3>
<ul>
<li><b>Poder de compra de un retailer</b> frente a proveedores: si el retailer es grande, puede presionar los precios bajo el competitivo. Puede ser eficiente si el ahorro se traslada a precios finales (poder compensatorio, Galbraith) o dañino si reduce la oferta de los proveedores en el largo plazo.</li>
<li><b>Mercados laborales:</b> pocos empleadores o costos de cambiar de trabajo dan poder de monopsonio (modelos modernos de monopsonio dinámico).</li>
<li><b>Fusiones:</b> la autoridad analiza también el efecto sobre los proveedores o trabajadores, no solo sobre los consumidores.</li>
<li><b>Monopolio bilateral:</b> si un monopolio vende a un monopsonio, el precio queda indeterminado entre ambos y se resuelve por negociación (ver capítulo de relaciones verticales).</li>
</ul>

<h3>1.5 Firma dominante con franja competitiva</h3>
<p>Un mercado tiene una firma grande con costo marginal $c$ y una franja de firmas pequeñas que toman precio. La demanda es $D(p)=a-bp$ y la oferta de la franja es $S(p)=sp$ (costo marginal $p/s$ para el conjunto). La dominante sabe que el mercado le deja la <b>demanda residual</b></p>
$$R(p)=D(p)-S(p)=a-(b+s)p$$
<p>y fija el precio que maximiza $(p-c)R(p)$. La condición de primer orden da</p>
$$p^*=\frac{a+(b+s)c}{2(b+s)},\qquad q_d=R(p^*)=\frac{a-(b+s)c}{2},\qquad q_f=s\,p^*$$
<p>Casos límite: sin franja ($s=0$), $p^*$ es el precio de monopolio $\frac{a+bc}{2b}$. Cuando $s\to\infty$ la franja es infinitamente elástica y $p^*\to c$ (competencia): el poder de mercado desaparece. Es decir, <b>una cuota alta no implica poder de mercado si la franja responde</b>.</p>

<h3>1.6 El índice de Lerner de la firma dominante</h3>
<p>Sea $s_d=q_d/Q$ la cuota de la dominante. La elasticidad de su demanda residual, derivando $R=D-S$, es</p>
$$|\varepsilon_R|=\frac{\varepsilon_D\,Q+\varepsilon_S\,q_f}{q_d}=\frac{\varepsilon_D+\varepsilon_S(1-s_d)}{s_d}$$
<p>y la regla de monopolio sobre la demanda residual ($L=1/|\varepsilon_R|$) entrega</p>
<div class="res">$$L=\frac{p-c}{p}=\frac{s_d}{\varepsilon_D+\varepsilon_S(1-s_d)}$$</div>
<p>(Landes y Posner, 1981). El poder de mercado crece con la <b>cuota</b> y decrece con la <b>elasticidad de la demanda</b> y con la <b>elasticidad de oferta de la franja</b>. Esta fórmula justifica que el análisis de dominancia no se base solo en cuotas, sino también en la facilidad de expansión de los rivales y en las barreras a la entrada.</p>

<h3>1.7 Entrada libre e inmediata</h3>
<p>Si además entran nuevas firmas sin costo ni demora, la franja es perfectamente elástica a su costo y la dominante no puede cobrar más que ese precio: $p^*\to p_{lim}$. En la práctica, la entrada tiene costos fijos y demoras, que es lo que da a la dominante un margen. Por eso la política de competencia examina las <b>barreras a la entrada</b>, y no solo las cuotas.</p>

<h3>1.8 Cuándo tiene sentido y limitaciones</h3>
<table class="cmp"><thead><tr><th>Modelo</th><th>Cuándo tiene sentido</th><th>Limitaciones</th></tr></thead><tbody>
<tr><td>Monopsonio</td><td>Un solo empleador o comprador grande; oferta con pendiente positiva</td><td>Supone una sola firma compradora; los mercados reales tienen algo de competencia entre compradores</td></tr>
<tr><td>Firma dominante</td><td>Una firma grande y una franja de pequeñas que toman precio</td><td>Estático; la franja pasiva; no explica la dominancia ni la entrada</td></tr></tbody></table>`
  });

  // ================= DEPREDACIÓN, PRECIO LÍMITE Y ESTRATEGIAS =================
  C.estrategia = `
    <h5>Origen y autor</h5>
    <p>Bain (1956) y Modigliani (1958) formalizaron el precio límite; Sylos Labini (1962) aportó el postulado de que el incumbente mantiene su producción tras la entrada. McGee (1958) criticó la depredación (el caso Standard Oil) y Areeda y Turner (1975) propusieron el test de precio versus costo. Dixit (1980) mostró que la amenaza es creíble solo con compromiso (capacidad). Kreps y Wilson (1982) y Milgrom y Roberts (1982) la racionalizaron con información asimétrica. Salop y Scheffman (1983) formalizaron el aumento de costos de los rivales.</p>
    <h5>Idea central</h5>
    <p>Una firma con poder puede actuar hoy para cambiar lo que los rivales hacen mañana (salir, no entrar, ser más débiles). Estas acciones solo valen la pena si el beneficio futuro supera su costo y la amenaza es creíble.</p>
    <h5>Qué significa</h5>
    <p>La depredación y el precio límite explican cuándo bajar precios es estrategia y cuándo es competencia legítima. Elevar costos a los rivales muestra que dañar al rival no exige bajar precios.</p>
    <h5>Supuestos y límites</h5>
    <p>La mayoría de los modelos son de pocas firmas y poca dinámica; las pruebas legales (precio versus costo, recuperación de pérdidas) son criterios prácticos, no una teoría completa. Distinguir competencia agresiva de depredación es difícil: ambas parten con precios bajos.</p>
    <h5>Para leer más</h5><p>McGee (1958); Bain (1956); Areeda y Turner (1975); Dixit (1980); Kreps y Wilson (1982); Milgrom y Roberts (1982); Salop y Scheffman (1983); Carlton y Perloff (2015), cap. 11 (de memoria).</p>${nota}`;

  D.addCap({
    id: 'estrategia', parte: PV, orden: -1.5, titulo: 'Depredación, precio límite y costos de los rivales', ctx: 'estrategia',
    fams: ['estrategia'],
    sims: [{ nombre: 'Precio límite', modulo: 'sim_limite' }, { nombre: 'Elevar costos (firma dominante)', modulo: 'sim_dominante' }],
    contenido: R`
<h3>2.1 Comportamiento estratégico</h3>
<p>Una acción es <b>estratégica</b> si busca cambiar la conducta futura de los rivales (que salgan, no entren, compitan menos). Se distinguen las acciones <b>no cooperativas</b> (dañan al rival: depredación, precio límite, elevar sus costos) y las <b>cooperativas</b> (facilitan la colusión: intercambio de información, cláusulas de cliente más favorecido). Este capítulo trata las primeras y resume las segundas.</p>

<h3>2.2 Depredación</h3>
<p>La <b>depredación</b> es fijar precios por debajo de un nivel de costo para sacar del mercado (o disciplinar) a un rival, con el fin de subir luego los precios y recuperar las pérdidas (<i>recoupment</i>).</p>
<p><b>La crítica de McGee.</b> Parece irracional: el depredador pierde más que la presa (vende más a pérdida), y puede comprar a la rival (o fusionarse) en lugar de pelear. Ejemplo: si el monopolio rinde $\pi_M$ y el duopolio $\pi_D$ a cada firma, fusionarse paga $\pi_M-2\pi_D>0$ sin sufrir pérdidas durante la guerra.</p>
<p><b>Respuestas de la teoría.</b></p>
<ul>
<li><b>Bolsillo largo:</b> si los mercados de capital son imperfectos, la presa no puede financiar las pérdidas y el depredador sí.</li>
<li><b>Reputación</b> (Kreps y Wilson; Milgrom y Roberts): depredar en un mercado disuade la entrada en otros; matar a un rival genera una reputación valiosa.</li>
<li><b>Señales:</b> con información asimétrica, un precio muy bajo señala costos bajos y hace creer a la presa que no puede ganar.</li>
<li><b>Barreras a la fusión:</b> la autoridad puede impedir comprar a la rival; entonces la depredación es la alternativa.</li>
</ul>
<p><b>Condición de rentabilidad.</b> Con pérdidas $L$ por período durante $k$ períodos y una ganancia $\pi_M-\pi_D$ por período al recuperar, la depredación es rentable si $\sum_{t}\delta^t(\pi_M-\pi_D)>\sum_t\delta^tL$; sin descuento, si el horizonte de recuperación $T$ cumple $T>kL/(\pi_M-\pi_D)$. Pero la amenaza de re-entrada reduce la recuperación.</p>

<h3>2.3 Pruebas legales: precio frente a costo</h3>
<ul>
<li><b>Areeda–Turner (1975):</b> un precio bajo el costo marginal (aproximado por el costo variable medio, $AVC$) es predatorio; sobre el costo total medio no lo es; entre ambos, se presume lícito. Es simple, pero ignora la intención y el efecto.</li>
<li><b>Recuperación de pérdidas:</b> además del precio bajo costo, se exige que el depredador pueda recuperar las pérdidas (poder de mercado posterior). Es criterio de la jurisprudencia de EE.UU. (<i>Brooke Group</i>).</li>
<li><b>Chile:</b> los precios predatorios o ventas bajo costo se sancionan como ilícito del DL 211 (artículo 3, letra c) si buscan alcanzar, mantener o incrementar una posición dominante. Verifica el texto vigente antes de citarlo.</li>
</ul>
<p>El riesgo de error es doble: castigar una baja de precios legítima (desincentiva competir) o dejar pasar una depredación genuina.</p>

<h3>2.4 Precio límite y entrada</h3>
<p>El <b>precio límite</b> es un precio (o producción) tan bajo que el entrante potencial no encuentra rentable entrar. El modelo de Bain–Sylos Labini: el entrante cree que el incumbente mantendrá su producción $q_I$ después de la entrada (el <i>postulado de Sylos</i>).</p>
<p>Sea $P=a-Q$, costo marginal $c$ para ambos y un costo fijo $F$ para entrar. Dado $q_I$, el entrante elige $q_E=\frac{a-c-q_I}{2}$ y obtiene</p>
$$\pi_E=\frac{(a-c-q_I)^2}{4}-F$$
<p>El entrante no entra si $\pi_E\le0$, esto es, si el incumbente produce al menos</p>
<div class="res">$$q_L=a-c-2\sqrt F$$</div>
<p>Hay tres casos, comparando con la producción de monopolio $q_M=\frac{a-c}{2}$:</p>
<ul>
<li>Si $q_L\le q_M$: la entrada está <b>bloqueada</b> (el monopolista disuade sin distorsionar nada).</li>
<li>Si $q_L>q_M$: el incumbente puede <b>disuadir</b> produciendo $q_L$ (ganando $\pi_L=(a-c-q_L)\,q_L$) o <b>acomodar</b> la entrada (ganando, como líder de Stackelberg, $\pi_S=\frac{(a-c)^2}{8}$). Disuade si $\pi_L>\pi_S$.</li>
<li>Con $F$ pequeño, $q_L$ es muy alto y conviene acomodar.</li>
</ul>
<p><b>Credibilidad.</b> El postulado de Sylos no es creíble: después de que el entrante entra, la mejor respuesta del incumbente es producir menos que $q_L$ (reacción de Cournot). Solo es creíble si el incumbente se <b>compromete antes</b> (por ejemplo con capacidad instalada, Dixit 1980), con un costo hundido que hace costoso reducir la producción. Ver el capítulo de capacidades.</p>
<p><b>Señalización.</b> Con información privada sobre costos, un precio bajo antes de la entrada puede señalar costos bajos, sin necesidad de compromiso (Milgrom y Roberts, 1982). Si el entrante imita, el precio límite ya no distorsiona: es un equilibrio separador.</p>
<p><b>Inversión en reducir costos.</b> Otra forma de disuadir es invertir hoy para bajar el costo mañana (aprendizaje, capacidad), de modo que el entrante enfrente un rival más duro.</p>

<h3>2.5 Elevar los costos de los rivales</h3>
<p>Salop y Scheffman (1983): una firma dominante puede dañar a los rivales sin bajar precios, <b>aumentando el costo de ellos</b> (contratos exclusivos con proveedores clave, lobby para regulaciones que pesan más sobre los pequeños, compras de insumos escasos, estándares). Con la firma dominante y su franja del capítulo anterior, sea $S(p)=s\,(p-t)$ (la franja sufre un alza $t$ de costo marginal) y que la dominante sufre un alza $d$ en el propio. La demanda residual es $R=a+st-(b+s)p$ y</p>
$$p^*=\frac{a+st+(b+s)(c+d)}{2(b+s)},\qquad \pi_d=\frac{[a+st-(b+s)(c+d)]^2}{4(b+s)}$$
<p>El beneficio de la dominante sube si $[a+st-(b+s)(c+d)]^2>[a-(b+s)c]^2$, es decir, cuando</p>
<div class="res">$$s\,t>(b+s)\,d$$</div>
<p>Es decir, elevar el costo de la franja en $t$ es rentable si el daño relativo (ponderado por la respuesta de la franja $s$) supera el costo propio $d$. Daña también a los consumidores: el precio sube. Es "daño sin precios bajos": no pasa ninguna prueba de precio frente a costo.</p>

<h3>2.6 Prácticas que facilitan la colusión</h3>
<p>Son prácticas legales por sí mismas pero que, por su efecto, ayudan a sostener un acuerdo tácito (capítulo de colusión): <b>intercambio de información</b> (precios, producción, costos), <b>cláusulas de cliente más favorecido</b> (si bajo el precio a uno debo bajarlo a todos, se reduce el incentivo a desviarse), <b>cláusulas de igualar la competencia</b> y <b>liderazgo de precios</b>. El análisis es de <i>efecto</i>: se pregunta si, en el contexto del mercado, facilitan la coordinación.</p>

<h3>2.7 Limitaciones y cómo analizar un caso</h3>
<ol>
<li>¿Hay precio bajo un nivel de costo pertinente? (AVC, costo marginal).</li>
<li>¿Hay poder de mercado y barreras que permitan recuperar las pérdidas?</li>
<li>¿Hay una justificación competitiva (promoción, liquidación, aprendizaje)?</li>
<li>¿Existen alternativas menos dañinas (fusión, contratos)?</li>
<li>¿El efecto sobre los consumidores en el horizonte relevante es negativo?</li>
</ol>
<p>Los modelos son ilustrativos: ninguno prueba que una conducta real sea depredadora, pero ordenan la evidencia que hay que buscar.</p>`
  });

  // orden de la Parte I y numeración
  const o1 = { cperfecta: -5, monopolio: -4, monopsonio: -3, oligopolio: -2, diferenciacion: -1 };
  Object.keys(o1).forEach(id => { const c = D.caps.find(x => x.id === id); if (c) c.orden = o1[id]; });
})();
