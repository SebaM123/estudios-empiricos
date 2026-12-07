// Capítulo de fusiones ampliado: reemplaza el contenido breve del capítulo 'fusiones'. Se carga después de intros/resumenes/notacion.
(function () {
  const D = DASH, R = String.raw;
  const cap = D.caps.find(c => c.id === 'fusiones');
  if (!cap) return;
  const nota = '<p class="nota">Capítulo ampliado a partir de tus apuntes (ApunteOrg: Nevo y Miller–Weinberg; guía final de Montero: alianzas de compra, fusión de distribuidores, conglomerados) y teoría estándar (Williamson, Salant–Switzer–Reynolds, Farrell–Shapiro, Werden, Chen–Rey). Los números de los ejemplos son ilustrativos; verifica las citas y los umbrales vigentes antes de usarlos en un trabajo formal.</p>';

  cap.fams = ['fusiones', 'fusiones2'];
  cap.casos = { fusiones: [0] };
  cap.sims = [{ nombre: 'Fusión en Cournot: precio, beneficios y sinergias', modulo: 'sim_fusion' }];
  cap.contenido = R`
<h3>FU.1 Qué es una fusión y por qué se controla</h3>
<p>Una <b>fusión</b> (o concentración) reúne bajo un mismo control a empresas antes independientes: adquisiciones, fusiones propiamente tales, empresas conjuntas o la toma de control de una parte. A diferencia de una conducta (que se sanciona después), el <b>control de fusiones es preventivo</b>: la autoridad evalúa <i>antes</i> de que ocurra qué pasará con la competencia. Eso obliga a <b>predecir</b> con modelos.</p>
<table class="cmp"><thead><tr><th>Tipo</th><th>Qué reúne</th><th>Preocupación principal</th><th>Posible beneficio</th></tr></thead><tbody>
<tr><td><b>Horizontal</b></td><td>Competidores directos</td><td>Efectos unilaterales y coordinados; menos rivales</td><td>Eficiencias de costo, escala, alcance</td></tr>
<tr><td><b>Vertical</b></td><td>Proveedor y cliente</td><td>Cierre del mercado (insumo o clientes)</td><td>Eliminar la doble marginalización; mejor coordinación</td></tr>
<tr><td><b>Conglomerada</b></td><td>Productos relacionados o complementarios</td><td>Paquetes y ventas atadas; poder de negociación</td><td>Conveniencia (one-stop shopping)</td></tr></tbody></table>
<p>El trade-off clásico (Williamson, 1968): una fusión puede subir el precio (pérdida de bienestar) pero también bajar costos (ganancia). El análisis es una <b>ponderación</b> de ambos efectos bajo el estándar que use la autoridad (excedente del consumidor o total).</p>

<h3>FU.2 La secuencia de análisis</h3>
<ol>
<li><b>Mercado relevante</b> (producto y geografía) y participaciones.</li>
<li><b>Concentración:</b> filtros de HHI y $\Delta HHI$. Sirven para decidir qué casos merecen estudio detallado, no para aprobar o rechazar.</li>
<li><b>Efectos unilaterales:</b> ¿la firma fusionada subirá precios aunque nadie coordine?</li>
<li><b>Efectos coordinados:</b> ¿se facilita la colusión (tácita o explícita)?</li>
<li><b>Entrada y expansión:</b> ¿pueden rivales o nuevos entrantes disciplinar el precio a tiempo?</li>
<li><b>Poder de compra</b> (monopsonio) y, si es vertical o conglomerada, <b>cierre del mercado</b>.</li>
<li><b>Eficiencias y otras defensas</b> (empresa en crisis).</li>
<li><b>Remedios</b> si se aprueba con condiciones.</li>
</ol>
<p>En Chile la notificación es obligatoria y previa cuando se superan umbrales de ventas, con una Fase 1 de filtro y una Fase 2 de análisis en profundidad (capítulo {{cap:chile}}).</p>

<h3>FU.3 Mercado relevante: el monopolista hipotético</h3>
<p>Un conjunto de productos es un <b>mercado relevante</b> si un monopolista hipotético de todos ellos podría subir el precio entre 5 % y 10 % de forma rentable y durable (SSNIP). Rentable significa que la pérdida efectiva de ventas es menor que la <b>pérdida crítica</b>:</p>
$$CL=\frac{\Delta p}{\Delta p+m},\qquad m=\frac{p-c}p\ \text{(margen)}$$
<p>Intuición: subir el precio $\Delta p$ gana $\Delta p$ por unidad que se sigue vendiendo y pierde el margen $m$ por cada unidad que se deja de vender. <b>Ejemplo:</b> $m=40\,\%$ y $\Delta p=10\,\%$ dan $CL=\frac{0{,}10}{0{,}10+0{,}40}=20\,\%$. Si la elasticidad de la demanda de ese conjunto es 1,5, la pérdida efectiva es $15\,\%\lt20\,\%$ y la subida es rentable: el conjunto es un mercado. Si fuera 2,5, la pérdida sería $25\,\%\gt20\,\%$ y la subida no sería rentable: hay que ampliar el conjunto. La <b>elasticidad crítica</b> es $CL/\Delta p=2$.</p>
<p><b>Falacia del celofán.</b> Si se parte del precio actual y la firma ya ejerce poder de mercado, la demanda ya es elástica en ese precio y el mercado se define demasiado amplio. Hay que partir del precio competitivo o ajustar por ello.</p>

<h3>FU.4 Concentración: HHI y los filtros</h3>
$$HHI=\sum_is_i^2\cdot10\,000,\qquad \Delta HHI=2\,s_1s_2\cdot10\,000$$
<p><b>Ejemplo.</b> Cinco empresas con participaciones 30, 25, 20, 15 y 10 %: $HHI=900+625+400+225+100=2\,250$. Si se fusionan las de 15 % y 10 %, $\Delta HHI=2\cdot15\cdot10=300$ y el HHI posterior es $2\,550$.</p>
<p>Con Cournot, el Lerner promedio ponderado es $\bar L=HHI/\varepsilon$: eso justifica el HHI como filtro. Los umbrales de cada autoridad cambian; la guía de la FNE (según tus apuntes, 2022) exige un análisis más detallado si el HHI posterior supera 2.500 con $\Delta HHI\ge100$, o está entre 1.500 y 2.500 con $\Delta HHI\ge200$ (verifica su vigencia). Con el ejemplo anterior (2.550 y 300), el caso <b>pasa el filtro</b> y requiere análisis detallado. <b>Límite:</b> el HHI mide participaciones, no la cercanía de la competencia entre las partes: dos firmas pequeñas muy parecidas pueden importar más que dos grandes distintas.</p>

<h3>FU.5 Efectos unilaterales en Cournot: la paradoja de la fusión</h3>
<p>Con demanda lineal $P=a-Q$, $n$ firmas idénticas con costo $c$ y $A=a-c$: precio $P=c+\frac A{n+1}$ y beneficio por firma $\frac{A^2}{(n+1)^2}$. Si dos firmas se fusionan y <b>no hay sinergias</b>, quedan $n-1$ firmas y la fusionada produce como una firma más. ¿Le conviene a las partes?</p>
<table class="cmp"><thead><tr><th>Fusión</th><th>Beneficio antes (las dos partes), en $A^2$</th><th>Beneficio después (la fusionada), en $A^2$</th><th>¿Rentable?</th></tr></thead><tbody>
<tr><td>2 a 1 (monopolio)</td><td>$2/9=0{,}222$</td><td>$1/4=0{,}250$</td><td>Sí</td></tr>
<tr><td>3 a 2</td><td>$2/16=0{,}125$</td><td>$1/9=0{,}111$</td><td>No</td></tr>
<tr><td>4 a 3</td><td>$2/25=0{,}080$</td><td>$1/16=0{,}063$</td><td>No</td></tr>
<tr><td>5 a 4</td><td>$2/36=0{,}056$</td><td>$1/25=0{,}040$</td><td>No</td></tr></tbody></table>
<div class="res"><b>Paradoja (Salant, Switzer y Reynolds, 1983).</b> Con Cournot y sin sinergias, una fusión de pocas firmas <b>no es rentable para las partes</b>: al reducir su producción para subir el precio, los rivales (que no se fusionan) aumentan la suya y capturan el alza. Solo es rentable si la fusión reúne una parte muy grande de la industria (del orden de 80 %). La lección para la autoridad: si una fusión pequeña igual se propone, suele haber <b>eficiencias</b> o razones no estructurales (efectos coordinados, poder de compra).</div>
<p><b>Ejemplo numérico</b> ($a=100$, $c=40$, $n=3$): antes $P=40+\frac{60}4=55$ y $Q=45$; después del 3 a 2 sin sinergias, $P=40+\frac{60}3=60$ ($+9{,}1\,\%$) y $Q=40$.</p>
<p><b>Cuánto ahorro de costos neutraliza el alza.</b> Si la firma fusionada baja su costo en $\Delta c$ y el precio no debe subir, se necesita</p>
$$\Delta c=\frac{a-c}{n+1}$$
<p>En el ejemplo, $\Delta c=\frac{60}4=15$, o sea <b>37,5 % del costo</b>: un ahorro muy grande para lograrse solo por la fusión.</p>

<h3>FU.6 Efectos unilaterales con productos diferenciados</h3>
<p>Cuando los productos son sustitutos imperfectos, importa <b>qué tan cerca compiten las partes</b>. Antes de la fusión, la firma 1 fija su precio sin considerar que, al subirlo, parte de las ventas perdidas pasan al producto 2 (de otra firma). Después de la fusión, esas ventas "se quedan en casa", y la firma fusionada tiene incentivo a subir el precio. La condición de primer orden con propiedad conjunta (capítulo {{cap:condif}}) lo muestra con la matriz $\Omega$ de propiedad.</p>
<p><b>Razón de desvío</b> $D_{12}$: fracción de las ventas perdidas por el producto 1 al subir su precio que pasan al 2. <b>GUPPI</b> (presión alcista del precio, normalizada):</p>
$$GUPPI_1=D_{12}\cdot\frac{p_2-c_2}{p_1}$$
<p><b>Ejemplo.</b> $D_{12}=0{,}30$, $p_1=p_2=10$ y $c_2=6$ (margen del producto 2 de 4): $GUPPI_1=0{,}30\cdot\frac4{10}=0{,}12$ (12 %). Un valor sobre 5 % se suele usar como señal de preocupación. Con eficiencias de costo $E$ (como fracción del costo del producto 1, $c_1=6$), el <b>UPP</b> es $UPP_1=D_{12}(p_2-c_2)-E\,c_1$; con $E=10\,\%$: $1{,}2-0{,}6=0{,}6\gt0$, aún hay presión alcista.</p>
<p>Con <b>logit</b> (cuotas $s_j$, sensibilidad al precio $\alpha$), el margen de equilibrio es $\frac1{\alpha(1-s_j)}$ y, si se fusionan las firmas 1 y 2, $\frac1{\alpha(1-s_1-s_2)}$. Con $s_1=s_2=s_3=0{,}2$ (bien externo 0,4) y $\alpha=1$: el margen pasa de $1{,}25$ a $1{,}67$ (+33 %, antes del reequilibrio de precios). El logit da la sustitución proporcional a las cuotas (IIA); si la cercanía real difiere, hay que usar logit anidado o BLP (capítulos {{cap:nested}} y {{cap:blp}}).</p>

<h3>FU.7 Efectos coordinados</h3>
<p>Una fusión puede facilitar que los rivales coludan, al reducir su número o al eliminar a una empresa disruptiva (<i>maverick</i>). Con estrategia gatillo, la colusión se sostiene si $\delta\ge\delta^*$; con $n$ firmas simétricas que comparten el beneficio de monopolio, $\delta^*=1-\frac1n$. Una fusión de 3 a 2 baja el umbral de $0{,}67$ a $0{,}50$: la colusión es sostenible con firmas más impacientes.</p>
<p><b>Miller y Weinberg (2017)</b> descomponen el efecto en cuatro mecanismos (según tus apuntes): (i) <b>cuota de mercado</b> (+): la fusionada tiene más que perder desviándose; (ii) <b>mitigación de desviación</b> (+): menos rivales a quienes quitar clientes; (iii) <b>convergencia</b> (−): si las partes tenían costos muy distintos, el mercado queda más heterogéneo y coordinar es más difícil; (iv) <b>perfil de costos</b> (eficiencias): depende de su magnitud. Insight: <b>conviene coludir con quienes se parecen</b>.</p>
<p>Los factores que facilitan la coordinación (pocas firmas, simetría, transparencia de precios, interacción repetida, contacto multimercado, barreras a la entrada) se estudian en el capítulo {{cap:colusion}}.</p>

<h3>FU.8 Eficiencias</h3>
<p>Para pesar en el análisis, las eficiencias deben ser <b>verificables</b>, <b>específicas de la fusión</b> (no alcanzables de otro modo) y <b>traspasadas</b> al consumidor. Distinguir:</p>
<ul>
<li><b>Reducciones de costo marginal</b> (traspasables en parte a precios) frente a <b>ahorros de costos fijos</b> (rara vez se traspasan).</li>
<li><b>Estándar:</b> con excedente total, una eficiencia pequeña puede compensar; con excedente del consumidor, se exige que el precio no suba.</li>
</ul>
<p><b>Trade-off de Williamson, con números.</b> Mercado competitivo con $P=c=10$ y $Q=100$, elasticidad 1. La fusión sube el precio 5 % ($10{,}5$) y baja la cantidad a $95$. El peso muerto es el triángulo $\frac12\cdot0{,}5\cdot5=1{,}25$. Un ahorro de costo de $s$ por unidad vendida compensa si $95\,s\ge1{,}25$, o sea $s\ge0{,}013$: <b>apenas 0,13 % del costo</b>. Pero el excedente del consumidor cae $0{,}5\cdot95+1{,}25\approx48{,}8$ (parte es transferencia al vendedor). Bajo el estándar del consumidor, la misma fusión sería rechazada salvo que el ahorro se traspase casi por completo.</p>
<p><b>Defensa de empresa en crisis</b> (<i>failing firm</i>): si una parte saldría del mercado de todos modos y no hay un comprador menos dañino, la fusión puede aprobarse. Exige probar la inviabilidad y la ausencia de alternativas.</p>

<h3>FU.9 Fusiones verticales</h3>
<p>Dos fuerzas opuestas:</p>
<ul>
<li><b>Eliminación de la doble marginalización.</b> Si el proveedor y el distribuidor son monopolios sucesivos, cada uno agrega su margen. Con $P=10-Q$, costo $c=2$ y precios mayoristas lineales: $w=6$, precio final $p=8$, $Q=2$; ganancias $8$ (proveedor) y $4$ (distribuidor). Integrados: $p=6$, $Q=4$ y beneficio 16. <b>El precio baja de 8 a 6</b>: la integración beneficia a los consumidores.</li>
<li><b>Cierre del mercado (foreclosure).</b> El integrado puede negarse a vender el insumo a los rivales del distribuidor, o encarecerlo (<i>raising rivals' costs</i>; capítulo {{cap:estrategia}}), o dejar de comprar a proveedores rivales.</li>
</ul>
<p>Se evalúa si el integrado <b>puede</b> (capacidad), si <b>le conviene</b> (incentivo, la renta perdida frente a la ganada) y si el efecto es <b>dañino</b> (el rival no tiene alternativa). Sus modelos de negociación (Horn–Wolinsky, Nash-in-Nash; capítulo {{cap:verticales}}) muestran que el efecto depende de si los bienes son sustitutos o complementos.</p>
<h4>Alianza de compra frente a fusión de distribuidores</h4>
<p>De tu guía final: una <b>central de compras</b> (por ejemplo, de farmacias frente a laboratorios) negocia un menor precio mayorista $w$ y las farmacias <b>siguen compitiendo</b> en precios finales: el menor costo tiende a pasar a precios. Una <b>fusión</b> de los distribuidores, en cambio, elimina la competencia minorista: aunque baje $w$, el precio final no necesariamente baja y suele subir. Error común: <b>confundir una alianza de compra con una fusión</b>, o asumir que más poder de compra es siempre malo.</p>

<h3>FU.10 Fusiones conglomeradas y one-stop shopping</h3>
<p>Dos mercados independientes con dos firmas cada uno (Bertrand, costo $c$); los consumidores quieren una unidad de cada producto y enfrentan un costo de visitar cada tienda $s\in[0,\bar s]$. Si $A_1$ y $A_2$ se fusionan y <b>venden solo paquetes</b>, quienes tienen costo $s$ alto prefieren comprar ambos productos en un solo lugar, y el conglomerado cobra una prima: $P_A\gt p_1+p_2$. Con $s$ uniforme y $c=0$: el consumidor indiferente tiene $s^*=\frac{\bar s}3$, el precio individual de los rivales es $p_B=\frac{\bar s}6$ y el del paquete $P_A=\frac{2\bar s}3$.</p>
<p>Antes de fusionarse, las firmas $A_1$ y $A_2$ ganaban casi nada (competencia a la Bertrand); fusionadas con paquetes obtienen una renta: <b>la fusión es rentable endógenamente</b>, y empuja a $B_1$ y $B_2$ a fusionarse también para no quedar en desventaja. Para el consumidor hay un trade-off: precios más altos para quienes tienen $s$ bajo y un ahorro de visitas para quienes tienen $s$ alto. Conclusión: <b>no basta con "la fusión sube precios"</b>; hay que mirar la distribución de $s$ (conveniencia).</p>

<h3>FU.11 Poder de compra, entrada y remedios</h3>
<ul>
<li><b>Poder de compra:</b> una fusión de compradores puede reducir el precio de compra por debajo del competitivo (monopsonio, capítulo {{cap:monopsonio}}); daña a los proveedores y, si reduce la cantidad, también al consumidor final.</li>
<li><b>Entrada.</b> Para neutralizar un alza de precios debe ser <b>oportuna</b> (a tiempo), <b>probable</b> (rentable) y <b>suficiente</b> (en escala). Las barreras (costos hundidos, regulación, acceso a insumos) la limitan.</li>
<li><b>Remedios.</b> Estructurales (desinversión de activos o tiendas a un comprador idóneo) y conductuales (acceso a insumos, no discriminación, <i>firewalls</i>). Los estructurales son preferidos: los conductuales requieren supervisión continua.</li>
</ul>

<h3>FU.12 Simulación de fusiones y evidencia</h3>
<p>La <b>simulación</b> estima demanda (logit, logit anidado, BLP), recupera costos con la condición de primer orden y recalcula el equilibrio con la nueva propiedad (capítulo {{cap:condif}}). Un caso clásico (según tus apuntes, Nevo, 2001; cereales listos para comer, con alta concentración y márgenes de 45 %): una fusión Post–Nabisco subiría precios entre 1,5 % y 3,1 %, y una reducción de costos de 5 % la neutralizaría; GM–Nabisco subiría 7,5 % y requeriría una baja de costos mayor que 10 %; GM–Chex subiría 12,2 % el precio de Chex; con Quaker Oats, entre 40 % y 70 %. La <b>lección</b>: el efecto depende de qué tan cerca compiten las marcas fusionadas (diversión), no solo de la cuota.</p>
<p><b>Evaluación ex post:</b> comparar precios antes y después con grupo de control (diferencias en diferencias) para verificar si las predicciones fueron correctas. Sirve para calibrar las herramientas ex ante.</p>

<h3>FU.13 Resumen y checklist</h3>
<table class="cmp"><thead><tr><th>Tipo de efecto</th><th>Cuándo aparece</th><th>Herramienta</th><th>Qué lo reduce</th></tr></thead><tbody>
<tr><td>Unilateral (homogéneo)</td><td>Pocas firmas, cuotas grandes</td><td>HHI, Cournot; paradoja de la fusión</td><td>Entrada, eficiencias</td></tr>
<tr><td>Unilateral (diferenciado)</td><td>Partes son sustitutos cercanos</td><td>Razón de desvío, GUPPI/UPP, simulación</td><td>Reposicionamiento, eficiencias, entrada</td></tr>
<tr><td>Coordinado</td><td>Mercado transparente, simétrico y estable</td><td>Condición de incentivos $\delta\ge\delta^*$</td><td>Mavericks, compradores poderosos, heterogeneidad</td></tr>
<tr><td>Vertical</td><td>Insumo esencial o cliente grande</td><td>Capacidad, incentivo y daño de cerrar</td><td>Doble marginalización eliminada; alternativas</td></tr>
<tr><td>Conglomerado</td><td>Paquetes y one-stop shopping</td><td>Modelos de paquetes y costos de visita</td><td>Conveniencia para el consumidor</td></tr></tbody></table>
<ol>
<li>¿Cuál es el mercado y cómo compiten las partes (cercanía)?</li>
<li>¿Qué efecto domina: unilateral, coordinado, vertical, conglomerado?</li>
<li>¿La entrada o los rivales disciplinan el precio a tiempo?</li>
<li>¿Las eficiencias son verificables, propias de la fusión y traspasadas?</li>
<li>¿Qué estándar se aplica y qué remedios resuelven el problema?</li>
</ol>
<div class="res"><b>En una frase.</b> Controlar una fusión es predecir si el precio subirá (por menos rivales, cercanía de las partes, coordinación o cierre del mercado) y ponderarlo con lo que baja el costo, con filtros (HHI, GUPPI) para escoger qué casos estudiar y simulaciones para cuantificar los que importan.</div>${nota}`;

  const add = (o, k, v) => { if (o) o[k] = v; };
  add(D.intros, 'fusiones', {
    q: 'El <b>control de fusiones</b> es la evaluación previa que hace la autoridad de operaciones que reúnen empresas independientes, para saber si disminuirán la competencia.',
    p: 'Es la herramienta preventiva de la política de competencia: evita que se forme poder de mercado que luego sería difícil de deshacer. Obliga a predecir con modelos, a distinguir tipos de efectos y a ponderar eficiencias.',
    c: 'Responde: ¿subirán los precios? ¿Por qué mecanismo (unilateral, coordinado, vertical, conglomerado)? ¿Las eficiencias compensan? ¿Qué condiciones resolverían el problema?',
    r: [['poder', 'concentración y poder de mercado'], ['condif', 'simulación de fusiones con productos diferenciados'], ['colusion', 'efectos coordinados'], ['verticales', 'fusiones verticales'], ['chile', 'el procedimiento en Chile']]
  });
  add(D.resumenes, 'fusiones', ['El análisis sigue un orden: mercado relevante, concentración, efectos unilaterales y coordinados, entrada, poder de compra, eficiencias y remedios.', 'Con Cournot y sin sinergias, una fusión pequeña no es rentable para las partes (paradoja de la fusión); neutralizar el alza exige un ahorro grande de costos, $\\Delta c=(a-c)/(n+1)$.', 'Con diferenciación importa la cercanía: razón de desvío, GUPPI y simulación; HHI y filtros solo seleccionan casos.', 'Coordinados: la fusión baja $\\delta^*$ y elimina mavericks. Verticales: elimina la doble marginalización pero puede cerrar el mercado. Alianza de compra no es lo mismo que fusión.']);
  add(D.notacion, 'fusiones', [['HHI, $\\Delta HHI$', 'índice de concentración y su cambio por la fusión, $2s_1s_2\\cdot10\\,000$'], ['SSNIP', 'aumento pequeño y significativo no transitorio del precio'], ['$CL$', 'pérdida crítica de ventas, $\\Delta p/(\\Delta p+m)$'], ['$D_{12}$', 'razón de desvío: fracción de ventas que pasa del producto 1 al 2'], ['GUPPI, UPP', 'presión alcista del precio; el UPP descuenta eficiencias'], ['$\\delta^*$', 'factor de descuento crítico para sostener la colusión'], ['$\\Delta c$', 'ahorro de costo necesario para neutralizar el alza de precio'], ['Maverick', 'empresa disruptiva que impide la coordinación']]);
})();
