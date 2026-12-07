// Parte II (complemento): herramientas, funciones de producción y aplicaciones de conducta. Basado en ApunteOrg.
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Contenido basado en tus apuntes (ApunteOrg); fechas y cifras de los papers según esos apuntes. Verifica las citas y los números antes de usarlos en un trabajo formal.</p>';

  C.herramientas = `
    <h5>Origen y autor</h5>
    <p>Las variables instrumentales y la simultaneidad vienen de los trabajos de Wright (1928) sobre oferta y demanda. Hansen (1982) introdujo el método generalizado de momentos. McFadden y Berry–Levinsohn–Pakes usan estas herramientas para estimar demanda; Berry (1994) formuló la inversión por contracción. Para métodos numéricos, el teorema del punto fijo es de Banach (1922). Davis y Garcés (2009) ilustran la estimación de la demanda de azúcar con instrumentos de oferta. Haile (2022), citado en tus apuntes, ordena los conceptos de modelo, estructura e identificación.</p>
    <h5>Idea central</h5>
    <p>Estimar un modelo estructural exige separar demanda y oferta con instrumentos, estimar por GMM y resolver numéricamente integrales y equilibrios.</p>
    <h5>Qué significa</h5>
    <p>La calidad de un resultado depende tanto del modelo económico como de la validez de los instrumentos y de la precisión numérica del algoritmo.</p>${nota}`;

  C.produccion = `
    <h5>Origen y autor</h5>
    <p>Olley y Pakes (<i>Econometrica</i>, 1996) propusieron usar la inversión como proxy de la productividad en la industria de telecomunicaciones. Levinsohn y Petrin (<i>REStud</i>, 2003) usaron insumos intermedios. Ackerberg, Caves y Frazer (<i>Econometrica</i>, 2015) cuestionaron la identificación del coeficiente del trabajo y propusieron una corrección. Gandhi, Navarro y Rivers (2020) proponen una estimación no paramétrica en una etapa. De Loecker y Warzynski (<i>AER</i>, 2012) usan la función de producción para estimar markups.</p>
    <h5>Idea central</h5>
    <p>La productividad no observada afecta las decisiones de insumos; ignorarla sesga la estimación. Se usa una función de control (inversión o materiales) para recuperarla.</p>
    <h5>Qué significa</h5>
    <p>Permite medir productividad por firma, evaluar políticas (aranceles, desregulación, I+D) y obtener markups sin observar costos.</p>${nota}`;

  C.aplicaciones = `
    <h5>Origen y autor</h5>
    <p>Igami (2014) estudia el cartel internacional del café; Bergquist y Dinerstein (<i>AER</i>, 2020) combinan experimentos aleatorios con un modelo de conducta en mercados de maíz de Kenia; Igami y Sugaya (2022) usan el traspaso de costos para inferir la conducta en el cartel de vitaminas; Ciliberto y Williams (2014) estudian el contacto multimercado en aerolíneas; Miller y Weinberg (2017) los efectos coordinados de las fusiones; Genesove y Mullin (1998) validan el parámetro de conducta en el azúcar.</p>
    <h5>Idea central</h5>
    <p>La conducta (competencia, colusión parcial o total) se identifica con shocks exógenos (de costos, de demanda, de entrada), y se contrasta con la restricción de incentivos de la teoría de juegos repetidos.</p>
    <h5>Qué significa</h5>
    <p>Son ejemplos de cómo se cuantifica el daño de un cartel y qué tan sostenible es la colusión, el tipo de estimación que usan las autoridades.</p>${nota}`;

  const P2 = 'II. Poder de mercado y su medición', P3 = 'III. IO empírica';

  D.addCap({
    id: 'herramientas', parte: P3, titulo: 'Herramientas econométricas y numéricas', ctx: 'herramientas',
    fams: ['herramientas'],
    sims: [{ nombre: 'Contracción de Cournot', modulo: 'sim_contraccion' }],
    contenido: R`
<h3>9A.1 Modelos, estructura e identificación</h3>
<p>Un trabajo empírico es <b>descriptivo</b> (relata hechos) o <b>estructural</b> (cuantifica características de un proceso generador de datos, útiles para predecir qué pasa bajo otras políticas). Una <i>estructura</i> es un proceso generador de datos específico; un <i>modelo</i> es un conjunto de estructuras admisibles (hipótesis mantenidas). Un parámetro está <b>identificado</b> si queda determinado de forma única por lo observable bajo esas hipótesis. La <i>forma reducida</i> expresa las variables endógenas en función de las exógenas y los errores estructurales (Haile, 2022). Un <i>contrafactual</i> pregunta qué pasaría si se cambiara una variable y nada más.</p>

<h3>9A.2 Simultaneidad y variables instrumentales</h3>
<p>Con demanda $Q=x'\beta+\alpha p+\varepsilon$ y oferta $p=r'\gamma+\lambda Q+\omega$, el precio es endógeno: $\operatorname{Cov}(p,\varepsilon)=\frac{\lambda}{1-\alpha\lambda}\operatorname{Var}(\varepsilon)>0$, de modo que MCO sesga $\alpha$ hacia cero (demanda artificialmente inelástica). Un instrumento $z$ debe cumplir <b>relevancia</b> (correlacionado con el precio) y <b>exclusión</b> (no entra en el error de demanda). Para la demanda sirven los desplazadores de costos; para la oferta, los de demanda. Con un instrumento, $\hat\alpha_{IV}=\operatorname{Cov}(Q,z)/\operatorname{Cov}(p,z)$.</p>
<ul>
<li><b>Instrumentos débiles:</b> IV es sesgado y sus errores estándar no son confiables; regla de Stock–Yogo, $F>10$ en la primera etapa; alternativa: LIML.</li>
<li><b>Contrastes:</b> la relevancia se contrasta con $F$; la exogeneidad solo con sobreidentificación (Sargan–Hansen); la endogeneidad del precio con Hausman–Wu.</li>
<li><b>Errores estándar:</b> robustos a heterocedasticidad (Eicker–Huber–White), HAC en series de tiempo (Newey–West), agrupados en panel.</li>
</ul>
<p><b>Aplicación (Davis y Garcés, 2009):</b> demanda de azúcar log-lineal con dummies trimestrales y salarios de los granjeros como instrumento de costos; MCO sobreestima la elasticidad (más cercana a cero) e IV la corrige.</p>

<h3>9A.3 Método generalizado de momentos</h3>
<p>Con condiciones de momento $E[g_i(\beta_0)]=0$: si $\ell=k$ se resuelve $g_n(\hat\beta)=0$; si $\ell>k$ se minimiza $J_n(\beta)=n\,g_n(\beta)'W_ng_n(\beta)$. En el caso lineal, $\hat\beta_{GMM}=(X'ZWZ'X)^{-1}X'ZWZ'Y$, y con $W=(Z'Z/n)^{-1}$ se obtiene 2SLS. En dos etapas: (1) estimar con $W$ inicial, (2) estimar $\hat\Omega=\frac1n\sum g_ig_i'$ y re-estimar con $W=\hat\Omega^{-1}$. El <b>test de Hansen</b>, $J\sim\chi^2_{\ell-k}$, contrasta la validez de los momentos sobreidentificantes. En BLP, $g_n(\theta)=\frac1n\sum_jZ_j\xi_j(\theta)$.</p>

<h3>9A.4 Integración numérica</h3>
<p>En BLP las cuotas integran sobre la heterogeneidad de los consumidores. Tres métodos: <b>Monte Carlo</b> (simple, error $O(R^{-1/2})$); <b>quasi Monte Carlo</b> con secuencias de baja discrepancia (Halton, Sobol; error $O((\log R)^d/R)$); y <b>cuadratura de Gauss–Hermite</b>, imbatible en una dimensión con distribución normal, pero inviable en alta dimensión. Regla práctica: alta dimensión, Monte Carlo o QMC; 1–2 shocks normales, Gauss–Hermite.</p>

<h3>9A.5 Mapeos contractivos y búsqueda de raíces</h3>
<p>Un mapeo $T$ es <b>contractivo</b> si $d(Tx,Ty)\le\kappa\,d(x,y)$ con $\kappa<1$. Por el teorema de Banach, existe un único punto fijo y la iteración $x^{t+1}=T(x^t)$ converge desde cualquier punto, con la cota $\|x^k-x^*\|\le\frac{\kappa^k}{1-\kappa}\|x^1-x^0\|$. Ejemplos: las mejores respuestas de Cournot ($\kappa=1/2$) y la <b>inversión de Berry</b>, $\delta^{t+1}=\delta^t+\ln s^{obs}-\ln s(\delta^t,\theta_2)$, que es el bucle interno de BLP. <b>Newton–Raphson</b> resuelve $F(x)=0$ con $x^{t+1}=x^t-J^{-1}F$: convergencia cuadrática pero requiere el Jacobiano (que puede aproximarse con diferencias centrales).</p>

<h3>9A.6 Minimización numérica</h3>
<p>Los métodos <b>con gradiente</b> (BFGS, Newton) son rápidos en funciones suaves; los <b>sin derivadas</b> (Nelder–Mead, Powell) son más robustos al ruido y se usan en baja dimensión o en funciones "caja negra". La estimación de BLP es un problema anidado: el <i>bucle interno</i> invierte las cuotas por contracción dado $\theta_2$ y el <i>bucle externo</i> minimiza la función GMM concentrada en $\theta_2$.</p>`
  });

  D.addCap({
    id: 'produccion', parte: P3, titulo: 'Funciones de producción y productividad', ctx: 'produccion',
    fams: ['produccion'],
    contenido: R`
<h3>9B.1 El problema</h3>
<p>Las funciones de producción se usan para medir eficiencia y productividad, evaluar aranceles, desregulación, I+D y adopción de tecnología. Con Cobb–Douglas, $y_{it}=\alpha+\beta_ll_{it}+\beta_kk_{it}+u_{it}$, y $u_{it}=\omega_{it}+\varepsilon_{it}$ donde $\omega_{it}$ es la <b>productividad</b> que la firma observa y el econometrista no. Como los insumos responden a $\omega_{it}$, $\operatorname{Cov}(l_{it},\omega_{it})\ne0$ y MCO es sesgado. Además hay <b>sesgo de selección</b>: las firmas poco productivas salen del mercado.</p>
<h4>Soluciones ingenuas</h4>
<ul>
<li><b>Instrumentos:</b> los precios de los insumos no suelen observarse ni variar entre firmas, y pueden correlacionarse con el error por poder de mercado.</li>
<li><b>Efectos fijos:</b> exigen exogeneidad estricta y la transformación within amplifica el ruido frente a la señal; además, no captura shocks de productividad que varían en el tiempo.</li>
</ul>

<h3>9B.2 Olley y Pakes (1996): inversión como proxy</h3>
<p>La productividad sigue un proceso de Markov. La inversión $I_{it}=f_t(k_{it},\omega_{it})$ es estrictamente creciente en $\omega_{it}$ (monotonicidad), de modo que se puede invertir: $\omega_{it}=f_t^{-1}(k_{it},I_{it})$.</p>
<p><b>Paso 1:</b> $y_{it}=\beta_ll_{it}+\phi_t(k_{it},I_{it})+\varepsilon_{it}$, con $\phi_t$ aproximada con un polinomio; identifica $\beta_l$. <b>Paso 2:</b> identifica $\beta_k$ con la dinámica de $\omega$: $\phi_{it}=\beta_0+\beta_kk_{it}+h(\phi_{i,t-1}-\beta_0-\beta_kk_{i,t-1})+\varepsilon_{it}$. <i>Limitación:</i> requiere $I_{it}>0$ en todos los períodos.</p>

<h3>9B.3 Levinsohn y Petrin (2003): materiales como proxy</h3>
<p>Usan insumos intermedios (materiales, electricidad), que existen en todos los períodos: $m_{it}=f_t(k_{it},\omega_{it})$ creciente en $\omega$. Mismo esquema en dos pasos, sin exigir inversión positiva.</p>

<h3>9B.4 Ackerberg, Caves y Frazer (2015): colinealidad funcional</h3>
<p>Si trabajo y materiales se eligen como funciones de las mismas variables en el mismo período, $\beta_l$ no queda identificado en el primer paso (colinealidad funcional). ACF suponen una temporalidad: $K_{it}$ se elige en $t-1$, $L_{it}$ en $t-b$ ($0<b<1$) y $M_{it}$ en $t$, de modo que $m_{it}=f_t(l_{it},\omega_{it},k_{it})$ y se estiman <i>todos</i> los coeficientes en la segunda etapa por GMM.</p>
<table class="cmp"><thead><tr><th></th><th>OP (1996)</th><th>LP (2003)</th><th>ACF (2015)</th></tr></thead><tbody>
<tr><td>Proxy</td><td>Inversión</td><td>Materiales</td><td>Materiales</td></tr>
<tr><td>Requiere inversión &gt; 0</td><td>Sí</td><td>No</td><td>No</td></tr>
<tr><td>Colinealidad $l,m$</td><td>No aplica</td><td>Problema potencial</td><td>Resuelto</td></tr>
<tr><td>$\beta_l$ se estima en</td><td>Paso 1</td><td>Paso 1</td><td>Paso 2</td></tr></tbody></table>
<p><b>Extensión:</b> Gandhi, Navarro y Rivers (2020) proponen un estimador no paramétrico en una etapa.</p>

<h3>9B.5 Productividad y poder de mercado</h3>
<p>Con una función de producción estimada se obtiene la productividad $\hat\omega_{it}=y_{it}-\hat\beta_ll_{it}-\hat\beta_kk_{it}$ y, con la idea de De Loecker y Warzynski (2012), el markup de una firma que minimiza costos con un insumo flexible: $\mu=\theta_m/\alpha_m$ (elasticidad del producto sobre participación del insumo en los ingresos). Es otra forma de medir poder de mercado sin observar costos marginales.</p>`
  });

  D.addCap({
    id: 'aplicaciones', parte: P3, titulo: 'Aplicaciones: conducta, pass-through y colusión', ctx: 'aplicaciones',
    fams: ['conducta2'],
    contenido: R`
<h3>9C.1 ¿Cómo identificar la conducta?</h3>
<p>El comportamiento competitivo (competencia, colusión parcial o total) no se observa. Hay tres estrategias: el <b>parámetro de conducta</b> de Bresnahan (identificado con rotaciones de la demanda), la <b>matriz $\Omega$</b> para bienes diferenciados (Nevo, 2001) y el <b>pass-through</b>, que relaciona el traspaso de costos con la conducta y la curvatura de la demanda.</p>
<p>La CPO con conducta $\theta$ es $P+\theta P'(Q)Q=c$ ($\theta=1/N$: Cournot; $\theta=1$: colusión). Con demanda lineal, $\kappa=dP/dc=\frac{1}{1+\theta}$: Cournot con $N$ firmas traspasa $N/(N+1)$ y un cartel solo $1/2$. Con demanda isoelástica, $\kappa=\frac{1}{1-\theta/\varepsilon}$: la relación depende de la curvatura, por eso debe estimarse.</p>

<h3>9C.2 Cartel del café (Igami, 2014)</h3>
<p>Mide el efecto del International Coffee Agreement (1965–1989), que asignaba cuotas de exportación; su creación y colapso se vincularon con la política exterior de Estados Unidos, lo que da variación exógena. Instrumentos: heladas (shocks de oferta). Según tus apuntes, el acuerdo elevó los precios en cerca de 75 % sobre el nivel Cournot, con una transferencia anual de unos USD 12 mil millones de consumidores a exportadores; el parámetro de conducta pasó de 0,10 a 0,016 tras la disolución, y esta explica unos 4/5 de la caída de precios de los noventa; la entrada de Vietnam explica el resto.</p>

<h3>9C.3 Maíz en Kenia (Bergquist y Dinerstein, 2020)</h3>
<p>Tres experimentos aleatorios: subsidios de costos a comerciantes (traspaso), descuentos a consumidores (curvatura de la demanda) y subsidios a entrantes (variación de $N$). El modelo es de Cournot con parámetro de conducta. Resultados: traspaso de 22 %, conducta indistinguible de colusión, márgenes medianos de 39 %, y una entrada que reduce los precios en apenas 1 %; los entrantes sin contactos sociales debilitan la colusión (parámetro cercano a 0,4) y los con contactos se integran al cartel (cercano a 0,95). Pasar de colusión a Cournot triplicaría el excedente del consumidor. Muestra cómo combinar experimentos y un modelo estructural.</p>

<h3>9C.4 Pass-through y conducta (Igami y Sugaya, 2022)</h3>
<p>Se invierte la relación $\kappa_t=\Phi(\omega_t,N_t,\eta_t,\rho_t)$ (elasticidad y curvatura) para recuperar $\hat\omega_t$: (1) estimar $\hat\kappa_t$ por subperíodos con instrumentos de costos, (2) estimar la demanda ($\hat\eta,\hat\rho$), (3) construir $\hat\omega_t$ y (4) hacer un estudio de evento alrededor de la entrada china y del fin del cartel de vitaminas.</p>

<h3>9C.5 Contacto multimercado y fusiones</h3>
<p><b>Ciliberto y Williams (2014):</b> el contacto multimercado $mmc^{kh}_m=\sum_{m'\neq m}\mathbf1\{k\text{ en }m'\}\mathbf1\{h\text{ en }m'\}$ facilita la colusión tácita al agregar castigos entre mercados; se asocia a precios más altos en aerolíneas. <b>Miller y Weinberg (2017):</b> una fusión afecta los incentivos a coludirse por cuatro vías: cuota de mercado (+), mitigación de desviación (+), convergencia de costos (− si las partes eran distintas) y perfil de costos (depende). Conviene coludir con quienes se parecen.</p>

<h3>9C.6 Cuantificar los incentivos a coludirse</h3>
<p>Con beneficios de colusión $\pi^C$, desvío $\pi^D$ y reversión a Nash $\pi^N$:</p>
$$V^C=\frac{\pi^C}{1-\beta},\qquad V^D=\pi^D+\frac{\beta}{1-\beta}\pi^N,\qquad IC(\beta)=V^C-V^D\ge0\iff\beta\ge\beta^*$$
<p>El incentivo de la industria es $\min_iIC_i(\beta)$. Con demanda y costos estimados, se propaga la incertidumbre con <i>bootstrap</i>: $\Pr(\text{colusión};\beta)=\frac1B\sum_s\mathbf1\{\min_iIC_i^{(s)}(\beta)\ge0\}$. Los costos marginales se estiman a partir de la CPO bajo conducta $\theta$: $P_t=mc_{it}+b_tq_{it}+\theta\,b_tQ_{-i,t}$, con instrumentos de costos.</p>`
  });
})();
