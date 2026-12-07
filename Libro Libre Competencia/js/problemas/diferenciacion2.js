// Ejercicios de diferenciación: utilidad cuadrática, cercanía y fusión, Hotelling cuadrático, ubicación endógena, calidad (Shaked–Sutton) y medidas de cercanía.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  D.addFamilia({
    id: 'diferenciacion2', nombre: 'Diferenciación: herramientas',
    casos: [
      { nombre: 'Utilidad cuadrática: demanda directa y diferenciación', sel: { t: 'uq' } },
      { nombre: 'Cercanía, fusión y tipo de competencia', sel: { t: 'cf' } },
      { nombre: 'Hotelling cuadrático con ubicaciones generales', sel: { t: 'ho' } },
      { nombre: 'Ubicación endógena: ¿acercarse o alejarse?', sel: { t: 'ub' } },
      { nombre: 'Diferenciación vertical (Shaked–Sutton)', sel: { t: 'ss' } },
      { nombre: 'Elasticidades, razón de desvío y fusión', sel: { t: 'me' } }
    ],
    gen(sel) { return { uq, cf, ho, ub, ss, me }[sel.t](); }
  });

  function uq() {
    const e = pick([10, 12]), b = pick([2, 3]), g = pick([0.5, 1, 1.5]);
    const Dl = b * b - g * g, a = e * (b - g) / Dl, bb = b / Dl, c = g / Dl, idx = g * g / (b * b);
    const cost = 2, pStar = (a + bb * cost) / (2 * bb - c);
    const enunciado = p(`Un consumidor representativo con utilidad $U=\\varepsilon(q_1+q_2)-\\tfrac12(\\beta q_1^2+2\\gamma q_1q_2+\\beta q_2^2)$, con $\\varepsilon=${e}$, $\\beta=${b}$ y $\\gamma=${L(g, 1)}$, compra dos bienes producidos con costo marginal $${cost}$.`);
    return { titulo: 'Utilidad cuadrática', enunciado, partes: [
      Q('Obtenga la demanda inversa y diga si son sustitutos o complementos. Calcule el índice de diferenciación.', [['$\\gamma^2/\\beta^2$', idx]],
        eq(R`p_i=\varepsilon-\beta q_i-\gamma q_j=${e}-${b}q_i-${L(g, 1)}q_j`) +
        p(`Como $\\gamma=${L(g, 1)}\\gt0$, son <b>sustitutos</b>. El índice $\\gamma^2/\\beta^2=${L(idx, 3)}$ va de 0 (bienes no relacionados) a 1 (sustitutos perfectos).`)),
      Q('Invierta el sistema y obtenga la demanda directa $q_i=a-bp_i+cp_j$.', [['$\\Delta$', Dl], ['$a$', a], ['$b$', bb], ['$c$', c]],
        eq(R`\Delta=\beta^2-\gamma^2=${L(Dl, 2)},\quad a=\frac{\varepsilon(\beta-\gamma)}\Delta=${L(a, 3)},\quad b=\frac\beta\Delta=${L(bb, 3)},\quad c=\frac\gamma\Delta=${L(c, 3)}`)),
      Q('Si las firmas compiten en precios con costo $c=' + cost + '$, calcule el precio de equilibrio y el margen.', [['$p^*$', pStar], ['Margen $L$', (pStar - cost) / pStar]],
        eq(R`p^*=\frac{a+bc_{costo}}{2b-c}=\frac{${L(a, 3)}+${L(bb * cost, 3)}}{${L(2 * bb - c, 3)}}=${L(pStar, 3)}`) +
        p(`El margen es $${L((pStar - cost) / pStar, 3)}$ del precio: positivo por la diferenciación.`))
    ] };
  }

  function cf() {
    const a = 10, c = 2, g = pick([0.3, 0.5, 0.7, 0.9]);
    const pB = ((1 - g) * a + c) / (2 - g), pC = (a + (1 + g) * c) / (2 + g), pM = (a + c) / 2;
    const mB = (pB - c) / pB, gup = g * mB;
    const enunciado = p(`Dos firmas con costo marginal $c=${c}$ y demanda inversa $p_i=${a}-q_i-g\\,q_j$ con $g=${L(g, 1)}$.`);
    return { titulo: 'Cercanía y fusión', enunciado, partes: [
      Q('Calcule el precio de Bertrand y el margen. ¿Cuál es la razón de desvío?', [['$p^B$', pB], ['Margen', mB], ['$D_{12}$', g]],
        eq(R`p^B=\frac{(1-g)a+c}{2-g}=${L(pB, 3)},\qquad L=\frac{p^B-c}{p^B}=${L(mB, 3)}`) +
        p(`La razón de desvío es $D_{12}=g=${L(g, 1)}$: si la firma 1 sube su precio, el ${L(g * 100, 0)} % de las ventas que pierde pasa a la 2.`)),
      Q('Compare con el precio de Cournot.', [['$p^C$', pC], ['$p^C-p^B$', pC - pB]],
        eq(R`p^C=\frac{a+(1+g)c}{2+g}=${L(pC, 3)}`) +
        p('Con sustitutos, Bertrand es más competitivo que Cournot (precio menor).')),
      Q('Las dos firmas se fusionan y fijan precios conjuntamente. ¿Cuál es el nuevo precio y cuánto sube? Calcule el GUPPI previo.', [['$p$ fusión', pM], ['Alza (%)', (pM / pB - 1) * 100], ['GUPPI', gup]],
        eq(R`p^M=\frac{a+c}2=${L(pM, 2)},\qquad \frac{p^M}{p^B}-1=${L((pM / pB - 1) * 100, 1)}\,\%`) +
        eq(R`GUPPI=D_{12}\cdot\frac{p-c}{p}=${L(g, 1)}\cdot${L(mB, 3)}=${L(gup, 3)}`) +
        p(`Cuanto más cercanos los productos ($g$ alto), mayor es el alza por fusión y el GUPPI: ${gup > 0.05 ? 'aquí supera el 5 %, así que la fusión merece un análisis detallado' : 'aquí queda bajo el 5 %'}.`))
    ] };
  }

  function ho() {
    const c = 2, t = pick([3, 4]), a = pick([0, 0.1, 0.2]), b = pick([0, 0.1]);
    const Ll = 1 - a - b, p1 = c + t * Ll * (1 + (a - b) / 3), p2 = c + t * Ll * (1 - (a - b) / 3);
    const xh = (1 + a - b) / 2 + (p2 - p1) / (2 * t * Ll), D1 = xh, D2 = 1 - xh;
    const enunciado = p(`Consumidores uniformes en $[0,1]$. La firma 1 está en $x=${L(a, 1)}$ y la 2 en $x=${L(1 - b, 1)}$. El costo de transporte es $t\\,d^2$ con $t=${t}$, el costo marginal es $c=${c}$ y $v$ es grande.`);
    return { titulo: 'Hotelling con transporte cuadrático', enunciado, partes: [
      Q('Encuentre los precios de equilibrio.', [['$L$', Ll], ['$p_1^*$', p1], ['$p_2^*$', p2]],
        eq(R`p_1^*=c+tL\Big(1+\frac{a-b}3\Big)=${L(p1, 3)},\qquad p_2^*=c+tL\Big(1-\frac{a-b}3\Big)=${L(p2, 3)},\qquad L=${L(Ll, 2)}`) +
        p(a === b ? 'Las firmas son simétricas: el mismo precio.' : 'La firma más cercana al centro tiene mayor demanda y puede cobrar más; la más aislada cobra menos.')),
      Q('Calcule el consumidor indiferente, las demandas y los beneficios.', [['$\\hat x$', xh], ['$D_1$', D1], ['$\\pi_1$', (p1 - c) * D1], ['$\\pi_2$', (p2 - c) * D2]],
        eq(R`\hat x=\frac{1+a-b}2+\frac{p_2-p_1}{2tL}=${L(xh, 3)}`) +
        eq(R`\pi_1=(p_1-c)D_1=${L((p1 - c) * D1, 3)},\qquad \pi_2=(p_2-c)D_2=${L((p2 - c) * D2, 3)}`)),
      Q('¿Qué pasa con el precio si el costo de transporte $t$ sube? ¿Y si las firmas se acercan?', [],
        p('El margen $p-c=tL(\\ldots)$ crece con $t$: más diferenciación (costo de moverse), más poder. Si las firmas se acercan, $L$ baja y el margen cae: competencia más intensa. Con $t\\to0$ o $L\\to0$ se vuelve a Bertrand ($p\\to c$).'))
    ] };
  }

  function ub() {
    const c = 2, t = pick([3, 6]), x = pick([0.1, 0.2, 0.25]);
    const pi = xx => t * (1 - 2 * xx) / 2, pExt = c + t, pX = c + t * (1 - 2 * x);
    const dpi = -t * (1 + 4 * 0) / 6, dpiX = -t * (1 + 4 * x) / 6;
    const enunciado = p(`Dos firmas eligen ubicaciones simétricas $a=b$ y luego precios (transporte cuadrático, $t=${t}$, $c=${c}$). Se comparan las ubicaciones $a=0$ (extremos) y $a=${L(x, 2)}$.`);
    return { titulo: 'Ubicación endógena', enunciado, partes: [
      Q('Calcule el precio y el beneficio de cada firma con $a=b=0$ y con $a=b=' + L(x, 2) + '$.', [['$\\pi$ con $a=0$', pi(0)], ['$\\pi$ con $a=x$', pi(x)], ['$p$ con $a=x$', pX]],
        eq(R`a=b\ \Rightarrow\ L=1-2a,\quad p=c+tL,\quad \pi=\frac{tL}2=\frac{t(1-2a)}{2}`) +
        eq(R`a=0:\ p=${L(pExt, 2)},\ \pi=${L(pi(0), 3)};\qquad a=${L(x, 2)}:\ p=${L(pX, 2)},\ \pi=${L(pi(x), 3)}`)),
      Q('Calcule la derivada del beneficio de la firma 1 respecto de su ubicación y su signo.', [['$d\\pi_1/da$ en $a=b=0$', dpi], ['$d\\pi_1/da$ en $a=b=x$', dpiX]],
        eq(R`\frac{d\pi_1}{da}=-\frac t{18}(3+a-b)(1+3a+b)\ \Rightarrow\ \frac{d\pi_1}{da}\Big|_{a=b=0}=-\frac t6=${L(dpi, 3)}`) +
        p('Es negativa: la firma preferiría moverse <b>hacia su extremo</b> (alejarse del rival).')),
      Q('Descomponga la intuición: efecto directo y efecto estratégico.', [],
        p('Acercarse al centro tiene un <b>efecto directo</b> positivo (más consumidores a precios dados) pero un <b>efecto estratégico</b> negativo: al acercarse, el rival reduce su precio (los precios son complementos estratégicos y el rival se vuelve un sustituto más cercano). El segundo domina con transporte cuadrático: <b>máxima diferenciación</b> (d\'Aspremont, Gabszewicz y Thisse, 1979). Con transporte lineal, Hotelling (1929) concluyó la mínima diferenciación, pero ese equilibrio no existe en precios puros cuando las firmas están cerca.'))
    ] };
  }

  function ss() {
    const s1 = 1, s2 = pick([2, 3]);
    const Dl = s2 - s1, den = 4 * s2 - s1, p1 = s1 * Dl / den, p2 = 2 * s2 * Dl / den;
    const D2 = 2 * s2 / den, D1 = s2 / den, pi1 = p1 * D1, pi2 = p2 * D2;
    const s3 = s2 + 1, Dl3 = s3 - s1, den3 = 4 * s3 - s1, pi1b = s1 * s3 * Dl3 / (den3 * den3), pi2b = 4 * s3 * s3 * Dl3 / (den3 * den3);
    const enunciado = p(`Dos firmas con calidades $s_1=${s1}$ y $s_2=${s2}$ (costo marginal cero) compiten en precios. Los consumidores tienen $U=\\theta s-p$ con $\\theta\\sim U[0,1]$ y compran a lo más una unidad.`);
    return { titulo: 'Diferenciación vertical', enunciado, partes: [
      Q('Encuentre los precios de equilibrio.', [['$p_1$', p1], ['$p_2$', p2]],
        p('El consumidor indiferente entre ambas es $\\theta=\\frac{p_2-p_1}{s_2-s_1}$, y el que es indiferente entre comprar la baja o nada es $\\theta=p_1/s_1$. De las condiciones de primer orden:') +
        eq(R`p_1=\frac{s_1\Delta}{4s_2-s_1}=${L(p1, 4)},\qquad p_2=\frac{2s_2\Delta}{4s_2-s_1}=${L(p2, 4)},\qquad \Delta=${Dl}`)),
      Q('Calcule las demandas y los beneficios.', [['$D_1$', D1], ['$D_2$', D2], ['$\\pi_1$', pi1], ['$\\pi_2$', pi2]],
        eq(R`D_1=\frac{s_2}{4s_2-s_1}=${L(D1, 4)},\quad D_2=\frac{2s_2}{4s_2-s_1}=${L(D2, 4)}`) +
        eq(R`\pi_1=${L(pi1, 4)},\qquad \pi_2=${L(pi2, 4)}`) +
        p('La firma de mayor calidad vende más, cobra más y gana más.')),
      Q(`¿Qué pasa si la firma 2 sube su calidad a $s_2=${s3}$? ¿Qué enseña?`, [['$\\pi_1$ nuevo', pi1b], ['$\\pi_2$ nuevo', pi2b]],
        p(`Con $s_2=${s3}$: $\\pi_1=${L(pi1b, 4)}$ y $\\pi_2=${L(pi2b, 4)}$. Ambos beneficios <b>suben</b>: una mayor diferenciación vertical relaja la competencia en precios. Es la razón por la que las firmas se diferencian en calidad (Shaked y Sutton, 1982), aunque la tecnología permitiría igualarse. Con costos de calidad crecientes, la elección es más compleja, pero se mantiene la idea de que no conviene tener calidades iguales.`))
    ] };
  }

  function me() {
    const al = pick([20, 24]), be = pick([2, 3]), ga = 1, c = pick([4, 5]);
    const ps = (al + be * c) / (2 * be - ga), qs = al - (be - ga) * ps, eii = be * ps / qs, eij = ga * ps / qs, Dd = ga / be;
    const pC = (al + (be - ga) * c) / (2 * (be - ga)), up = pC / ps - 1;
    const enunciado = p(`Dos productos con demandas $q_i=${al}-${be}p_i+${ga}p_j$ y costo marginal $c=${c}$. Las firmas compiten en precios.`);
    return { titulo: 'Medidas de cercanía', enunciado, partes: [
      Q('Calcule el equilibrio simétrico de precios y la cantidad.', [['$p^*$', ps], ['$q^*$', qs]],
        eq(R`p^*=\frac{\alpha+\beta c}{2\beta-\gamma}=\frac{${al}+${be * c}}{${2 * be - ga}}=${L(ps, 3)},\qquad q^*=\alpha-(\beta-\gamma)p^*=${L(qs, 3)}`)),
      Q('Calcule las elasticidades propia y cruzada y la razón de desvío. Verifique $L=1/\\varepsilon_{ii}$.', [['$\\varepsilon_{ii}$', eii], ['$\\varepsilon_{ij}$', eij], ['$D$', Dd], ['$L$', (ps - c) / ps]],
        eq(R`\varepsilon_{ii}=\frac{\beta p}{q}=${L(eii, 3)},\quad \varepsilon_{ij}=\frac{\gamma p}{q}=${L(eij, 3)},\quad D=\frac\gamma\beta=${L(Dd, 2)}`) +
        eq(R`L=\frac{p-c}{p}=${L((ps - c) / ps, 3)},\qquad \frac1{\varepsilon_{ii}}=${L(1 / eii, 3)}`)),
      Q('Si las dos firmas se fusionan y fijan un precio común, ¿cuánto sube el precio?', [['$p$ fusión', pC], ['Alza (%)', up * 100]],
        p('Maximizando el beneficio conjunto $2(p-c)(\\alpha-(\\beta-\\gamma)p)$:') +
        eq(R`p^C=\frac{\alpha+(\beta-\gamma)c}{2(\beta-\gamma)}=${L(pC, 3)}\ \Rightarrow\ \frac{p^C}{p^*}-1=${L(up * 100, 1)}\,\%`) +
        p('Cuanto mayor la razón de desvío, mayor la presión alcista de la fusión.'))
    ] };
  }
})();
