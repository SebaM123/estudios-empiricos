// Capítulo propio: el método generalizado de momentos (GMM). Va en la Parte III, antes de los modelos de demanda, porque todo lo que se estima después lo usa.
(function () {
  const D = DASH, R = String.raw, P3 = 'III. IO empírica';
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Capítulo escrito a partir de la teoría econométrica estándar (Hansen, 1982; Hayashi, <i>Econometrics</i>, 2000; Hansen, <i>Econometrics</i>, 2022) y de su uso en IO (Berry, Levinsohn y Pakes, 1995; Nevo, 2000, 2001; Conlon y Gortmaker, 2020). Verifica las citas antes de usarlas en un trabajo formal.</p>';

  C.gmm = `
    <h5>Origen y autor</h5>
    <p>La idea de estimar igualando momentos teóricos con momentos de la muestra es de Karl Pearson (1894). Lars Peter Hansen la generalizó en <i>Econometrica</i> (1982): mostró cómo estimar y contrastar un modelo cuando hay <i>más</i> condiciones de momento que parámetros, y cómo ponderarlas de forma óptima. Por ese trabajo compartió el Nobel de Economía de 2013. Sargan (1958) había propuesto el test de sobreidentificación para variables instrumentales, que es un caso particular del test $J$ de Hansen. En IO, Berry, Levinsohn y Pakes (<i>Econometrica</i>, 1995) lo usaron para estimar demanda con coeficientes aleatorios, y desde entonces es el estimador estándar del campo.</p>
    <h5>Idea central</h5>
    <p>La teoría económica no dice "la distribución de los errores es normal", sino algo más débil: "el error de la demanda no está correlacionado con los instrumentos". Esa frase es una <b>condición de momento</b>. GMM busca los parámetros que hacen que esa condición se cumpla lo mejor posible en los datos.</p>
    <h5>Qué significa</h5>
    <p>Es el marco común de MCO, variables instrumentales, 2SLS, BLP y las funciones de producción modernas. Entenderlo una vez permite entender todos esos estimadores como variantes de lo mismo.</p>${nota}`;

  D.addCap({
    id: 'gmm', parte: P3, orden: 0.5, titulo: 'El método generalizado de momentos (GMM)', ctx: 'gmm',
    fams: ['gmm'],
    sims: [{ nombre: 'GMM paso a paso: MCO, 2SLS, GMM y test J', modulo: 'sim_gmm' }],
    contenido: R`
<h3>G.1 La idea: igualar momentos</h3>
<p>Un <b>momento</b> es un promedio de algo que depende de los datos. La teoría suele decir que cierto promedio vale cero <i>en el valor verdadero</i> de los parámetros. Eso es una <b>condición de momento</b>:</p>
$$E\big[g(w_i,\theta_0)\big]=0$$
<p>Aquí $w_i$ son los datos de la observación $i$ (precio, cantidad, instrumentos, etc.), $\theta$ es el vector de $k$ parámetros que se quiere estimar, $\theta_0$ su valor verdadero (desconocido) y $g$ es un vector de $\ell$ funciones, una por condición. El análogo en la muestra es el <b>momento muestral</b>:</p>
$$g_n(\theta)=\frac1n\sum_{i=1}^n g(w_i,\theta)$$
<p>La estrategia es elegir el $\theta$ que hace que $g_n(\theta)$ sea lo más parecido a cero posible. Los tres ejemplos siguientes muestran que no es un método exótico:</p>
<table class="cmp"><thead><tr><th>Estimador</th><th>Condición de momento</th><th>Resultado</th></tr></thead><tbody>
<tr><td>Media muestral</td><td>$E[y_i-\mu]=0$</td><td>$\hat\mu=\bar y$</td></tr>
<tr><td>MCO</td><td>$E[x_i(y_i-x_i'\beta)]=0$ (el regresor no se correlaciona con el error)</td><td>$\hat\beta=(X'X)^{-1}X'y$</td></tr>
<tr><td>Variables instrumentales</td><td>$E[z_i(y_i-x_i'\beta)]=0$ (el <i>instrumento</i> no se correlaciona con el error)</td><td>$\hat\beta=(Z'X)^{-1}Z'y$</td></tr></tbody></table>
<p><b>Por qué importa en IO.</b> En demanda, el error $\xi_{jt}$ (calidad no observada del producto) se correlaciona con el precio, porque las firmas fijan precios altos a los productos que los consumidores valoran. Por eso MCO falla. Lo que sí podemos defender es que ciertos instrumentos $z_{jt}$ (costos, características de los rivales) son independientes de $\xi_{jt}$: $E[z_{jt}\,\xi_{jt}]=0$. Con eso basta; no hace falta suponer una distribución para $\xi$. Esa es la ventaja de GMM frente a máxima verosimilitud: pide menos supuestos.</p>

<h3>G.2 Cuántos momentos hay frente a cuántos parámetros</h3>
<p>Sea $\ell$ el número de condiciones de momento y $k$ el de parámetros. De esa comparación sale todo:</p>
<table class="cmp"><thead><tr><th>Caso</th><th>Qué pasa</th><th>Consecuencia</th></tr></thead><tbody>
<tr><td>$\ell\lt k$ (<b>subidentificado</b>)</td><td>Hay menos ecuaciones que incógnitas</td><td>El parámetro no se puede estimar: faltan instrumentos</td></tr>
<tr><td>$\ell=k$ (<b>exactamente identificado</b>)</td><td>Se resuelve $g_n(\hat\theta)=0$ exactamente</td><td>Es IV clásico. No hay test de validez, porque no sobra nada que contrastar</td></tr>
<tr><td>$\ell\gt k$ (<b>sobreidentificado</b>)</td><td>No existe $\theta$ que anule todos los momentos a la vez</td><td>Hay que elegir cuánto pesa cada uno (matriz $W$); sobran $\ell-k$ condiciones que permiten contrastar la validez</td></tr></tbody></table>
<p><b>Por qué conviene sobreidentificar.</b> (i) Mejora la eficiencia, porque cada instrumento válido adicional aporta información. (ii) Permite el test $J$ de la sección {{cap:gmm}}.7. <b>Por qué da miedo.</b> Cada momento extra es un supuesto extra: un solo instrumento inválido sesga el resultado.</p>

<h3>G.3 El estimador: distancia ponderada a cero</h3>
<p>Cuando $\ell\gt k$ no se puede anular $g_n$, así que se minimiza su "tamaño" medido con una forma cuadrática:</p>
$$\hat\theta=\arg\min_\theta\ Q_n(\theta),\qquad Q_n(\theta)=g_n(\theta)'\,W_n\,g_n(\theta)$$
<p>$W_n$ es una matriz $\ell\times\ell$ simétrica y definida positiva, la <b>matriz de ponderación</b>. Dice cuánto importa cada momento. Si $W_n=I$, $Q_n$ es la suma de cuadrados de los momentos (todos pesan igual). Es la misma lógica de mínimos cuadrados, pero aplicada a los momentos en lugar de a los residuos.</p>
<div class="res"><b>Dato clave.</b> Para <i>cualquier</i> $W_n$ definida positiva el estimador es <b>consistente</b>: en $\theta_0$ el momento poblacional vale cero, y el valor de $Q$ allí es el mínimo posible. Lo que cambia con $W_n$ es solo la <b>precisión</b> (la varianza) del estimador. Por eso elegir bien $W_n$ es un asunto de eficiencia, no de validez.</div>
<p>Intuición de $W$: cuando no puedes cumplir todos los momentos, $W$ decide a cuáles les perdonas más. Lo razonable es perdonar los más ruidosos y exigir más a los más precisos ({{cap:gmm}}.5).</p>

<h3>G.4 El caso lineal con instrumentos: derivación completa</h3>
<p>Sea $y=X\beta+u$ con $X$ de $n\times k$ (incluye regresores endógenos) y $Z$ de $n\times\ell$ (instrumentos, incluyendo los regresores exógenos). El supuesto es $E[z_iu_i]=0$. El momento muestral es</p>
$$g_n(\beta)=\frac1nZ'(y-X\beta)$$
<p>y el objetivo, $Q_n(\beta)=\frac1{n^2}(y-X\beta)'ZWZ'(y-X\beta)$. Derivando respecto de $\beta$ e igualando a cero:</p>
$$-2\,X'ZWZ'(y-X\hat\beta)=0\ \Longrightarrow\ \boxed{\hat\beta_{GMM}=(X'ZWZ'X)^{-1}X'ZWZ'y}$$
<p>De esta única fórmula salen los estimadores clásicos según $W$ y $Z$:</p>
<table class="cmp"><thead><tr><th>Elección</th><th>Estimador</th><th>Comentario</th></tr></thead><tbody>
<tr><td>$Z=X$</td><td>$(X'X)^{-1}X'y$ = <b>MCO</b></td><td>Supone que todos los regresores son exógenos</td></tr>
<tr><td>$\ell=k$ ($Z'X$ invertible)</td><td>$(Z'X)^{-1}Z'y$ = <b>IV</b></td><td>No depende de $W$: con tantas ecuaciones como incógnitas, se resuelve exacto</td></tr>
<tr><td>$\ell\gt k$ y $W=(Z'Z/n)^{-1}$</td><td>$(X'P_ZX)^{-1}X'P_Zy$ = <b>2SLS</b></td><td>$P_Z=Z(Z'Z)^{-1}Z'$ proyecta sobre el espacio de los instrumentos. Equivale a regresar $X$ en $Z$ (primera etapa) y luego $y$ en $\hat X=P_ZX$ (segunda)</td></tr>
<tr><td>$\ell\gt k$ y $W=\hat\Omega^{-1}$</td><td><b>GMM eficiente</b></td><td>Pondera por la precisión de cada momento ({{cap:gmm}}.5 y {{cap:gmm}}.6)</td></tr></tbody></table>
<p>Por eso se dice que GMM <i>generaliza</i> a los demás: 2SLS es el GMM con una elección particular, razonable pero no siempre óptima, de $W$.</p>

<h3>G.5 Propiedades y matriz de ponderación óptima</h3>
<p>Se necesitan dos objetos:</p>
<ul>
<li>$G=E\!\left[\dfrac{\partial g(w_i,\theta_0)}{\partial\theta'}\right]$, de $\ell\times k$: cuánto se mueve cada momento cuando se mueve cada parámetro. Mide <b>cuánta información</b> trae un momento sobre $\theta$. En el caso lineal, $G=-E[z_ix_i']$: si el instrumento no se correlaciona con $x$, $G\approx0$ y el estimador no aprende nada (instrumento débil).</li>
<li>$\Omega=E\big[g(w_i,\theta_0)\,g(w_i,\theta_0)'\big]$, de $\ell\times\ell$: la varianza (el <b>ruido</b>) de los momentos.</li>
</ul>
<p><b>Derivación del resultado asintótico.</b> La condición de primer orden del problema es $G_n(\hat\theta)'W_ng_n(\hat\theta)=0$. Aproximando $g_n$ alrededor de $\theta_0$ con Taylor, $g_n(\hat\theta)\approx g_n(\theta_0)+G(\hat\theta-\theta_0)$, y despejando:</p>
$$\hat\theta-\theta_0\approx-(G'WG)^{-1}G'W\,g_n(\theta_0)$$
<p>Por el teorema central del límite, $\sqrt n\,g_n(\theta_0)\to N(0,\Omega)$. Entonces</p>
$$\sqrt n(\hat\theta-\theta_0)\ \xrightarrow{d}\ N(0,V),\qquad V=(G'WG)^{-1}\,G'W\Omega WG\,(G'WG)^{-1}$$
<p>Esta fórmula tipo "sándwich" depende de $W$. Se puede mostrar que la varianza más pequeña se logra con $W=\Omega^{-1}$, en cuyo caso el sándwich se simplifica:</p>
$$\boxed{W^*=\Omega^{-1}\ \Longrightarrow\ V^*=(G'\Omega^{-1}G)^{-1}}$$
<p><b>Intuición.</b> Es el mismo principio de mínimos cuadrados generalizados: se pondera cada momento por el inverso de su varianza (y se corrige por correlaciones entre momentos). Un momento ruidoso recibe poco peso; uno preciso, mucho. Si todos los momentos tuvieran igual ruido e independientes, $\Omega\propto I$ y el peso uniforme ya sería óptimo.</p>
<p><b>Relación con 2SLS.</b> Con errores homocedásticos y sin correlación, $\Omega=\sigma^2E[z_iz_i']$ y $\Omega^{-1}\propto(Z'Z)^{-1}$: 2SLS <i>es</i> el GMM eficiente. Con heterocedasticidad (lo normal cuando las observaciones son productos o mercados de tamaños muy distintos) no lo es, y GMM con $W=\hat\Omega^{-1}$ gana precisión.</p>

<h3>G.6 Cómo se implementa: GMM en dos etapas</h3>
<p>El problema es que $\Omega$ depende de $\theta_0$, que no conocemos. La solución estándar:</p>
<ol>
<li><b>Primera etapa.</b> Estimar con una $W_1$ que no dependa de nada desconocido, típicamente $W_1=(Z'Z/n)^{-1}$ (o $W_1=I$). El resultado $\hat\theta_1$ es consistente, aunque no eficiente.</li>
<li><b>Residuos.</b> $\hat u_i=y_i-x_i'\hat\theta_1$.</li>
<li><b>Estimar el ruido.</b> $\hat\Omega=\frac1n\sum_i\hat u_i^2\,z_iz_i'$ (versión robusta a heterocedasticidad, de White).</li>
<li><b>Segunda etapa.</b> Re-estimar con $W_2=\hat\Omega^{-1}$. Ese es el <b>GMM eficiente</b>.</li>
</ol>
<p>El error estándar sale del sándwich: $\widehat{\mathrm{Var}}(\hat\theta)=\frac1n(\hat G'\hat\Omega^{-1}\hat G)^{-1}$.</p>
<h4>Qué $\hat\Omega$ usar</h4>
<ul>
<li><b>Heterocedasticidad:</b> la versión de White de arriba.</li>
<li><b>Series de tiempo:</b> HAC (Newey–West), porque los momentos se correlacionan en el tiempo.</li>
<li><b>Paneles producto–mercado:</b> $\xi_{jt}$ de un mismo producto en distintos períodos o de un mismo mercado se correlacionan, así que $\hat\Omega$ se calcula con <b>errores agrupados</b> (<i>clustered</i>) por producto o por mercado.</li>
</ul>
<h4>Variantes y advertencias</h4>
<ul>
<li><b>GMM iterado:</b> repetir la segunda etapa hasta que $\hat\theta$ y $\hat\Omega$ no cambien. <b>CUE</b> (Hansen, Heaton y Yaron, 1996): $\Omega$ se recalcula dentro del objetivo, $Q(\theta)=g_n(\theta)'\hat\Omega(\theta)^{-1}g_n(\theta)$; tiene mejores propiedades en muestras finitas.</li>
<li><b>Sesgo en muestras pequeñas:</b> $\hat\Omega$ es difícil de estimar con muchos momentos y poca muestra; el GMM de dos etapas puede quedar peor que 2SLS (Altonji y Segal, 1996). Cuando $\ell$ es grande frente a $n$, muchos trabajos aplicados prefieren reportar la primera etapa.</li>
<li><b>En BLP</b> se usa la primera etapa con $W_1=(Z'Z)^{-1}$ para obtener $\hat\theta_1$, y recién ahí se estima $\hat\Omega$ y se re-estima (Nevo, 2000).</li>
</ul>

<h3>G.7 El test $J$ de sobreidentificación</h3>
<p>Si todos los momentos son válidos, entonces evaluados en el estimador, $g_n(\hat\theta)$ debería quedar cerca de cero. El estadístico de Hansen mide cuán lejos queda, en unidades de su propio ruido:</p>
$$J=n\,g_n(\hat\theta)'\,\hat\Omega^{-1}\,g_n(\hat\theta)\ \xrightarrow{d}\ \chi^2_{\ell-k}\quad\text{bajo }H_0:\ E[g(w_i,\theta_0)]=0$$
<p><b>De dónde sale la distribución.</b> $g_n$ tiene $\ell$ componentes, pero el estimador "gastó" $k$ grados de libertad ajustando $\hat\theta$. Quedan $\ell-k$ combinaciones de momentos que el estimador no pudo forzar a cero y que, bajo $H_0$, son ruido puro: la suma de cuadrados estandarizada de $\ell-k$ normales es una $\chi^2_{\ell-k}$. <b>Regla:</b> si $J$ supera el valor crítico, se rechaza.</p>
<h4>Cómo interpretarlo (y cómo no)</h4>
<ul>
<li>Un rechazo dice que los instrumentos <b>se contradicen entre sí</b> (o que el modelo está mal especificado). No dice cuál es el inválido.</li>
<li>No rechazar <b>no prueba</b> validez: si todos los instrumentos están sesgados en la misma dirección, $J$ no lo detecta. Además, tiene poca potencia en muestras pequeñas.</li>
<li>Con $\ell=k$, $J=0$ siempre: no hay nada que contrastar.</li>
<li>Es un contraste <b>conjunto</b>: valida a la vez los instrumentos y la forma funcional del modelo.</li>
</ul>
<p><b>Test de diferencia en $J$ (test C).</b> Para sospechar de un subconjunto de instrumentos, se estima con todos y sin ellos: $C=J_{\text{todos}}-J_{\text{sin sospechosos}}\sim\chi^2_{\#\text{sospechosos}}$. Un $C$ grande indica que los instrumentos sospechosos son los que "tiran" el resultado. Exige que los restantes sean válidos.</p>

<h3>G.8 Instrumentos débiles y demasiados instrumentos</h3>
<ul>
<li><b>Débiles:</b> si $\mathrm{Cov}(z,x)\approx0$, entonces $G\approx0$ y $V=(G'\Omega^{-1}G)^{-1}$ explota. El estimador queda sesgado hacia MCO, su distribución no es normal y los errores estándar engañan. Diagnóstico: $F$ de la primera etapa mayor que 10 (Stock y Yogo, 2005); con heterocedasticidad, el $F$ efectivo de Olea y Pflueger (2013) o el $rk$ de Kleibergen–Paap.</li>
<li><b>Demasiados:</b> con $\ell$ grande respecto de $n$, el sesgo hacia MCO crece (aproximadamente con $\ell/n$) y $\hat\Omega$ es ruidosa. Se prefiere menos instrumentos, más informativos.</li>
<li><b>En IO:</b> los instrumentos clásicos de BLP (suma de características de los rivales) suelen ser débiles en mercados con poca variación entre productos. Alternativas: los instrumentos de diferencias de Gandhi y Houde (2019), que cuentan cuántos rivales están "cerca" en el espacio de características, y los <b>instrumentos óptimos</b> ({{cap:gmm}}.9).</li>
</ul>

<h3>G.9 GMM en la IO estructural</h3>
<h4>1. Logit y logit anidado: es GMM lineal</h4>
<p>La inversión de Berry deja la ecuación lineal $\ln s_{jt}-\ln s_{0t}=x_{jt}'\beta-\alpha p_{jt}+\xi_{jt}$. Con instrumentos $z_{jt}$ para el precio, es exactamente el estimador de {{cap:gmm}}.4: 2SLS o GMM lineal. En el logit anidado entra además $\sigma\ln s_{j|g}$, que también es endógena y exige un instrumento adicional.</p>
<h4>2. BLP: GMM no lineal con parámetros "concentrados"</h4>
<p>Aquí $\xi_{jt}(\theta)$ depende de $\theta_2$ (los parámetros de heterogeneidad) a través de la contracción de Berry, y el momento es $g_n(\theta)=\frac1N\sum_{jt}z_{jt}\,\xi_{jt}(\theta)$. La clave: dado $\theta_2$, los parámetros lineales $\theta_1=(\alpha,\beta)$ se obtienen en forma cerrada con la fórmula de {{cap:gmm}}.4 aplicada a $\hat\delta(\theta_2)$. Solo $\theta_2$ (pocos parámetros) se busca numéricamente. Es el esquema de "bucle interno–bucle externo".</p>
<h4>3. Demanda y oferta juntas</h4>
<p>Se pueden apilar los momentos de la demanda ($E[Z^d\xi]=0$) y los de la oferta, con $\ln mc_{jt}=w_{jt}'\gamma+\omega_{jt}$ ($E[Z^s\omega]=0$): $g_n=(g^d_n{}',\,g^s_n{}')'$. Ventaja: más información (los parámetros de demanda aparecen también en los márgenes), por tanto más precisión. Costo: si la conducta o la forma del costo están mal, esa mala especificación contamina la demanda.</p>
<h4>4. Instrumentos óptimos</h4>
<p>Chamberlain (1987) mostró que el mejor instrumento es $E[\partial\xi/\partial\theta\,|\,Z]$: la respuesta esperada del residuo a cada parámetro. Reynaert y Verboven (2014) y Conlon y Gortmaker (2020) lo aplican a BLP: se estima un primer paso, se calcula esa esperanza aproximada y se vuelve a estimar. Mejora la eficiencia y combate los instrumentos débiles.</p>
<h4>5. Momentos "micro"</h4>
<p>Petrin (2002) y Berry, Levinsohn y Pakes (2004) agregan momentos de datos de consumidores (por ejemplo, el ingreso promedio de quienes compran cada producto), que pegan la heterogeneidad del modelo a lo que se observa.</p>
<h4>6. Funciones de producción</h4>
<p>Olley–Pakes, Levinsohn–Petrin y ACF usan la misma lógica: el momento es que la <i>innovación</i> de la productividad no se correlacione con los insumos que se decidieron antes (ver el capítulo de funciones de producción).</p>

<h3>G.10 Procedimiento y qué reportar</h3>
<table class="cmp"><thead><tr><th>Paso</th><th>Qué hacer</th><th>Qué reportar</th></tr></thead><tbody>
<tr><td>1. Condiciones</td><td>Escribir qué se supone no correlacionado con qué, y por qué es creíble</td><td>Argumento económico de exogeneidad de cada instrumento</td></tr>
<tr><td>2. Relevancia</td><td>Primera etapa por cada regresor endógeno</td><td>$F$ (o su versión robusta); signo y tamaño del coeficiente</td></tr>
<tr><td>3. Primera etapa del GMM</td><td>Estimar con $W_1$</td><td>Estimador consistente de partida</td></tr>
<tr><td>4. $\hat\Omega$ y segunda etapa</td><td>Elegir la forma de $\hat\Omega$ (White, HAC, agrupada) y re-estimar</td><td>Qué tipo de errores se usó y por qué</td></tr>
<tr><td>5. Validez</td><td>Test $J$; test C para sospechosos</td><td>Estadístico, grados de libertad y $p$</td></tr>
<tr><td>6. Robustez</td><td>Cambiar el conjunto de instrumentos y la $W$; comparar con MCO y 2SLS</td><td>Que la elasticidad no cambie mucho; si cambia, explicar por qué</td></tr></tbody></table>

<h3>G.11 Errores frecuentes</h3>
<ul>
<li>Decir "el test $J$ no rechazó, entonces los instrumentos son válidos". Solo no se encontró contradicción entre ellos.</li>
<li>Agregar instrumentos para "bajar el $J$" o "subir el $F$" sin argumento económico.</li>
<li>Olvidar agrupar errores en paneles: los errores estándar quedan demasiado pequeños.</li>
<li>Comparar solo contra MCO: la comparación relevante es 2SLS frente a GMM eficiente, y frente a distintos conjuntos de instrumentos.</li>
<li>Confundir <i>consistencia</i> con <i>eficiencia</i>: cualquier $W$ es consistente; $W$ solo afecta la precisión.</li>
</ul>

<h3>G.12 Versión de un minuto</h3>
<div class="res">GMM estima los parámetros haciendo que ciertas condiciones teóricas (por ejemplo, que el instrumento no se correlacione con el error) se cumplan lo mejor posible en la muestra. Si hay tantas condiciones como parámetros, se resuelven exactamente (es IV). Si hay más, se minimiza una distancia ponderada y la ponderación óptima es el inverso de la varianza de los momentos, que se estima en una segunda etapa. Sobran condiciones, y por eso se puede contrastar su validez con el test $J$. MCO, IV, 2SLS y BLP son casos particulares: cambian el momento, no la lógica.</div>`
  });

  // La sección breve del capítulo de herramientas ahora remite a este capítulo
  const h = D.caps.find(c => c.id === 'herramientas');
  if (h && typeof h.contenido === 'string') {
    h.contenido = h.contenido.replace(/(<h3>9A\.3 Método generalizado de momentos<\/h3>\s*)<p>[\s\S]*?<\/p>/,
      (m, a) => a + '<p>El método generalizado de momentos tiene capítulo propio: <b>{{cap:gmm}}. El método generalizado de momentos (GMM)</b>, que parte de la idea de igualar momentos y llega a BLP, el test $J$ y los instrumentos óptimos. Aquí solo el resumen: con $E[g_i(\\beta_0)]=0$, si $\\ell=k$ se resuelve $g_n(\\hat\\beta)=0$ y, si $\\ell>k$, se minimiza $n\\,g_n(\\beta)\'W_ng_n(\\beta)$, con $W=\\hat\\Omega^{-1}$ en la segunda etapa.</p>');
  }
})();
