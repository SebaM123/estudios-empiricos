// Parte II: poder de mercado (Lerner, HHI) e IO empírica (logit, conducta, identificación).
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2), f3 = x => D.fmt(x, 3);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'poder', nombre: 'Poder de mercado',
    casos: [
      { nombre: 'Concentración y margen en un mercado de Cournot', sel: { t: 'conc' } },
      { nombre: 'Lerner y elasticidad: monopolio, Cournot y diferenciado', sel: { t: 'lerner' } }
    ],
    gen(sel) { return sel.t === 'conc' ? conc() : lerner(); }
  });

  DASH.addFamilia({
    id: 'empirica', nombre: 'IO empírica',
    casos: [
      { nombre: 'Logit: demanda, elasticidades y márgenes', sel: { t: 'logit' } },
      { nombre: 'Conducta: ¿Bertrand o colusión?', sel: { t: 'cond' } },
      { nombre: 'Identificación de la conducta (Bresnahan)', sel: { t: 'bres' } }
    ],
    gen(sel) { return { logit, cond, bres }[sel.t](); }
  });

  // ================= Concentración y margen =================
  function conc() {
    const sh = pick([[0.4, 0.3, 0.2, 0.1], [0.35, 0.25, 0.25, 0.15], [0.5, 0.2, 0.2, 0.1], [0.3, 0.3, 0.2, 0.2]]);
    const eps = pick([1.5, 2, 2.5]);
    const hhi = sh.reduce((s, x) => s + x * x, 0) * 10000, cr2 = (sh[0] + sh[1]) * 100, neq = 10000 / hhi;
    const Lw = hhi / 10000 / eps, Li = sh.map(x => x / eps);
    const sm = [sh[0] + sh[1], sh[2], sh[3]], hhi2 = sm.reduce((s, x) => s + x * x, 0) * 10000, dH = hhi2 - hhi, Lw2 = hhi2 / 10000 / eps;
    const enunciado = p(`Un mercado de bien homogéneo con cuatro firmas que compiten a la Cournot tiene participaciones $s=(${sh.map(x => L(x * 100, 0) + '\\%').join(',\\ ')})$ y una elasticidad de la demanda de mercado $\\varepsilon=${L(eps, 1)}$ en el equilibrio.`);
    return { titulo: 'Concentración y poder de mercado en Cournot', enunciado, partes: [
      Q('Calcule el HHI, la razón de concentración de las dos mayores firmas (CR2) y el número equivalente de firmas.', [['HHI', hhi], ['CR2 (%)', cr2], ['$n$ equivalente', neq]],
        eq(R`HHI=10000\sum_is_i^2=${L(hhi, 0)},\qquad CR_2=s_1+s_2=${L(cr2, 0)}\%,\qquad n_{eq}=\frac{10000}{HHI}=${L(neq, 2)}`) +
        p('El HHI vale $10000/n$ si las $n$ firmas son iguales; el "número equivalente" es el número de firmas iguales que daría el mismo HHI. Es menor que 4 porque las participaciones son desiguales.')),
      Q('Calcule el índice de Lerner de cada firma y el índice promedio ponderado. Verifique $\\bar L=HHI/\\varepsilon$.', [['$L_1$', Li[0]], ['$L_4$', Li[3]], ['$\\bar L$', Lw]],
        p('En Cournot, la CPO de la firma $i$ es $\\frac{P-c_i}{P}=\\frac{s_i}{\\varepsilon}$. Entonces:') +
        eq(R`L_i=\frac{s_i}{\varepsilon}:\quad L_1=${L(Li[0], 3)},\ \ L_4=${L(Li[3], 3)}`) +
        eq(R`\bar L=\sum_is_iL_i=\frac{\sum_is_i^2}{\varepsilon}=\frac{HHI}{\varepsilon}=${L(Lw, 3)}`) +
        p('Las firmas más grandes tienen mayor margen. El HHI resume el poder de mercado de la industria si hay competencia a la Cournot.')),
      Q('Las dos mayores firmas se fusionan y las participaciones no cambian. Calcule el nuevo HHI, el $\\Delta HHI$ y el nuevo índice de Lerner promedio (con $\\varepsilon$ constante).', [['HHI después', hhi2], ['$\\Delta HHI$', dH], ['$\\bar L$ después', Lw2]],
        eq(R`HHI_1=${L(hhi2, 0)},\qquad \Delta HHI=2\,s_1s_2\cdot10000=${L(dH, 0)}`) +
        eq(R`\bar L_1=\frac{HHI_1/10000}{\varepsilon}=${L(Lw2, 3)}\quad(\text{antes }${L(Lw, 3)})`) +
        p('Es una estimación de primer orden: supone que las participaciones no cambian. En la práctica la fusionada reduce su producción y las rivales amplían la suya.')),
      Q('¿Qué limitaciones tiene usar el HHI como medida de poder de mercado?', [],
        p('El HHI es un filtro útil, pero:') +
        '<ul><li><b>Requiere un mercado relevante bien definido</b>; un mercado mal definido da participaciones sin sentido.</li><li><b>Supone Cournot</b>: con Bertrand y producto homogéneo, 2 firmas ya dan $P=c$ aunque el HHI sea 5.000.</li><li><b>No captura diferenciación</b>: marcas cercanas pesan igual que marcas lejanas.</li><li><b>No captura barreras ni entrada potencial</b>, que disciplinan los precios aun con alta concentración.</li><li><b>Endogeneidad</b>: la concentración refleja eficiencia (Demsetz, 1973): las firmas más eficientes ganan participación y margen.</li></ul>')
    ] };
  }

  // ================= Lerner y elasticidad =================
  function lerner() {
    const c = pick([20, 30, 40]), e = pick([2, 3, 4]), n = pick([2, 3, 4]), eii = pick([2.5, 3, 4]);
    const pm = c * e / (e - 1), pn = c / (1 - 1 / (n * e)), pd = c * eii / (eii - 1);
    const pobs = pick([60, 80, 100]), eobs = pick([2, 2.5, 4]), cimp = pobs * (1 - 1 / eobs);
    const enunciado = p(`Un bien se produce con costo marginal constante $c=${c}$. Se estudia cómo el margen depende de la estructura de mercado, siempre con elasticidad de demanda constante.`);
    return { titulo: 'La regla de Lerner bajo distintas estructuras', enunciado, partes: [
      Q(`Un monopolista enfrenta una demanda de elasticidad constante $\\varepsilon=${e}$. Calcule su precio y su índice de Lerner.`, [['$P^M$', pm], ['$L$', 1 / e]],
        eq(R`\frac{P-c}{P}=\frac1\varepsilon\ \Rightarrow\ P^M=\frac{\varepsilon}{\varepsilon-1}c=\frac{${e}}{${e - 1}}\cdot${c}=${L(pm)},\qquad L=\frac1\varepsilon=${L(1 / e, 3)}`)),
      Q(`Hay $n=${n}$ firmas idénticas a la Cournot con la misma demanda ($\\varepsilon=${e}$ de mercado). Calcule el precio y el Lerner.`, [['$P$', pn], ['$L$', 1 / (n * e)]],
        eq(R`L=\frac{s}{\varepsilon}=\frac{1}{n\varepsilon}=${L(1 / (n * e), 3)}\ \Rightarrow\ P=\frac{c}{1-L}=${L(pn)}`) +
        p('Cada firma internaliza solo la fracción $1/n$ de la sensibilidad del mercado: por eso el margen cae con $n$.')),
      Q(`En un mercado de productos diferenciados con Bertrand, la elasticidad propia de la demanda de cada firma es $\\varepsilon_{ii}=${L(eii, 1)}$. Calcule el precio y el Lerner.`, [['$P$', pd], ['$L$', 1 / eii]],
        eq(R`\frac{P-c}{P}=\frac{1}{\varepsilon_{ii}}\ \Rightarrow\ P=\frac{\varepsilon_{ii}}{\varepsilon_{ii}-1}c=${L(pd)}`) +
        p('Aquí la elasticidad relevante es la de la <b>firma</b> (propia), no la del mercado: es mayor porque hay sustitutos cercanos. Es la lección central de la diferenciación: mismo mercado, distinto $\\varepsilon$ relevante.')),
      Q(`Se observa un precio $P=${pobs}$ y se estimó una elasticidad $\\varepsilon=${L(eobs, 1)}$. Si el monopolista optimiza, ¿qué costo marginal está implícito?`, [['$c$ implícito', cimp]],
        eq(R`c=P\Big(1-\frac1\varepsilon\Big)=${pobs}\Big(1-\frac1{${L(eobs, 1)}}\Big)=${L(cimp)}`) +
        p('Es la idea de la NEIO: el costo marginal, que no se observa, se <b>infiere</b> del comportamiento óptimo. Su validez depende de la hipótesis de conducta (aquí, monopolio).'))
    ] };
  }

  // ================= Logit =================
  function logitDatos() {
    const al = pick([0.1, 0.12]), pr = [pick([30, 32]), pick([34, 36]), pick([30, 31])];
    const sh = pick([[0.15, 0.2, 0.1], [0.2, 0.15, 0.1], [0.1, 0.2, 0.15]]);
    const s0 = 1 - sh.reduce((a, b) => a + b, 0), dl = sh.map(s => Math.log(s / s0));
    return { al, pr, sh, s0, dl };
  }
  function logit() {
    const { al, pr, sh, s0, dl } = logitDatos();
    const eii = pr.map((x, j) => -al * x * (1 - sh[j])), e12 = al * pr[1] * sh[1], e32 = al * pr[1] * sh[1];
    const mk = sh.map(s => 1 / (al * (1 - s))), cmc = pr.map((x, j) => x - mk[j]);
    const SA = sh[0] + sh[1], mkF = 1 / (al * (1 - SA)), dmk = mkF - mk[0], pctP = dmk / pr[0] * 100;
    const enunciado = p(`En un mercado hay tres productos y un bien externo. La utilidad indirecta del consumidor $i$ por el producto $j$ es $u_{ij}=\\delta_j+\\varepsilon_{ij}=x_j'\\beta-\\alpha p_j+\\xi_j+\\varepsilon_{ij}$, con $\\varepsilon_{ij}$ i.i.d. valor extremo tipo I (logit) y $\\alpha=${al}$. Se observan precios $p=(${pr.join(',\\ ')})$ y participaciones $s=(${sh.map(x => L(x * 100, 0) + '\\%').join(',\\ ')})$. El resto de las ventas va al bien externo.`);
    return { titulo: 'Modelo logit: de las participaciones a las elasticidades y márgenes', enunciado, partes: [
      Q('Calcule la participación del bien externo y recupere la utilidad media $\\delta_j$ de cada producto con la inversión de Berry (normalizando $\\delta_0=0$).', [['$s_0$', s0], ['$\\delta_1$', dl[0]], ['$\\delta_2$', dl[1]], ['$\\delta_3$', dl[2]]],
        eq(R`s_0=1-\sum_js_j=${L(s0, 2)}`) +
        p('En el logit, $s_j=\\frac{e^{\\delta_j}}{1+\\sum_ke^{\\delta_k}}$. Tomando el cociente con $s_0$ y logaritmos (linealización de Berry):') +
        eq(R`\delta_j=\ln s_j-\ln s_0:\qquad \delta_1=${L(dl[0], 3)},\ \ \delta_2=${L(dl[1], 3)},\ \ \delta_3=${L(dl[2], 3)}`) +
        p('Con $\\delta_j=x_j\'\\beta-\\alpha p_j+\\xi_j$, la regresión de $\\ln s_j-\\ln s_0$ sobre características y precio (por IV, pues $p$ es endógeno) estima $\\alpha$ y $\\beta$.')),
      Q('Calcule la elasticidad propia del producto 1 y las elasticidades cruzadas de los productos 1 y 3 con respecto al precio del producto 2. ¿Qué muestra?', [['$\\varepsilon_{11}$', eii[0]], ['$\\varepsilon_{12}$', e12], ['$\\varepsilon_{32}$', e32]],
        eq(R`\varepsilon_{jj}=-\alpha p_j(1-s_j):\quad \varepsilon_{11}=-${al}\cdot${pr[0]}\cdot${L(1 - sh[0], 2)}=${L(eii[0], 3)}`) +
        eq(R`\varepsilon_{jk}=\alpha p_ks_k:\quad \varepsilon_{12}=${al}\cdot${pr[1]}\cdot${L(sh[1], 2)}=${L(e12, 3)}=\varepsilon_{32}`) +
        p('<b>Problema de la IIA:</b> la elasticidad cruzada con respecto al precio de $k$ es la misma para todo $j$. Es decir, si el producto 2 sube de precio, los demás ganan clientes en proporción a sus participaciones, sin importar si son sustitutos cercanos. Por eso se usan modelos más flexibles: logit anidado y coeficientes aleatorios (BLP).')),
      Q('Suponga que cada producto lo vende una firma distinta y que compiten en precios (Bertrand). Recupere el margen y el costo marginal de cada producto.', [['Margen 1', mk[0]], ['$c_1$', cmc[0]], ['$c_2$', cmc[1]], ['$c_3$', cmc[2]]],
        p('Cada firma maximiza $(p_j-c_j)\\,s_j(p)$. En el logit, $\\partial s_j/\\partial p_j=-\\alpha s_j(1-s_j)$, y la CPO da:') +
        eq(R`p_j-c_j=\frac{1}{\alpha(1-s_j)}\ \Rightarrow\ \text{margen}_j:\ ${mk.map(x => L(x, 2)).join(',\\ ')}`) +
        eq(R`c_j=p_j-\frac{1}{\alpha(1-s_j)}:\quad c=(${cmc.map(x => L(x, 2)).join(',\\ ')})`) +
        p('Esto es el corazón del enfoque estructural: conociendo $\\alpha$ (de la demanda) y asumiendo conducta, los costos marginales salen de las participaciones y los precios.')),
      Q('Los productos 1 y 2 pasan a ser de la misma firma (fusión), con costos marginales y participaciones iniciales dadas. Calcule el nuevo margen del producto 1 y el alza de precio de primer orden.', [['Nuevo margen', mkF], ['$\\Delta$ margen', dmk], ['Alza de precio (%)', pctP]],
        p('La firma fusionada maximiza el beneficio conjunto de los productos 1 y 2. En el logit, el margen es común a los productos de la firma:') +
        eq(R`p_j-c_j=\frac{1}{\alpha(1-S_f)},\qquad S_f=s_1+s_2=${L(SA, 2)}`) +
        eq(R`\text{margen}'=\frac{1}{${al}(1-${L(SA, 2)})}=${L(mkF)}\quad(\text{antes }${L(mk[0])}),\qquad \Delta=${L(dmk)}`) +
        p(`Manteniendo los costos y participaciones fijos, el precio del producto 1 subiría ${f2(pctP)} %. Es una presión alcista de primer orden (como el UPP); la simulación completa recalcula el equilibrio. Compárese con el capítulo de diferenciación: aquí la razón de desvío es proporcional a la participación del otro producto.`))
    ] };
  }

  // ================= Conducta =================
  function cond() {
    const al = pick([0.1, 0.12]), pr = [pick([40, 42]), pick([44, 46]), pick([40, 41])];
    const sh = pick([[0.15, 0.1, 0.1], [0.1, 0.15, 0.1]]);
    const s0 = 1 - sh.reduce((a, b) => a + b, 0);
    const mkB = sh.map(s => 1 / (al * (1 - s))), SA = sh[0] + sh[1], mkM = [1 / (al * (1 - SA)), 1 / (al * (1 - SA)), mkB[2]], mkC = 1 / (al * s0);
    const cB = pr.map((x, j) => x - mkB[j]), cM = pr.map((x, j) => x - mkM[j]), cC = pr.map(x => x - mkC);
    const verd = pick(['B', 'M', 'C']);
    const c0 = [0, 1, 2].map(j => (verd === 'B' ? cB[j] : verd === 'M' ? cM[j] : cC[j]) + pick([-0.3, 0, 0.3]));
    const err = (cc) => Math.sqrt(cc.reduce((s, v, j) => s + (v - c0[j]) ** 2, 0));
    const eB = err(cB), eM = err(cM), eC = err(cC), best = [['Bertrand uniproducto', eB], ['Bertrand multiproducto', eM], ['Colusión perfecta', eC]].sort((a, b) => a[1] - b[1])[0][0];
    const enunciado = p(`Un mercado tiene tres productos con demanda logit ($\\alpha=${al}$), precios $p=(${pr.join(',\\ ')})$ y participaciones $s=(${sh.map(x => L(x * 100, 0) + '\\%').join(',\\ ')})$ (el externo tiene $s_0=${L(s0 * 100, 0)}\\%$). Las firmas son: la firma A vende los productos 1 y 2, la firma B el producto 3. Se dispone de una estimación independiente de los costos marginales (por ingeniería): $c^0=(${c0.map(x => L(x, 1)).join(',\\ ')})$. ¿Qué hipótesis de conducta es consistente con ella?`);
    return { titulo: 'Contraste de hipótesis de conducta (Nevo)', enunciado, partes: [
      Q('Calcule los costos marginales implícitos bajo (H1) Bertrand uniproducto, (H2) Bertrand multiproducto y (H3) colusión perfecta.', [['$c_1$ bajo H1', cB[0]], ['$c_1$ bajo H2', cM[0]], ['$c_1$ bajo H3', cC[0]]],
        p('Con logit, el margen depende solo de la hipótesis:') +
        eq(R`\text{H1: }\ \frac1{\alpha(1-s_j)}=(${mkB.map(x => L(x, 1)).join(',\\ ')}),\quad \text{H2: }\ \frac1{\alpha(1-S_f)}=(${mkM.map(x => L(x, 1)).join(',\\ ')}),\quad \text{H3: }\ \frac1{\alpha s_0}=${L(mkC, 1)}`) +
        eq(R`c=p-\text{margen}:\qquad c^{H1}=(${cB.map(x => L(x, 1)).join(',\\ ')}),\quad c^{H2}=(${cM.map(x => L(x, 1)).join(',\\ ')}),\quad c^{H3}=(${cC.map(x => L(x, 1)).join(',\\ ')})`) +
        p('Más internalización de la rivalidad (H1 → H2 → H3) implica márgenes más altos y costos implícitos más bajos para los mismos precios.')),
      Q('Calcule la distancia entre los costos implícitos de cada hipótesis y la estimación de ingeniería $c^0$, y concluya.', [['Distancia H1', eB], ['Distancia H2', eM], ['Distancia H3', eC]],
        eq(R`d_h=\sqrt{\sum_j(c_j^{h}-c^0_j)^2}:\quad d_{H1}=${L(eB, 2)},\ \ d_{H2}=${L(eM, 2)},\ \ d_{H3}=${L(eC, 2)}`) +
        p(`La hipótesis con menor distancia es <b>${best}</b>. Es la lógica de Nevo (2001): cada hipótesis de conducta implica costos marginales distintos, y se elige la que mejor concuerda con información independiente de costos. Si no hay tal información, se prueba que el costo implícito sea no negativo y esté bien explicado por desplazadores de costos.`) +
        p('<b>Advertencia:</b> el resultado depende de que la demanda esté bien estimada. Un error en $\\alpha$ mueve todos los márgenes y puede confundir conducta con elasticidad.'))
    ] };
  }

  // ================= Bresnahan =================
  function solve3(Am, y) {
    const det = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    const d = det(Am); return [0, 1, 2].map(k => { const M2 = Am.map((r, i) => r.map((v, j) => j === k ? y[i] : v)); return det(M2) / d; });
  }
  function bres() {
    const c = pick([10, 20]), g = pick([0.1, 0.2]), lam = pick([0.5, 1]);
    const sl = [1, 2, 3].map(() => 0);
    const a1 = [pick([1.5]), pick([1]), pick([0.75])], a0 = [pick([120]), pick([110]), pick([100])];
    // demanda Q = a0 - a1 P ; oferta P = c + g Q + lam Q / a1
    const Qs = a0.map((x, t) => (x - a1[t] * c) / (1 + a1[t] * g + lam)), Ps = Qs.map((q, t) => c + g * q + lam * q / a1[t]);
    const Qv = Qs.map((q, t) => q), Pv = Ps;
    const Am = Qv.map((q, t) => [1, q, q / a1[t]]), est = solve3(Am, Pv);
    const enunciado = p(`Siguiendo a Bresnahan (1982), la ecuación de oferta de una industria homogénea es $P=c+\\gamma Q+\\lambda\\,\\frac{Q}{\\alpha_{1}}$, donde $-1/\\alpha_1$ es la pendiente de la demanda inversa y $\\lambda\\in[0,1]$ indexa la conducta ($\\lambda=0$ competencia perfecta; $\\lambda=1/N$ Cournot; $\\lambda=1$ colusión perfecta). Se observan tres períodos con demandas $Q=a_{0,t}-\\alpha_{1,t}P$ de pendientes distintas:<br>${[0, 1, 2].map(t => `$t=${t + 1}$: $\\alpha_{1}=${L(a1[t], 2)}$, $Q=${L(Qv[t], 2)}$, $P=${L(Pv[t], 2)}$`).join('<br>')}`);
    return { titulo: 'Identificación del parámetro de conducta', enunciado, partes: [
      Q('Plantee el sistema que permite identificar $(c,\\gamma,\\lambda)$ y explique por qué se necesita variación en la <i>pendiente</i> de la demanda.', [],
        p('Para cada período $t$: $P_t=c+\\gamma Q_t+\\lambda\\,Q_t/\\alpha_{1,t}$. En forma matricial:') +
        eq(R`\begin{pmatrix}P_1\\P_2\\P_3\end{pmatrix}=\begin{pmatrix}1&Q_1&Q_1/\alpha_{1,1}\\1&Q_2&Q_2/\alpha_{1,2}\\1&Q_3&Q_3/\alpha_{1,3}\end{pmatrix}\begin{pmatrix}c\\\gamma\\\lambda\end{pmatrix}`) +
        p('Si los desplazadores de demanda fueran paralelos ($\\alpha_1$ constante), la tercera columna sería proporcional a la segunda: $Q_t/\\alpha_1$ y $Q_t$ serían colineales y $\\gamma$ y $\\lambda$ no podrían separarse (competencia con costos crecientes se confunde con colusión). Se necesitan <b>rotaciones</b> de la demanda, es decir, variables que cambien su elasticidad.')),
      Q('Resuelva el sistema y obtenga $\\hat c$, $\\hat\\gamma$ y $\\hat\\lambda$. Interprete $\\hat\\lambda$.', [['$\\hat c$', est[0]], ['$\\hat\\gamma$', est[1]], ['$\\hat\\lambda$', est[2]]],
        p('El sistema es exactamente identificado (3 ecuaciones, 3 incógnitas); resolviéndolo (regla de Cramer o eliminación):') +
        eq(R`\hat c=${L(est[0], 3)},\qquad \hat\gamma=${L(est[1], 3)},\qquad \hat\lambda=${L(est[2], 3)}`) +
        p(`Con $\\hat\\lambda=${f2(est[2])}$ la conducta es ${est[2] > 0.9 ? 'cercana a la colusión perfecta' : est[2] > 0.4 ? 'intermedia: entre Cournot con pocas firmas y colusión' : 'cercana a competitiva'}. En la práctica se estima por 2SLS con muchos períodos, usando como instrumentos los desplazadores de la demanda que cambian su elasticidad.`)),
      Q('Describa la crítica de Corts (1999) al parámetro de conducta.', [],
        p('Corts (1999) muestra que $\\hat\\lambda$ mide la <i>variación</i> del equilibrio ante shocks de demanda, no el <i>nivel</i> del margen. Si hay colusión tácita en un juego repetido, las firmas responden poco a los shocks (para no romper el acuerdo), de modo que $\\hat\\lambda$ puede subestimar el poder de mercado y un mercado colusivo puede parecer competitivo. La solución es especificar explícitamente el modelo de conducta (como la matriz $\\Omega$ de Nevo) en vez de inferirla de un único parámetro, y usar el método solo en contextos estáticos, como los mercados spot.'))
    ] };
  }
})();
