// Parte V (segunda tanda): tying y bundling; must-have y loss leading. Basado en ApunteFalla (curso de J. P. Montero).
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Autores, fechas y obras según mi conocimiento y tus apuntes (ApunteFalla); en algunos casos tus apuntes citan versiones distintas del mismo trabajo (por ejemplo Nalebuff 2004/2005 o Choi–Jeon–Whinston / Choi–Seon–Whinston). Verifica las citas antes de usarlas en un trabajo formal.</p>';

  C.tying = `
    <h5>Origen y autor</h5>
    <p>La "tercera crítica de Chicago" (el teorema del monopolio único) viene de Bowman (1957) y de Director y Levi (1956), y fue recogida por Posner (1976), Bork (1978) y Blair y Kaserman (1985): un monopolista no puede obtener dos rentas monopólicas de un único monopolio, de modo que atar no extiende poder de mercado. Whinston (<i>AER</i>, 1990) mostró que un tying irreversible compromete al incumbente a competir con agresividad en el mercado atado y puede excluir a un entrante. Nalebuff (<i>QJE</i>, 2004) estudió el bundling como barrera a la entrada; en tus apuntes aparece también como Nalebuff (2005). Greenlee y coautores (2008) analizan el tying sin compromiso ex-ante. Choi y coautores (Whinston) estudian tying con externalidades de red.</p>
    <h5>Idea central</h5>
    <p>Atar un bien esencial a otro contestable puede excluir rivales o extraer rentas adicionales cuando queda <i>renta no extraída</i> en el mercado monopolizado.</p>
    <h5>Qué significa</h5>
    <p>El tying tiene motivos benignos (discriminación de precios, eficiencia, mayor competencia en oligopolio) y motivos de exclusión. La evaluación depende de la existencia de bienes esenciales, del compromiso y de si el incumbente ya extrae la renta de $A$.</p>
    <h5>Supuestos y límites</h5>
    <p>Los modelos usan demandas lineales o unitarias y un solo minorista; los casos reales (por ejemplo <i>LePage v. 3M</i>, <i>PeaceHealth</i>, <i>Viacom</i>, o en Chile VTR y FNE contra CDF según tus apuntes) agregan heterogeneidad entre minoristas.</p>
    <h5>Para leer más</h5><p>Whinston (1990); Nalebuff (2004); Whinston (2006), <i>Lectures on Antitrust Economics</i>.</p>${nota}`;

  C.musthave = `
    <h5>Origen y autor</h5>
    <p>Ide y Montero (<i>AEJ: Microeconomics</i>, 2024), según tus apuntes, analizan tying y exclusividades cuando un producto se convierte en <i>must-have</i> (un "traffic driver" en un entorno de fuerte competencia aguas abajo con consumidores que hacen one-stop shopping). El concepto es relevante en casos como los de televisión de pago, plataformas y marketplaces.</p>
    <h5>Idea central</h5>
    <p>El distribuidor que no tiene el producto esencial pierde a todos los consumidores. Eso permite al proveedor condicionar la venta de $A$ a que compren también $B$ en condiciones de monopolio, extendiendo el poder de mercado.</p>
    <h5>Qué significa</h5>
    <p>No basta con prohibir el tying o las exclusividades: si el proveedor puede negarse a vender o discriminar entre distribuidores, el resultado no cambia. La política efectiva combina la prohibición de tying con la obligación de vender y no discriminar.</p>
    <h5>Supuestos y límites</h5>
    <p>Competencia Bertrand aguas abajo, one-stop shopping y un fringe competitivo en $B$. Si faltan estos ingredientes, el efecto must-have no opera.</p>
    <h5>Para leer más</h5><p>Ide y Montero (2024); Choi, Jeon y Whinston (2025) sobre tying con externalidades de red.</p>${nota}`;

  C.lossleading = `
    <h5>Origen y autor</h5>
    <p>Chen y Rey (<i>American Economic Review</i>, 2012), "Loss Leading as an Exploitative Practice". Motivado por investigaciones de autoridades (como la Competition Commission del Reino Unido) sobre ventas sistemáticas bajo el costo en supermercados.</p>
    <h5>Idea central</h5>
    <p>Un gran retailer vende un producto competitivo por debajo de su costo para discriminar según los costos de traslado de los consumidores: los de bajo costo compran ese producto en tiendas pequeñas y los de costo alto compran todo en el retailer grande. Así extrae más de los primeros por medio de otros productos.</p>
    <h5>Qué significa</h5>
    <p>El loss leading puede ser una práctica de <i>explotación</i>, no de exclusión: no hay recoupment ni intención de sacar a la rival, pero daña a consumidores y rivales. Los tests clásicos de depredación no la capturan.</p>
    <h5>Supuestos y límites</h5>
    <p>Consumidores con costos de traslado heterogéneos y un retailer grande con ventaja competitiva; el resultado depende de que los consumidores de costo alto no compren en el fringe.</p>
    <h5>Para leer más</h5><p>Chen y Rey (2012).</p>${nota}`;

  const PV = 'VI. Estrategias de precios y conductas unilaterales';

  D.addCap({
    id: 'tying', parte: PV, titulo: 'Tying y bundling', ctx: 'tying',
    fams: ['tying'],
    sims: [{ nombre: 'Tying: restricción de participación', modulo: 'sim_tying' }],
    contenido: R`
<h3>12.1 La tercera crítica de Chicago</h3>
<p>Un monopolista de $A$ que ata $B$ (un bien con competencia) ¿puede ganar más? Para Chicago, no: el comprador paga por $A$ y $B$ lo que le valen en conjunto, y el incumbente ya extrae toda la renta de $A$. Por tanto, el tying obedecería a otros motivos: <b>discriminación de precios</b> (Stigler, 1963; Adams y Yellen, 1976; McAfee et al., 1989), <b>competencia más agresiva en oligopolio</b> (Gans y King, 2006; Armstrong y Vickers, 2010) o <b>eficiencias</b> (Salinger, 1995). Es el <i>teorema del monopolio único</i>.</p>
<p>Pero existen modelos donde el bundling excluye (Whinston, 1990; Nalebuff, 2004; Peitz, 2008; Greenlee et al., 2008). Los casos recientes (<i>LePage v. 3M</i>, 2003; <i>Cascade Health v. PeaceHealth</i>, 2007; <i>Cablevision v. Viacom</i>, 2013) son de <b>bundling mayorista</b>: el paquete se ofrece al minorista, que necesita $A$ sí o sí.</p>

<h3>12.2 Whinston (1990): tying como compromiso</h3>
<p>$I$ es monopolista de $A$ y compite con $E$ en $B$ (costo $c_B^I$ frente a $c_E$, costo fijo de entrada $f$). Con tying <i>irreversible</i>, quien compre $B$ al entrante renuncia a $A$, así que $E$ solo puede vender si cobra</p>
$$p_E\le p_{AB}-v_A,\qquad p_{AB}\ge c_A+c_B^I\ \Rightarrow\ p_E\le c_B^I-(v_A-c_A)$$
<p>porque $I$ está dispuesto a bajar el paquete hasta su costo: perder una venta de $B$ le cuesta también la venta de $A$. El entrante pierde el margen de $A$ y entra solo si</p>
$$f<c_B^I-c_E-(v_A-c_A)\qquad(\text{sin tying: } f<c_B^I-c_E)$$
<p>El tying debe ser <b>irreversible</b>: si $I$ pudiera deshacerlo tras la entrada, $E$ lo anticiparía. Nalebuff (2004) muestra que comprometerse a vender solo el paquete tiene el mismo efecto. Además, el tying cambia la competencia en $B$; no extrae dos veces la renta de $A$, y por eso escapa a la crítica de Chicago.</p>

<h3>12.3 Greenlee et al. (2008): tying sin compromiso</h3>
<p>Un minorista con demandas lineales $D_A=a-p_A$, $D_B=b-p_B$; $A$ lo vende solo $I$ y $B$ también un borde competitivo a costo $c_B$. Si $I$ ofrece solo el paquete, el minorista acepta mientras</p>
$$\frac{(a-p_A)^2}{2}+\frac{(b-p_B)^2}{2}\ \ge\ \frac{(b-c_B)^2}{2}$$
<p>Con $\alpha=a-c_A$ y $K=b-c_B$: si $\alpha^2\ge3K^2$ la restricción no resta y $I$ monopoliza ambos mercados (beneficio $\frac{\alpha^2+K^2}{4}$); si no, los precios son de tipo Ramsey y el beneficio es $K\sqrt{\alpha^2+K^2}-K^2$, mayor que el de no atar ($\alpha^2/4$). $I$ <i>no necesita compromiso ex-ante</i>: el paquete es creíble porque $A$ es esencial.</p>
<div class="res"><b>Reaparece Chicago.</b> Si $I$ puede usar una tarifa en dos partes en $A$ y extraer todo el excedente ($\alpha^2/2$), no queda renta que utilizar para forzar un sobreprecio en $B$: el tying deja de ser rentable. El tying excluye cuando hay <b>renta no extraída</b> en el mercado monopolizado.</div>

<h3>12.4 Tying con externalidades de red</h3>
<p>Choi, Jeon y Whinston (según tus apuntes, <i>AER</i> 2025) muestran que, con renta no extraída en $A$ y externalidades de red en $B$, el tying sirve para subsidiar la adopción del paquete y crear una "cuasi-base instalada" de $I$ en $B$: eleva la calidad percibida de $I$ y reduce la de los rivales, dificultando su entrada o expansión.</p>

<h3>12.5 Cómo evaluar un caso</h3>
<ol>
<li>¿Hay un bien <b>esencial</b> o dominante y otro <b>contestable</b>?</li>
<li>¿Puede el incumbente extraer la renta del bien esencial por otros medios (tarifas en dos partes)? Si sí, el tying pierde sentido como exclusión.</li>
<li>¿Hay <b>compromiso</b> (técnico o contractual) o el paquete es creíble por la posición dominante?</li>
<li>¿Qué efectos tiene sobre el rival eficiente (precio efectivo, escala, externalidades de red)?</li>
<li>¿Existen <b>justificaciones</b> (eficiencias de costos, discriminación, calidad)?</li>
</ol>`
  });

  D.addCap({
    id: 'musthave', parte: PV, titulo: 'Must-have y loss leading', ctx: 'musthave',
    fams: ['musthave', 'lossleading'],
    sims: [{ nombre: 'Must-have: restricción de participación', modulo: 'sim_tying' }, { nombre: 'Loss leading', modulo: 'sim_loss' }],
    contenido: R`
<h3>13.1 Productos must-have</h3>
<p>Un <i>must-have</i> no es simplemente un producto popular: es uno que (i) atrae tráfico de consumidores, (ii) en un entorno de fuerte competencia Bertrand aguas abajo y (iii) con consumidores que hacen <i>one-stop shopping</i>. El distribuidor que no lo ofrece pierde a todos los consumidores. Ejemplos: canales de televisión, aplicaciones, marketplaces.</p>
<h4>Modelo (Ide y Montero, 2024)</h4>
<p>Un fabricante $M$ produce $B$ (costo $c_B$, con un fringe competitivo al mismo costo) y, además, $A$. Dos distribuidores compiten a la Bertrand.</p>
<ul>
<li><b>Sin must-have</b> ($A$ no existe o no es indispensable): equilibrio $w_B=c_B$, $p_B=c_B$ y $M$ gana cero. No puede monopolizar $B$.</li>
<li><b>Con must-have</b>: $M$ ofrece el paquete $(A,B)$. Si $v_A(p_A^m)+v_B(p_B^m)\ge v_B(c_B)$, fija los precios de monopolio en ambos mercados y <b>monopoliza $B$</b>; si no, resuelve un problema de Ramsey sujeto a que ningún distribuidor prefiera el fringe, $v_A(p_A)+v_B(p_B)\ge v_B(c_B)$.</li>
</ul>
<h4>Políticas</h4>
<ul>
<li><b>Prohibir tying o exclusividades</b> pero permitir negarse a vender: <i>no cambia nada</i>. $M$ puede negarse a abastecer $A$ a un distribuidor, que pierde todos los consumidores, y con un solo distribuidor usa una tarifa en dos partes.</li>
<li><b>Prohibir tying y la negativa a vender y la discriminación</b>: $p_A=p_A^m$ y $p_B=c_B$; sube el excedente del consumidor.</li>
</ul>
<p>La lección: la política debe cubrir la cadena completa de conductas del proveedor del must-have.</p>

<h3>13.2 Loss leading: Chen y Rey (2012)</h3>
<p>Los grandes supermercados venden a veces por debajo del costo algunos productos que también ofrecen tiendas pequeñas. Eso parece depredación, pero no hay recoupment posterior. Chen y Rey lo explican como <b>explotación mediante discriminación</b>.</p>
<p>Un retailer grande $L$ vende $A$ y $B$; un fringe $S$ vende solo $B$ más barato. Los consumidores valoran $u_A$, $u_B$ y tienen costos de traslado $s$ distintos (mitad alto, mitad bajo).</p>
<ul>
<li><b>$L$ solo:</b> cobra el paquete $p^m=u_A+u_B-s$ y vende a todos.</li>
<li><b>Con $S$, sin loss leading:</b> los de bajo costo compran $B$ al fringe y solo $A$ a $L$. $L$ gana lo mismo que solo.</li>
<li><b>Con loss leading:</b> $L$ fija $p_B=c_B^f$ (bajo su costo) y sube $p_A=p^m-c_B^f$. Los de costo alto siguen comprando todo en $L$; los de bajo costo pagan más por $A$. El beneficio sube en $\tfrac12(c_B^L-c_B^f)$.</li>
</ul>
<div class="res"><b>Conclusión.</b> El retailer grande gana <i>gracias</i> a la presencia del pequeño. No hay depredación (el rival no sale) pero sí daño: los consumidores de bajo costo pagan más y el rival ve reducido su margen. Los tests de precio-costo no lo captan; hay que evaluar efectos.</div>

<h3>13.3 Resumen de la Parte VI</h3>
<table class="cmp"><thead><tr><th>Mecanismo</th><th>Qué lo hace excluyente</th><th>Referencia</th></tr></thead><tbody>
<tr><td>Rent shifting</td><td>Incertidumbre sobre el costo del entrante; penalidad extrae rentas</td><td>Aghion y Bolton (1987)</td></tr>
<tr><td>Naked exclusion</td><td>Economías de escala del entrante y varios compradores</td><td>Rasmussen et al. (1991); Segal y Whinston (2000)</td></tr>
<tr><td>Rebates</td><td>Precio efectivo bajo costo sobre la demanda contestable</td><td>Ide, Montero y Figueroa (2016)</td></tr>
<tr><td>Tying irreversible</td><td>Compromiso a competir agresivamente en $B$</td><td>Whinston (1990); Nalebuff (2004)</td></tr>
<tr><td>Tying ex-post</td><td>Renta no extraída en $A$ (bien esencial)</td><td>Greenlee et al. (2008)</td></tr>
<tr><td>Must-have</td><td>Pérdida de todo el tráfico del distribuidor sin $A$</td><td>Ide y Montero (2024)</td></tr>
<tr><td>Loss leading</td><td>Discriminación por costos de traslado (explotación)</td><td>Chen y Rey (2012)</td></tr></tbody></table>`
  });
})();
