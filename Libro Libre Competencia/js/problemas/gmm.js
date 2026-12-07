// Ejercicios de GMM: estimador lineal paso a paso, sobreidentificación con ponderación óptima, diagnóstico (J, C, instrumentos débiles) y conteo de parámetros en BLP.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const Q = (enun, resp, sol) => ({ enun, resp, sol });
  const sum = a => a.reduce((s, x) => s + x, 0);
  const dot = (a, b) => sum(a.map((x, i) => x * b[i]));

  D.addFamilia({
    id: 'gmm', nombre: 'GMM',
    casos: [
      { nombre: 'De los momentos al estimador: MCO frente a IV con datos', sel: { t: 'lin' } },
      { nombre: 'Dos instrumentos: GMM con ponderación óptima y test J', sel: { t: 'ov' } },
      { nombre: 'Diagnóstico: test C, p-valor de J e instrumentos débiles', sel: { t: 'diag' } },
      { nombre: 'Contar momentos y parámetros en BLP', sel: { t: 'blp' } }
    ],
    gen(sel) { return { lin, ov, diag, blp }[sel.t](); }
  });

  // ---------- 1. Estimador con datos ----------
  function lin() {
    const z = [-2, -1, 0, 1, 2];
    const pr = pick([
      { v: [0.5, -1, 0.5, -0.5, 0.5], u: [0.4, -0.8, 0.2, -0.4, 0.6] },
      { v: [-0.5, 1, -0.5, 0.5, -0.5], u: [-0.3, 0.9, -0.6, 0.3, -0.3] }]);
    const pi = pick([1, 1.5]), be = pick([1, 2]);
    const x = z.map((zi, i) => pi * zi + pr.v[i]), y = x.map((xi, i) => be * xi + pr.u[i]);
    const sxx = dot(x, x), sxy = dot(x, y), szx = dot(z, x), szy = dot(z, y);
    const ols = sxy / sxx, iv = szy / szx;
    const gz = ols => dot(z, y.map((yi, i) => yi - ols * x[i])) / 5, gx = b => dot(x, y.map((yi, i) => yi - b * x[i])) / 5;
    const fl = a => a.map(v => L(v, 2)).join(',\\ ');
    const enunciado = p(`Se observan cinco datos (todas las variables están en desvíos respecto de su media, así que no hay constante). El modelo es $y_i=\\beta x_i+u_i$, pero se sospecha que $x$ es endógeno. Se dispone de un instrumento $z$ que es relevante y exógeno.`) +
      `<table class="cmp"><thead><tr><th>$i$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody>
       <tr><td>$z_i$</td>${z.map(v => `<td>${L(v, 0)}</td>`).join('')}</tr>
       <tr><td>$x_i$</td>${x.map(v => `<td>${L(v, 2)}</td>`).join('')}</tr>
       <tr><td>$y_i$</td>${y.map(v => `<td>${L(v, 2)}</td>`).join('')}</tr></tbody></table>`;
    return { titulo: 'De los momentos al estimador', enunciado, partes: [
      Q('Escriba la condición de momento que define MCO y la que define IV. ¿Qué dice cada una?', [],
        eq(R`\text{MCO: } E[x_i(y_i-\beta x_i)]=0,\qquad \text{IV: } E[z_i(y_i-\beta x_i)]=0`) +
        p('MCO supone que el regresor $x$ no se correlaciona con el error $u=y-\\beta x$. IV supone en cambio que lo hace el <b>instrumento</b> $z$. Si $x$ es endógeno, la primera condición es falsa y la segunda es la defendible.')),
      Q('Estime $\\beta$ por MCO resolviendo su condición de momento muestral.', [['$\\sum x_iy_i$', sxy], ['$\\sum x_i^2$', sxx], ['$\\hat\\beta_{MCO}$', ols]],
        eq(R`\frac1n\sum x_i(y_i-\hat\beta x_i)=0\ \Rightarrow\ \hat\beta_{MCO}=\frac{\sum x_iy_i}{\sum x_i^2}=\frac{${L(sxy, 2)}}{${L(sxx, 2)}}=${L(ols, 3)}`)),
      Q('Estime $\\beta$ por IV. Como hay un instrumento y un parámetro ($\\ell=k=1$), el sistema se resuelve exactamente.', [['$\\sum z_iy_i$', szy], ['$\\sum z_ix_i$', szx], ['$\\hat\\beta_{IV}$', iv]],
        eq(R`\frac1n\sum z_i(y_i-\hat\beta x_i)=0\ \Rightarrow\ \hat\beta_{IV}=\frac{\sum z_iy_i}{\sum z_ix_i}=\frac{${L(szy, 2)}}{${L(szx, 2)}}=${L(iv, 3)}`) +
        p('En el caso exactamente identificado el estimador no depende de la matriz de ponderación $W$: no hay nada que ponderar.')),
      Q(`Evalúe el momento muestral del instrumento, $g_n(\\beta)=\\frac1n\\sum z_i(y_i-\\beta x_i)$, en cada estimador. ¿Qué se aprende? (El verdadero valor es $\\beta=${be}$.)`, [['$g_n(\\hat\\beta_{IV})$', gz(iv)], ['$g_n(\\hat\\beta_{MCO})$', gz(ols)]],
        eq(R`g_n(\hat\beta_{IV})=${L(gz(iv), 3)},\qquad g_n(\hat\beta_{MCO})=${L(gz(ols), 3)}`) +
        p(`IV hace exactamente cero el momento del instrumento (esa es su definición). MCO, en cambio, lo deja lejos de cero, lo que revela que los residuos de MCO <b>sí</b> se correlacionan con $z$. Además, $\\hat\\beta_{MCO}=${L(ols, 2)}$ queda ${ols > be ? 'por encima' : 'por debajo'} del valor verdadero ${be}$, mientras que $\\hat\\beta_{IV}=${L(iv, 2)}$ queda ${Math.abs(iv - be) < Math.abs(ols - be) ? 'más cerca' : 'algo más lejos en esta muestra tan pequeña (con $n=5$ el azar pesa; el sesgo de MCO persiste al crecer $n$, el error de IV se achica)'}.`))
    ] };
  }

  // ---------- 2. Sobreidentificado con k=1, ℓ=2 ----------
  function ov() {
    const a = [pick([0.8, 1]), pick([0.4, 0.5])], b0 = pick([1.5, 2]);
    const d = [pick([0.05, 0.1]), pick([-0.12, -0.08, 0.15])];
    const b = a.map((ai, i) => ai * b0 + d[i]);
    const o1 = pick([1, 2]), o2 = pick([4, 6]), o12 = pick([0.5, 1]), n = pick([400, 900]);
    const Om = [[o1, o12], [o12, o2]], det = o1 * o2 - o12 * o12, Wi = [[o2 / det, -o12 / det], [-o12 / det, o1 / det]];
    const q = (u, W, v) => u[0] * (W[0][0] * v[0] + W[0][1] * v[1]) + u[1] * (W[1][0] * v[0] + W[1][1] * v[1]);
    const I = [[1, 0], [0, 1]];
    const bI = q(a, I, b) / q(a, I, a), bO = q(a, Wi, b) / q(a, Wi, a);
    const VO = 1 / q(a, Wi, a), VI = q(a, [[1, 0], [0, 1]], [Om[0][0] * a[0] + Om[0][1] * a[1], Om[1][0] * a[0] + Om[1][1] * a[1]]) / Math.pow(dot(a, a), 2);
    const seO = Math.sqrt(VO / n), seI = Math.sqrt(VI / n);
    const g = b.map((bj, i) => bj - a[i] * bO), J = n * q(g, Wi, g), crit = 3.84;
    const enunciado = p(`Modelo $y_i=\\beta x_i+u_i$ con dos instrumentos ($\\ell=2$, $k=1$) y $n=${n}$. Los momentos muestrales de las covarianzas con los instrumentos son $a=\\tfrac1nZ'X=(${L(a[0], 2)},\\ ${L(a[1], 2)})'$ y $b=\\tfrac1nZ'y=(${L(b[0], 3)},\\ ${L(b[1], 3)})'$. Una estimación preliminar de la varianza de los momentos es $\\hat\\Omega=\\begin{pmatrix}${L(o1, 1)}&${L(o12, 1)}\\\\${L(o12, 1)}&${L(o2, 1)}\\end{pmatrix}$. El momento es $g_n(\\beta)=b-a\\beta$.`);
    return { titulo: 'GMM con ponderación óptima', enunciado, partes: [
      Q('Obtenga la fórmula del estimador GMM para un parámetro y dos momentos con una $W$ cualquiera, y calcúlelo con $W=I$.', [['$a\'a$', dot(a, a)], ['$a\'b$', dot(a, b)], ['$\\hat\\beta(W=I)$', bI]],
        p('El objetivo es $Q(\\beta)=(b-a\\beta)\'W(b-a\\beta)$. Derivando respecto de $\\beta$: $-2a\'W(b-a\\beta)=0$, de donde') +
        eq(R`\hat\beta(W)=\frac{a'Wb}{a'Wa}\ \Rightarrow\ \hat\beta(I)=\frac{a'b}{a'a}=\frac{${L(dot(a, b), 3)}}{${L(dot(a, a), 3)}}=${L(bI, 3)}`)),
      Q('Calcule el estimador con la ponderación óptima $W=\\hat\\Omega^{-1}$.', [['$\\hat\\beta(\\hat\\Omega^{-1})$', bO]],
        p(`$\\hat\\Omega^{-1}=\\frac1{${L(det, 2)}}\\begin{pmatrix}${L(o2, 1)}&${L(-o12, 1)}\\\\${L(-o12, 1)}&${L(o1, 1)}\\end{pmatrix}$. Con la fórmula anterior:`) +
        eq(R`\hat\beta^*=\frac{a'\hat\Omega^{-1}b}{a'\hat\Omega^{-1}a}=${L(bO, 3)}`) +
        p(`Difiere de $\\hat\\beta(I)=${L(bI, 3)}$ porque ahora el momento más ruidoso (el segundo, con varianza ${L(o2, 0)}) recibe menos peso.`)),
      Q('Calcule la varianza asintótica y el error estándar con cada ponderación. ¿Cuál es más preciso?', [['$V(\\hat\\Omega^{-1})$', VO], ['$V(I)$', VI], ['e.e. óptimo', seO], ['e.e. con $W=I$', seI]],
        p('Con $W$ general, $V=(a\'Wa)^{-2}\\,a\'W\\Omega Wa$; con $W=\\Omega^{-1}$ se simplifica a $V^*=(a\'\\Omega^{-1}a)^{-1}$.') +
        eq(R`V^*=\frac1{a'\Omega^{-1}a}=${L(VO, 3)},\quad V(I)=\frac{a'\Omega a}{(a'a)^2}=${L(VI, 3)}`) +
        eq(R`\mathrm{e.e.}^*=\sqrt{V^*/n}=${L(seO, 4)},\qquad \mathrm{e.e.}(I)=\sqrt{V(I)/n}=${L(seI, 4)}`) +
        p(`Se cumple $V^*\\le V(I)$, como debe: $\\Omega^{-1}$ es la ponderación óptima. La ganancia de precisión es ${L((1 - seO / seI) * 100, 1)} % en el error estándar.`)),
      Q(`Contraste la validez del segundo instrumento con el test de Hansen ($\\chi^2_1$ crítico al 5 % = ${crit}$).`, [['$J$', J], ['Crítico', crit], ['¿Rechaza? (1 = sí)', J > crit ? 1 : 0]],
        eq(R`g_n(\hat\beta^*)=b-a\hat\beta^*=(${L(g[0], 4)},\ ${L(g[1], 4)})',\qquad J=n\,g_n'\hat\Omega^{-1}g_n=${L(J, 2)}`) +
        p(J > crit ? `$J=${L(J, 2)}>${crit}$: se <b>rechaza</b> que ambos momentos sean válidos a la vez; los dos instrumentos se contradicen.` : `$J=${L(J, 2)}\\lt${crit}$: <b>no se rechaza</b>. Los dos instrumentos son compatibles entre sí. Eso no demuestra que sean válidos: solo que no se contradicen.`) +
        p('Los grados de libertad son $\\ell-k=2-1=1$: el estimador "gastó" un grado de libertad ajustando $\\beta$ y sobra una condición para contrastar.'))
    ] };
  }

  // ---------- 3. Diagnóstico ----------
  function diag() {
    const n = pick([500, 1000]), Jf = pick([9.3, 12.1]), Js = pick([1.2, 2.4]), F = pick([4.2, 18]);
    const C = Jf - Js, pJ = Math.exp(-Jf / 2);
    const enunciado = p(`Un modelo de demanda estimado por GMM tiene $n=${n}$, un parámetro endógeno ($k=1$) y tres instrumentos $z_1,z_2,z_3$ ($\\ell=3$). El estadístico de Hansen con los tres es $J=${L(Jf, 1)}$. Al re-estimar sin el tercer instrumento ($\\ell=2$) se obtiene $J=${L(Js, 1)}$. El $F$ de la primera etapa con los dos primeros es $F=${L(F, 1)}$.`);
    return { titulo: 'Diagnóstico de instrumentos', enunciado, partes: [
      Q('Calcule el $p$-valor del test $J$ con los tres instrumentos y concluya. (Con 2 grados de libertad, $\\Pr(\\chi^2_2>x)=e^{-x/2}$.)', [['gl', 2], ['$p$-valor', pJ]],
        eq(R`\ell-k=3-1=2,\qquad p=e^{-J/2}=e^{-${L(Jf, 1)}/2}=${L(pJ, 4)}`) +
        p(pJ < 0.05 ? 'El $p$-valor es menor que 0,05: se <b>rechaza</b> que los tres momentos sean compatibles. Al menos un instrumento es inconsistente con los otros, o el modelo está mal especificado.' : 'El $p$-valor es mayor que 0,05: <b>no se rechaza</b>. No hay evidencia de contradicción entre los instrumentos.')),
      Q('Use el test de diferencia en $J$ (test C) para evaluar si $z_3$ es el problema. Valor crítico $\\chi^2_1$ al 5 % = 3,84.', [['$C$', C], ['Crítico', 3.84], ['¿Rechaza? (1 = sí)', C > 3.84 ? 1 : 0]],
        eq(R`C=J_{\text{con }z_3}-J_{\text{sin }z_3}=${L(Jf, 1)}-${L(Js, 1)}=${L(C, 1)}\ \sim\ \chi^2_1`) +
        p(C > 3.84 ? `$C=${L(C, 1)}>3,84$: se rechaza la validez de $z_3$ <b>dado</b> que $z_1$ y $z_2$ son válidos. Conviene sacar $z_3$ o justificar mejor su exogeneidad. Nótese que sin $z_3$ el $J$ ya no rechaza (gl = 1, crítico 3,84).` : `$C=${L(C, 1)}\\lt3,84$: no hay evidencia de que $z_3$ sea el problema; el rechazo, si lo hubo, viene de otro lado.`) +
        p('El test C solo es válido si los instrumentos que se dejan ($z_1,z_2$) son válidos. Es un contraste condicional, no una prueba absoluta.')),
      Q(`El $F$ de la primera etapa es ${L(F, 1)}$. ¿Qué implica para el estimador? ¿Cambia la lectura del test $J$?`, [['$F$', F]],
        p(F > 10 ? `Como $F=${L(F, 1)}>10$ (regla de Stock y Yogo), los instrumentos son <b>fuertes</b>: el estimador GMM es aproximadamente normal y los errores estándar son confiables.` : `Como $F=${L(F, 1)}\\lt10$, los instrumentos son <b>débiles</b>: $G\\approx0$, la varianza $(G'\\Omega^{-1}G)^{-1}$ se dispara, el estimador se sesga hacia MCO y la inferencia usual no es confiable. Conviene buscar instrumentos más informativos (por ejemplo, los instrumentos de diferencias o los óptimos) antes de interpretar el resultado.`) +
        p('Un $J$ que no rechaza con instrumentos débiles tiene poca potencia: no es una buena señal de validez. Solo es informativo cuando los instrumentos son fuertes.'))
    ] };
  }

  // ---------- 4. Conteo en BLP ----------
  function blp() {
    const T = pick([50, 100]), Jt = pick([8, 12]), K1 = pick([4, 5]), K2 = pick([2, 3]), nz = pick([10, 12]), it = pick([40, 80]);
    const N = T * Jt, gl = nz - (K1 + K2);
    const enunciado = p(`Se estima un modelo BLP con $T=${T}$ mercados y $J_t=${Jt}$ productos por mercado. Hay $K_1=${K1}$ parámetros lineales (precio y características), $K_2=${K2}$ parámetros no lineales (heterogeneidad de los consumidores) y $${nz}$ instrumentos excluidos o incluidos en $Z$ (columnas de $Z$). En cada evaluación del objetivo, la contracción de Berry demora unas $${it}$ iteraciones por mercado.`);
    return { titulo: 'Contar momentos y parámetros', enunciado, partes: [
      Q('¿Cuántas observaciones hay y cuántos parámetros se estiman en total? ¿Cuántos grados de libertad tiene el test $J$?', [['$N$', N], ['$k$', K1 + K2], ['gl de $J$', gl]],
        eq(R`N=T\cdot J_t=${T}\cdot${Jt}=${N},\qquad k=K_1+K_2=${K1}+${K2}=${K1 + K2}`) +
        eq(R`\ell-k=${nz}-${K1 + K2}=${gl}`) +
        p(gl > 0 ? `Hay ${gl} grados de libertad de sobreidentificación: el modelo está sobreidentificado y el test $J$ se puede calcular con una $\\chi^2_{${gl}}$.` : 'No hay sobreidentificación: el modelo está exactamente identificado (o subidentificado), y no hay test $J$.')),
      Q('¿Cuántos parámetros hay que buscar numéricamente? Explique por qué los lineales no.', [['Búsqueda numérica', K2], ['Concentrados (en forma cerrada)', K1]],
        p(`Solo los $K_2=${K2}$ no lineales. Dado $\\theta_2$, la contracción entrega $\\hat\\delta(\\theta_2)$ y los $K_1=${K1}$ parámetros lineales salen de la fórmula de GMM lineal:`) +
        eq(R`\hat\theta_1(\theta_2)=(X'ZWZ'X)^{-1}X'ZW\,Z'\hat\delta(\theta_2)`) +
        p('Se "concentran" fuera del problema. Eso reduce la dimensión de la búsqueda y la hace mucho más estable.')),
      Q('¿Cuántas iteraciones de contracción se ejecutan en cada evaluación del objetivo? ¿Por qué ese esquema es costoso?', [['Contracciones por evaluación', T], ['Iteraciones totales', T * it]],
        eq(R`${T}\ \text{mercados}\times${it}\ \text{iteraciones}=${T * it}\ \text{pasos de contracción por cada valor de }\theta_2`) +
        p('Cada paso calcula las cuotas simuladas (una integral por producto y mercado). Y el optimizador evalúa el objetivo muchas veces. Por eso el bucle interno domina el tiempo de cómputo. La alternativa MPEC (Dubé, Fox y Su, 2012) elimina el bucle interno y trata las condiciones de igualdad de cuotas como restricciones.'))
    ] };
  }
})();
