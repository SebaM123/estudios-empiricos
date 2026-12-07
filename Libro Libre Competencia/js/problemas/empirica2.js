// IO empírica (complemento): herramientas IV/GMM/numéricas, funciones de producción y aplicaciones de conducta y colusión.
(function () {
  const D = DASH, M = MODELS, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'herramientas', nombre: 'Herramientas econométricas y numéricas',
    casos: [
      { nombre: 'Simultaneidad, 2SLS, instrumentos débiles y GMM', sel: { t: 'iv' } },
      { nombre: 'Mapeos contractivos, Newton e integración numérica', sel: { t: 'num' } }
    ],
    gen(sel) { return sel.t === 'iv' ? iv() : num(); }
  });
  DASH.addFamilia({
    id: 'produccion', nombre: 'Funciones de producción',
    casos: [{ nombre: 'Sesgo de simultaneidad, productividad y markups', sel: {} }],
    gen() { return produccion(); }
  });
  DASH.addFamilia({
    id: 'conducta2', nombre: 'Aplicaciones de conducta',
    casos: [
      { nombre: 'Pass-through y conducta (Igami y Sugaya)', sel: { t: 'pt' } },
      { nombre: 'Incentivos a coludirse (restricción IC)', sel: { t: 'ic' } },
      { nombre: 'Contacto multimercado', sel: { t: 'mm' } }
    ],
    gen(sel) { return { pt, ic, mm }[sel.t](); }
  });

  // ================= IV / GMM =================
  function iv() {
    const al = pick([-2, -1.5]), lam = pick([0.5, 1]), se = pick([1, 4]), sw = pick([4, 9]), sz = pick([0.5, 4]), n = 200;
    const den = 1 - lam * al, varp = (lam * lam * se + sw) / (den * den), covpe = lam * se / den;
    const plim = al + covpe / varp, sesgo = covpe / varp;
    const covpz = sz / den, covqz = al * covpz;
    const R2 = sz / (lam * lam * se + sw + sz), F = R2 / (1 - R2) * (n - 2);
    const J = pick([3.2, 8.4]), crit = 5.99;
    const enunciado = p(`Un mercado se describe con demanda $Q=\\beta_0+\\alpha p+\\varepsilon$ y oferta $p=\\gamma_0+\\lambda Q+\\delta z+\\omega$, donde $z$ es un desplazador de costos (instrumento) independiente de $\\varepsilon$ y $\\omega$. Parámetros: $\\alpha=${L(al, 1)}$, $\\lambda=${lam}$, $\\sigma_\\varepsilon^2=${se}$, $\\sigma_\\omega^2=${sw}$, $\\delta=1$ y $\\sigma_z^2=${sz}$; hay $n=${n}$ observaciones.`);
    return { titulo: 'Simultaneidad e instrumentos', enunciado, partes: [
      Q('Obtenga la forma reducida del precio y calcule el límite en probabilidad del estimador MCO de $\\alpha$.', [['$\\operatorname{Cov}(p,\\varepsilon)$', covpe], ['$\\operatorname{Var}(p)$ sin $z$', varp], ['plim MCO', plim]],
        p('Sustituyendo la demanda en la oferta (sin $z$ para aislar el sesgo):') +
        eq(R`p=\frac{\gamma_0+\lambda\beta_0+\lambda\varepsilon+\omega}{1-\lambda\alpha}\ \Rightarrow\ \operatorname{Cov}(p,\varepsilon)=\frac{\lambda\sigma_\varepsilon^2}{1-\lambda\alpha}=${L(covpe, 3)},\quad \operatorname{Var}(p)=\frac{\lambda^2\sigma_\varepsilon^2+\sigma_\omega^2}{(1-\lambda\alpha)^2}=${L(varp, 3)}`) +
        eq(R`\operatorname{plim}\hat\alpha_{MCO}=\alpha+\frac{\operatorname{Cov}(p,\varepsilon)}{\operatorname{Var}(p)}=${L(al, 1)}+${L(sesgo, 3)}=${L(plim, 3)}`) +
        p('El sesgo es <b>positivo</b>: MCO hace la demanda artificialmente <i>menos</i> elástica (más cerca de cero), porque el precio refleja shocks de demanda.')),
      Q('Calcule el estimador de variables instrumentales (Wald) usando $z$ y comente.', [['$\\operatorname{Cov}(Q,z)$', covqz], ['$\\operatorname{Cov}(p,z)$', covpz], ['$\\hat\\alpha_{IV}$', covqz / covpz]],
        eq(R`\hat\alpha_{IV}=\frac{\operatorname{Cov}(Q,z)}{\operatorname{Cov}(p,z)}=\frac{${L(covqz, 3)}}{${L(covpz, 3)}}=${L(covqz / covpz, 2)}`) +
        p('El instrumento mueve la oferta y, por tanto, traza la demanda: recupera el verdadero $\\alpha$. Relevancia: $z$ afecta el precio ($\\delta\\neq0$); exclusión: $z$ no entra en la demanda.')),
      Q('Calcule el $R^2$ y el estadístico $F$ de la primera etapa. ¿Es débil el instrumento (regla de Stock–Yogo, $F>10$)?', [['$R^2$ primera etapa', R2], ['$F$', F]],
        eq(R`R^2=\frac{\delta^2\sigma_z^2}{\lambda^2\sigma_\varepsilon^2+\sigma_\omega^2+\delta^2\sigma_z^2}=${L(R2, 3)},\qquad F=\frac{R^2}{1-R^2}(n-2)=${L(F, 1)}`) +
        p(F > 10 ? 'Como $F>10$, el instrumento es <b>fuerte</b>.' : 'Como $F<10$, el instrumento es <b>débil</b>: IV es sesgado en muestras finitas hacia MCO y sus errores estándar no son confiables; conviene LIML o instrumentos adicionales.')),
      Q(`Con un modelo sobreidentificado en dos grados de libertad ($\\ell-k=2$), el estadístico de Hansen es $J=${J}$. Contraste la validez de los instrumentos al 5 % ($\\chi^2_2$ crítico = ${crit}$).`, [['$J$', J], ['Crítico $\\chi^2_2$', crit], ['¿Rechaza? (1 = sí)', J > crit ? 1 : 0]],
        eq(R`J(\hat\beta)=n\,g_n(\hat\beta)'\hat\Omega^{-1}g_n(\hat\beta)\ \sim\ \chi^2_{\ell-k}`) +
        p(J > crit ? `$J=${J}>${crit}$: se <b>rechaza</b> la hipótesis nula de que todos los momentos son válidos; alguno de los instrumentos no es exógeno.` : `$J=${J}<${crit}$: <b>no se rechaza</b> la validez conjunta (no es una prueba de que lo sean).`) +
        p('GMM en dos etapas: (1) estimar con $W=I$ o $(Z\'Z/n)^{-1}$ (esto último da 2SLS); (2) estimar $\\hat\\Omega=\\frac1n\\sum g_ig_i\'$ y re-estimar con $W=\\hat\\Omega^{-1}$, eficiente bajo heterocedasticidad.'))
    ] };
  }

  // ================= Métodos numéricos =================
  function num() {
    const a = pick([100, 120]), b = pick([1, 2]), c = pick([10, 20]);
    const qs = (a - c) / (3 * b), T = q => [(a - c - b * q[1]) / (2 * b), (a - c - b * q[0]) / (2 * b)];
    let q0 = [1, 1], its = [q0]; for (let i = 0; i < 4; i++) { its.push(T(its[its.length - 1])); }
    const err = q => Math.max(Math.abs(q[0] - qs), Math.abs(q[1] - qs));
    const d01 = Math.max(Math.abs(its[1][0] - its[0][0]), Math.abs(its[1][1] - its[0][1])), tol = 1e-6;
    const kmin = Math.ceil(Math.log(tol * 0.5 / d01) / Math.log(0.5));
    const gh2 = Math.cosh(1), gh3 = 2 / 3 + (Math.exp(Math.sqrt(3)) + Math.exp(-Math.sqrt(3))) / 6, ex = Math.exp(0.5);
    const enunciado = p(`Un duopolio de Cournot tiene demanda $P=${a}-${b === 1 ? '' : b}Q$ y costo marginal $c=${c}$. Se busca el equilibrio con métodos numéricos. Además, se evalúa la integral $E[e^X]$ con $X\\sim N(0,1)$ (como las que aparecen en BLP al integrar sobre heterogeneidad).`);
    return { titulo: 'Métodos numéricos en IO empírica', enunciado, partes: [
      Q('Defina el mapeo de mejores respuestas $T$, verifique que es una contracción y calcule su constante.', [['Constante $\\kappa$', 0.5], ['Equilibrio $q^*$ por firma', qs]],
        eq(R`T(q_1,q_2)=\Big(\frac{a-c-bq_2}{2b},\ \frac{a-c-bq_1}{2b}\Big),\qquad DT=\begin{pmatrix}0&-1/2\\-1/2&0\end{pmatrix}`) +
        p('La norma del Jacobiano es $\\|DT\\|=1/2<1$ (o directamente $\\|T(q)-T(q\')\\|_\\infty=\\tfrac12\\|q-q\'\\|_\\infty$), así que $T$ es una contracción con $\\kappa=1/2$. Por el teorema de Banach existe un único punto fijo y la iteración converge desde cualquier punto inicial:') +
        eq(R`q^*=\frac{a-c}{3b}=${L(qs)}`)),
      Q('Itere desde $q^0=(1,1)$ cuatro veces y calcule el error máximo en cada paso.', [['$q^1$ (firma 1)', its[1][0]], ['$q^2$ (firma 1)', its[2][0]], ['$q^3$ (firma 1)', its[3][0]], ['Error en la 4.ª iteración', err(its[4])]],
        eq(R`q^{t+1}=T(q^t):\quad q^1=${L(its[1][0], 3)},\ q^2=${L(its[2][0], 3)},\ q^3=${L(its[3][0], 3)},\ q^4=${L(its[4][0], 3)}`) +
        eq(R`\|q^t-q^*\|_\infty:\ ${[0, 1, 2, 3, 4].map(i => L(err(its[i]), 3)).join(',\\ ')}`) +
        p('El error se reduce a la mitad en cada iteración, como predice $\\kappa=1/2$.')),
      Q(`¿Cuántas iteraciones bastan para una tolerancia de $10^{-6}$? Use la cota a priori $\\|q^k-q^*\\|\\le\\frac{\\kappa^k}{1-\\kappa}\\|q^1-q^0\\|$.`, [['$k$ mínimo', kmin]],
        eq(R`\frac{\kappa^k}{1-\kappa}\|q^1-q^0\|\le10^{-6}\ \Rightarrow\ k\ge\frac{\ln\big(10^{-6}(1-\kappa)/\|q^1-q^0\|\big)}{\ln\kappa}=${kmin}`) +
        p('Es el mismo razonamiento que garantiza la convergencia del bucle interno de BLP: la inversión de Berry, $\\delta^{t+1}=\\delta^t+\\ln s^{obs}-\\ln s(\\delta^t)$, es una contracción.')),
      Q('Resuelva las CPO con Newton–Raphson desde $q^0=(1,1)$. ¿Cuántos pasos necesita y por qué?', [['$q_1$ tras 1 paso', qs]],
        eq(R`q^{t+1}=q^t-J(q^t)^{-1}F(q^t),\qquad F=\begin{pmatrix}a-c-2bq_1-bq_2\\a-c-2bq_2-bq_1\end{pmatrix},\quad J=\begin{pmatrix}-2b&-b\\-b&-2b\end{pmatrix}`) +
        p(`Como las CPO son <b>lineales</b> en $q$, Newton converge en un solo paso a $q_1=q_2=${L(qs)}$. Newton tiene convergencia cuadrática (doble de dígitos por iteración) pero necesita el Jacobiano; la contracción es más lenta (lineal) pero simple y robusta.`)),
      Q('Aproxime $E[e^X]$, $X\\sim N(0,1)$, con cuadratura de Gauss–Hermite de 2 y 3 nodos y compárela con el valor exacto $e^{1/2}$.', [['Gauss–Hermite 2 nodos', gh2], ['Gauss–Hermite 3 nodos', gh3], ['Valor exacto', ex]],
        eq(R`E[f(X)]\approx\sum_iw_if(x_i):\quad 2\text{ nodos: }\tfrac12[f(1)+f(-1)]=\cosh1=${L(gh2, 4)}`) +
        eq(R`3\text{ nodos: }\tfrac23f(0)+\tfrac16[f(\sqrt3)+f(-\sqrt3)]=${L(gh3, 4)},\qquad e^{1/2}=${L(ex, 4)}`) +
        p('Con pocos nodos la cuadratura es muy precisa en una dimensión. En alta dimensión (BLP con muchos coeficientes aleatorios) la cuadratura se vuelve inviable y se usan Monte Carlo o secuencias de baja discrepancia (Halton, Sobol), con error $O((\\log R)^d/R)$.'))
    ] };
  }

  // ================= Producción =================
  function produccion() {
    const bl = 0.6, th = pick([0.5, -0.5]), sw = 1, sn = 1;
    const sesgo = th * sw / (th * th * sw + sn), plim = bl + sesgo;
    const bk = 0.3, l1 = pick([4.0, 4.5]), k1 = pick([3.0, 3.5]), y1 = pick([5.0, 5.2]), l2 = l1 + 0.5, k2 = k1 - 0.5, y2 = y1 + 0.1;
    const w1 = y1 - bl * l1 - bk * k1, w2 = y2 - bl * l2 - bk * k2, lp1 = y1 - l1, lp2 = y2 - l2;
    const tm = pick([0.6, 0.7]), am = pick([0.4, 0.5]), mu = tm / am;
    const enunciado = p('Se estima la función de producción Cobb–Douglas en logaritmos, $y_{it}=\\beta_0+\\beta_ll_{it}+\\beta_kk_{it}+\\omega_{it}+\\varepsilon_{it}$, donde $\\omega_{it}$ es la productividad que la firma observa y el econometrista no, y $\\varepsilon_{it}$ es un error no anticipado.');
    return { titulo: 'Estimación de funciones de producción', enunciado, partes: [
      Q(`Suponga que el trabajo se elige según la productividad: $l_{it}=\\theta\\omega_{it}+\\eta_{it}$ con $\\theta=${th}$, $\\sigma_\\omega^2=${sw}$ y $\\sigma_\\eta^2=${sn}$. Si el verdadero $\\beta_l=${bl}$, calcule el límite de MCO y el sesgo.`, [['Sesgo', sesgo], ['plim $\\hat\\beta_l^{MCO}$', plim]],
        eq(R`\operatorname{plim}\hat\beta_l=\beta_l+\frac{\operatorname{Cov}(l,\omega)}{\operatorname{Var}(l)}=\beta_l+\frac{\theta\sigma_\omega^2}{\theta^2\sigma_\omega^2+\sigma_\eta^2}=${L(bl)}+${L(sesgo, 3)}=${L(plim, 3)}`) +
        p(th > 0 ? 'Las firmas más productivas contratan más: el sesgo es positivo y MCO <b>sobreestima</b> $\\beta_l$.' : 'Las firmas más productivas necesitan menos trabajo (como en el ejemplo de tus apuntes): el sesgo es negativo y MCO <b>subestima</b> $\\beta_l$.') +
        p('Además, hay <b>sesgo de selección</b>: las firmas menos productivas salen y el panel contiene solo sobrevivientes.')),
      Q(`Con $\\hat\\beta_l=${bl}$ y $\\hat\\beta_k=${bk}$, calcule la productividad $\\hat\\omega=y-\\hat\\beta_ll-\\hat\\beta_kk$ de dos firmas y compare con la productividad media del trabajo $y-l$. Firma 1: $(l,k,y)=(${l1},${k1},${y1})$; firma 2: $(${l2},${k2},${y2})$.`, [['$\\hat\\omega_1$', w1], ['$\\hat\\omega_2$', w2], ['$y-l$ firma 1', lp1], ['$y-l$ firma 2', lp2]],
        eq(R`\hat\omega_1=${y1}-${bl}\cdot${l1}-${bk}\cdot${k1}=${L(w1, 3)},\qquad \hat\omega_2=${L(w2, 3)}`) +
        p(`Ordenar por productividad del trabajo da ${lp2 > lp1 ? 'la firma 2' : 'la firma 1'} como más productiva; por productividad total de factores, ${w2 > w1 ? 'la firma 2' : 'la firma 1'}. Pueden diferir porque la productividad del trabajo ignora el capital.`)),
      Q(`Markups a partir de la función de producción (idea de De Loecker y Warzynski): con elasticidad de producto de los materiales $\\theta_m=${tm}$ y participación de los materiales en los ingresos $\\alpha_m=${am}$, calcule el markup y el índice de Lerner.`, [['Markup $\\mu$', mu], ['Lerner $1-1/\\mu$', 1 - 1 / mu]],
        p('Con una firma que minimiza costos y toma como dado el precio de los materiales, $\\mu=\\theta_m/\\alpha_m$:') +
        eq(R`\mu=\frac{\theta_m}{\alpha_m}=\frac{${tm}}{${am}}=${L(mu, 2)},\qquad L=1-\frac1\mu=${L(1 - 1 / mu, 3)}`) +
        p('Es otra forma de medir poder de mercado sin observar el costo marginal: se obtiene de la elasticidad del producto, que a su vez se estima con los métodos de esta sección.')),
      Q('Compare Olley–Pakes, Levinsohn–Petrin y Ackerberg–Caves–Frazer: ¿qué proxy usa cada uno, qué problema resuelve y cuál es su limitación?', [],
        '<table class="cmp"><thead><tr><th></th><th>OP (1996)</th><th>LP (2003)</th><th>ACF (2015)</th></tr></thead><tbody><tr><td>Proxy de $\\omega$</td><td>Inversión</td><td>Materiales</td><td>Materiales</td></tr><tr><td>Requiere inversión &gt; 0</td><td>Sí</td><td>No</td><td>No</td></tr><tr><td>Colinealidad $l,m$</td><td>No aplica</td><td>Problema potencial</td><td>Resuelto</td></tr><tr><td>$\\beta_l$ se estima en</td><td>Paso 1</td><td>Paso 1</td><td>Paso 2</td></tr></tbody></table>' +
        p('Todos usan una <b>función de control</b> (la demanda de inversión o de materiales es monótona en $\\omega$ y se invierte para recuperarla) y la dinámica de Markov de $\\omega$ para identificar $\\beta_k$. Limitación de OP: muchas firmas tienen inversión nula. LP lo resuelve con materiales, pero ACF muestra que $\\beta_l$ no queda identificado en el primer paso si trabajo y materiales dependen de las mismas variables en el mismo período; su solución es estimar todos los coeficientes en la segunda etapa por GMM. Gandhi, Navarro y Rivers (2020) proponen un enfoque no paramétrico en una etapa.'))
    ] };
  }

  // ================= Pass-through y conducta =================
  function pt() {
    const N = pick([2, 3, 4]), eps = pick([2, 3]);
    const kC = n => n / (n + 1), kLin = 1 / (1 + 1 / N) , kHat = kC(N);
    const thLin = 1 / kHat - 1, Nhat = 1 / thLin, thIso = eps * (1 - 1 / kHat);
    const kIso = th => 1 / (1 - th / eps);
    const enunciado = p(`Se observa el traspaso de un shock de costos a precios (pass-through) $\\kappa=dP/dc$ y se quiere inferir la conducta de la industria con la idea de Igami y Sugaya (2022, según tus apuntes). Con un parámetro de conducta $\\theta\\in[1/N,1]$ ($\\theta=1/N$: Cournot con $N$ firmas; $\\theta=1$: colusión perfecta), la CPO de cada firma es $P+\\theta P'(Q)Q=c$.`);
    return { titulo: 'Pass-through y conducta', enunciado, partes: [
      Q('Con demanda lineal $P=a-bQ$, obtenga el pass-through como función de $\\theta$ y calcúlelo para Cournot con $N=2,3,4$ y para colusión.', [['$\\kappa$ ($N=2$)', kC(2)], ['$\\kappa$ ($N=3$)', kC(3)], ['$\\kappa$ ($N=4$)', kC(4)], ['$\\kappa$ (colusión)', 0.5]],
        eq(R`P-\theta bQ=c,\quad Q=\frac{a-P}{b}\ \Rightarrow\ P(1+\theta)=c+\theta a\ \Rightarrow\ \kappa=\frac{dP}{dc}=\frac{1}{1+\theta}`) +
        eq(R`\kappa_{Cournot}=\frac{N}{N+1}:\ \ ${L(kC(2), 3)},\ ${L(kC(3), 3)},\ ${L(kC(4), 3)},\qquad \kappa_{colusión}=\tfrac12`) +
        p('Con demanda lineal, más rivalidad implica mayor traspaso: cuando las firmas colocan al monopolio, solo la mitad del shock llega al precio.')),
      Q(`Se estima $\\hat\\kappa=${L(kHat, 3)}$. Con demanda lineal, recupere $\\theta$ y el número de firmas equivalente.`, [['$\\hat\\theta$', thLin], ['$\\hat N=1/\\hat\\theta$', Nhat]],
        eq(R`\hat\theta=\frac1{\hat\kappa}-1=\frac{1}{${L(kHat, 3)}}-1=${L(thLin, 3)}\ \Rightarrow\ \hat N=\frac1{\hat\theta}=${L(Nhat, 2)}`) +
        p('Se invierte la relación entre pass-through y conducta, como en el estimador de Igami y Sugaya, que usa las fechas de entrada de productores chinos en el cartel de vitaminas para mover $N_t$ de forma exógena.')),
      Q(`Si la demanda fuera isoelástica ($\\varepsilon=${eps}$) en vez de lineal, el pass-through es $\\kappa=1/(1-\\theta/\\varepsilon)$. Con el mismo $\\hat\\kappa=${L(kHat, 3)}$, ¿qué $\\theta$ se infiere? ¿Qué lección da sobre la curvatura?`, [['$\\hat\\theta$ isoelástico', thIso]],
        eq(R`\kappa=\frac1{1-\theta/\varepsilon}\ \Rightarrow\ \theta=\varepsilon\Big(1-\frac1\kappa\Big)=${eps}\Big(1-\frac1{${L(kHat, 3)}}\Big)=${L(thIso, 3)}`) +
        p(thIso < 0 ? 'El resultado es <b>negativo</b>: un traspaso menor que 1 es incompatible con una demanda isoelástica (que implica traspasos mayores que 1). Mismo dato, otra curvatura: conclusión absurda.' : 'Se obtiene otro valor de $\\theta$.') +
        p('<b>Lección:</b> la relación entre traspaso y conducta depende de la <i>curvatura</i> de la demanda, por eso hay que estimarla (o identificarla con shocks de demanda) y no suponerla; esa es la idea central del enfoque de Bulow y Pfleiderer (1983) en el que se apoya.')),
      Q('Resuma tres hallazgos de aplicaciones de conducta citadas en tus apuntes (Igami 2014; Bergquist y Dinerstein 2020).', [],
        '<ul><li><b>Igami (2014), cartel del café:</b> el International Coffee Agreement (1965–1989) elevó los precios en torno a 75 % sobre el nivel Cournot, con una transferencia anual de unos USD 12 mil millones de consumidores a exportadores; el parámetro de conducta pasó de 0,10 bajo el cartel a 0,016 tras su disolución.</li><li><b>Bergquist y Dinerstein (2020), maíz en Kenia:</b> tres experimentos aleatorios (shock de costos, de demanda y entrada) más un modelo de conducta: traspaso de solo 22 %, parámetro de conducta cercano a 1 (indistinguible de colusión), márgenes medianos de 39 % y entrada que reduce los precios en apenas 1 %; los entrantes sin contactos sociales debilitan la colusión.</li><li><b>Igami y Sugaya (2022), vitaminas:</b> inferir la conducta del traspaso, la elasticidad y la curvatura, con estudios de evento alrededor de la entrada china.</li></ul>' + p('Cifras tomadas de tus apuntes (ApunteOrg); verifica con los papers antes de citarlas.'))
    ] };
  }

  // ================= IC =================
  function ic() {
    const a = pick([100, 120]), b = pick([1, 2]), c = pick([10, 20]), n = pick([2, 3, 4]);
    const mon = M.monopolio(a, b, c), cn = M.cournot(a, b, Array(n).fill(c)).pi[0];
    const qm = mon.q / n, qd = (a - c - b * (n - 1) * qm) / (2 * b), Pd = a - b * (qd + (n - 1) * qm), piD = (Pd - c) * qd, piC = mon.pi / n;
    const bs = (piD - piC) / (piD - cn);
    const IC = beta => piC / (1 - beta) - (piD + beta / (1 - beta) * cn);
    const b1 = 0.5, b2 = 0.7;
    const enunciado = p(`En un mercado de Cournot con demanda $P=${a}-${b === 1 ? '' : b}Q$, costo marginal $c=${c}$ y $n=${n}$ firmas simétricas, se quiere cuantificar si la colusión (reparto igual del beneficio de monopolio, castigo de reversión a Cournot) es sostenible. Siga la restricción de compatibilidad de incentivos del ejercicio de tus apuntes.`);
    return { titulo: 'Estimación de los incentivos a coludirse', enunciado, partes: [
      Q('Calcule los tres beneficios por firma: colusión $\\pi^C$, desvío $\\pi^D$ y reversión a Cournot $\\pi^N$.', [['$\\pi^C$', piC], ['$\\pi^D$', piD], ['$\\pi^N$', cn]],
        eq(R`\pi^C=\frac{\Pi^M}{n}=${L(piC)},\qquad \pi^N=\frac{(a-c)^2}{b(n+1)^2}=${L(cn)}`) +
        p(`El desvío es la mejor respuesta a que las otras ${n - 1} produzcan $Q^M/n$:`) +
        eq(R`q^D=\frac{a-c-b(n-1)Q^M/n}{2b}=${L(qd)},\qquad \pi^D=(P^D-c)q^D=${L(piD)}`)),
      Q('Escriba los valores presentes y el incentivo $IC(\\beta)=V^C-V^D$. Calcule el factor de descuento crítico $\\beta^*$.', [['$\\beta^*$', bs]],
        eq(R`V^C=\frac{\pi^C}{1-\beta},\qquad V^D=\pi^D+\frac{\beta}{1-\beta}\pi^N,\qquad IC(\beta)=V^C-V^D`) +
        eq(R`IC(\beta)\ge0\iff\beta\ge\beta^*=\frac{\pi^D-\pi^C}{\pi^D-\pi^N}=${L(bs, 3)}`)),
      Q(`Evalúe $IC(\\beta)$ para $\\beta=${b1}$ y $\\beta=${b2}$. ¿Es sostenible la colusión en cada caso?`, [[`$IC(${b1})$`, IC(b1)], [`$IC(${b2})$`, IC(b2)]],
        eq(R`IC(${b1})=${L(IC(b1), 2)},\qquad IC(${b2})=${L(IC(b2), 2)}`) +
        p(`Con $\\beta=${b1}$ ${IC(b1) >= 0 ? 'la colusión es sostenible' : 'la colusión <b>no</b> es sostenible'} y con $\\beta=${b2}$ ${IC(b2) >= 0 ? 'sí lo es' : 'no lo es'}. El incentivo de la industria es $\\min_iIC_i(\\beta)$; con firmas simétricas, todas coinciden.`) +
        p('Con datos reales se estiman la demanda y los costos (con incertidumbre) y se usa <i>bootstrap</i> para propagarla: $\\Pr(\\text{colusión};\\beta)=\\frac1B\\sum_s\\mathbf 1\\{\\min_iIC_i^{(s)}(\\beta)\\ge0\\}$.')),
      Q('¿Cómo cambia $\\beta^*$ con el número de firmas? Calcúlelo para $n=2,3,4,5$.', [['$\\beta^*_2$', ics(a, b, c, 2)], ['$\\beta^*_3$', ics(a, b, c, 3)], ['$\\beta^*_4$', ics(a, b, c, 4)], ['$\\beta^*_5$', ics(a, b, c, 5)]],
        eq(R`\beta^*_n=${[2, 3, 4, 5].map(k => L(ics(a, b, c, k), 3)).join(',\\ ')}\quad(n=2,3,4,5)`) +
        p('Más firmas hacen más difícil la colusión: $\\beta^*$ sube con $n$. (Con demanda lineal y reversión a Cournot, $\\beta^*_2=9/17$.)'))
    ] };
  }
  function ics(a, b, c, n) {
    const mon = M.monopolio(a, b, c), cn = M.cournot(a, b, Array(n).fill(c)).pi[0];
    const qm = mon.q / n, qd = (a - c - b * (n - 1) * qm) / (2 * b), Pd = a - b * (qd + (n - 1) * qm), piD = (Pd - c) * qd, piC = mon.pi / n;
    return (piD - piC) / (piD - cn);
  }

  // ================= Contacto multimercado =================
  function mm() {
    const M0 = 6;
    const pres = k => Array.from({ length: M0 }, () => D.rnd() < 0.6 ? 1 : 0);
    const A = pres(0), B = pres(1);
    const m = pick([0, 1, 2]);
    const mmc = A.reduce((s, x, i) => s + (i !== m ? x * B[i] : 0), 0), tot = A.reduce((s, x, i) => s + x * B[i], 0);
    const rows = [A, B].map((r, i) => `<tr><td>Aerolínea ${i ? 'B' : 'A'}</td>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('');
    const tabla = `<table class="cmp"><thead><tr><th></th>${Array.from({ length: M0 }, (_, i) => `<th>Ruta ${i + 1}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table>`;
    const enunciado = p(`Dos aerolíneas operan (1) o no (0) en seis rutas, según la tabla. Siguiendo a Ciliberto y Williams (2014, según tus apuntes), el contacto multimercado para la ruta analizada $m$ es $mmc^{kh}_m=\\sum_{m'\\neq m}\\mathbf 1\\{k\\text{ en }m'\\}\\mathbf 1\\{h\\text{ en }m'\\}$.`) + tabla;
    return { titulo: 'Contacto multimercado', enunciado, partes: [
      Q(`Calcule el contacto multimercado de las aerolíneas A y B para la ruta ${m + 1}.`, [['$mmc$', mmc], ['Rutas compartidas en total', tot]],
        eq(R`mmc=\sum_{m'\neq ${m + 1}}\mathbf 1_A(m')\,\mathbf 1_B(m')=${mmc}`) +
        p(`En total comparten ${tot} rutas; para la ruta ${m + 1}, se excluye la propia.`)),
      Q('¿Por qué el contacto multimercado puede facilitar la colusión tácita? ¿Qué predice sobre los precios?', [],
        p('Cuando dos firmas se encuentran en muchos mercados, una desviación en uno puede castigarse en todos: la amenaza de represalia se agrega y la restricción de incentivos se <b>relaja</b> (Bernheim y Whinston, 1990). Si las restricciones están "flojas" en algunos mercados y "apretadas" en otros, el castigo conjunto permite sostener la colusión en todos.') +
        p('Predicción empírica (Ciliberto y Williams): mayor contacto multimercado se asocia con precios más altos y menor competencia; se identifica con variación exógena de las rutas donde ambas coinciden (entrada y salida). El gas licuado en Chile (Parte VIII) tiene este rasgo: los tres mayoristas se encuentran en casi todas las comunas.')),
      Q('Resuma los cuatro efectos de una fusión sobre los incentivos a coludirse (Miller y Weinberg, 2017).', [],
        '<ul><li><b>Cuota de mercado:</b> positivo; la fusionada tiene más que perder al desviarse.</li><li><b>Mitigación de la desviación:</b> positivo; se elimina un rival.</li><li><b>Convergencia de costos:</b> negativo si las partes eran muy distintas: la heterogeneidad dificulta coordinar.</li><li><b>Eficiencias (perfil de costos):</b> depende de su magnitud.</li></ul>' + p('Insight: conviene coludir con quienes se parecen; la fusión de firmas parecidas facilita más la coordinación que la de firmas distintas.'))
    ] };
  }
})();
