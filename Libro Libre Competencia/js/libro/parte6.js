// Parte VI: regulación y medio ambiente. Basado en ApunteFalla (curso de J. P. Montero) y teoría estándar de regulación.
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Autores, fechas y obras según mi conocimiento y tus apuntes (ApunteFalla); verifica las citas antes de usarlas en un trabajo formal.</p>';

  C.ambiental = `
    <h5>Origen y autor</h5>
    <p>Arthur Pigou (<i>The Economics of Welfare</i>, 1920) propuso corregir las externalidades con un impuesto igual al daño marginal; Ronald Coase (1960) mostró que la negociación puede resolverlas si los costos de transacción son bajos. Martin Weitzman (<i>Review of Economic Studies</i>, 1974) comparó precios y cantidades bajo incertidumbre. Roberts y Spence (1976) propusieron combinarlos; Kwerel (1977) y Dasgupta, Hammond y Maskin (1980) estudiaron mecanismos que inducen a las firmas a revelar sus costos; Stavins (1995) y Hoel (2002) extendieron el análisis. El caso con costo de fondos públicos aparece en tus apuntes (Ahlvik, 2022).</p>
    <h5>Idea central</h5>
    <p>Con certeza, impuestos y cuotas son equivalentes. Con incertidumbre sobre costos, conviene el impuesto si el costo marginal es más empinado que el beneficio marginal, y la cuota en el caso contrario.</p>
    <h5>Qué significa</h5>
    <p>El instrumento no se elige por ideología sino por la forma de las curvas: para gases de efecto invernadero (daño casi lineal en el stock) los impuestos suelen ser atractivos; para contaminantes con umbrales críticos, las cuotas.</p>
    <h5>Supuestos y límites</h5>
    <p>Curvas lineales, shocks aditivos y una sola firma o firmas homogéneas. Con costo de fondos públicos, el impuesto óptimo se aparta del daño marginal.</p>
    <h5>Para leer más</h5><p>Weitzman (1974); Stavins (1995); Hoel (2002); Mas-Colell, Whinston y Green (1995), cap. 11.</p>${nota}`;

  C.permisos = `
    <h5>Origen y autor</h5>
    <p>Dales (1968) y Montgomery (1972) fundamentaron los permisos transables: el equilibrio de costo mínimo no depende de la asignación inicial. Hahn (1984) mostró que el poder de mercado en el mercado de permisos puede distorsionar el resultado. Fowlie, Reguant y Ryan (<i>JPE</i>, 2016) estudian la industria del cemento en Estados Unidos, concentrada y expuesta a competencia extranjera, y comparan permisos subastados, grandfathering, asignación basada en producción y ajustes fronterizos.</p>
    <h5>Idea central</h5>
    <p>Un mercado de permisos logra el abatimiento al menor costo sin que el regulador conozca los costos de cada firma. Si hay fuga de producción, o poder de mercado, el diseño debe corregirse.</p>
    <h5>Qué significa</h5>
    <p>La fuga implica que el impuesto óptimo es menor que el daño (el mundo no se beneficia de desplazar producción hacia donde se emite más); los ajustes fronterizos y la asignación basada en producción acercan el óptimo al daño completo.</p>
    <h5>Supuestos y límites</h5>
    <p>Competencia en el mercado de permisos y costos de transacción bajos. Los parámetros del modelo de fuga usan oferta lineal y un solo bien.</p>
    <h5>Para leer más</h5><p>Montgomery (1972); Hahn (1984); Fowlie, Reguant y Ryan (2016).</p>${nota}`;

  C.transporte = `
    <h5>Origen y autor</h5>
    <p>Parry, Walls y Harrington (<i>Journal of Economic Literature</i>, 2007) sistematizan las externalidades del transporte automotor y las políticas para corregirlas. El modelo de revisiones técnicas es de Barahona, Montero y Skorin (2025), "Smog and Safety Checks: A Case for Monopoly Delegation", según tus apuntes. Sobre restricciones vehiculares en Santiago, tus apuntes citan a Gallego, Montero y Salas (2013) y a Barahona, Gallego y Montero (2020); sobre eximirse pagando, Basso, Montero y Sepúlveda (2019) y Montero, Sepúlveda y Basso (2025).</p>
    <h5>Idea central</h5>
    <p>Las políticas de transporte atacan externalidades distintas (contaminación local y global, congestión, accidentes) con instrumentos distintos. Las revisiones técnicas pueden fallar por corrupción de los inspectores, y la competencia entre estaciones puede empeorarlo.</p>
    <h5>Qué significa</h5>
    <p>La política óptima usa un instrumento por externalidad, y la implementación importa: la fiscalización y la estructura de mercado de los fiscalizadores determinan si la norma se cumple.</p>
    <h5>Supuestos y límites</h5>
    <p>Los resultados del modelo de duopolio dependen de que los conductores prefieran la estación que "asegura" la aprobación y del costo de espera; la evidencia empírica es del caso chileno.</p>
    <h5>Para leer más</h5><p>Parry, Walls y Harrington (2007); Barahona, Montero y Skorin (2025).</p>${nota}`;

  C.natural = `
    <h5>Origen y autor</h5>
    <p>Los precios de Ramsey vienen de Frank Ramsey (1927), sobre impuestos óptimos, y de Marcel Boiteux (1956), sobre servicios públicos. Harold Hotelling (1938) defendió el precio al costo marginal con subsidio. Baron y Myerson (1982) y Laffont y Tirole (1986, 1993) desarrollaron la regulación con información asimétrica. Los mecanismos de precio tope frente a tasa de retorno se discuten en la literatura de regulación de servicios públicos.</p>
    <h5>Idea central</h5>
    <p>Con costos medios decrecientes, el precio al costo marginal deja pérdidas; el precio al costo medio no las deja pero distorsiona; la tarifa en dos partes y los precios de Ramsey son segundos mejores.</p>
    <h5>Qué significa</h5>
    <p>Regular es trasladar el tradeoff entre eficiencia, financiamiento y equidad. Cuando el regulador no conoce los costos, la regulación debe dar incentivos para revelar y reducir costos.</p>
    <h5>Supuestos y límites</h5>
    <p>Demanda lineal o de elasticidad constante, un regulador benevolente e informado. En la práctica hay captura, rezago regulatorio y asimetrías de información.</p>
    <h5>Para leer más</h5><p>Laffont y Tirole (1993); Viscusi, Harrington y Vernon (2005).</p>${nota}`;

  const PVI = 'VII. Regulación y medio ambiente';

  D.addCap({
    id: 'ambiental', parte: PVI, titulo: 'Externalidades y política ambiental: impuesto o cuota', ctx: 'ambiental',
    fams: ['weitzman'],
    sims: [{ nombre: 'Weitzman', modulo: 'sim_weitzman' }],
    contenido: R`
<h3>14.1 La externalidad y su corrección</h3>
<p>Una externalidad es un efecto de una actividad sobre terceros que no se refleja en los precios. Con una contaminación de daño marginal $d$, el mercado produce de más. El óptimo social iguala el beneficio marginal de abatir con su costo marginal. Las políticas habituales son el <b>impuesto</b> (Pigou), la <b>cuota o estándar</b>, los <b>permisos transables</b> y la negociación entre las partes (Coase, si los costos de transacción son bajos).</p>
<div class="def"><b>Pigou.</b> Con un daño marginal constante $d$ y firmas con costo de abatimiento $c$, el impuesto óptimo es $\tau^*=d$: abatan las firmas con $c\le d$.</div>

<h3>14.2 Impuesto o cuota bajo incertidumbre (Weitzman, 1974)</h3>
<p>El regulador debe elegir el instrumento antes de conocer un shock de costos $\theta$ ($E\theta=0$, $E\theta^2=\sigma^2$). Con beneficio marginal $B'(q)=a-bq$ y costo marginal $C'(q)=v+cq+\theta$:</p>
$$q^*=\frac{a-v}{b+c},\qquad \text{Pérdida (cuota)}=\frac{\sigma^2}{2(b+c)},\qquad \text{Pérdida (impuesto)}=\frac{b^2\sigma^2}{2c^2(b+c)}$$
$$\Delta W_{pq}=\frac{c-b}{2c^2}\,\sigma^2$$
<div class="res"><b>Regla.</b> Conviene el <b>impuesto</b> si el costo marginal es más empinado que el beneficio marginal ($c>b$); conviene la <b>cuota</b> en caso contrario. La razón: con un impuesto, el shock de costos mueve la cantidad; con una cuota, mueve el precio sombra. El instrumento más barato de equivocarse es el que fija la variable a la que la curva más empinada es menos sensible.</div>

<h3>14.3 Extensiones</h3>
<ul>
<li><b>Correlación de shocks</b> (Stavins, 1995): si costos y beneficios se mueven juntos, $\Delta W_{pq}=\frac{c-b}{2c^2}\sigma^2-\frac1cE[\theta\eta]$ y la correlación positiva favorece la cuota.</li>
<li><b>Contaminantes de stock</b> (Hoel, 2002): los impuestos son más atractivos cuando el descuento y la persistencia del stock son bajos.</li>
<li><b>Combinar instrumentos</b> (Roberts y Spence, 1976): un impuesto con un tope, o permisos con una válvula de seguridad.</li>
<li><b>Revelación de información</b> (Kwerel, 1977; Dasgupta, Hammond y Maskin, 1980): mecanismos que inducen a las firmas a informar su costo (permisos más recompra, VCG).</li>
</ul>

<h3>14.4 Costo de fondos públicos</h3>
<p>Si recaudar cuesta, además, $\lambda$ en distorsiones, el impuesto óptimo deja de ser $d$. Con costos de abatimiento distribuidos con densidad $f$ y función $F$:</p>
$$\tau^*=\frac{d}{1+\lambda}+\frac{\lambda}{1+\lambda}\cdot\frac{1-F(\tau^*)}{f(\tau^*)},\qquad \frac{\tau^*-d/(1+\lambda)}{\tau^*}=\frac{\lambda}{1+\lambda}\cdot\frac{1}{\eta}$$
<p>Con costos uniformes en $[0,C]$, $\tau^*=\frac{d+\lambda C}{1+2\lambda}$. Es una regla tipo Ramsey: el impuesto balancea corregir la externalidad con recaudar eficientemente.</p>`
  });

  D.addCap({
    id: 'permisos', parte: PVI, titulo: 'Permisos transables, poder de mercado y fugas', ctx: 'permisos',
    fams: ['permisos'],
    sims: [{ nombre: 'Fuga de carbono', modulo: 'sim_fuga' }],
    contenido: R`
<h3>15.1 Por qué permisos transables</h3>
<p>Con un estándar uniforme cada firma abate lo mismo, aunque los costos marginales difieran. La eficiencia exige igualar costos marginales de abatimiento entre firmas. Un <b>mercado de permisos</b> lo logra sin que el regulador conozca los costos: las firmas de bajo costo abaten más y venden permisos a las de costo alto, y el precio del permiso es el costo marginal común.</p>
<p>Con $C_i=\tfrac12c_iq_i^2$ y un abatimiento total $\bar Q$: $q_i=p/c_i$ y $p=\bar Q/(\sum_i1/c_i)$. El ahorro frente al estándar uniforme puede ser grande si los costos son muy distintos.</p>
<div class="res"><b>Independencia de la asignación inicial</b> (Montgomery, 1972): con competencia y costos de transacción bajos, el abatimiento no depende de cómo se reparten los permisos. La subasta equivale a un impuesto y genera ingresos fiscales; el grandfathering los deja como rentas de las firmas.</div>

<h3>15.2 Poder de mercado en el mercado de permisos</h3>
<p>Si una firma grande puede influir en el precio del permiso (Hahn, 1984), el resultado ya no es de costo mínimo: puede comprar o vender de menos para mover el precio, y la asignación inicial vuelve a importar. Importa también si la industria regulada tiene poder de mercado en su mercado de producto: sumar un impuesto a un monopolista aumenta el peso muerto del monopolio.</p>

<h3>15.3 Fuga de carbono</h3>
<p>Si el país regulador importa el bien o la producción se desplaza al exterior, parte del abatimiento se pierde (<i>leakage</i>). Con demanda $Q=A-Bp$, oferta nacional $S_d=d_d(p-te)$ y oferta extranjera $S_f=d_fp$ sin regulación, el impuesto óptimo es</p>
$$t^*=d\left[1-\frac{e_f}{e}\cdot\frac{d_f}{B+d_f}\right]<d$$
<p>El impuesto óptimo es menor que el daño marginal: internalizar completamente la externalidad desplaza producción hacia donde se emite más. Fowlie, Reguant y Ryan (2016) obtienen una conclusión parecida para el cemento: nunca es óptimo internalizar el costo social completo cuando hay poder de mercado y fuga.</p>
<h4>Instrumentos frente a la fuga</h4>
<ul>
<li><b>Permisos subastados</b> (equivalen a un impuesto).</li>
<li><b>Grandfathering</b> (asignación gratuita; reduce la distorsión de la producción pero transfiere rentas).</li>
<li><b>Asignación basada en producción</b> (<i>output-based</i>): equivale a un impuesto con subsidio a la producción, lo que reduce la fuga.</li>
<li><b>Ajustes fronterizos</b>: gravar las importaciones con el mismo precio del carbono.</li>
</ul>`
  });

  D.addCap({
    id: 'transporte', parte: PVI, titulo: 'Transporte y revisiones técnicas', ctx: 'transporte',
    fams: ['smog'],
    contenido: R`
<h3>16.1 Externalidades del transporte</h3>
<p>Parry, Walls y Harrington (2007) distinguen: contaminación <b>local</b> del aire (CO, NOx, hidrocarburos, material particulado), contaminación <b>global</b> (CO$_2$, donde el impuesto a los combustibles es un instrumento directo), <b>congestión</b>, <b>accidentes</b> y otras (ruido, dependencia del petróleo, expansión urbana). Importa distinguir el <i>margen intensivo</i> (cuánto se maneja) del <i>extensivo</i> (cuántos autos y de qué tipo se tienen).</p>

<h3>16.2 Instrumentos</h3>
<ul>
<li><b>Impuestos a los combustibles</b> y <b>estándares</b> de eficiencia y emisiones para autos nuevos.</li>
<li><b>Cargos por congestión</b> (Singapur 1975, Londres 2003, Estocolmo 2007, Nueva York) y, en algunas ciudades, cargos por contaminación.</li>
<li><b>Carriles de alta ocupación</b>: controversiales, a veces generan más congestión.</li>
<li><b>Subsidios a vehículos nuevos o al carbono</b>: solo afectan compras nuevas y sufren de <i>autoselección</i>: los captan quienes los habrían comprado de todos modos.</li>
<li><b>Subsidios a la chatarra</b> (<i>cash for clunkers</i>): atacan vehículos viejos, pero son caros, duran poco y muchas veces solo adelantan compras.</li>
<li><b>Revisiones técnicas</b> (<i>smog checks</i>): pueden sufrir corrupción, porque los inspectores relajan estándares para atraer clientes.</li>
<li><b>Restricciones a la conducción</b> (por dígito de matrícula; zonas de bajas emisiones): tratan igual a todos los autos y generan incentivos a tener un segundo auto; se discute su variante con exención pagada.</li>
</ul>
<p>Evidencia chilena según tus apuntes: en Santiago la restricción vehicular desde 1990 (con exención para autos nuevos con convertidor catalítico desde 1992) tuvo efectos distintos en la composición de la flota y en los resultados de las revisiones técnicas.</p>

<h3>16.3 Revisiones técnicas y corrupción (Barahona, Montero y Skorin)</h3>
<p>Dos estaciones, mismo precio $p$ fijado en la licitación y conductores con probabilidad de falla $\theta\sim U[0,1]$. Una estación corrupta "asegura" la aprobación (valor $\theta$ para el conductor); trampear le cuesta $c$ (probabilidad de detección × sanción) y atender más conductores genera espera $\gamma D_i$.</p>
$$\pi(C,C)=\frac{p-c}{2},\qquad \pi(NC,NC)=\frac p2,\qquad \tilde\theta=\frac{\gamma}{1+2\gamma}$$
$$(C,C)\text{ es equilibrio si } c\le\frac{p}{1+2\gamma},\qquad (NC,NC)\text{ si } c\ge\frac{p}{2(1+\gamma)}$$
<div class="res"><b>Resultado.</b> No existe equilibrio con especialización (una corrupta y una honesta), y hay un rango de $c$ con múltiples equilibrios. La competencia por clientes empuja a la corrupción: una estación monopólica no tiene motivos para corromperse. De ahí la propuesta de <b>delegar en un monopolio</b> (una concesión única) o de elevar el costo esperado de la corrupción por sobre $p/(1+2\gamma)$.</div>`
  });

  D.addCap({
    id: 'natural', parte: PVI, titulo: 'Monopolio natural y regulación de precios', ctx: 'natural',
    fams: ['regulacion'],
    sims: [{ nombre: 'Monopolio natural', modulo: 'sim_natural' }],
    contenido: R`
<h3>17.1 El problema</h3>
<p>Hay <b>monopolio natural</b> cuando el costo de abastecer el mercado es menor con una sola firma (costos medios decrecientes, por ejemplo por un costo fijo alto: redes de agua, electricidad, distribución). Con $C(Q)=F+cQ$ el costo medio $F/Q+c$ cae con $Q$ y siempre está sobre el costo marginal.</p>
<table class="cmp"><thead><tr><th>Política</th><th>Precio</th><th>Efectos</th></tr></thead><tbody>
<tr><td>Sin regular</td><td>$P^M>CMe$</td><td>Peso muerto y rentas</td></tr>
<tr><td>$P=CMg$</td><td>$c$</td><td>Eficiente en el margen, pérdida $F$: requiere subsidio (Hotelling, 1938)</td></tr>
<tr><td>$P=CMe$</td><td>solución de $a-bQ=F/Q+c$</td><td>Beneficio cero, sin subsidio, con distorsión</td></tr>
<tr><td>Tarifa en dos partes</td><td>$c$ + cargo fijo</td><td>Eficiente si el consumidor acepta el cargo fijo</td></tr>
<tr><td>Precios de Ramsey</td><td>$\frac{p_i-c}{p_i}=\frac{\lambda}{\varepsilon_i}$</td><td>Mínima pérdida de bienestar con balance presupuestario</td></tr></tbody></table>

<h3>17.2 Precios de Ramsey–Boiteux</h3>
<p>Con varios mercados y una restricción presupuestaria, el regulador recarga el margen en proporción inversa a la elasticidad: se cobra más a quienes tienen demanda menos elástica (la distorsión por unidad de ingreso recaudado es menor). El multiplicador $\lambda$ mide el costo del presupuesto restringido; con $\lambda=0$ se vuelve al costo marginal.</p>

<h3>17.3 Regulación con información asimétrica</h3>
<p>El regulador no observa el costo de la firma. Si fija un precio al costo medio declarado (<b>tasa de retorno</b>), la firma no tiene incentivos a reducir costos; con un <b>precio tope</b> (<i>price cap</i>) la firma se queda con los ahorros de costos, pero puede deteriorar la calidad. Baron y Myerson (1982) y Laffont y Tirole (1993) muestran que el óptimo equilibra las rentas de información que se dejan a la firma con la eficiencia: los contratos con incentivos (parte fija más parte que comparte costos) permiten esa elección.</p>
<p>Las mismas ideas aparecen en la regulación ambiental con información privada de costos (Parte VII, capítulo {{cap:ambiental}}) y en la regulación de servicios públicos en Chile.</p>`
  });
})();
