// Capítulo de diferenciación de productos ampliado: reemplaza el contenido del capítulo 'diferenciacion'. Se carga después de intros/resumenes/notacion.
(function () {
  const D = DASH, R = String.raw;
  const cap = D.caps.find(c => c.id === 'diferenciacion');
  if (!cap) return;
  const nota = '<p class="nota">Capítulo ampliado a partir de tus apuntes de Montero (sistemas de demanda y microfundamentos, Hotelling y diferenciación endógena, Salop, Chen y Riordan, farmacias populares) y teoría estándar (d\'Aspremont–Gabszewicz–Thisse, Shaked y Sutton, Singh y Vives, Schmalensee). Los números de los ejemplos son ilustrativos; verifica las citas antes de usarlas en un trabajo formal.</p>';

  cap.fams = ['difmercado', 'hotelling', 'hotelling2', 'diferenciacion2'];
  cap.casos = undefined;
  cap.sims = (cap.sims || []).concat([{ nombre: 'Cercanía, fusión y tipo de competencia', modulo: 'sim_difg' }]);
  cap.contenido = R`
<h3>DI.1 Qué es la diferenciación y por qué importa</h3>
<p>En casi todos los mercados los productos no son idénticos. Con productos homogéneos, un precio apenas mayor que el del rival hace perder todos los clientes; con productos <b>diferenciados</b>, cada firma tiene clientes que prefieren su variedad y que no se van por una diferencia pequeña de precio. La consecuencia es que la competencia en precios <b>no elimina el margen</b> y cada firma tiene cierto poder de mercado (la paradoja de Bertrand desaparece).</p>
<table class="cmp"><thead><tr><th>Tipo</th><th>Qué significa</th><th>Ejemplos</th><th>Modelos</th></tr></thead><tbody>
<tr><td><b>Horizontal</b></td><td>Los consumidores discrepan sobre cuál variedad es mejor</td><td>Sabor, ubicación, marca, diseño</td><td>Hotelling, Salop, logit, utilidad cuadrática</td></tr>
<tr><td><b>Vertical</b></td><td>Todos coinciden en que una variedad es mejor (calidad)</td><td>Versiones básica y premium; tecnología</td><td>Mussa–Rosen, Shaked–Sutton</td></tr>
<tr><td><b>Exógena</b></td><td>Los productos ya están dados</td><td>Marcas establecidas</td><td>Bertrand diferenciado</td></tr>
<tr><td><b>Endógena</b></td><td>Las firmas eligen cuán diferentes ser</td><td>Ubicación de tiendas; lanzamiento de marcas</td><td>Juego de dos etapas</td></tr></tbody></table>
<p>Tres preguntas guían el capítulo: <b>¿cuánto margen</b> deja la diferenciación? <b>¿cuán diferenciadas</b> deciden ser las firmas? <b>¿cómo se mide</b> la cercanía entre productos, que es lo que importa para precios, fusiones y entrada?</p>

<h3>DI.2 Sistemas de demanda y microfundamentos</h3>
<p>Con $n$ productos, la demanda del bien $i$ depende del vector de precios, $D_i(p)$. Los bienes son <b>sustitutos brutos</b> si $\partial D_i/\partial p_j\gt0$ (subir el precio del rival me da clientes) y <b>complementos</b> si es negativo.</p>
<p><b>Microfundamento.</b> Un consumidor representativo maximiza $U(q)-p\cdot q$ con $U$ suave y cóncava; la condición de primer orden da la demanda inversa $p_i=\partial U/\partial q_i$, y la simetría de efectos cruzados, $\partial P_i/\partial q_j=\partial P_j/\partial q_i$. Con <b>utilidad cuadrática</b></p>
$$U=\varepsilon_1q_1+\varepsilon_2q_2-\tfrac12\big(\beta_1q_1^2+2\gamma q_1q_2+\beta_2q_2^2\big)$$
<p>la demanda inversa es $p_i=\varepsilon_i-\beta_iq_i-\gamma q_j$, con $\gamma\gt0$ (sustitutos), $\gamma\lt0$ (complementos) y $\gamma=0$ (bienes no relacionados). El grado de diferenciación (con productos simétricos) es $\gamma^2/(\beta_1\beta_2)\in[0,1]$: 0 es totalmente diferenciado y 1, sustitutos perfectos. Invirtiendo con $\Delta=\beta_1\beta_2-\gamma^2\gt0$:</p>
$$q_i=a_i-b_ip_i+c\,p_j,\qquad b_i=\frac{\beta_j}{\Delta},\ \ c=\frac\gamma\Delta$$
<p><b>Ejemplo:</b> $\varepsilon=10$, $\beta=2$, $\gamma=1$: $\Delta=3$, $b=\frac23$, $c=\frac13$, $a=\frac{10}3$ y diferenciación $\frac14$. Otros microfundamentos: <b>CES</b> (preferencia por variedad, Dixit–Stiglitz), <b>logit</b> (consumidores con gustos aleatorios; capítulo {{cap:logit}}) y <b>Hotelling</b> (costos de transporte; DI.4).</p>

<h3>DI.3 Competencia en precios con diferenciación</h3>
<p>Con las demandas $q_i=\alpha-\beta p_i+\gamma p_j$ ($\beta\gt\gamma\ge0$) y costo marginal $c$, la firma $i$ resuelve $\max(p_i-c)(\alpha-\beta p_i+\gamma p_j)$ y su mejor respuesta es $p_i=\frac{\alpha+\beta c+\gamma p_j}{2\beta}$. Es <b>creciente</b>: los precios son <b>complementos estratégicos</b>. El equilibrio simétrico es</p>
$$p^*=\frac{\alpha+\beta c}{2\beta-\gamma},\qquad q^*=\alpha-(\beta-\gamma)p^*,\qquad \frac{p^*-c}{p^*}=\frac1{\varepsilon_{ii}}$$
<p>con $\varepsilon_{ii}=\beta p^*/q^*$ la elasticidad propia. <b>Ejemplo:</b> $\alpha=20$, $\beta=2$, $\gamma=1$, $c=5$: $p^*=10$, $q^*=10$, $\varepsilon_{ii}=2$, $\varepsilon_{ij}=\gamma p/q=1$, margen $50\,\%=1/\varepsilon_{ii}$.</p>
<p><b>Efecto puro de la cercanía.</b> Para aislar cuán parecidos son los productos sin cambiar el tamaño del mercado se usa la forma normalizada $p_i=a-q_i-g\,q_j$ ($g\in[0,1]$). Con $a=10$ y $c=2$:</p>
<table class="cmp"><thead><tr><th>Sustitución $g$</th><th>Precio Bertrand</th><th>Precio Cournot</th><th>Precio tras fusión (monopolio conjunto)</th><th>Alza por fusión</th></tr></thead><tbody>
<tr><td>0 (independientes)</td><td>6,00</td><td>6,00</td><td>6</td><td>0 %</td></tr>
<tr><td>0,3</td><td>5,29</td><td>5,48</td><td>6</td><td>+13 %</td></tr>
<tr><td>0,5</td><td>4,67</td><td>5,20</td><td>6</td><td>+29 %</td></tr>
<tr><td>0,9</td><td>2,73</td><td>4,76</td><td>6</td><td>+120 %</td></tr>
<tr><td>1 (homogéneo)</td><td>2,00 (= $c$)</td><td>4,67</td><td>6</td><td>+200 %</td></tr></tbody></table>
<div class="res"><b>Dos lecciones.</b> (i) <b>Cuanto más cercanos los productos, menor el margen</b> de equilibrio, hasta llegar a Bertrand ($p=c$) en el límite homogéneo. (ii) La <b>fusión</b> de dos productos cercanos sube mucho más el precio (+120 % con $g=0{,}9$) que la de dos lejanos (+13 % con $g=0{,}3$): lo que importa es la <b>cercanía</b>, no solo la participación. Bertrand es más competitivo que Cournot con sustitutos (capítulo {{cap:oligopolio}}).</div>

<h3>DI.4 Hotelling: la ciudad lineal</h3>
<p>Consumidores uniformes en $[0,1]$; la firma 1 en $a$ y la 2 en $1-b$ (con $L=1-a-b$ la distancia entre ellas); comprar a una firma a distancia $d$ cuesta $t\,d^2$ (transporte <b>cuadrático</b>). El consumidor indiferente es</p>
$$\hat x=\frac{1+a-b}2+\frac{p_2-p_1}{2tL}$$
<p>Las demandas son $D_1=\hat x$ y $D_2=1-\hat x$, y cada firma maximiza $(p_i-c)D_i$. El equilibrio es</p>
$$p_1^*=c+tL\Big(1+\frac{a-b}3\Big),\qquad p_2^*=c+tL\Big(1-\frac{a-b}3\Big)$$
<p>Con las firmas en los extremos ($a=b=0$, $L=1$): $p^*=c+t$ y $\pi^*=t/2$; con $c=2$ y $t=3$, $p^*=5$ y $\pi^*=1{,}5$. <b>El margen crece con $t$</b>: la diferenciación (costo de transporte) suaviza la competencia; si $t\to0$, vuelve Bertrand. Si las firmas se acercan al centro ($a=b=\frac14$, $L=\frac12$): $p^*=c+\frac t2=3{,}5$ y $\pi^*=\frac t4=0{,}75$: <b>la mitad del beneficio</b>.</p>

<h3>DI.5 Diferenciación endógena: ¿dónde ubicarse?</h3>
<p>Si las firmas eligen primero la ubicación y luego los precios, la decisión de moverse hacia el centro tiene dos efectos:</p>
<ul>
<li><b>Efecto directo (de cuota):</b> acercarse al centro le da más consumidores a precios dados.</li>
<li><b>Efecto estratégico (de precios):</b> acercarse al rival lo hace un sustituto más cercano y lo lleva a bajar su precio, lo que perjudica a la firma.</li>
</ul>
<p>Hotelling (1929) concluyó que las firmas se juntarían en el centro (<i>principio de mínima diferenciación</i>), pero con transporte lineal ese resultado falla. Con transporte cuadrático (d'Aspremont, Gabszewicz y Thisse, 1979), el efecto estratégico domina: la derivada del beneficio respecto de la ubicación es $\frac{d\pi_1}{da}=-\frac t{18}(3+a-b)(1+3a+b)\lt0$, de modo que cada firma quiere moverse hacia su extremo. El equilibrio es la <b>máxima diferenciación</b>: las firmas se alejan para <b>relajar la competencia en precios</b>. Con $a=b=0$ la derivada es $-t/6\lt0$.</p>

<h3>DI.6 Diferenciación vertical: calidad</h3>
<p>Si los consumidores coinciden en que una variedad es mejor pero difieren en cuánto valoran la calidad, las firmas se diferencian en calidad para segmentar el mercado. Sea $U=\theta s-p$ con $\theta\sim U[0,1]$ y calidades $s_1\lt s_2$ (con costo marginal cero). El consumidor indiferente entre ambas es $\theta=\frac{p_2-p_1}{s_2-s_1}$. Los precios de equilibrio, con $\Delta=s_2-s_1$, son</p>
$$p_1=\frac{s_1\Delta}{4s_2-s_1},\qquad p_2=\frac{2s_2\Delta}{4s_2-s_1}$$
<p>y los beneficios, $\pi_1=\frac{s_1s_2\Delta}{(4s_2-s_1)^2}$, $\pi_2=\frac{4s_2^2\Delta}{(4s_2-s_1)^2}$. <b>Ejemplo:</b> $s_1=1$, $s_2=2$: $p_1=\frac17\approx0{,}14$, $p_2=\frac47\approx0{,}57$, $\pi_1\approx0{,}041$ y $\pi_2\approx0{,}327$. Si $s_2=3$, ambos precios y beneficios suben ($\pi_1\approx0{,}050$, $\pi_2\approx0{,}595$): <b>la diferenciación vertical suaviza la competencia</b>. Por eso las firmas escogen calidades distintas aunque la tecnología permitiría igualarlas (Shaked y Sutton, 1982), y hay versiones básica y premium. La firma de mayor calidad gana más. <i>Propiedad de finitud:</i> con costos de calidad crecientes, el número de firmas que sobreviven con rentabilidad es finito aun si el mercado es muy grande (la competencia en calidad es una competencia costosa).</p>

<h3>DI.7 Variedad, entrada y bienestar</h3>
<p><b>Salop</b> (círculo de largo 1 con $N$ firmas equiespaciadas): $D_i=\frac1N+\frac{p_{i+1}+p_{i-1}-2p_i}{2t}$, $p^*=c+\frac tN$ y $\pi^*=\frac t{N^2}$. El precio cae con $N$, pero la competencia es <b>local</b>: cada firma solo compite con sus dos vecinas. Con costo fijo $F$ y entrada libre, $\pi^*=F$ da $N^*=\sqrt{t/F}$; el óptimo social (minimizar el costo de transporte $\frac t{4N}$ más $NF$) es $N^o=\frac{N^*}2$. <b>Hay exceso de variedad</b>: cada entrante le quita clientes a sus vecinos sin que eso sea un beneficio social. Con $t=4$ y $F=1$: $N^*=2$ y $N^o=1$; con valores mayores del cociente $t/F$ el exceso crece.</p>
<p><b>Proliferación de marcas</b> (Schmalensee, 1978): las firmas establecidas pueden lanzar muchas variedades para ocupar el espacio de productos y disuadir la entrada (cereales listos para comer: 67 marcas nuevas en los años 80, según tus apuntes). Es una forma de diferenciación estratégica (capítulo {{cap:estrategia}}).</p>
<p><b>Si hay amor por la variedad</b> (CES, Dixit–Stiglitz), el mercado puede dar demasiada o muy poca variedad según cómo se comparen el beneficio privado y el social de lanzar una marca; no hay una dirección universal.</p>

<h3>DI.8 Cuando la competencia sube los precios</h3>
<p>Con diferenciación y mejores respuestas crecientes, la entrada de un competidor puede <b>subir</b> el precio de equilibrio (Chen y Riordan, 2008). En su modelo general, cada consumidor compra a lo más una unidad de uno de dos bienes con valoraciones $(v_1,v_2)$ y la demanda de cada firma es un área en el plano de valoraciones. Al pasar de monopolio a duopolio operan dos fuerzas:</p>
<ul>
<li><b>Efecto de cuota (market-share):</b> al bajar el precio se atraen consumidores nuevos y de la rival; empuja el precio <b>hacia abajo</b>.</li>
<li><b>Efecto de sensibilidad al precio:</b> con un rival cercano, la demanda residual es más elástica; con valoraciones positivamente dependientes, los consumidores que quedan son menos sensibles y empuja el precio <b>hacia arriba</b>.</li>
</ul>
<p>Si domina el segundo, $p^{duopolio}\gt p^{monopolio}$. Evidencia (según tus apuntes): antiácidos y antiulcerosos (Perloff, Suslow y Seguin, 2005), marcas propias de alimentos (Ward et al., 2002), comida rápida (Thomadsen, 2007) y las <b>farmacias populares</b> en Chile (Atal et al., 2024). El caso de Hotelling local ilustra: monopolio de cobertura parcial con $v-c\lt2t$ cobra $\frac{v+c}2\lt c+t$ (precio del duopolio). Otra explicación son las <b>fricciones de búsqueda</b>: con más tiendas los consumidores comparan menos, la elasticidad percibida cae y sube $p^*=\frac{\varepsilon}{\varepsilon-1}c$. Hay que distinguir entre un cambio en la red de sustitución y un efecto de búsqueda (capítulo {{cap:monopolio}}).</p>

<h3>DI.9 Medir la cercanía: elasticidades y razón de desvío</h3>
<p>Para precios, fusiones y entrada importa <b>qué tan cerca compiten</b> los productos. Las medidas son:</p>
<ul>
<li><b>Elasticidad propia</b> $\varepsilon_{ii}=-\frac{\partial q_i}{\partial p_i}\frac{p_i}{q_i}$ y <b>cruzada</b> $\varepsilon_{ij}=\frac{\partial q_i}{\partial p_j}\frac{p_j}{q_i}$.</li>
<li><b>Razón de desvío</b> $D_{ij}=-\frac{\partial q_j/\partial p_i}{\partial q_i/\partial p_i}$: de las ventas que pierde $i$ al subir su precio, la fracción que gana $j$.</li>
</ul>
<p>Con el ejemplo de DI.3 ($\alpha=20$, $\beta=2$, $\gamma=1$): $\varepsilon_{ii}=2$, $\varepsilon_{ij}=1$ y $D=\frac\gamma\beta=0{,}5$. Con la forma normalizada, $D_{ij}=g$: la sustitución se lee directamente como desvío. El margen de una firma de un solo producto es $L=1/\varepsilon_{ii}$; con varios productos, el margen depende también de los desvíos hacia los otros productos propios (capítulo {{cap:condif}}). El <b>GUPPI</b> convierte el desvío en presión alcista: $GUPPI=D_{ij}\frac{p_j-c_j}{p_i}$ (capítulo {{cap:fusiones}}). Con $g=0{,}5$ y margen $0{,}57$: $0{,}5\cdot0{,}57\approx0{,}29$.</p>
<p>Se estiman con modelos de elección discreta (logit, logit anidado, BLP) que permiten patrones de sustitución distintos de la proporcionalidad (capítulos {{cap:logit}}, {{cap:nested}} y {{cap:blp}}).</p>

<h3>DI.10 Implicancias para la política de competencia</h3>
<ul>
<li><b>Mercado relevante:</b> con diferenciación no hay "un" mercado nítido: hay productos más y menos cercanos; el SSNIP se aplica con razones de desvío.</li>
<li><b>Fusiones:</b> la fusión entre sustitutos cercanos tiene mayor efecto unilateral, aunque las participaciones sean pequeñas (DI.3).</li>
<li><b>Entrada y reposicionamiento:</b> la entrada puede ocupar un nicho sin competir con todos; los rivales pueden reposicionarse. La presión competitiva viene de los <b>vecinos</b>.</li>
<li><b>Publicidad y marca:</b> es una forma de crear diferenciación (informativa o persuasiva); puede aumentar el margen y levantar barreras (capítulo {{cap:informacion}}).</li>
<li><b>Precios mayores con más competidores</b> no siempre indican colusión; evaluar red de sustitución y búsqueda (DI.8).</li>
</ul>

<h3>DI.11 Qué modelo usar</h3>
<table class="cmp"><thead><tr><th>Modelo</th><th>Cuándo sirve</th><th>Límite</th></tr></thead><tbody>
<tr><td>Bertrand lineal / utilidad cuadrática</td><td>Pocos productos, estática de precios, análisis de fusiones simples</td><td>La sustitución es la misma entre todos los pares</td></tr>
<tr><td>Hotelling / Salop</td><td>Competencia espacial o en características; ubicación y entrada</td><td>Una dimensión; supuestos sobre transporte</td></tr>
<tr><td>Vertical (Shaked–Sutton)</td><td>Calidad y versiones</td><td>Un solo atributo</td></tr>
<tr><td>Logit y logit anidado</td><td>Muchos productos con datos de participaciones</td><td>IIA; nidos definidos por el investigador</td></tr>
<tr><td>BLP</td><td>Patrones de sustitución flexibles con datos agregados</td><td>Más datos, instrumentos y cómputo</td></tr></tbody></table>

<h3>DI.12 Checklist y una frase</h3>
<ol>
<li>¿Es diferenciación horizontal o vertical? ¿exógena o endógena?</li>
<li>¿Qué productos son los vecinos más cercanos? (razón de desvío, elasticidad cruzada)</li>
<li>¿La fusión o la entrada cambia la red de sustitución o solo el número de firmas?</li>
<li>¿El precio mayor con más rivales viene de un efecto de cuota, de sensibilidad al precio o de búsqueda?</li>
<li>¿Hay exceso o falta de variedad y de entrada, dado el costo fijo?</li>
</ol>
<div class="res"><b>En una frase.</b> La diferenciación deja a cada firma un margen que cae con la cercanía de los sustitutos, hace que las firmas elijan alejarse (en ubicación o en calidad) para suavizar la competencia, y hace que el efecto de una fusión o de una entrada dependa de <b>con quién</b> compiten las partes y no solo de cuántas son.</div>${nota}`;

  const add = (o, k, v) => { if (o) o[k] = v; };
  add(D.resumenes, 'diferenciacion', ['La diferenciación rompe la paradoja de Bertrand: hay margen positivo, $L=1/\\varepsilon_{ii}$, que cae con la cercanía de los sustitutos (con $g\\to1$, $p\\to c$).', 'En Hotelling con transporte cuadrático, las firmas se alejan para relajar la competencia en precios (máxima diferenciación); la diferenciación vertical también segmenta el mercado.', 'La fusión de productos cercanos sube mucho más el precio que la de lejanos; la razón de desvío y el GUPPI miden esa cercanía.', 'La entrada libre trae demasiada variedad (Salop: $N^o=N^*/2$) y, con valoraciones dependientes, la entrada de un rival puede subir el precio (Chen y Riordan).']);
  add(D.notacion, 'diferenciacion', [['$\\gamma$, $g$', 'grado de sustitución entre productos'], ['$t$', 'costo de transporte (o desutilidad por distancia)'], ['$\\hat x$', 'consumidor indiferente entre dos firmas'], ['$\\varepsilon_{ii}$, $\\varepsilon_{ij}$', 'elasticidad propia y cruzada'], ['$D_{ij}$', 'razón de desvío del producto $i$ al $j$'], ['$s_1,s_2$', 'calidades de los productos'], ['$\\theta$', 'cuánto valora un consumidor la calidad'], ['$N^*,N^o$', 'número de firmas con entrada libre y socialmente óptimo']]);
})();
