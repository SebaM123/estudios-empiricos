// Capítulos adicionales siguiendo el orden de Carlton y Perloff: la firma y los costos (Parte I) y Parte IX (información, durables, innovación, comercio).
(function () {
  const D = DASH, R = String.raw, C = D.contextos || (D.contextos = {});
  const P1 = 'I. Estructuras de mercado', P9 = 'IX. Información, dinámica e innovación';
  const nota = '<p class="nota">Este capítulo no sale de tus apuntes: sigue la estructura de Carlton y Perloff, <i>Modern Industrial Organization</i> (4.ª ed.), y la teoría estándar de IO. Las derivaciones son propias; las referencias, fechas y cifras no incluidas en el libro están escritas de memoria: verifícalas antes de citarlas.</p>';

  // ================= LA FIRMA, LOS COSTOS Y LAS FUSIONES =================
  C.firma = `
    <h5>Origen y autor</h5>
    <p>Coase (1937) planteó por qué existen las firmas (el mercado y la firma son formas alternativas de organizar la producción) y Williamson desarrolló los costos de transacción. Berle y Means (1932) señalaron la separación entre propiedad y control. Baumol, Panzar y Willig (1982) mostraron que el comportamiento de los oligopolios depende de la estructura de costos, y de ahí vienen los conceptos de economías de alcance y subaditividad. Stigler (1950) describió las olas de fusiones.</p>
    <h5>Idea central</h5>
    <p>Sin conocer los costos no se entienden ni los precios ni el tamaño de las firmas, ni se puede regular. Los costos hundidos, los fijos y las economías de escala y de alcance explican cuántas firmas caben en un mercado y por qué algunas fusiones son eficientes.</p>
    <h5>Qué significa</h5>
    <p>La empresa no es una "caja negra" que maximiza beneficios: tiene dueños, deudores y directivos con intereses distintos, y su tamaño responde a la tecnología y a los costos de transacción.</p>
    <h5>Supuestos y límites</h5>
    <p>Se supone maximización de beneficios como aproximación; la evidencia sobre fusiones es mixta; las medidas de escala suponen que se comparan firmas que hacen lo mismo.</p>
    <h5>Para leer más</h5><p>Coase (1937); Berle y Means (1932); Baumol, Panzar y Willig (1982); Carlton y Perloff (2015), cap. 2.</p>${nota}`;

  D.addCap({
    id: 'firma', parte: P1, orden: -6, titulo: 'La firma, los costos y las fusiones', ctx: 'firma',
    fams: ['firma'],
    sims: [{ nombre: 'Costos y escala', modulo: 'sim_costos' }],
    contenido: R`
<h3>1.1 Por qué importan los costos</h3>
<p>Casi todas las predicciones de la teoría (precios, tamaño de las firmas, márgenes) dependen del costo marginal y del beneficio. Además, el comportamiento de los oligopolios depende del tipo de costo fijo que enfrentan, y los gobiernos regulan industrias donde la entrada competitiva eleva los costos (capítulo {{cap:natural}}). Sin una buena definición de costo no se pueden contrastar las teorías ni aplicar las pruebas legales (por ejemplo, precio frente a costo en depredación).</p>

<h3>1.2 La firma y su objetivo</h3>
<p>Una firma transforma insumos en productos y gana la diferencia entre ingresos y costos. El supuesto estándar es que <b>maximiza beneficios</b>: vende la cantidad óptima y produce de forma eficiente, es decir, con el menor costo posible dada la tecnología y los precios de los insumos.</p>
<p>Los directivos pueden tener otros objetivos (maximizar ventas, oficinas lujosas), pero varias fuerzas los acercan al beneficio: la competencia saca del mercado a las firmas ineficientes, quien pierde su empleo por ineficiencia tiene dificultades para encontrar otro, y los incentivos (acciones, bonos) alinean intereses. Por eso, en la mayor parte de la IO, la maximización de beneficios es una aproximación razonable.</p>

<h3>1.3 Propiedad y control</h3>
<ul>
<li><b>Formas de propiedad:</b> empresa individual, sociedad y corporación (sociedad anónima). La <b>responsabilidad limitada</b> de la corporación acota la pérdida del accionista a lo que pagó por la acción, lo que facilita reunir capital para firmas grandes.</li>
<li><b>Separación entre propiedad y control</b> (Berle y Means, 1932): los accionistas no son los directivos, y estos pueden perseguir objetivos propios. Se mitiga con el directorio, con incentivos y con la amenaza de una adquisición hostil.</li>
<li><b>Conflicto entre deudores y accionistas:</b> los acreedores cobran primero y su pago es acotado; los accionistas reciben lo que queda. Con responsabilidad limitada, el accionista prefiere proyectos <i>riesgosos</i>: si salen bien se queda con la ganancia y, si salen mal, la pérdida recae en los acreedores. Ver el ejercicio.</li>
</ul>

<h3>1.4 Fusiones y adquisiciones</h3>
<p>Una firma crece invirtiendo o fusionándose. Hay tres tipos: <b>horizontal</b> (competidores), <b>vertical</b> (con un proveedor o cliente) y <b>conglomerado</b> (negocios no relacionados).</p>
<p><b>Motivos que aumentan la eficiencia:</b></p>
<ul>
<li>eliminar duplicaciones y aprovechar <b>economías de escala o de alcance</b>;</li>
<li>reducir <b>costos de transacción</b> (sustituir contratos por jerarquía);</li>
<li>reemplazar a una administración ineficiente (el mercado de control corporativo disciplina a los directivos).</li>
</ul>
<p><b>Motivos que no aumentan la eficiencia:</b> ganar <b>poder de mercado</b> (la fusión horizontal reduce la competencia), aprovechar ventajas tributarias, aprovechar ganancias de corto plazo a costa del largo plazo (por ejemplo, romper acuerdos implícitos con trabajadores), o la ambición de los directivos (<i>empire building</i>).</p>
<p><b>Olas de fusiones</b> (Stigler, 1950): "monopolio" a comienzos del siglo XX, "oligopolio" en los años 1920, conglomerados en los 1960, y una ola en los 1990 en industrias recién desreguladas.</p>

<h3>1.5 Qué dice la evidencia</h3>
<p>Según la revisión de Carlton y Perloff (2015), basada en la literatura:</p>
<ul>
<li>Los accionistas de la firma <b>adquirida</b> reciben un premio de alrededor de 16 % a 25 % sobre el precio previo.</li>
<li>El valor conjunto de las firmas aumenta entre 2 % y 7,5 % tras la consolidación.</li>
<li>Con datos contables, solo unos pocos estudios encuentran más rentabilidad (revisión de Mueller, 1997, con 20 estudios en 10 países); con datos de plantas hay evidencia de mejoras de productividad en las plantas que cambian de dueño.</li>
</ul>
<div class="res"><b>Prueba con los precios de las acciones de los rivales.</b> Si una fusión da poder de mercado, el precio sube y esto <i>beneficia</i> a los rivales: sus acciones suben. Si la fusión crea eficiencia, la firma será un competidor más duro y las acciones de los rivales <i>bajan</i>. Observar la reacción de los rivales ayuda a distinguir ambas explicaciones (estudios sobre la ola de principios del siglo XX concluyeron que la segunda es más consistente con la evidencia).</div>
<p>La lección para la política de competencia: las fusiones no son buenas ni malas por sí mismas; el análisis debe evaluar caso a caso el poder de mercado y las eficiencias (capítulo {{cap:fusiones}}).</p>

<h3>1.6 Conceptos de costo</h3>
<table class="cmp"><thead><tr><th>Concepto</th><th>Definición</th><th>Por qué importa</th></tr></thead><tbody>
<tr><td>Costo fijo</td><td>No varía con la producción</td><td>Barreras a la entrada; economías de escala</td></tr>
<tr><td>Costo variable</td><td>Varía con la producción</td><td>Pruebas de precio frente a costo (depredación)</td></tr>
<tr><td>Costo hundido</td><td>No recuperable si la firma sale</td><td>Compromiso, entrada y salida</td></tr>
<tr><td>Costo evitable</td><td>Se evita al cerrar o dejar de producir</td><td>Decisión de salir; costos relevantes</td></tr>
<tr><td>Costo de oportunidad</td><td>Valor del mejor uso alternativo, incluye un beneficio normal</td><td>El beneficio económico es el contable menos el costo de oportunidad</td></tr>
<tr><td>Costo marginal</td><td>$C'(q)$</td><td>Determina el precio óptimo</td></tr>
<tr><td>Costo medio</td><td>$C(q)/q$</td><td>Escala y precio regulado</td></tr></tbody></table>
<p><b>El costo de un activo durable</b> es la renta que se podría obtener alquilándolo, o bien el interés perdido sobre su valor más la depreciación económica (la caída de su valor por el uso). Gastar el costo al comprar (<i>expensed</i>) o repartirlo en el tiempo (<i>amortized</i>) cambia el beneficio contable, no el económico.</p>

<h3>1.7 Economías de escala</h3>
<p>Hay <b>economías de escala</b> si el costo medio baja al aumentar la producción; rendimientos constantes si no varía; deseconomías si sube. Una medida natural es</p>
$$S=\frac{AC}{MC}$$
<p>donde $S>1$ indica economías de escala (el costo marginal está bajo el medio), $S=1$ rendimientos constantes y $S<1$ deseconomías.</p>
<p><b>Por qué existen:</b> división del trabajo (el ejemplo de la fábrica de alfileres de Adam Smith), indivisibilidades de las máquinas, costos de preparación (cambiar la línea de producción), relaciones físicas (el volumen crece con el cubo del radio y la superficie, que determina el costo del recipiente, con el cuadrado) y la ley de los grandes números (inventarios proporcionalmente menores en firmas grandes).</p>
<p><b>Costos totales.</b> Aunque una planta tenga economías de escala en producción, no conviene necesariamente una sola planta: hay que sumar los costos de transporte, monitoreo y otros. Si el transporte es muy costoso (como el cemento), hay varias plantas cerca de los clientes. Cuanto más importan las economías de escala en producción, más concentrada la producción; cuanto mayor el transporte y la dispersión de clientes, más descentralizada.</p>
<p><b>Escala mínima eficiente (MES):</b> la menor producción a la cual el costo medio de largo plazo es mínimo. Su tamaño relativo al mercado indica cuántas firmas caben: con costos $C(q)=F+cq+dq^2$ la MES es $q^*=\sqrt{F/d}$ y, con un mercado $Q$, caben alrededor de $Q/q^*$ plantas.</p>
<p><b>Evidencia:</b> al estimar escalas hay que verificar que se comparan firmas que hacen lo mismo (mismos productos y funciones). Por ejemplo, un estudio de bibliotecas de Indiana (citado en el libro) encuentra curvas de costo medio en U, y la mayoría de las bibliotecas opera en el tramo decreciente.</p>

<h3>1.8 Empresas multiproducto: economías de alcance</h3>
<p>Para una firma con dos productos, hay <b>economías de alcance</b> si producir ambos juntos es más barato que producirlos por separado:</p>
$$SC=\frac{C(q_1,0)+C(0,q_2)-C(q_1,q_2)}{C(q_1,q_2)}>0$$
<p>Un caso típico es un costo fijo común (una planta o una red que sirve a ambos productos): $C(q_1,q_2)=F+c_1q_1+c_2q_2$ da $SC=F/C(q_1,q_2)>0$. El <b>costo incremental promedio</b> de un producto es $AIC_1=[C(q_1,q_2)-C(0,q_2)]/q_1$. Si el costo es <b>subaditivo</b> (una sola firma produce todo más barato que varias), hay un <b>monopolio natural</b>.</p>

<h3>1.9 Por qué importa para libre competencia</h3>
<ul>
<li><b>Entrada y salida:</b> los costos hundidos son una barrera; los fijos, con economías de escala, limitan el número de firmas.</li>
<li><b>Depredación:</b> las pruebas legales usan costo marginal o variable medio (capítulo {{cap:estrategia}}).</li>
<li><b>Fusiones:</b> las eficiencias alegadas son economías de escala o alcance que hay que verificar (capítulo {{cap:fusiones}}).</li>
<li><b>Regulación:</b> el monopolio natural exige conocer las curvas de costo (capítulo {{cap:natural}}).</li>
</ul>`
  });

  // ================= INFORMACIÓN Y PUBLICIDAD =================
  C.informacion = `
    <h5>Origen y autor</h5>
    <p>Akerlof (1970), "The Market for Lemons", mostró cómo la información asimétrica puede desarmar un mercado (Nobel 2001). Diamond (1971) probó que costos de búsqueda pequeños llevan al precio de monopolio; Salop y Stiglitz (1977) y Varian (1980) explican la dispersión de precios con consumidores informados y no informados. Dorfman y Steiner (1954) derivaron la regla de publicidad óptima. Nelson (1970, 1974) distinguió bienes de búsqueda y de experiencia.</p>
    <h5>Idea central</h5>
    <p>Cuando los consumidores no conocen la calidad o los precios, los mercados no funcionan como en competencia perfecta. Reducir la asimetría (garantías, certificación, publicidad de precios) puede aumentar el bienestar.</p>
    <h5>Qué significa</h5>
    <p>Los consumidores pagan más de lo que pagarían con información completa, y los buenos productos pueden salir del mercado. Para la política de competencia importa porque costos de búsqueda y diferenciación dan poder de mercado aunque haya muchas firmas.</p>
    <h5>Supuestos y límites</h5>
    <p>Los modelos son estilizados (calidad uniforme, consumidores homogéneos); la publicidad puede informar o persuadir y es difícil medir cuál domina.</p>
    <h5>Para leer más</h5><p>Akerlof (1970); Diamond (1971); Dorfman y Steiner (1954); Nelson (1974); Carlton y Perloff (2015), caps. 13–14.</p>${nota}`;

  D.addCap({
    id: 'informacion', parte: P9, orden: 1, titulo: 'Información, calidad y publicidad', ctx: 'informacion',
    fams: ['informacion'],
    sims: [{ nombre: 'Mercado de limones', modulo: 'sim_limones' }],
    contenido: R`
<h3>1.1 Por qué la información importa en competencia</h3>
<p>En competencia perfecta los consumidores conocen precios y calidad. Cuando no es así hay dos problemas: no saben <b>cuánto cuesta</b> en otras tiendas (costos de búsqueda) o <b>qué calidad</b> tiene el producto. Ambos dan poder de mercado a las firmas y pueden reducir el bienestar. Las políticas que informan (etiquetado, certificación, publicidad de precios) pueden aumentar el bienestar.</p>

<h3>1.2 Calidad no observable: el mercado de limones</h3>
<p>Sea una cantidad de autos usados con calidad $q\sim U[0,1]$. El vendedor sabe $q$ y valora su auto en $q$; el comprador no la observa y lo valora en $m\,q$ con $m>1$ (hay ganancias del intercambio). Como los compradores no distinguen, pagan un precio único $p$.</p>
<p>A un precio $p$, solo venden los dueños con $q\le p$. La calidad media de lo que se ofrece es $E[q\mid q\le p]=p/2$, y el comprador, que lo sabe, paga a lo más $m\,p/2$. Un equilibrio exige $p=m\,p/2$:</p>
<div class="res">Si $m<2$, solo $p=0$ es de equilibrio: el mercado <b>se desarma</b> aunque haya ganancias de intercambio. Si $m\ge2$, cualquier precio es de equilibrio y se venden todos los autos.</div>
<p>Es una <b>selección adversa</b>: los precios atraen justo a los vendedores de peor calidad. Se resuelve igualando la información:</p>
<ul>
<li><b>Garantías y certificación</b> (el vendedor de calidad se señaliza con una garantía que el de baja calidad no puede ofrecer).</li>
<li><b>Reputación y marcas</b>, <b>inspecciones</b> y <b>cláusulas legales</b> (ver capítulo {{cap:transporte}} para el caso de revisiones técnicas).</li>
</ul>
<p>La evidencia muestra que los mercados de limones no siempre se desarman, porque las firmas encuentran mecanismos de información (certificación de caballos de pura sangre, entre otros).</p>

<h3>1.3 Precios no observables: costos de búsqueda</h3>
<p><b>Paradoja de Diamond (1971).</b> Con muchas firmas idénticas, un costo de búsqueda $s>0$ para visitar otra tienda y consumidores con valoración $v$, el único equilibrio tiene todas las firmas cobrando $p=v$ (el precio de monopolio). Razón: si todas cobran $p<v$, una firma puede subir su precio hasta $p+s$ sin perder clientes, porque no les conviene pagar $s$ por buscar. El proceso sigue hasta $p=v$. Una pequeña fricción elimina la competencia.</p>
<p><b>Modelo de turistas y nativos</b> (Salop y Stiglitz, 1977). Si una fracción de los consumidores está informada de todos los precios y el resto no, puede haber equilibrios con <b>dispersión de precios</b> (unas tiendas cobran el precio bajo para atraer informados y otras el alto para explotar a los no informados). Mientras más consumidores informados, menor el precio medio.</p>
<p><b>Implicancia:</b> informar a los consumidores (por ejemplo, programas de precios unitarios en supermercados) reduce los precios, incluso de los no informados.</p>

<h3>1.4 Publicidad</h3>
<p>La publicidad puede <b>informar</b> (precios, existencia) o <b>persuadir</b> (alterar gustos). Se distinguen bienes de <b>búsqueda</b> (la calidad se verifica antes de comprar) y de <b>experiencia</b> (se verifica tras usarlo); en estos últimos la publicidad puede ser una señal de calidad (Nelson).</p>
<p><b>Regla de Dorfman–Steiner.</b> Una firma elige precio $p$ y gasto en publicidad $A$ para maximizar $(p-c)\,q(p,A)-A$. La condición de $p$ da la regla de Lerner, $\frac{p-c}{p}=\frac1{\varepsilon_p}$, y la de $A$ da $(p-c)\frac{\partial q}{\partial A}=1$. Multiplicando por $A/q$ y dividiendo por $p$:</p>
<div class="res">$$\frac{A}{pq}=\frac{\varepsilon_A}{\varepsilon_p}$$</div>
<p>donde $\varepsilon_A$ es la elasticidad de la demanda a la publicidad. La razón de gasto publicitario a ventas es mayor cuando la demanda responde mucho a la publicidad y poco al precio.</p>
<p><b>Bienestar.</b> La publicidad de precios aumenta el bienestar (más información, menores precios). La publicidad puede resolver el problema de limones al señalar calidad; también puede ser excesiva (carreras publicitarias entre rivales que solo se quitan clientes). Las leyes contra el fraude y de divulgación obligatoria limitan la publicidad falsa.</p>

<h3>1.5 Cuándo tiene sentido y limitaciones</h3>
<table class="cmp"><thead><tr><th>Modelo</th><th>Cuándo es relevante</th><th>Limitación</th></tr></thead><tbody>
<tr><td>Limones</td><td>Calidad que el vendedor conoce y el comprador no (autos usados, seguros, créditos)</td><td>Supone calidad uniforme y un solo precio; en la práctica hay mecanismos de señalización</td></tr>
<tr><td>Costos de búsqueda</td><td>Productos con muchas tiendas y precios difíciles de comparar</td><td>La paradoja de Diamond es extrema; con consumidores informados hay dispersión</td></tr>
<tr><td>Dorfman–Steiner</td><td>Decisión de publicidad con demanda estimada</td><td>No distingue publicidad informativa de persuasiva</td></tr></tbody></table>`
  });

  // ================= BIENES DURABLES =================
  C.durables = `
    <h5>Origen y autor</h5>
    <p>Coase (1972) planteó que un monopolista de un bien durable compite contra sí mismo en el tiempo: si los consumidores son pacientes, el precio tiende al costo marginal (la "conjetura de Coase"). Swan (1970) mostró que un monopolista que arrienda elige la misma durabilidad que una firma competitiva. Bulow (1982) y Stokey (1981) formalizaron el problema de inconsistencia temporal.</p>
    <h5>Idea central</h5>
    <p>Un bien durable que se vende compite con el mismo bien que la firma venderá mañana: el monopolista no puede comprometerse a no bajar el precio después. El poder de mercado se erosiona con el tiempo.</p>
    <h5>Qué significa</h5>
    <p>Las firmas con bienes durables usan arriendo, garantías, planes de recompra o cláusulas de precio más favorable para recuperar su poder de mercado. La política de competencia debe distinguir estas prácticas de las que buscan excluir.</p>
    <h5>Supuestos y límites</h5>
    <p>Los modelos suponen consumidores que anticipan los precios futuros, y un monopolista sin costos; en la práctica hay costos de transacción y reventa que cambian el resultado.</p>
    <h5>Para leer más</h5><p>Coase (1972); Swan (1970); Bulow (1982); Carlton y Perloff (2015), cap. 15.</p>${nota}`;

  D.addCap({
    id: 'durables', parte: P9, orden: 2, titulo: 'Bienes durables y decisiones en el tiempo', ctx: 'durables',
    fams: ['durables'],
    contenido: R`
<h3>2.1 Qué cambia con un bien durable</h3>
<p>Un bien <b>durable</b> da servicio por muchos períodos. Quien lo vende hoy compite con las unidades que venderá mañana, y los consumidores lo saben. Esto cambia las decisiones de precio, durabilidad y forma de vender (venta o arriendo).</p>

<h3>2.2 Durabilidad en competencia y en monopolio</h3>
<ul>
<li>Una firma <b>competitiva</b> elige la durabilidad que minimiza el costo por unidad de servicio: los consumidores la valoran por el servicio que da.</li>
<li>Un <b>monopolista que arrienda</b> elige la misma durabilidad que la firma competitiva (Swan, 1970): cobra por el servicio y no gana nada con bienes que duren menos.</li>
<li>Un monopolista que <b>vende</b> puede preferir menos durabilidad (o fomentar la obsolescencia) para vender de nuevo; pero los consumidores lo anticipan y pagan menos, de modo que el resultado depende de si puede comprometerse.</li>
</ul>

<h3>2.3 El monopolista de un bien durable: la conjetura de Coase</h3>
<p>Un monopolista sin costos vende un bien durable en dos períodos. Los consumidores tienen valoraciones $v\sim U[0,1]$ por el servicio de cada período y descuentan el segundo con $\delta\in[0,1]$. Si la firma vende hoy a $p_1$ y mañana a $p_2$, los consumidores racionales anticipan $p_2$.</p>
<p><b>Segundo período.</b> Si quedan consumidores con $v\in[0,v^*]$ sin comprar, la demanda residual es uniforme en $[0,v^*]$: $p_2$ maximiza $p_2(v^*-p_2)$ y entrega $p_2=v^*/2$.</p>
<p><b>Primer período.</b> El consumidor marginal $v^*$ es indiferente entre comprar hoy y mañana: $v^*-p_1=\delta\,(v^*-p_2)$, de donde $p_1=v^*(1-\delta/2)$. El beneficio total es</p>
$$\pi(v^*)=p_1(1-v^*)+\delta\,p_2(v^*-p_2)=v^*\Big(1-\frac\delta2\Big)(1-v^*)+\frac{\delta}{4}v^{*2}$$
<p>Maximizando: $v^*=\dfrac{2-\delta}{4-3\delta}$. Con $\delta=0$ (consumidores sin paciencia), $v^*=1/2$ y $\pi=1/4$ (monopolio estático). Con $\delta>0$, $\pi$ baja: la firma <b>compite contra sí misma</b>.</p>
<div class="res"><b>Conjetura de Coase.</b> Con más períodos y consumidores pacientes, la firma no puede comprometerse a mantener el precio alto: el precio converge al costo marginal y el beneficio a cero.</div>

<h3>2.4 Cómo recupera su poder el monopolista</h3>
<ul>
<li><b>Arrendar en vez de vender:</b> el arriendo del servicio de cada período recupera el beneficio de monopolio, $\tfrac14$ por período, sin el problema de inconsistencia (la firma retiene la propiedad y no compite con ventas pasadas).</li>
<li><b>Compromisos de precio:</b> cláusulas de precio más favorable (si bajo el precio debo reembolsar a quien compró antes), garantía de precio, planes de recompra.</li>
<li><b>Limitar la producción</b> o reputación de no bajar precios (una cuota de producción creíble).</li>
<li><b>Reducir la durabilidad</b> (obsolescencia programada, mejoras de modelo) para vender de nuevo.</li>
</ul>
<p>Para la política de competencia, estas prácticas son ambiguas: reducen la inconsistencia temporal, pero también pueden ser un modo de ejercer poder de mercado.</p>

<h3>2.5 Mercados de reventa</h3>
<p>Con mercado de bienes usados, la firma compite además con los usados. Una reventa fluida reduce el poder del monopolista que vende. Por eso algunas firmas arriendan o restringen la reventa (ejemplo: la firma Alcoa y el aluminio secundario, caso citado en el libro).</p>

<h3>2.6 Cuándo tiene sentido y limitaciones</h3>
<p>El modelo es relevante para bienes que duran (equipos, autos, libros de texto) en un mercado concentrado. Limitaciones: supone consumidores que anticipan perfectamente y que no hay costos de transacción ni entrada; los resultados con muchos períodos son sensibles al supuesto de compromiso.</p>`
  });

  // ================= PATENTES E INNOVACIÓN =================
  C.innovacion = `
    <h5>Origen y autor</h5>
    <p>Arrow (1962) mostró que una firma en competencia tiene más incentivos a innovar que un monopolista (el "efecto de reemplazo"). Nordhaus (1969) analizó la duración óptima de una patente. Schumpeter (1942) sostuvo que la competencia relevante es la que viene de la innovación ("destrucción creadora"). Las carreras de patentes se modelan desde Loury (1979) y Lee y Wilde (1980) (de memoria).</p>
    <h5>Idea central</h5>
    <p>El conocimiento es un bien público: sin protección, imitar es barato y nadie invierte en innovar. La patente da un monopolio temporal que premia al inventor a costa de un costo estático de poder de mercado.</p>
    <h5>Qué significa</h5>
    <p>Existe un conflicto entre eficiencia estática (precios bajos hoy) y dinámica (más innovación mañana). Distintos instrumentos (patentes, premios, financiamiento público, empresas conjuntas) los equilibran de modo distinto.</p>
    <h5>Supuestos y límites</h5>
    <p>Los modelos simples no incluyen la innovación acumulativa ni la incertidumbre; el diseño óptimo de la política depende de información que el regulador no tiene.</p>
    <h5>Para leer más</h5><p>Arrow (1962); Nordhaus (1969); Schumpeter (1942); Carlton y Perloff (2015), cap. 16.</p>${nota}`;

  D.addCap({
    id: 'innovacion', parte: P9, orden: 3, titulo: 'Patentes, innovación y competencia', ctx: 'innovacion',
    fams: ['innovacion'],
    contenido: R`
<h3>3.1 Por qué hacen falta incentivos para innovar</h3>
<p>Una invención es costosa de producir y barata de copiar. Si cualquiera puede imitarla, el inventor no recupera su inversión y se innova poco. Las <b>patentes</b> dan al inventor el derecho exclusivo a explotar su invención por un tiempo; los <b>derechos de autor</b> protegen las obras; las <b>marcas</b> protegen el nombre. Hay otras formas de incentivar: <b>premios</b>, <b>contratos de investigación</b> financiados públicamente y <b>empresas conjuntas</b> de I+D (que exigen relajar el antitrust).</p>

<h3>3.2 El conflicto entre eficiencia estática y dinámica</h3>
<p>Una patente crea poder de mercado: el inventor cobra más que el costo y se pierde bienestar durante su vigencia (pérdida de eficiencia estática). A cambio se obtiene más innovación (ganancia dinámica). El diseño de la patente (duración y amplitud) busca el equilibrio.</p>
<p><b>Un ejemplo.</b> La demanda es $P=a-Q$ y el costo marginal es $c$. Una innovación lo baja a $c'<c$. Sin patente, la competencia lleva el precio a $c'$ y el beneficio social por período es $\tfrac12(a-c')^2-\tfrac12(a-c)^2$ (ganancia social). Con patente y competidores con costo $c$, el inventor cobra $c$ (el precio límite, si la innovación no es drástica) y vende $a-c$, ganando $\pi=(c-c')(a-c)$. La diferencia entre la ganancia social y $\pi$ es la pérdida estática de la patente. El inventor se apropia de <b>menos</b> que el valor social, así que el incentivo privado es menor que el social; el monopolio temporal no es un premio excesivo, aunque sí distorsiona.</p>

<h3>3.3 El efecto de reemplazo de Arrow</h3>
<p>¿Quién tiene más incentivos a innovar: un monopolista o una firma competitiva? Considera una innovación pequeña que baja el costo en $\Delta$.</p>
<ul>
<li>El <b>monopolista</b> ya gana $\pi_M(c)$; su ganancia por innovar es $\pi_M(c-\Delta)-\pi_M(c)\approx\Delta\,q_M$ (teorema de la envolvente: $d\pi/dc=-q$).</li>
<li>Una firma <b>competitiva</b> con la patente (precio igual al costo de los rivales) gana $\approx\Delta\,Q(c)=\Delta\,q_c$.</li>
</ul>
<p>Como $q_c>q_M$, la firma competitiva tiene más incentivo: el monopolista "se reemplaza a sí mismo", pues la innovación sustituye sus beneficios actuales. Con $P=a-Q$, $q_c=a-c$ y $q_M=(a-c)/2$: el incentivo en competencia es el doble. Es un argumento a favor de la competencia para promover la innovación (Arrow), contrapuesto a la visión schumpeteriana (las firmas grandes pueden financiar I+D).</p>

<h3>3.4 Carreras de patentes y número de firmas</h3>
<p>Cuando varias firmas compiten por inventar primero, el ganador se lleva el premio. Esto genera <b>duplicación</b> (muchas firmas gastan en el mismo objetivo) y, a veces, <b>demasiada</b> inversión en la carrera frente al óptimo social. Si el premio es grande, el gasto agregado puede superar el valor social de la invención. Por eso importa el número óptimo de firmas investigando, que depende de cuánto se acelera el descubrimiento con cada firma adicional.</p>
<p>Además, una firma dominante puede patentar para <b>evitar</b> la entrada de otras (patentes preventivas), y las patentes múltiples superpuestas ("matorral de patentes") pueden frenar la innovación acumulativa.</p>

<h3>3.5 Instrumentos alternativos</h3>
<table class="cmp"><thead><tr><th>Instrumento</th><th>Ventaja</th><th>Limitación</th></tr></thead><tbody>
<tr><td>Patentes</td><td>Recompensan según el valor de mercado; revelan información</td><td>Poder de mercado temporal; carreras; litigios</td></tr>
<tr><td>Premios</td><td>El bien queda de dominio público (sin pérdida estática)</td><td>El regulador debe conocer el valor de la invención</td></tr>
<tr><td>Financiamiento público</td><td>Sin pérdida estática; adecuado para ciencia básica</td><td>Riesgo de elegir mal los proyectos</td></tr>
<tr><td>Empresas conjuntas</td><td>Internalizan externalidades de conocimiento; evitan duplicación</td><td>Riesgo de colusión en el mercado de productos</td></tr></tbody></table>

<h3>3.6 Innovación y estructura de mercado</h3>
<p>La estructura de mercado afecta la innovación y viceversa: las innovaciones cambian cuotas y generan o destruyen poder de mercado (la política de fusiones y de conductas debe considerar la competencia por innovar, además de la de precios). Es un campo donde la evidencia es mixta y los modelos simples sirven más para ordenar los argumentos que para predecir.</p>

<h3>3.7 Cuándo tiene sentido y limitaciones</h3>
<p>El modelo de patente óptima y el efecto de reemplazo son útiles para pensar políticas de propiedad intelectual y la evaluación de fusiones en industrias intensivas en I+D. Limitaciones: no modelan innovación acumulativa ni incertidumbre, y suponen que el regulador conoce el valor de la innovación.</p>`
  });

  // ================= COMERCIO INTERNACIONAL =================
  C.comercio = `
    <h5>Origen y autor</h5>
    <p>Brander y Krugman (1983) mostraron que el <i>dumping recíproco</i> (vender más barato en el exterior) surge de forma natural en oligopolios con comercio intraindustrial. Brander y Spencer (1985) formalizaron la política comercial estratégica: un subsidio a la exportación puede mejorar el bienestar nacional. Viner (1923) definió el <i>dumping</i>. Las leyes antidumping se discuten en el marco de la OMC (de memoria).</p>
    <h5>Idea central</h5>
    <p>El comercio internacional intensifica la competencia y reduce el poder de mercado local, pero también permite discriminar precios entre países y usar políticas comerciales como instrumentos estratégicos.</p>
    <h5>Qué significa</h5>
    <p>La política de competencia y la comercial se cruzan: el antidumping puede proteger al productor local más que a la competencia, y la política estratégica puede mejorar el bienestar nacional a costa del extranjero.</p>
    <h5>Supuestos y límites</h5>
    <p>Los modelos suponen competencia a la Cournot y ausencia de represalias; en la práctica, los subsidios invitan a respuestas del otro país y a guerras comerciales.</p>
    <h5>Para leer más</h5><p>Brander y Krugman (1983); Brander y Spencer (1985); Carlton y Perloff (2015), cap. 18.</p>${nota}`;

  D.addCap({
    id: 'comercio', parte: P9, orden: 4, titulo: 'Comercio internacional, dumping y política estratégica', ctx: 'comercio',
    fams: ['comercio'],
    contenido: R`
<h3>4.1 Razones del comercio</h3>
<p>Los países comercian por <b>ventaja comparativa</b>, por <b>variedad</b> (comercio intraindustrial de productos diferenciados) y por diferencias de precios que permiten arbitraje. Con costos de transporte y aranceles, los mercados nacionales pueden quedar parcialmente separados, lo que permite discriminar precios.</p>

<h3>4.2 Mercados grises y diferencias internacionales de precios</h3>
<p>Una firma que cobra más barato en un país puede ver que los distribuidores reexportan sus productos a un país caro (<b>mercados grises</b>). Para evitarlo, prohíbe la reexportación o restringe la reventa (esta restricción se analiza como restricción vertical en el capítulo {{cap:chicago}}). La reexportación reduce la capacidad de discriminar y, con ello, puede reducir el precio en el país caro, pero también puede reducir la oferta en el país barato.</p>

<h3>4.3 Dumping</h3>
<p><b>Dumping</b> es vender en el exterior a un precio menor que en el mercado interno (o bajo el costo). Puede ser <b>discriminación de precios</b> (el mercado exterior es más elástico) o <b>depredación</b> (para sacar a rivales). Las leyes antidumping sancionan ambos sin distinguirlos, y esto puede proteger al productor nacional y no la competencia.</p>
<p><b>Dumping recíproco (Brander y Krugman).</b> Hay dos mercados idénticos con demanda $P=a-Q$, una firma en cada país con costo marginal $c$, y un costo de transporte $\tau$ por unidad exportada. Cada firma elige cuánto vender en cada mercado (Cournot). En el mercado interno de la firma 1, esta tiene costo $c$ y la rival $c+\tau$:</p>
$$q_{int}=\frac{a-c+\tau}{3},\quad q_{ext}=\frac{a-c-2\tau}{3},\quad P=\frac{a+2c+\tau}{3}$$
<p>El precio neto que recibe la exportadora (sin transporte) es $P-\tau=\frac{a+2c-2\tau}{3}$, <b>menor</b> que el precio doméstico $\frac{a+2c+\tau}{3}$: hay dumping recíproco, sin intención predatoria. Las firmas se invaden mutuamente, el comercio aumenta la competencia (el precio baja respecto del monopolio local $\frac{a+c}{2}$ si hay comercio, $\tau<\frac{a-c}{2}$), y parte del comercio desperdicia recursos de transporte.</p>

<h3>4.4 Aranceles, subsidios y cuotas</h3>
<ul>
<li>Un <b>arancel</b> protege a la industria local y reduce el bienestar en un mercado competitivo (pérdida de eficiencia), pero puede mejorar el bienestar nacional si el país tiene poder de mercado como comprador.</li>
<li>Una <b>cuota</b> de importación es peor que un arancel equivalente en un mercado con poder de mercado: facilita la colusión de los exportadores y crea una renta de escasez.</li>
<li>El comercio puede <b>disciplinar</b> a un monopolio local (la amenaza de importaciones). Por eso las barreras comerciales pueden crear o mantener monopolios.</li>
</ul>

<h3>4.5 Política comercial estratégica (Brander y Spencer)</h3>
<p>Dos firmas, una local y otra extranjera, compiten a la Cournot en un tercer país con demanda $P=a-q_1-q_2$ y costo marginal $c$. El gobierno local subsidia $s$ por unidad exportada. Con el subsidio, el costo local es $c-s$:</p>
$$q_1=\frac{a-c+2s}{3},\quad q_2=\frac{a-c-s}{3},\quad P-c=\frac{a-c-s}{3}$$
<p>El bienestar nacional es el beneficio de la firma menos el costo del subsidio: $W=(P-c+s)q_1-s\,q_1=(P-c)q_1=\dfrac{(a-c+2s)(a-c-s)}{9}$. Maximizando: $a-c-4s=0$, es decir,</p>
<div class="res">$$s^*=\frac{a-c}{4},\qquad W(s^*)=\frac{(a-c)^2}{8}>W(0)=\frac{(a-c)^2}{9}$$</div>
<p>El subsidio actúa como un compromiso que convierte a la firma local en líder de Stackelberg: gana participación de mercado a costa de la extranjera. El resultado es una transferencia entre países, no una ganancia mundial, y es frágil: si el otro país responde subsidiando también, ambos pierden (dilema del prisionero); y depende de que el gobierno conozca los costos y el tipo de competencia.</p>

<h3>4.6 Industrias con externalidades positivas</h3>
<p>Una industria con externalidades (aprendizaje, I+D) puede justificar el subsidio por razones distintas de la estrategia, pero requiere identificar bien las externalidades y evitar la captura por intereses privados.</p>

<h3>4.7 Cuándo tiene sentido y limitaciones</h3>
<p>Estos modelos sirven para entender casos de antidumping, mercados grises y conflictos comerciales en industrias concentradas. Limitaciones: suponen oligopolio de Cournot y ausencia de represalia; los resultados cambian con competencia en precios y con más firmas; la evidencia empírica sobre políticas estratégicas es limitada.</p>`
  });

  // Parte IX en el listado de partes (por si no está)
  if (D.PARTES && D.PARTES.indexOf(P9) < 0) D.PARTES.push(P9);
  const o = { cperfecta: -5, monopolio: -4 };
})();
