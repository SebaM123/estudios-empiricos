// Parte III: cada modelo de demanda por su cuenta: logit, logit anidado, coeficientes aleatorios (BLP) y conducta con diferenciación.
(function () {
  const D = DASH, R = String.raw, P3 = 'III. IO empírica';
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Combina tus apuntes (ApunteOrg) con mi conocimiento general de la literatura; las referencias y los ejemplos de aplicación que no están en tus apuntes están escritos de memoria y marcados como tales: verifícalos antes de citarlos.</p>';

  // ================= LOGIT =================
  C.logit = `
    <h5>Origen y autor</h5>
    <p>Daniel McFadden desarrolló el modelo de utilidad aleatoria y el logit condicional para analizar la elección de modo de transporte (McFadden, 1974, 1978; Domencich y McFadden, 1975), trabajo por el que recibió el Nobel en 2000. Berry (1994) lo llevó a la IO: mostró cómo estimar un logit con datos <i>agregados</i> de cuotas y precios, tratando el precio como endógeno.</p>
    <h5>Idea central</h5>
    <p>Cada consumidor elige la alternativa de mayor utilidad; la parte no observada de la utilidad se distribuye valor extremo tipo I, lo que da cuotas en forma cerrada y una regresión lineal para estimar.</p>
    <h5>Qué significa</h5>
    <p>Es el punto de partida y el benchmark de toda estimación de demanda diferenciada: simple, rápido y con solución analítica. Su costo es un patrón de sustitución rígido (IIA).</p>
    <h5>Supuestos y límites</h5>
    <p>Un solo coeficiente de precio para todos; errores independientes entre alternativas; el tamaño de mercado potencial se fija por el investigador y afecta las elasticidades. Es útil para un primer diagnóstico, no para simular fusiones entre marcas cercanas.</p>
    <h5>Para leer más</h5><p>McFadden (1974, 1978); Berry (1994); Train (2009), <i>Discrete Choice Methods with Simulation</i>, cap. 3 (de memoria).</p>${nota}`;

  D.addCap({
    id: 'logit', parte: P3, orden: 1, titulo: 'Modelo logit', ctx: 'logit',
    fams: ['empirica', 'logit2'], casos: { empirica: [0] },
    sims: [{ nombre: 'Logit', modulo: 'sim_logit' }],
    contenido: R`
<h3>1.1 Cuándo tiene sentido</h3>
<p>El logit supone que cada consumidor elige <b>una</b> unidad de <b>una</b> alternativa entre varias (o ninguna). Encaja cuando:</p>
<ul>
<li>la compra es discreta: un auto, una vivienda, un plan de salud o de telefonía, un modo de transporte para un viaje;</li>
<li>se dispone de <b>cuotas</b> de mercado por producto, precios y características, y de una definición razonable del tamaño del mercado;</li>
<li>el objetivo es un <i>primer</i> cálculo de elasticidades, márgenes y costos implícitos, o un benchmark antes de estimar modelos más flexibles.</li>
</ul>
<p>No es adecuado cuando hay grupos de sustitutos cercanos (el logit tratará igual a todos), cuando importa la heterogeneidad de los consumidores o cuando el contrafactual es una fusión entre marcas muy similares.</p>

<h3>1.2 El modelo de utilidad aleatoria</h3>
<p>El consumidor $i$ obtiene de la alternativa $j$ la utilidad</p>
$$u_{ij}=\delta_j+\varepsilon_{ij},\qquad \delta_j=x_j'\beta-\alpha p_j+\xi_j,\qquad u_{i0}=\varepsilon_{i0}\ \ (\delta_0=0)$$
<p>donde $\delta_j$ es la utilidad media (características observables, precio y calidad no observada $\xi_j$) y $\varepsilon_{ij}$ es el gusto idiosincrático. La alternativa $0$ es el <b>bien externo</b>: no comprar o comprar fuera del mercado. Su utilidad se normaliza a cero porque solo importan las diferencias de utilidad.</p>

<h3>1.3 Derivación de las cuotas</h3>
<p>Con $\varepsilon_{ij}$ i.i.d. valor extremo tipo I (Gumbel), $F(\varepsilon)=\exp\{-e^{-\varepsilon}\}$ y $f(\varepsilon)=e^{-\varepsilon}\exp\{-e^{-\varepsilon}\}$. La probabilidad de elegir $j$ es</p>
$$s_j=\Pr(u_{ij}\ge u_{ik}\ \forall k)=\int f(\varepsilon_j)\prod_{k\ne j}F(\varepsilon_j+\delta_j-\delta_k)\,d\varepsilon_j$$
<p>Sustituyendo $F$ y agrupando, el producto es $\exp\{-e^{-\varepsilon_j}\sum_{k\ne j}e^{\delta_k-\delta_j}\}$. Con $\Lambda=\sum_{k\ne j}e^{\delta_k-\delta_j}$:</p>
$$s_j=\int e^{-\varepsilon}\exp\{-e^{-\varepsilon}(1+\Lambda)\}\,d\varepsilon=\frac{1}{1+\Lambda}$$
<p>(la integral es la de una densidad exponencial reescalada por $1+\Lambda$). Como $1+\Lambda=\sum_ke^{\delta_k-\delta_j}$, resulta</p>
<div class="res">$$s_j=\frac{e^{\delta_j}}{1+\sum_{k=1}^{J}e^{\delta_k}},\qquad s_0=\frac{1}{1+\sum_{k=1}^{J}e^{\delta_k}}$$</div>
<p>La clave técnica es que el máximo de variables Gumbel con distinto desplazamiento es también Gumbel; por eso las cuotas tienen forma cerrada.</p>

<h3>1.4 Tamaño de mercado y bien externo</h3>
<p>Con datos de ventas $q_j$, la cuota es $s_j=q_j/M$ donde $M$ es el <b>tamaño del mercado potencial</b> (hogares, población, viajes totales). Entonces $s_0=1-\sum_js_j$. Elegir $M$ es un supuesto del investigador y no inocuo: un $M$ mayor aumenta $s_0$, reduce $\delta_j$ estimado y cambia las elasticidades. Conviene mostrar la sensibilidad a distintas definiciones de $M$.</p>

<h3>1.5 Inversión de Berry y estimación</h3>
<p>Dividiendo $s_j$ por $s_0$ y tomando logaritmos:</p>
<div class="res">$$\ln s_j-\ln s_0=\delta_j=x_j'\beta-\alpha p_j+\xi_j$$</div>
<p>Con cuotas observadas, $\delta_j$ se recupera <b>exactamente</b> (sin integrales ni iteraciones), y el problema pasa a ser una regresión lineal. Como el precio es endógeno ($\xi_j$, la calidad que el econometrista no ve, se refleja en precios y cuotas), se estima por <b>2SLS</b> con instrumentos: desplazadores de costos, características de los rivales o precios del mismo producto en otros mercados (Hausman). Recuerda verificar la relevancia (estadístico $F$ de la primera etapa) antes de interpretar $\hat\alpha$.</p>

<h3>1.6 Elasticidades</h3>
<p>Derivando $s_j$: $\partial s_j/\partial\delta_j=s_j(1-s_j)$ y $\partial s_j/\partial\delta_k=-s_js_k$. Como $\partial\delta_j/\partial p_j=-\alpha$:</p>
$$\frac{\partial s_j}{\partial p_j}=-\alpha s_j(1-s_j),\qquad \frac{\partial s_j}{\partial p_k}=\alpha s_js_k$$
$$\varepsilon_{jj}=-\alpha p_j(1-s_j),\qquad \varepsilon_{jk}=\frac{p_k}{s_j}\frac{\partial s_j}{\partial p_k}=\alpha p_ks_k$$
<p>Dos rasgos importantes: la elasticidad propia crece en valor absoluto con el precio y la cuota (productos caros tienen demanda más elástica, aunque no necesariamente lo sean) y la elasticidad cruzada <b>no depende de $j$</b>.</p>

<h3>1.7 La propiedad IIA</h3>
<p>El cociente de cuotas depende solo de las utilidades de esas dos alternativas:</p>
$$\frac{s_j}{s_k}=e^{\delta_j-\delta_k}$$
<p>Si cambia el precio de $k$ (o se retira $k$), los demás productos ganan en proporción a sus cuotas. El ejemplo clásico: viajar en auto, bus rojo o bus azul con cuotas $1/2,1/4,1/4$. Si se elimina el bus azul, la intuición dice que el bus rojo absorbe casi todos sus pasajeros (cuotas $1/2,1/2$), pero el logit predice $2/3,1/3$ para auto y bus rojo: ¡el auto absorbe más de lo razonable!</p>
<p>Las <b>razones de desvío</b> del logit, $D_{jk}=s_k/(1-s_j)$, dependen solo de la cuota del receptor, no de su cercanía a $j$. Para una fusión entre dos marcas cercanas, subestima el efecto; entre marcas lejanas, lo sobrestima.</p>

<h3>1.8 Oferta: márgenes y costos implícitos</h3>
<p>Si cada producto lo vende una firma y compiten en precios, la CPO de $\max(p_j-c_j)s_j$ da</p>
$$p_j-c_j=\frac{s_j}{-\partial s_j/\partial p_j}=\frac{1}{\alpha(1-s_j)}$$
<p>Con las cuotas y el $\alpha$ estimado, el margen y el costo marginal $c_j=p_j-\frac{1}{\alpha(1-s_j)}$ salen directamente. Si una firma vende varios productos $f$, internaliza la canibalización: $p_j-c_j=\frac{1}{\alpha(1-S_f)}$, con $S_f$ la cuota conjunta. Bajo colusión perfecta, $p_j-c_j=\frac{1}{\alpha s_0}$. Es la base del contraste de conducta (capítulo {{cap:condif}}).</p>

<h3>1.9 Bienestar: el log-sum</h3>
<p>El excedente esperado del consumidor (en dinero, con utilidad marginal del ingreso $\alpha$) es</p>
$$E[CS_i]=\frac{1}{\alpha}\ln\Big(1+\sum_{k}e^{\delta_k}\Big)+C$$
<p>Un cambio de precios o la entrada de un producto cambia $CS$ en $\frac1\alpha\big[\ln(1+\sum e^{\delta'_k})-\ln(1+\sum e^{\delta_k})\big]$ por consumidor. Notar que el valor de la entrada depende de la variedad, pero con IIA el "valor de variedad" es mecánico.</p>

<h3>1.10 Resumen: cuándo usarlo y limitaciones</h3>
<table class="cmp"><thead><tr><th>Ventajas</th><th>Limitaciones</th></tr></thead><tbody>
<tr><td>Cuotas y $\delta_j$ en forma cerrada; 2SLS</td><td>IIA: sustitución proporcional a cuotas, independiente de la cercanía</td></tr>
<tr><td>Pocos parámetros; poco cómputo</td><td>Un solo $\alpha$: sin heterogeneidad, la elasticidad propia depende solo de $p$ y $s$</td></tr>
<tr><td>Márgenes y costos con fórmula simple</td><td>Resultados sensibles a la definición de $M$</td></tr>
<tr><td>Benchmark transparente</td><td>Instrumentos válidos y fuertes son indispensables</td></tr></tbody></table>
<p>Regla práctica: estimarlo siempre como primer paso; pasar a logit anidado o BLP si la pregunta depende de quién sustituye a quién.</p>`
  });

  // ================= LOGIT ANIDADO =================
  C.nested = `
    <h5>Origen y autor</h5>
    <p>La idea de agrupar alternativas en nidos viene de la literatura de transporte: Ben-Akiva (1973), Williams (1977) y Daly y Zachary (1978) la derivan como un caso del modelo de valor extremo generalizado (GEV) de McFadden (1978). Small y Rosen (1981) trataron el bienestar y Berry (1994) mostró la linealización con datos agregados que se usa en IO. Cardell (1997) dio la parametrización con $\sigma$ usada en los apuntes.</p>
    <h5>Idea central</h5>
    <p>Los errores de alternativas del mismo nido están correlacionados, de modo que quien deja una alternativa prefiere otra del mismo nido. Rompe la IIA entre nidos distintos, aunque no dentro de cada nido.</p>
    <h5>Qué significa</h5>
    <p>Es un buen punto medio: casi tan simple como el logit (se estima por 2SLS) pero con sustitución más realista cuando hay segmentos claros.</p>
    <h5>Supuestos y límites</h5>
    <p>El investigador fija los nidos <i>ex ante</i>; dentro de cada nido todo es IIA; un solo $\sigma$ por nido; la cuota intra-nido es endógena y exige instrumentos. Un ejemplo típico de uso es la elección de modo de transporte (auto vs. transporte público); en IO, segmentos de productos (por ejemplo, tamaño o tipo de vehículo, o categorías de producto).</p>
    <h5>Para leer más</h5><p>McFadden (1978); Berry (1994); Train (2009), cap. 4; Ben-Akiva y Lerman (1985) (de memoria).</p>${nota}`;

  D.addCap({
    id: 'nested', parte: P3, orden: 2, titulo: 'Logit anidado', ctx: 'nested',
    fams: ['nested'],
    sims: [{ nombre: 'Logit anidado', modulo: 'sim_nested' }],
    contenido: R`
<h3>2.1 Cuándo tiene sentido</h3>
<p>Usa logit anidado cuando las alternativas se agrupan <b>naturalmente</b> en segmentos y quien abandona una alternativa tiende a elegir otra del mismo segmento. Ejemplos:</p>
<ul>
<li><b>Transporte:</b> es el uso original. Las alternativas "auto" y "transporte público" forman dos nidos; dentro del público, bus y metro son sustitutos cercanos. Si sube la tarifa del bus, la mayoría se va al metro, no al auto.</li>
<li><b>Productos:</b> tipo de vehículo (SUV, sedán, hatchback), segmento de precio (marca blanca vs. premium), formato (envases grandes vs. individuales).</li>
<li><b>Servicios financieros o de salud:</b> créditos de consumo vs. hipotecarios; planes con y sin cobertura hospitalaria (ejemplos plausibles; no están en tus apuntes).</li>
</ul>
<p>Si no existe una segmentación clara <i>antes</i> de mirar los datos, el logit anidado impone una estructura arbitraria; ahí conviene BLP.</p>

<h3>2.2 El problema que resuelve</h3>
<p>En el logit, el bus azul y el bus rojo del ejemplo de la IIA se tratan como alternativas independientes. En el anidado, ambos buses forman un nido: el error $\varepsilon_{ij}$ de las alternativas del mismo nido comparte un componente común $\zeta_{ig}$, de modo que, si el bus azul deja de estar disponible, la utilidad de elegir el bus rojo está correlacionada con la del azul y absorbe más pasajeros.</p>

<h3>2.3 Modelo y distribución</h3>
<p>Sea $g(j)$ el nido de $j$. Siguiendo a Berry y Cardell, la utilidad es</p>
$$u_{ij}=\delta_j+\zeta_{ig}(\sigma)+(1-\sigma)\varepsilon_{ij}$$
<p>donde $\varepsilon_{ij}$ es Gumbel i.i.d. y $\zeta_{ig}(\sigma)$ es un shock común al nido con la distribución que hace que la suma sea Gumbel; $\sigma\in[0,1)$ mide la correlación dentro del nido. (Tu apunte escribe $(1-\sigma)\zeta+\sigma\varepsilon$; las fórmulas de cuotas son las mismas con la parametrización de arriba, y así las usamos aquí.)</p>
<p>Si el nido $0$ (bien externo) forma su propio grupo, la distribución conjunta de los errores es de valor extremo generalizado: $F(\varepsilon)=\exp\{-\sum_g(\sum_{k\in g}e^{-\varepsilon_k/(1-\sigma)})^{1-\sigma}\}$.</p>

<h3>2.4 Derivación de las cuotas</h3>
<p>La probabilidad de elegir $j$ se descompone en dos etapas: primero el nido y luego la alternativa dentro del nido, $s_j=s_{j|g}\,s_g$. Dentro del nido es un logit con escala $1/(1-\sigma)$:</p>
$$s_{j|g}=\frac{e^{\delta_j/(1-\sigma)}}{D_g},\qquad D_g=\sum_{k\in g}e^{\delta_k/(1-\sigma)}$$
<p>y el nido se elige con el <b>valor inclusivo</b> $I_g=(1-\sigma)\ln D_g$:</p>
$$s_g=\frac{D_g^{\,1-\sigma}}{1+\sum_{g'}D_{g'}^{\,1-\sigma}}$$
<p>Multiplicando:</p>
<div class="res">$$s_j=\frac{e^{\delta_j/(1-\sigma)}}{D_{g}^{\,\sigma}\Big[1+\sum_{g'}D_{g'}^{\,1-\sigma}\Big]}$$</div>
<p>Casos límite: $\sigma=0$ da el logit; $\sigma\to1$ da sustitución perfecta dentro del nido (las alternativas de un nido se comportan como una sola).</p>

<h3>2.5 Linealización de Berry (1994)</h3>
<p>De la fórmula de $s_j$ y de $s_0=1/[1+\sum D^{1-\sigma}]$:</p>
$$\ln s_j-\ln s_0=\frac{\delta_j}{1-\sigma}-\sigma\ln D_g$$
<p>y como $\ln s_{j|g}=\frac{\delta_j}{1-\sigma}-\ln D_g$, sustituyendo $\ln D_g$:</p>
<div class="res">$$\ln s_j-\ln s_0=x_j'\beta-\alpha p_j+\sigma\ln s_{j|g}+\xi_j$$</div>
<p>Es una regresión lineal con un regresor más: la cuota dentro del nido. Esa cuota es <b>endógena</b> (depende de $\xi_j$ igual que el precio), de modo que se necesitan instrumentos para $p_j$ <i>y</i> para $\ln s_{j|g}$. Instrumentos habituales: número de productos en el nido, características de los otros productos del nido, desplazadores de costos. Verificar que $\hat\sigma\in[0,1)$; si $\hat\sigma<0$ el modelo no es consistente con maximización de utilidad.</p>

<h3>2.6 Elasticidades</h3>
<p>Derivando $\ln s_j$ respecto de los precios se obtiene (con $s_{j|g}$ la cuota dentro del nido):</p>
$$\frac{\partial s_j}{\partial p_j}=-\frac{\alpha}{1-\sigma}\,s_j\big[1-\sigma s_{j|g}-(1-\sigma)s_j\big]$$
$$\frac{\partial s_j}{\partial p_k}=\alpha s_k\Big[\frac{\sigma}{1-\sigma}s_{j|g}+s_j\Big]\ \ (k\in g(j),\,k\neq j),\qquad \frac{\partial s_j}{\partial p_k}=\alpha s_js_k\ \ (k\notin g(j))$$
<p>En elasticidades, para $k\ne j$ del mismo nido, $\varepsilon_{jk}=\alpha p_ks_k\big[1+\frac{\sigma}{(1-\sigma)s_g}\big]$, mayor que la del logit ($\alpha p_ks_k$), mientras que para $k$ de otro nido $\varepsilon_{jk}=\alpha p_ks_k$ coincide con el logit. Con $\sigma=0$ todo vuelve al logit.</p>
<p>La razón de desvío de $j$ hacia $k$ del mismo nido es mayor que $s_k/(1-s_j)$: el nido recibe una fracción adicional de los consumidores que abandonan $j$.</p>

<h3>2.7 Oferta: márgenes</h3>
<p>Con producto único por firma y Bertrand, $p_j-c_j=-s_j/(\partial s_j/\partial p_j)$:</p>
$$p_j-c_j=\frac{1-\sigma}{\alpha\big[1-\sigma s_{j|g}-(1-\sigma)s_j\big]}$$
<p>Para un mismo $s_j$, un nido más "apretado" (mayor $s_{j|g}$) da menor margen: la firma enfrenta sustitutos más cercanos.</p>

<h3>2.8 Extensiones</h3>
<ul>
<li><b>Varios niveles</b>: nidos dentro de nidos (por ejemplo, tipo de vehículo y luego marca).</li>
<li><b>Nidos cruzados</b>: una alternativa pertenece a varios nidos (por ejemplo, un auto que es a la vez SUV y de lujo), con cuotas de pertenencia.</li>
<li><b>Prueba de la IIA</b> (Hausman y McFadden, 1984): comparar el logit con un modelo estimado sin una alternativa; si los parámetros cambian, la IIA falla.</li>
</ul>

<h3>2.9 Limitaciones</h3>
<table class="cmp"><thead><tr><th>Limitación</th><th>Consecuencia</th></tr></thead><tbody>
<tr><td>Nidos definidos por el investigador</td><td>Resultados sensibles a la segmentación; la teoría no dice cuál es la correcta</td></tr>
<tr><td>IIA dentro del nido y entre nidos</td><td>Dos productos del mismo nido son sustitutos iguales para todos, aunque difieran mucho en características</td></tr>
<tr><td>Un solo $\sigma$ por nido (o por nivel)</td><td>Cercanía uniforme dentro del nido</td></tr>
<tr><td>Cuota intra-nido endógena</td><td>Instrumentos adicionales; riesgo de instrumentos débiles</td></tr>
<tr><td>$\alpha$ único</td><td>Sin heterogeneidad en sensibilidad al precio</td></tr></tbody></table>
<p>Cuando la segmentación no es clara o importa quién compra qué, se pasa a <b>coeficientes aleatorios</b> (capítulo siguiente).</p>`
  });

  // ================= BLP =================
  C.blp = `
    <h5>Origen y autor</h5>
    <p>Steven Berry, James Levinsohn y Ariel Pakes (1995, <i>Econometrica</i>) estimaron la demanda y la oferta del mercado de automóviles de EE.UU. con coeficientes aleatorios y datos agregados; ese trabajo es la base de la IO estructural moderna. Nevo (2000, 2001) hizo la guía práctica y la aplicación a cereales. Dubé, Fox y Su (2012) propusieron una alternativa de optimización con restricciones (MPEC); Conlon y Gortmaker (2020) desarrollaron el paquete <i>pyblp</i>. Referencias adicionales de memoria.</p>
    <h5>Idea central</h5>
    <p>Los consumidores difieren en su sensibilidad al precio y a las características. Entonces la sustitución depende de qué tan <i>parecidos</i> son los productos: quien deja un auto de lujo elige otro de lujo.</p>
    <h5>Qué significa</h5>
    <p>Relaja la IIA sin imponer nidos, a cambio de más datos, instrumentos y cómputo. Es el estándar para simular fusiones entre marcas diferenciadas.</p>
    <h5>Supuestos y límites</h5>
    <p>La forma de la distribución de $\nu_i$ es supuesta; la identificación de los parámetros no lineales requiere variación en el conjunto de productos o instrumentos fuertes; la función objetivo puede tener óptimos locales; el error de simulación importa.</p>${nota}`;

  D.addCap({
    id: 'blp', parte: P3, orden: 3, titulo: 'Coeficientes aleatorios (BLP)', ctx: 'blp',
    fams: ['blp2'],
    sims: [{ nombre: 'Contracción', modulo: 'sim_contraccion' }],
    contenido: R`
<h3>3.1 Cuándo tiene sentido</h3>
<ul>
<li>Los productos difieren en <b>características continuas</b> (potencia, tamaño, precio, calidad) y los consumidores en gustos o ingreso: autos (BLP), cereales (Nevo), computadores, cerveza.</li>
<li>La pregunta depende de <b>quién sustituye a quién</b>: una fusión entre marcas cercanas, el efecto de entrada de un producto de cierto segmento, la conducta de firmas multiproducto.</li>
<li>Se dispone de datos por producto y mercado (ciudad–período), de características y, idealmente, de demografía.</li>
</ul>
<p>Si los datos son escasos (pocos mercados, sin variación en el conjunto de productos) o la pregunta es un benchmark rápido, un logit o logit anidado suele bastar.</p>

<h3>3.2 Los dos problemas del logit que BLP resuelve</h3>
<ol>
<li><b>IIA y sustitución proporcional a cuotas</b>: cada producto es igual de sustituto de todos los demás.</li>
<li><b>Elasticidad propia dictada por $p$ y $s$</b>: productos caros resultan más elásticos y no hay forma de que sean menos sensibles al precio los compradores de lujo.</li>
</ol>
<p>La causa en ambos es que todos los consumidores tienen los mismos gustos. Si los gustos son heterogéneos, los compradores de un producto caro son poco sensibles al precio y quienes lo abandonan se van a otros productos caros.</p>

<h3>3.3 Especificación</h3>
<p>La utilidad del consumidor $i$ en el mercado $t$ es</p>
$$u_{ijt}=\underbrace{x_{jt}'\beta-\alpha p_{jt}+\xi_{jt}}_{\delta_{jt}}+\underbrace{(-p_{jt}\ \ x_{jt}')\,(\Pi D_i+\Sigma\nu_i)}_{\mu_{ijt}}+\varepsilon_{ijt}$$
<ul>
<li>$\theta_1=(\alpha,\beta)$: parámetros <b>lineales</b> (utilidad media).</li>
<li>$\theta_2=(\Pi,\Sigma)$: parámetros <b>no lineales</b> (heterogeneidad); $D_i$ son demográficos observados (ingreso, edad), $\nu_i\sim N(0,I)$ gustos no observados.</li>
<li>$\varepsilon_{ijt}$ valor extremo tipo I, como en el logit.</li>
</ul>
<p>Con $\Pi=\Sigma=0$ se recupera el logit. Con $\theta_2\ne0$, cada tipo de consumidor $i$ tiene su propio $\alpha_i$ y gustos $\beta_i$.</p>

<h3>3.4 Cuotas</h3>
<p>Condicionada al tipo $i$, la cuota es la del logit:</p>
$$s_{ijt}=\frac{\exp\{\delta_{jt}+\mu_{ijt}\}}{1+\sum_{k}\exp\{\delta_{kt}+\mu_{ikt}\}}$$
<p>y la cuota de mercado integra sobre los tipos: $s_{jt}(\delta,\theta_2)=\int s_{ijt}\,dF_D(D)\,dF_\nu(\nu)$. No tiene forma cerrada: se aproxima por simulación, $s_{jt}\approx\frac1{N_S}\sum_{r=1}^{N_S}s^{(r)}_{ijt}$, con secuencias <b>Halton</b> o <b>Sobol</b> para $\nu$ y muestreo de la encuesta para $D$ (capítulo {{cap:herramientas}}). El logit es el integrando: BLP es "un promedio de logits".</p>

<h3>3.5 Elasticidades y patrón de sustitución</h3>
<p>Como $\partial s_{ij}/\partial p_j=-\alpha_is_{ij}(1-s_{ij})$ y $\partial s_{ij}/\partial p_k=\alpha_is_{ij}s_{ik}$:</p>
$$\varepsilon_{jj}=-\frac{p_j}{s_j}\int\alpha_i\,s_{ij}(1-s_{ij})\,dF,\qquad \varepsilon_{jk}=\frac{p_k}{s_j}\int\alpha_i\,s_{ij}s_{ik}\,dF$$
<p>La diferencia con el logit es que $s_{ij}s_{ik}$ es alto solo para consumidores que valoran ambos productos. Si $j$ y $k$ atraen al <b>mismo tipo</b> de consumidor (por ejemplo, ambos de lujo), el término es grande y la sustitución fuerte; si atraen a tipos distintos, es pequeño. La sustitución depende de la proximidad en el espacio de características, sin definir nidos.</p>
<p>La razón de desvío ya no es $s_k/(1-s_j)$: $D_{jk}=\dfrac{\int\alpha_i s_{ij}s_{ik}\,dF}{\int\alpha_i s_{ij}(1-s_{ij})\,dF}$, que refleja la similitud.</p>

<h3>3.6 Inversión de Berry y contracción</h3>
<p>Dado $\theta_2$, hay que encontrar $\delta$ tal que las cuotas del modelo igualan las observadas, $s(\delta,\theta_2)=s^{obs}$. Berry (1994) muestra que el sistema tiene solución única y se obtiene iterando</p>
$$\delta^{(t+1)}_j=\delta^{(t)}_j+\ln s^{obs}_j-\ln s_j\big(\delta^{(t)},\theta_2\big)$$
<p><b>Por qué converge.</b> Sea $T(\delta)=\delta+\ln s^{obs}-\ln s(\delta)$. Su jacobiano es $I-\partial\ln s/\partial\delta$, donde $\partial\ln s_j/\partial\delta_k=-\frac1{s_j}\int s_{ij}s_{ik}dF$ para $k\ne j$ y $\frac1{s_j}\int s_{ij}(1-s_{ij})dF$ para $k=j$. Cada fila de $\partial\ln s/\partial\delta$ suma $\frac1{s_j}\int s_{ij}s_{i0}\,dF>0$ (lo que deja de ir al bien externo), lo que hace que las entradas de $I-\partial\ln s/\partial\delta$ sean no negativas y sumen menos de 1: $T$ es una <b>contracción</b> en la norma del máximo, y el punto fijo es único (Banach). Mientras mayor el bien externo $s_0$, más rápida la convergencia: con mercados donde casi todos compran, la contracción es lenta.</p>
<p>Es el <b>bucle interno</b> de BLP: se repite para cada mercado y cada valor de $\theta_2$.</p>

<h3>3.7 Estimación por GMM</h3>
<p>Con $\hat\delta(\theta_2)$ se recupera la calidad no observada $\xi_{jt}(\theta)=\hat\delta_{jt}-x_{jt}'\beta+\alpha p_{jt}$. La condición de momentos es $E[Z_{jt}\,\xi_{jt}(\theta_0)]=0$. El algoritmo:</p>
<ol>
<li><b>Fijar</b> $\theta_2$ y, para cada mercado, <b>invertir</b> $\delta_t$ con la contracción.</li>
<li>Estimar $\theta_1=(\alpha,\beta)$ por 2SLS: $\hat\theta_1(\theta_2)=(X'P_ZX)^{-1}X'P_Z\hat\delta$, con $P_Z=Z(Z'Z)^{-1}Z'$. Los parámetros lineales se "concentran": no se buscan numéricamente.</li>
<li><b>Residuos:</b> $\hat\xi(\theta_2)=\hat\delta-X\hat\theta_1(\theta_2)$.</li>
<li><b>Objetivo concentrado:</b> $\widehat Q(\theta_2)=(Z'\hat\xi/N)'\,W\,(Z'\hat\xi/N)$.</li>
<li><b>Minimizar</b> $\widehat Q$ sobre $\theta_2$ (pocos parámetros, no lineal).</li>
<li>Actualizar $W$ y repetir (GMM en dos pasos).</li>
</ol>
<p>Esta estructura de "punto fijo anidado" (NFXP) es costosa: la contracción corre en cada evaluación del objetivo. La alternativa <b>MPEC</b> (Dubé, Fox y Su, 2012) incluye las condiciones de igualdad de cuotas como restricciones y evita el bucle interno.</p>

<h3>3.8 Instrumentos</h3>
<ul>
<li><b>BLP:</b> sumas de características de los productos <i>rivales</i> y de los otros productos de la misma firma: $z_j=\sum_{j'\ne j,\,j'\notin\mathcal J_f}x_{j'}$. Lógica: más sustitutos cercanos implican menores márgenes y precios.</li>
<li><b>Desplazadores de costos:</b> insumos, salarios, tipo de cambio que no afectan $\xi$.</li>
<li><b>Hausman:</b> precios del mismo producto en <i>otros</i> mercados; supone que los shocks de demanda no están correlacionados entre mercados (falla si hay campañas nacionales de publicidad). Es el que usa Nevo (2001) porque los instrumentos BLP no eran viables en su muestra.</li>
<li><b>De diferenciación</b> (Gandhi y Houde, 2019) y <b>óptimos</b> (Reynaert y Verboven, 2014): mejoran la potencia; de memoria.</li>
</ul>
<p>Los instrumentos débiles son el problema práctico más serio: dan estimaciones inestables de la heterogeneidad $\Sigma$.</p>

<h3>3.9 Oferta y costos</h3>
<p>Con las elasticidades estimadas, la CPO de Bertrand multiproducto da $mc=p-\Omega(p)^{-1}s(p)$ (capítulo {{cap:condif}}). BLP (1995) agrega un modelo de costos $\ln mc_{jt}=w_{jt}'\gamma+\omega_{jt}$ y usa también los momentos de oferta ($E[Z\omega]=0$), lo que mejora la eficiencia pero impone el supuesto de conducta en la estimación de la demanda.</p>

<h3>3.10 Aplicaciones de tus apuntes</h3>
<ul>
<li><b>Autos (BLP, 1995).</b> $\approx2217$ modelo-año (1971–1990); características como potencia/peso, tamaño, aire acondicionado y consumo. Utilidad Cobb-Douglas con ingreso: $u_{ijt}=\alpha_i\ln(y_i-p_{jt})+x_{jt}'\bar\beta+\xi_{jt}+\sum_k\sigma_kx_{jkt}\nu_{ik}+\varepsilon_{ijt}$. Elasticidades más plausibles que logit y logit anidado, con márgenes coherentes con Bertrand multiproducto.</li>
<li><b>Cereales (Nevo, 2001).</b> Efectos fijos por producto y período, demografía (ingreso, edad, hijos), instrumentos Hausman. Contrasta conducta (Bertrand, colusión parcial o total) y simula fusiones: Post–Nabisco $+1{,}5$ a $3{,}1\,\%$; GM–Nabisco $+7{,}5\,\%$; fusiones con Quaker Oats hasta $40$–$70\,\%$. Una reducción de costos del $5\,\%$ compensa el alza en el primer caso.</li>
</ul>

<h3>3.11 Limitaciones</h3>
<table class="cmp"><thead><tr><th>Limitación</th><th>Consecuencia y mitigación</th></tr></thead><tbody>
<tr><td>Costo computacional</td><td>Contracción anidada en la optimización; usar buenos valores iniciales, tolerancias ajustadas, MPEC</td></tr>
<tr><td>Óptimos locales (Knittel y Metaxoglou, 2014)</td><td>Probar muchos puntos de partida; verificar condiciones de segundo orden</td></tr>
<tr><td>Instrumentos débiles</td><td>$\hat\Sigma$ inestable; usar instrumentos de diferenciación u óptimos</td></tr>
<tr><td>Error de simulación</td><td>Más draws, Halton/Sobol; error afecta los errores estándar y el sesgo con pocos draws</td></tr>
<tr><td>Forma paramétrica de $F_\nu$</td><td>Normal supuesta; resultados sensibles; considerar distribuciones alternativas</td></tr>
<tr><td>Identificación de $\Sigma$</td><td>Necesita variación en conjuntos de productos o en características entre mercados</td></tr>
<tr><td>Modelo estático</td><td>No captura almacenamiento (<i>stockpiling</i>), costos de cambio ni dinámica de bienes durables</td></tr>
<tr><td>Tamaño del mercado y bien externo</td><td>Mismo problema que el logit: afecta las elasticidades</td></tr></tbody></table>`
  });

  // ================= CONDUCTA CON DIFERENCIACIÓN =================
  C.condif = `
    <h5>Origen y autor</h5>
    <p>La inferencia de costos y márgenes a partir de la CPO de Bertrand multiproducto es parte de BLP (1995); Nevo (2001) la usa para contrastar hipótesis de conducta en cereales; Werden y Froeb (1994) popularizaron la simulación de fusiones con logit. La razón de desvío y el GUPPI vienen de Farrell y Shapiro (2010) y de las guías de fusiones.</p>
    <h5>Idea central</h5>
    <p>Con una demanda estimada y una hipótesis de conducta, el costo marginal "implícito" sale de las condiciones de primer orden. Cambiar la propiedad de los productos (fusión) cambia la matriz de propiedad $\Omega$ y permite recalcular el equilibrio.</p>
    <h5>Qué significa</h5>
    <p>Es cómo una autoridad responde: ¿cuánto de los márgenes es diferenciación, multiproducto o colusión?, y ¿cuánto subirán los precios tras una fusión?</p>
    <h5>Supuestos y límites</h5>
    <p>Todo depende de la demanda estimada, de la conducta supuesta y de que los costos recuperados sean razonables; no incluye entrada, reposicionamiento ni dinámica.</p>${nota}`;

  D.addCap({
    id: 'condif', parte: P3, orden: 4, titulo: 'Oferta, conducta y fusiones con diferenciación', ctx: 'condif',
    fams: ['empirica', 'fusdif'], casos: { empirica: [1] },
    contenido: R`
<h3>4.1 Cuándo tiene sentido</h3>
<p>Una vez estimada la demanda (logit, anidado o BLP), esta etapa responde: (i) ¿cuál es el margen y el costo marginal de cada producto?, (ii) ¿qué hipótesis de conducta es consistente con los datos?, (iii) ¿qué pasa con los precios si cambian los dueños de los productos? Requiere precios, cuotas y, para la parte (ii), información independiente de costos.</p>

<h3>4.2 La condición de primer orden con varios productos</h3>
<p>Una firma $f$ con productos $\mathcal J_f$ maximiza $\sum_{k\in\mathcal J_f}(p_k-mc_k)\,s_k(p)$. La CPO del producto $j$ es</p>
$$s_j+\sum_{k\in\mathcal J_f}(p_k-mc_k)\frac{\partial s_k}{\partial p_j}=0$$
<p>En forma matricial, con $\Omega_{jk}=-\partial s_k/\partial p_j$ si $j$ y $k$ pertenecen a la misma firma (y $0$ si no):</p>
<div class="res">$$p-mc=\Omega(p)^{-1}s(p)$$</div>
<p>$\Omega$ concentra dos cosas: la <b>demanda</b> (derivadas) y la <b>propiedad</b>/conducta (qué entradas son cero). El costo implícito es $mc=p-\Omega^{-1}s$.</p>

<h3>4.3 Hipótesis de conducta</h3>
<table class="cmp"><thead><tr><th>Hipótesis</th><th>Matriz de propiedad</th><th>Margen con logit</th></tr></thead><tbody>
<tr><td>Bertrand, un producto por firma</td><td>Solo diagonal</td><td>$\frac1{\alpha(1-s_j)}$</td></tr>
<tr><td>Bertrand multiproducto</td><td>Bloques por firma</td><td>$\frac1{\alpha(1-S_f)}$</td></tr>
<tr><td>Colusión parcial</td><td>Algunos pares de firmas conjuntas</td><td>Intermedio</td></tr>
<tr><td>Colusión perfecta</td><td>Todo el mercado</td><td>$\frac1{\alpha s_0}$</td></tr></tbody></table>
<p>Los márgenes crecen al pasar de una a otra: más productos internalizados implican menos canibalización ignorada.</p>

<h3>4.4 Contraste de conducta (Nevo)</h3>
<p>Para cada hipótesis $h$ se calcula $mc^h=p-\Omega^h(p)^{-1}s(p)$. Luego se confrontan los costos implícitos con <b>información independiente</b> (precios de insumos, costos declarados) o con un modelo $mc=w'\gamma+\omega$ y se elige la hipótesis cuyo ajuste es mejor (el costo implícito más cercano al observado, o el menor $\omega$). En cereales, Nevo concluyó que los márgenes altos se explican sobre todo por la diferenciación y por la oferta multiproducto, no por colusión.</p>
<p><b>Limitaciones:</b> un error en la demanda (por ejemplo, un $\alpha$ sesgado por instrumentos débiles) se confunde con conducta; sin una referencia de costos independiente, la conducta no está identificada (Bresnahan).</p>

<h3>4.5 Simulación de una fusión</h3>
<ol>
<li><b>Recuperar costos</b> con la CPO pre-fusión: $mc=p-\Omega^{pre}(p)^{-1}s(p)$.</li>
<li><b>Fijar costos</b> (o aplicar eficiencias: $mc'=(1-e)mc$) y cambiar la propiedad: $\Omega^{post}$.</li>
<li><b>Resolver el equilibrio post</b>: $p'$ tal que $p'=mc+\Omega^{post}(p')^{-1}s(p')$. Se itera (punto fijo) o se usa Newton.</li>
<li><b>Calcular</b> alza de precios, cambio de cuotas, de excedente del consumidor (log-sum en logit) y de beneficios.</li>
</ol>
<p>Con logit, el margen de los productos de la firma fusionada pasa a $\frac1{\alpha(1-S_f')}$, mayor porque $S_f'=S_A+S_B$. El alza efectiva difiere de la de primer orden porque los rivales también reaccionan y las cuotas se reacomodan.</p>
<p><b>Cribado previo (GUPPI):</b> para una fusión de $j$ y $k$, la presión alcista sobre $j$ es $GUPPI_j=D_{jk}\,\frac{p_k-c_k}{p_j}$, con $D_{jk}$ la razón de desvío. Con logit, $D_{jk}=s_k/(1-s_j)$; con anidado o BLP es mayor para productos cercanos.</p>

<h3>4.6 Qué modelo de demanda usar para simular</h3>
<table class="cmp"><thead><tr><th>Situación</th><th>Modelo</th></tr></thead><tbody>
<tr><td>Cribado, sin datos de sustitución</td><td>Razón de desvío por cuotas (logit) o encuesta; GUPPI</td></tr>
<tr><td>Segmentos claros (tipos de producto)</td><td>Logit anidado</td></tr>
<tr><td>Características continuas y heterogeneidad de ingreso</td><td>BLP</td></tr>
<tr><td>Marcas cercanas, mucho en juego</td><td>BLP y verificación de robustez con anidado</td></tr></tbody></table>

<h3>4.7 Limitaciones</h3>
<ul>
<li>El resultado depende de la forma de la demanda (curvatura) y de la conducta supuesta.</li>
<li>No hay entrada, reposicionamiento ni dinámica; las eficiencias hay que modelarlas.</li>
<li>Los costos recuperados pueden ser negativos o absurdos si la demanda está mal estimada: es una señal de que el modelo está mal.</li>
<li>La simulación es un equilibrio estático: no captura que los rivales pueden coordinarse mejor tras la fusión (efectos coordinados).</li>
</ul>`
  });

  // orden del resto de la Parte III y apertura de la parte
  const ord = { herramientas: 5, produccion: 6, aplicaciones: 7 };
  Object.keys(ord).forEach(id => { const c = D.caps.find(x => x.id === id); if (c) c.orden = ord[id]; });
})();
