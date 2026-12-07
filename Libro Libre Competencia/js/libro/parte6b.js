// Parte VI (complemento): mecanismos bajo información privada, cooperación climática, y ampliación del capítulo de transporte.
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Contenido basado en tus apuntes (ApunteFalla, curso de J. P. Montero); verifica autores, fechas y cifras antes de citarlos.</p>';

  C.mecanismos = `
    <h5>Origen y autor</h5>
    <p>Vickrey (1961), Clarke (1971) y Groves (1973) diseñaron los mecanismos que inducen a decir la verdad en estrategias dominantes. Kwerel (1977) y Dasgupta, Hammond y Maskin (1980) los aplicaron a la regulación ambiental con información privada de costos. Montero (<i>AER</i>, 2008), "A Simple Auction Mechanism for the Optimal Allocation of the Commons", propone una subasta simple que implementa el óptimo. Spulber (1988) mostró las rentas de información con presupuesto balanceado. Cicala, Hémous y Olsen (NBER, 2022), según tus apuntes, estudian la selección adversa como instrumento (certificación voluntaria).</p>
    <h5>Idea central</h5>
    <p>Si el regulador no conoce los costos de abatimiento, el instrumento debe inducir a revelarlos: con impuestos las firmas subdeclaran, con cuotas sobredeclaran. Un mecanismo de Groves o la subasta de Montero alinean los incentivos.</p>
    <h5>Qué significa</h5>
    <p>La información privada, los fondos públicos costosos y las ganancias inesperadas son restricciones centrales del diseño de políticas.</p>${nota}`;

  C.clima = `
    <h5>Origen y autor</h5>
    <p>Nordhaus (<i>AER</i>, 2015) propuso "clubes climáticos" con sanciones comerciales a los no miembros; Weitzman (2016) comparó negociar un precio común con negociar cuotas; Barrett y Dannenberg (2017) contrastaron en laboratorio los juegos de cantidades (dilema del prisionero) y de estándares (tipping game); Martimort y Sand-Zantman (2015) y Harstad et al. (2022) estudian mecanismos y precios frente a cantidades en acuerdos repetidos.</p>
    <h5>Idea central</h5>
    <p>La mitigación es un bien público global: cada país internaliza solo una fracción del daño y tiene incentivos a hacer free-riding. Un club, o un estándar con externalidades de red, puede cambiar los incentivos.</p>
    <h5>Qué significa</h5>
    <p>La política climática internacional es un problema de diseño de instituciones: qué se acuerda (precio o cantidad), quién participa y cómo se sanciona la no participación.</p>${nota}`;

  const PVI = 'VII. Regulación y medio ambiente';

  D.addCap({
    id: 'mecanismos', parte: PVI, titulo: 'Mecanismos bajo información privada y fondos públicos', ctx: 'mecanismos',
    fams: ['mecanismos'],
    contenido: R`
<h3>18.1 El problema de información</h3>
<p>Un regulador ambiental necesita conocer los costos de abatimiento de las firmas, que son información privada. Si usa un <b>impuesto</b>, las firmas tienen incentivos a reportar costos marginales demasiado <i>bajos</i> (para reducir el impuesto); si usa una <b>cuota</b>, a reportarlos demasiado <i>altos</i> (para obtener una cuota mayor) (Kwerel, 1977). Se necesitan mecanismos que induzcan a decir la verdad.</p>

<h3>18.2 Mecanismo de Groves (VCG)</h3>
<p>Para un bien público con costo $c$ y valoraciones privadas $x_i$, se construye si $\sum x_i\ge c$. El mecanismo paga a cada agente $t_j(\hat x)=\sum_{i\ne j}\hat x_i-c$ si se construye (y $0$ si no). La utilidad $U_j=x_j+\sum_{i\ne j}\hat x_i-c$ se maximiza reportando la verdad: es una <b>estrategia dominante</b>. Cada agente recibe como pago neto su contribución al excedente total (mecanismo pivotal).</p>
<ul>
<li>Las transferencias <b>no</b> están balanceadas: el planificador incurre en un déficit de $(n-1)(\sum x_i-c)$.</li>
<li>Los esquemas de Groves son esencialmente los únicos con revelación veraz en estrategias dominantes. Si se exige balance presupuestario, el concepto es demasiado exigente (Spulber, 1988).</li>
</ul>

<h3>18.3 Subasta simple para la contaminación (Montero, 2008)</h3>
<p>El regulador minimiza $C(z)+D(z)$, con óptimo $-C'(z)=D'(z)$. Tres etapas: (1) la firma reporta su curva de beneficio marginal $\hat P(z)$; (2) el regulador fija el número de licencias $l$ y el precio $p=\hat P(l)=D'(l)$; (3) devuelve un rebate $\alpha(l)\,p\,l$. La regla $\alpha(l)$ se elige de modo que el pago neto de la firma sea exactamente el daño: $p\,l\,(1-\alpha(l))=D(l)$. Entonces el problema de la firma coincide con el del regulador y reporta la verdad. Con daño cuadrático, $\alpha=1/2$.</p>
<p>Con varias firmas, el mecanismo se extiende conservando la revelación veraz.</p>

<h3>18.4 Ganancias inesperadas (windfall profits)</h3>
<p>Con asignación gratuita de permisos, las generadoras traspasan el costo de oportunidad de los permisos al precio de la electricidad y obtienen rentas sin que cambie el abatimiento (casos citados en tus apuntes: BBC, 2006; The Guardian, 2012). La subasta evita la transferencia.</p>

<h3>18.5 Fondos públicos costosos y transferencias</h3>
<p>Con costo de fondos públicos $\lambda$, las transferencias deben dirigirse primero a las firmas con mayor capacidad de abatimiento (principio de priorización) y hay que inducir autoselección. Según tus apuntes, el problema se complica cuando las firmas pueden <b>relocalizarse</b> a un "paraíso de contaminación": el regulador debe pagar para retener a las que más abaten localmente, con una tarifa en dos partes (transferencia base y precio de la externalidad). En la práctica hay <b>compensaciones</b> y esquemas de transferencias para sostener la participación.</p>

<h3>18.6 Certificación voluntaria como instrumento</h3>
<p>Cicala, Hémous y Olsen (2022), según tus apuntes: si las firmas tienen intensidades de contaminación distintas e información privada, un descuento a quienes se certifican atrae a las más limpias; la certificación es costosa y no conviene que todas se certifiquen. El impuesto óptimo debe gravar la certificación para evitar el desarme (<i>unraveling</i>) excesivo. Es una aplicación de selección adversa como herramienta de política.</p>`
  });

  D.addCap({
    id: 'clima', parte: PVI, titulo: 'Cooperación climática: clubes y bien público global', ctx: 'clima',
    fams: ['clima'],
    sims: [{ nombre: 'Clubes climáticos', modulo: 'sim_clima' }],
    contenido: R`
<h3>19.1 Free-riding en política climática</h3>
<p>La mitigación es un <b>bien público global</b>: los beneficios son no rivales y no excluibles, y los costos son locales. En un juego estático cada país internaliza solo una fracción del daño y abate poco.</p>

<h3>19.2 Nordhaus (2015): clubes climáticos</h3>
<p>Cada país $i$ tiene participación $\theta_i$ en el producto mundial, costo de abatimiento $A_i=\alpha\mu_i^2\theta_iQ_w$ y daño $D_i=\gamma\theta_i\sum_kE_k$ con $E_k=(1-\mu_k)\sigma\theta_kQ_w$. Con $\kappa=\gamma\sigma/(2\alpha)$:</p>
$$\mu_i^{NC}=\kappa\,\theta_i,\ \ \tau_i^{NC}=\gamma\theta_i;\qquad \mu^{FB}=\kappa,\ \ \tau^{FB}=\gamma$$
<p>El abatimiento mundial no cooperativo es $\kappa\sum_i\theta_i^2=\kappa H$: una fracción $H$ (índice de Herfindahl) del cooperativo. Un <b>club</b> $S$ que maximiza el bienestar conjunto elige $\mu_i=\kappa\theta_S$ y el abatimiento mundial pasa a $\kappa[\theta_S^2+\sum_{j\notin S}\theta_j^2]$. Sin sanciones a los no miembros hay free-riding; Nordhaus propone aranceles sobre los que no participan.</p>

<h3>19.3 Precios o cantidades en el acuerdo (Weitzman, 2016)</h3>
<p>Una vez formado un club, con regla de mayoría, negociar un <b>precio único</b> es más simple que negociar una cuota total, que exige reglas de reparto $\hat E_i(E)=a_i+\lambda_iE$ cuya asignación inicial sesga la negociación. El óptimo de Samuelson–Lindahl iguala el precio a la suma de los daños marginales, $P^*=\sum_ib_i$.</p>

<h3>19.4 Cooperación estática (Barrett y Dannenberg, 2017)</h3>
<p>Un juego de <b>cantidades</b> es un dilema del prisionero ($\pi_i(1;k)=b(k+1)-c$, $\pi_i(0;k)=bk$, $bN>c>b$): el único equilibrio es no contribuir. Un juego de <b>estándares</b> es un <i>tipping game</i> ($\pi_i(1;m)=b(m+1)-c-d$, $\pi_i(0;m)=\alpha m$): con un umbral $\tau=\frac{c+d-b}{b-\alpha}$ hay dos equilibrios (todos o nadie adopta). El problema pasa de incentivos a coordinación.</p>

<h3>19.5 Cooperación dinámica</h3>
<ul>
<li><b>Spulber (1988):</b> implementar revelación veraz exige pagar rentas de información; si superan el excedente, no es factible el óptimo con presupuesto balanceado.</li>
<li><b>Martimort y Sand-Zantman (2015):</b> países con eficiencia $\theta_i$ distinta y participación voluntaria: el primer mejor $q^{FB}(\theta)=\theta$ solo es implementable si $\alpha\le\frac{\theta}{2E[\theta]-\theta}$; en caso contrario hay distorsiones (los menos eficientes abaten menos y pagan; los eficientes reciben subsidios). Algunos abaten y otros financian.</li>
<li><b>Harstad et al. (2022):</b> con $N$ países homogéneos y gobiernos sin compromiso que deciden cada período, se compara fijar precios (impuestos y subsidios) o cantidades en juegos repetidos; los precios y las cantidades difieren en la facilidad de prevenir desvíos.</li>
</ul>
<p><b>Colusión contra la regulación ambiental.</b> El caso del cartel de fabricantes de autos en Alemania (citado en tus apuntes y en el examen de 2024) muestra que las firmas pueden coludirse para <i>incumplir</i> una norma ambiental: la coordinación exige que la multa esperada de una firma que no cumple aumente con el cumplimiento del resto (mecanismos regulatorio, tecnológico y reputacional).</p>`
  });

  // Ampliación del capítulo de transporte: ejercicio de congestión y sección de evidencia
  const tr = D.caps.find(c => c.id === 'transporte');
  if (tr) {
    tr.fams = ['smog', 'congestion'];
    tr.contenido += R`
<h3>16.4 Congestión y restricción vehicular</h3>
<p>Con una masa unitaria de conductores y $B'(x)=1-x$, $C'=c$, $T(x_i,x_{-i})=\gamma x_{-i}x_i$: sin intervención $x^{ni}=\frac{1-c}{1+\gamma}$; el óptimo social es $x^{fb}=\frac{1-c}{1+2\gamma}$ y un <b>cargo por congestión</b> $\tau=\gamma x^{fb}$ lo restaura. Cuando no hay precios, la autoridad recurre a una <b>restricción de circulación</b> que raciona proporcionalmente: con una fracción $R$ de días habilitados, $S^r(R)=\frac{R(1-c)^2}{2(1+\gamma R)^2}$ y</p>
$$\frac{\partial S^r}{\partial R}=\frac{(1-c)^2(1-\gamma R)}{2(1+\gamma R)^3}>0\ \text{si}\ \gamma R<1$$
<p>Restringir más reduce el bienestar salvo que la congestión sea alta: se pierden viajes valiosos y se mantienen otros de valor social negativo. Se corrige con <b>exenciones pagadas</b> (Bogotá, según tus apuntes): un cargo fijo desde septiembre de 2020 y un cargo por viaje desde septiembre de 2021. Ambas introducen un precio al uso del cupo y recuperan selección por valor.</p>
<h4>Evidencia chilena</h4>
<p>Según tus apuntes, desde 1985 se prohibió importar autos usados, en 1986 se aplicó una restricción en días críticos, en 1990 una restricción todos los días hábiles de marzo a septiembre, y en 1992 se exigió convertidor catalítico a los autos nuevos, que quedaron exentos. El análisis usó la flota de las 323 comunas en 2006 y los resultados de revisiones técnicas de 2008 y 2016. Las restricciones por dígito de matrícula tratan igual a todos los autos y crean incentivos a comprar un segundo auto (viejo); por eso se discute diferenciar por tipo de auto y, en congestión, permitir exenciones pagadas (Basso, Montero y Sepúlveda, 2019; Montero, Sepúlveda y Basso, 2025).</p>`;
  }
})();
