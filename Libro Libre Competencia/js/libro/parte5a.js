// Parte V (primera tanda): conductas unilaterales de exclusión. Basado en ApunteFalla (curso de J. P. Montero).
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Autores, fechas y obras según mi conocimiento y tus apuntes (ApunteFalla); verifica las citas antes de usarlas en un trabajo formal.</p>';

  C.chicago = `
    <h5>Origen y autor</h5>
    <p>La crítica de Chicago a las restricciones verticales viene de Aaron Director y Edward Levi (1956), y fue desarrollada por Richard Posner (1976) y Robert Bork (<i>The Antitrust Paradox</i>, 1978). Los modelos post-Chicago (Aghion y Bolton, 1987; Rasmussen, Ramseyer y Wiley, 1991; Bernheim y Whinston, 1998; Segal y Whinston, 2000) mostraron que, con externalidades entre compradores o entre entrantes, la exclusión puede ser rentable aun frente a un rival más eficiente. Hart y Tirole (1990) estudiaron los contratos secretos y el oportunismo de un proveedor.</p>
    <h5>Idea central</h5>
    <p>Chicago: si un entrante más eficiente aumenta el excedente total, el incumbente no puede comprar la exclusividad (no puede compensar a los compradores y quedarse con ganancias). Post-Chicago: el argumento falla cuando la decisión de un comprador afecta a los demás o al entrante.</p>
    <h5>Qué significa</h5>
    <p>La existencia de una práctica no prueba daño: muchas restricciones verticales tienen justificaciones eficientes. La política de competencia se centra en si la práctica <i>excluye rivales tan eficientes como el incumbente</i>.</p>
    <h5>Supuestos y límites</h5>
    <p>Los resultados post-Chicago dependen de supuestos específicos (economías de escala del entrante, compradores que no se coordinan, incertidumbre sobre costos); no hay una teoría única de exclusión.</p>
    <h5>Para leer más</h5><p>Whinston (2006), <i>Lectures on Antitrust Economics</i>; Segal y Whinston (2000); Hart y Tirole (1990).</p>${nota}`;

  C.exclusion = `
    <h5>Origen y autor</h5>
    <p>Aghion y Bolton (<i>AER</i>, 1987) mostraron que un contrato con penalidad puede extraer las rentas de eficiencia de un entrante incierto. Rasmussen, Ramseyer y Wiley (<i>AER</i>, 1991) y Segal y Whinston (<i>AER</i>, 2000) formalizaron la "exclusión desnuda" (<i>naked exclusion</i>) con varios compradores y economías de escala. Ide, Montero y Figueroa (<i>AER</i>, 2016) estudiaron cuándo los descuentos (rebates) pueden o no replicar esos resultados, y Asker y Bar-Isaac (<i>AER</i>, 2014) analizaron los pagos lump-sum con competencia aguas abajo. Los casos citados en tus apuntes incluyen <i>Michelin II</i> y <i>British Airways</i> (Unión Europea), <i>AMD v. Intel</i> y, en Chile, casos de la industria de cervezas, tabaco y fósforos.</p>
    <h5>Idea central</h5>
    <p>Un contrato que comprometa al comprador ex-ante (exclusividad con penalidad) puede hacer rentable excluir; un descuento puede lograr efectos parecidos solo si concentra el beneficio sobre las unidades disputadas, haciendo que el precio efectivo para el rival caiga bajo el costo.</p>
    <h5>Qué significa</h5>
    <p>El <b>precio efectivo</b> de la demanda contestable es el estándar de análisis: si queda bajo el costo del incumbente, un rival igualmente eficiente no puede competir (test del competidor igualmente eficiente).</p>
    <h5>Supuestos y límites</h5>
    <p>Los modelos son estilizados; los casos reales exigen identificar la demanda contestable, la existencia de compromiso y las justificaciones eficientes (evitar doble marginalización, incentivar esfuerzo, discriminar compradores).</p>
    <h5>Para leer más</h5><p>Aghion y Bolton (1987); Segal y Whinston (2000); Ide, Montero y Figueroa (2016); Conlon y Mortimer (2021).</p>${nota}`;

  const PV = 'VI. Estrategias de precios y conductas unilaterales';

  D.addCap({
    id: 'chicago', parte: PV, titulo: 'Restricciones verticales y crítica de Chicago', ctx: 'chicago',
    fams: ['chicago'],
    contenido: R`
<h3>10.1 Qué son las restricciones verticales</h3>
<p>Son prácticas con que un proveedor o incumbente limita la libertad comercial de un comprador aguas abajo (por ejemplo, un minorista). Las más importantes:</p>
<ul>
<li><b>Exclusividad</b> (<i>exclusive dealing</i>): el comprador se compromete a comprar solo al incumbente a cambio de un beneficio (descuento, pago, mejores términos). Si compra a un rival, paga una penalidad o pierde el beneficio.</li>
<li><b>Descuentos o rebates</b> en un producto: por ejemplo, un descuento de 9 % sobre <i>todas</i> las unidades si el comprador le compra solo a él. Si el entrante solo puede abastecer una fracción pequeña (demanda contestable), el descuento perdido sobre el resto hace muy difícil competir.</li>
<li><b>Descuentos combinados</b> (<i>bundled discounts</i>): un precio conjunto por $A$ y $B$ más bajo que la suma de precios individuales; quien compra $B$ al rival pierde el descuento.</li>
<li><b>Venta atada</b> (<i>tying</i>): condicionar la venta de un bien esencial $A$ a la compra de $B$, donde existe competencia o amenaza de entrada. Se trata en el capítulo {{cap:tying}}.</li>
</ul>

<h3>10.2 Por qué es difícil distinguir daño de eficiencia</h3>
<p>Estas prácticas son comunes en mercados competitivos y tienen justificaciones eficientes: evitar la <b>doble marginalización</b> y problemas de agencia o <i>hold-up</i> (Segal y Whinston, 2000); <b>discriminar</b> entre compradores mejor informados con descuentos no lineales (Kolay, Shaffer y Ordover, 2004); <b>inducir esfuerzo</b> aguas abajo (Conlon y Mortimer, 2021); incentivar la competencia entre proveedores simétricos (Calzolari y Denicolò, 2013); y proteger las inversiones del proveedor frente a ofertas secretas (Hart y Tirole, 1990). Además, excluir a un entrante <i>ineficiente</i> puede mejorar el bienestar.</p>
<div class="res"><b>Foco del análisis.</b> Por eso la política de competencia se concentra en determinar si la práctica <i>excluye a rivales tan eficientes como el incumbente</i>.</div>

<h3>10.3 La crítica de Chicago</h3>
<p>Si un entrante es más eficiente que el incumbente, su entrada aumenta el excedente total. Un contrato de exclusividad solo se firma si el comprador acepta, y este exigirá que la compensación $T$ cubra el excedente que pierde al renunciar a la entrada. Pero el incumbente nunca puede pagar más de lo que gana:</p>
$$T\ \ge\ EC_{\text{entrada}}-EC_{\text{exclusión}}\qquad\text{y}\qquad T\ \le\ \Pi_I^{\text{excl.}}-\Pi_I^{\text{entrada}}$$
<p>Con demanda lineal $P=a-bQ$, un entrante más eficiente que fija el precio límite $c_I$ y un monopolista incumbente, la compensación mínima es $\frac{3}{8}A^2/b$ y la ganancia máxima $\frac14A^2/b$ ($A=a-c_I$): la exclusividad pierde dinero. <b>Conclusión de Chicago:</b> las exclusividades que se observan deben tener una justificación eficiente, no excluyente. (Ejercicio resuelto con números en la pestaña correspondiente.)</p>

<h3>10.4 Respuesta post-Chicago: externalidades</h3>
<p>El argumento supone que el incumbente negocia con todos los compradores a la vez, que la entrada no depende de los contratos y que los compradores internalizan su efecto sobre el entrante. Los modelos post-Chicago rompen esos supuestos y generan <b>externalidades</b> que hacen rentable la exclusión aun de un rival más eficiente:</p>
<ol>
<li><b>Rent shifting</b> (Aghion y Bolton, 1987): incertidumbre sobre el costo del entrante; el contrato extrae renta de los entrantes más eficientes.</li>
<li><b>Naked exclusion</b> (Rasmussen et al., 1991; Segal y Whinston, 2000): el entrante necesita varios compradores por sus economías de escala; el incumbente paga a unos pocos para bloquear a todos.</li>
<li><b>Competencia aguas abajo</b> (Simpson y Wickelgren, 2007; Asker y Bar-Isaac, 2014): la exclusividad cambia la intensidad de la competencia entre minoristas.</li>
<li><b>Información asimétrica</b> (Calzolari y Denicolò, 2015): los compradores tienen mejor información sobre la demanda.</li>
</ol>
<p><b>Hart y Tirole (1990).</b> Cuando un proveedor negocia en secreto con varios minoristas, no puede comprometerse a no ofrecer mejores condiciones a otros: ese oportunismo erosiona su poder de monopolio. Una exclusividad o la integración vertical restauran el compromiso, lo que puede explicar prácticas que parecen excluyentes.</p>

<h3>10.5 Casos de referencia</h3>
<p>Según tus apuntes: <b>exclusividad</b> (<i>Standard Fashion</i>, 1922; <i>United Shoe</i>, 1950; <i>Visa</i>, 2003; <i>Conwood</i>, 2002; en Chile, <i>Philip Morris v. Compañía Chilena de Tabacos</i>, 2004; <i>FNE v. CCU</i>, 2008; <i>Canada Chemicals v. Fósforos</i>, 2008); <b>rebates</b> (<i>British Airways</i> y <i>Michelin II</i>, 2003; <i>AMD v. Intel</i>; <i>FNE v. Unilever</i>, 2013); <b>descuentos combinados y tying</b> (<i>LePage v. 3M</i>, 2003; <i>Cascade Health</i>, 2007; <i>US v. Google</i>, 2024; en Chile, el caso VTR y FNE contra CDF, 2024). Verifica fechas y resultados antes de citarlos.</p>`
  });

  D.addCap({
    id: 'exclusion', parte: PV, titulo: 'Exclusividad y rebates', ctx: 'exclusion',
    fams: ['exclusion'],
    sims: [{ nombre: 'Aghion–Bolton', modulo: 'sim_ab' }, { nombre: 'Rebates: precio efectivo', modulo: 'sim_rebate' }],
    contenido: R`
<h3>11.1 Rent shifting: Aghion y Bolton (1987)</h3>
<p>Un comprador $B$ revende a $v$. El incumbente $I$ (costo $c_I$) puede abastecer todo; el entrante $E$ solo una fracción $\lambda$ y su costo $c_E\sim G$ en $[0,c_I]$ es incierto. Entrar es siempre eficiente. Sin contrato, $E$ fija el precio límite $c_I$ y los pagos son</p>
$$\pi_I^{NC}=(1-\lambda)(v-c_I),\qquad \pi_B^{NC}=\lambda(v-c_I)$$
<p>Antes de la entrada, $I$ ofrece un contrato exclusivo $(w,D)$: precio $w$ y penalidad $D$ si $B$ compra a $E$. $B$ cambia de proveedor solo si $E$ ofrece</p>
$$w_E\le w-\frac D\lambda\ \Rightarrow\ \text{entran solo los } c_E\le\tilde c_E\equiv w-\frac D\lambda$$
<p>$B$ acepta si $v-w\ge\pi_B^{NC}$, luego $w^*=v-\pi_B^{NC}$, y el beneficio esperado de $I$ es</p>
$$\pi_I^{ED}=(1-\lambda)(v-c_I)+\lambda\,G(\tilde c_E)\,(c_I-\tilde c_E),\qquad \text{CPO: }\ c_I-\tilde c_E=\frac{G(\tilde c_E)}{g(\tilde c_E)}$$
<p>Con $G$ uniforme, $\tilde c_E=c_I/2$: con probabilidad 1/2 el entrante es <i>más</i> eficiente que $I$ y queda excluido (<b>foreclosure</b>). La penalidad extrae las rentas de eficiencia del entrante y actúa como un impuesto a la entrada. <b>Tope a las penalidades.</b> Si el derecho limita $D\le\lambda(w-c_I)$, el precio efectivo es $c_I$ y la exclusión desaparece.</p>

<h3>11.2 Naked exclusion: dividir y vencer</h3>
<p>Si el entrante tiene economías de escala (costo fijo $F$) y necesita atender a varios compradores, el incumbente puede excluirlo pagando exclusividades a solo algunos. Con $N$ minoristas, cada uno con $m$ unidades contestables, y precios $p_I>p_E$, $E$ necesita $k^*=\lceil F/(m\,p_E)\rceil$ minoristas. Si $I$ ata a $N-k^*+1$ de ellos con una compensación $m(p_I-p_E)$ cada uno, el entrante no entra y</p>
$$\text{ganancia neta de } I=(k^*-1)\,m\,(p_I-p_E)>0$$
<p>$I$ paga a algunos para bloquear a todos y se queda con la renta de los no atados. La externalidad: cada minorista que firma reduce la probabilidad de entrada que habría beneficiado a los demás. Los rebates no pueden replicarlo porque son decisiones ex-post sin compromiso.</p>

<h3>11.3 Competencia aguas abajo y rebates lump-sum</h3>
<p>Si los minoristas compiten intensamente (por ejemplo, fabricantes de computadores), un pago lump-sum no se traspasa a los consumidores y queda como excedente que $I$ puede usar para que sea costoso aceptar la oferta del entrante. Es la lógica propuesta para casos como <i>AMD v. Intel</i> (Asker y Bar-Isaac, 2014; Ide, Montero y Figueroa, 2016).</p>

<h3>11.4 Rebates y precio efectivo</h3>
<p>Un descuento $x$ sobre todas las $N$ unidades si compra solo al incumbente implica que el entrante, que solo puede abastecer $n_c$, debe ofrecer un <b>precio efectivo</b></p>
$$p_{eff}=P_L\Big(1-x\,\frac{N}{n_c}\Big)$$
<p>Si $p_{eff}<c_I$, un rival igual de eficiente que el incumbente no puede competir: el descuento excluye. El descuento máximo que no lo hace es $x^*=\big(1-\frac{c_I}{P_L}\big)\frac{n_c}{N}$. Es la base del <i>test del competidor igualmente eficiente</i>.</p>
<p>Los rebates no replican la exclusión de Aghion–Bolton ni la naked exclusion porque operan ex-post: el comprador ya conoce las ofertas de ambos y no está comprometido. Solo pueden ser parcialmente excluyentes cuando son lump-sum y la competencia aguas abajo es intensa.</p>

<h3>11.5 Cómo analizar un caso</h3>
<ol>
<li>¿Hay <b>demanda contestable</b> pequeña y compradores que dependen del incumbente?</li>
<li>¿Cuál es el <b>precio efectivo</b> de las unidades disputadas y es menor que el costo de un rival tan eficiente?</li>
<li>¿Existe un <b>compromiso</b> ex-ante (penalidad, duración, retroactividad)?</li>
<li>¿El entrante tiene <b>economías de escala</b> y necesita varios compradores?</li>
<li>¿Hay <b>justificaciones eficientes</b> (doble marginalización, esfuerzo, información)?</li>
</ol>`
  });
})();
