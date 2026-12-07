// Parte III: ejercicios de logit, logit anidado, coeficientes aleatorios (dos tipos) y fusión con diferenciación.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f1 = x => D.fmt(x, 1), f2 = x => D.fmt(x, 2), f3 = x => D.fmt(x, 3), pc = x => D.fmt(x * 100, 1) + '\\%';
  const Q = (enun, resp, sol) => ({ enun, resp, sol });
  const ex = Math.exp, ln = Math.log;
  const logitS = d => { const e = d.map(ex), den = 1 + e.reduce((a, b) => a + b, 0); return { s: e.map(x => x / den), s0: 1 / den }; };

  // ================= LOGIT: tamaño de mercado, IIA, bienestar =================
  D.addFamilia({
    id: 'logit2', nombre: 'Logit: mercado, IIA y bienestar',
    casos: [{ nombre: 'Auto, bus rojo y bus azul: tamaño de mercado, IIA y excedente', sel: {} }],
    gen() {
      const al = pick([0.12, 0.15, 0.2]), M = pick([10000, 20000]);
      const q = pick([[0.4, 0.2, 0.2], [0.35, 0.25, 0.25], [0.3, 0.2, 0.2]]).map(x => x * M);
      const pr = [pick([14, 16]), pick([8, 9]), 8];
      const Q0 = q.reduce((a, b) => a + b, 0), s = q.map(x => x / M), s0 = 1 - Q0 / M, d = s.map(x => ln(x / s0));
      const M2 = 1.5 * M, s02 = 1 - Q0 / M2, d2 = q.map(x => ln(x / M2 / s02)), dd = ln((M - Q0) / (M2 - Q0));
      const sB = s[2], sn = [s[0] / (1 - sB), s[1] / (1 - sB)], s0n = s0 / (1 - sB), cs = ln(1 - sB) / al;
      const idea = s[0] / (s[0] + s0), ideaB = s[1] + sB;
      const enunciado = p(`En una ciudad hay $M=${L(M, 0)}$ viajes diarios potenciales. Se observan las ventas de tres modos: auto ($q_1=${L(q[0], 0)}$), bus rojo ($q_2=${L(q[1], 0)}$) y bus azul ($q_3=${L(q[2], 0)}$); el resto de los viajes se hace a pie (bien externo). La demanda es logit con $u_{ij}=\\delta_j+\\varepsilon_{ij}$, $\\delta_j=x_j'\\beta-\\alpha p_j+\\xi_j$ y $\\alpha=${L(al, 2)}$ por unidad de precio. Los precios son $p=(${pr.join(',\\ ')})$.`);
      return { titulo: 'Logit: tamaño de mercado, IIA y bienestar', enunciado, partes: [
        Q('Calcule las participaciones $s_j=q_j/M$, la del bien externo y las utilidades medias $\\delta_j$ por la inversión de Berry.', [['$s_0$', s0], ['$\\delta_1$', d[0]], ['$\\delta_2$', d[1]]],
          eq(R`s_j=\frac{q_j}{M}:\ \ (${s.map(x => L(x, 3)).join(',\\ ')}),\qquad s_0=1-\sum_js_j=${L(s0, 3)}`) +
          eq(R`\delta_j=\ln s_j-\ln s_0:\qquad \delta=(${d.map(x => L(x, 3)).join(',\\ ')})`) +
          p('Con $\\delta_j=x_j\'\\beta-\\alpha p_j+\\xi_j$, estas $\\delta_j$ son los datos de una regresión de $\\ln s_j-\\ln s_0$ sobre características y precio (por 2SLS). El bien externo fija el origen de la utilidad.')),
        Q(`Suponga que el mercado potencial es en realidad $M'=${L(M2, 0)}$ (se incluye más gente). ¿Cómo cambian $s_0$ y las $\\delta_j$? ¿Qué enseña?`, [["$s_0'$", s02], ['$\\Delta\\delta_1$', dd]],
          eq(R`s_0'=1-\frac{\sum q_j}{M'}=${L(s02, 3)}\quad(\text{antes }${L(s0, 3)}),\qquad \delta_j'-\delta_j=\ln\frac{M-Q}{M'-Q}=${L(dd, 3)}\ \ \text{para todo }j`) +
          p('Un mercado mayor hace caer todas las utilidades medias en la misma magnitud y aumenta el bien externo. Con $\\alpha$ estimado, esto cambia las elasticidades y los márgenes implícitos. <b>El tamaño de mercado es un supuesto del investigador</b>; hay que mostrar la sensibilidad de los resultados.')),
        Q('Se elimina el bus azul (ya no opera). Calcule las nuevas participaciones con el modelo logit y compárelas con la predicción intuitiva.', [['$s_1\'$', sn[0]], ['$s_2\'$', sn[1]], ['$s_0\'$', s0n]],
          eq(R`s_j'=\frac{s_j}{1-s_3}:\quad s_1'=${L(sn[0], 3)},\ \ s_2'=${L(sn[1], 3)},\ \ s_0'=${L(s0n, 3)}`) +
          p(`Cada alternativa gana en proporción a su participación (IIA). El auto absorbe ${pc(s[0] / (1 - sB) - s[0])} puntos de participación y el bus rojo ${pc(sn[1] - s[1])}. Pero el bus rojo y el azul son <b>casi idénticos</b>: lo razonable sería que el rojo absorbiera la mayor parte (${pc(s[1] + sB)} en total) y el auto casi nada. <b>El logit asigna al auto demasiado.</b> Esa es la limitación que el logit anidado corrige.`)),
        Q('Calcule el cambio del excedente esperado por consumidor al eliminar el bus azul.', [['$\\Delta CS$', cs]],
          eq(R`\Delta CS=\frac{1}{\alpha}\Big[\ln\Big(1+\sum_{k\neq3}e^{\delta_k}\Big)-\ln\Big(1+\sum_ke^{\delta_k}\Big)\Big]=\frac1\alpha\ln s_0-\frac1\alpha\ln s_0'=\frac{\ln(1-s_3)}{\alpha}=${L(cs, 3)}`) +
          p('Es la fórmula del <b>log-sum</b>. Como $1/\\alpha$ es la utilidad marginal del ingreso, el resultado está en unidades de precio. Con IIA, el valor de una variedad depende solo de su cuota, no de qué tan cercana sea a las demás; el valor real de perder un bus casi idéntico a otro es menor.'))
      ] };
    }
  });

  // ================= LOGIT ANIDADO =================
  const nrm = (d, sg, nest) => D.nlogit(d, sg, nest);
  D.addFamilia({
    id: 'nested', nombre: 'Logit anidado',
    casos: [
      { nombre: 'Transporte: auto, bus y metro', sel: { t: 'trans' } },
      { nombre: 'Márgenes y fusión dentro de un nido', sel: { t: 'fus' } }
    ],
    gen(sel) { return sel.t === 'trans' ? trans() : fus(); }
  });

  function trans() {
    const al = pick([0.15, 0.2]), sg = pick([0.5, 0.6, 0.7]), nest = [0, 1, 1];
    const pr = [pick([12, 14]), pick([6, 8]), pick([8, 9])], d0 = [pick([3.8, 4]), pick([3.4, 3.6]), pick([3.2, 3.4])];
    const dl = d0.map((x, j) => x - al * pr[j]), r = nrm(dl, sg, nest);
    const s = r.s, sgr = r.sgr, sjg = r.sjg;
    const dlL = s.map(x => ln(x / r.s0)), r0 = nrm(dlL, 0, nest); // logit calibrado a las mismas cuotas
    const sgP = sgr[1]; // cuota del nido público
    const der = D.nlDer(r, nest, al, sg), eBB = der[1][1] * pr[1] / s[1], eMB = der[2][1] * pr[1] / s[2], eAB = der[0][1] * pr[1] / s[0];
    const eMBl = al * pr[1] * s[1], up = 0.1, pr2 = pr.slice(); pr2[1] *= 1 + up;
    const dl2 = d0.map((x, j) => x - al * pr2[j]), n2 = nrm(dl2, sg, nest), l2 = nrm(dlL.map((x, j) => x - al * (pr2[j] - pr[j])), 0, nest);
    const dv = (a, b) => a.s.map((x, j) => b.s[j] - x), dN = dv(r, n2), dL = dv(r0, l2);
    const lin = ln(s[1] / r.s0) - sg * ln(sjg[1]);
    const enunciado = p(`Se modelan los modos de viaje: auto (nido <i>privado</i>), bus y metro (nido <i>público</i>) y caminar (bien externo). Con $\\sigma=${L(sg, 1)}$, $\\alpha=${L(al, 2)}$, precios $p=(${pr.join(',\\ ')})$ y utilidades base $(${d0.map(x => L(x, 1)).join(',\\ ')})$, la utilidad media es $\\delta_j=d_j-\\alpha p_j$.`);
    return { titulo: 'Logit anidado en transporte', enunciado, partes: [
      Q('Calcule $D_g$, las participaciones $s_j$, las cuotas dentro del nido $s_{j|g}$ y la del bien externo.', [['$s_{auto}$', s[0]], ['$s_{bus}$', s[1]], ['$s_{metro}$', s[2]], ['$s_0$', r.s0]],
        eq(R`\delta=(${dl.map(x => L(x, 3)).join(',\\ ')}),\qquad s_j=\frac{e^{\delta_j/(1-\sigma)}}{D_g^{\sigma}\,[1+\sum_{g'}D_{g'}^{1-\sigma}]}`) +
        eq(R`s=(${s.map(x => L(x, 3)).join(',\\ ')}),\quad s_0=${L(r.s0, 3)}`) +
        eq(R`s_{bus|g}=${L(sjg[1], 3)},\quad s_{metro|g}=${L(sjg[2], 3)},\quad s_g=${L(sgP, 3)}`) +
        p('El nido público reúne a bus y metro; el auto forma su propio nido ($s_{auto|g}=1$).')),
      Q('Verifique la linealización de Berry para el bus: $\\ln s_j-\\ln s_0-\\sigma\\ln s_{j|g}$ debe dar $\\delta_j$. ¿Qué parámetro se estima y por qué se necesitan instrumentos adicionales?', [['Lado izquierdo', lin], ['$\\delta_{bus}$', dl[1]]],
        eq(R`\ln s_2-\ln s_0-\sigma\ln s_{2|g}=${L(lin, 3)}=\delta_2=${L(dl[1], 3)}`) +
        p('La regresión es $\\ln s_j-\\ln s_0=x_j\'\\beta-\\alpha p_j+\\sigma\\ln s_{j|g}+\\xi_j$: se estima $\\sigma$ como el coeficiente de la cuota dentro del nido. Esa cuota es <b>endógena</b> (depende de $\\xi_j$), de modo que hay que instrumentarla, por ejemplo con el número de modos en el nido o las características de los otros modos.')),
      Q('Calcule la elasticidad propia del bus, la cruzada del metro respecto del precio del bus y la del auto respecto del bus. Compare con el logit.', [['$\\varepsilon_{bus,bus}$', eBB], ['$\\varepsilon_{metro,bus}$', eMB], ['$\\varepsilon_{auto,bus}$', eAB], ['Logit $\\varepsilon_{\\cdot,bus}$', eMBl]],
        eq(R`\varepsilon_{22}=-\frac{\alpha p_2}{1-\sigma}\big[1-\sigma s_{2|g}-(1-\sigma)s_2\big]=${L(eBB, 3)}`) +
        eq(R`\varepsilon_{32}=\alpha p_2s_2\Big[1+\frac{\sigma}{(1-\sigma)s_g}\Big]=${L(eMB, 3)},\qquad \varepsilon_{12}=\alpha p_2s_2=${L(eAB, 3)}`) +
        p(`En el logit, ambas elasticidades cruzadas serían ${L(eMBl, 3)} (IIA). En el anidado, el metro, que está en el mismo nido que el bus, reacciona más (${L(eMB, 3)}) y el auto reacciona igual que en el logit. La sustitución se concentra dentro del nido.`)),
      Q(`La tarifa del bus sube ${pc(up)}. Calcule el cambio de participaciones con el logit anidado y con un logit calibrado a las mismas participaciones iniciales, y las razones de desvío del bus al metro.`, [['$\\Delta s_{metro}$ (anid.)', dN[2]], ['$\\Delta s_{metro}$ (logit)', dL[2]], ['Desvío bus→metro (anid.)', -dN[2] / dN[1]], ['Desvío bus→metro (logit)', -dL[2] / dL[1]]],
        p(`Se recalculan las participaciones con $p_{bus}'=${L(pr2[1], 2)}$:`) +
        eq(R`\Delta s^{anid}=(${dN.map(x => L(x, 4)).join(',\\ ')}),\qquad \Delta s^{logit}=(${dL.map(x => L(x, 4)).join(',\\ ')})`) +
        eq(R`D_{bus\to metro}^{anid}=-\frac{\Delta s_{metro}}{\Delta s_{bus}}=${pc(-dN[2] / dN[1])},\qquad D_{bus\to metro}^{logit}=${pc(-dL[2] / dL[1])}`) +
        p(`El anidado envía más pasajeros del bus al metro (${pc(-dN[2] / dN[1])} frente a ${pc(-dL[2] / dL[1])}): refleja que bus y metro son sustitutos cercanos. Para evaluar una fusión entre operadores de bus y metro, esta diferencia es decisiva.`)),
      Q('¿Cuándo tiene sentido usar el logit anidado en este caso y qué limitaciones tiene?', [],
        '<ul><li><b>Tiene sentido</b> porque existe una segmentación natural y conocida de antemano (privado/público), y con datos agregados de cuotas por modo se estima por 2SLS.</li><li><b>Limitaciones:</b> dentro del nido público, bus y metro siguen sujetos a IIA (si hubiera tren y tranvía, serían igual de sustitutos); los nidos los define el investigador; $\\sigma$ es único; y $\\sigma$ debe estimarse en $[0,1)$ con instrumentos fuertes.</li><li><b>Alternativa</b>: coeficientes aleatorios (BLP) si importa que ricos y pobres elijan distinto.</li></ul>')
    ] };
  }

  function fus() {
    const al = pick([0.1, 0.12]), sg = pick([0.5, 0.6]), nest = [0, 0, 1];
    const pr = [pick([40, 42]), pick([38, 40]), pick([24, 26])], d0 = [pick([6.2, 6.4]), pick([6, 6.2]), pick([4.4, 4.6])];
    const dl = d0.map((x, j) => x - al * pr[j]), r = nrm(dl, sg, nest), s = r.s, sjg = r.sjg;
    const mk = s.map((x, j) => (1 - sg) / (al * (1 - sg * sjg[j] - (1 - sg) * x))), mkL = s.map(x => 1 / (al * (1 - x)));
    const c = pr.map((x, j) => x - mk[j]);
    const der = D.nlDer(r, nest, al, sg), dAB = -der[1][0] / der[0][0], dC = -der[2][0] / der[0][0];
    const dABl = s[1] / (1 - s[0]);
    const g = dAB * mk[1] / pr[0];
    const enunciado = p(`Tres marcas compiten con el logit anidado: A y B (nido <i>premium</i>) y C (nido <i>económico</i>); cada marca es de una firma distinta y compiten en precios (Bertrand). $\\sigma=${L(sg, 1)}$, $\\alpha=${L(al, 2)}$, precios $p=(${pr.join(',\\ ')})$ y $\\delta_j=d_j-\\alpha p_j$ con $d=(${d0.map(x => L(x, 1)).join(',\\ ')})$.`);
    return { titulo: 'Márgenes y fusión con logit anidado', enunciado, partes: [
      Q('Calcule participaciones y cuotas dentro del nido de cada marca.', [['$s_A$', s[0]], ['$s_B$', s[1]], ['$s_C$', s[2]], ['$s_{A|g}$', sjg[0]]],
        eq(R`s=(${s.map(x => L(x, 3)).join(',\\ ')}),\quad s_0=${L(r.s0, 3)},\quad s_{A|g}=${L(sjg[0], 3)},\ \ s_{B|g}=${L(sjg[1], 3)},\ \ s_{C|g}=1`)),
      Q('Calcule los márgenes de Bertrand y los costos implícitos. Compárelos con los del logit con las mismas cuotas.', [['Margen A (anid.)', mk[0]], ['Margen A (logit)', mkL[0]], ['$c_A$', c[0]]],
        eq(R`p_j-c_j=\frac{1-\sigma}{\alpha\big[1-\sigma s_{j|g}-(1-\sigma)s_j\big]}:\quad (${mk.map(x => L(x, 2)).join(',\\ ')})`) +
        eq(R`c_j=p_j-\text{margen}_j=(${c.map(x => L(x, 2)).join(',\\ ')})`) +
        p(`Con logit, el margen de A sería ${L(mkL[0], 2)} (con las mismas participaciones): el anidado entrega un margen menor (${L(mk[0], 2)}) para A porque tiene un sustituto cercano (B). Los márgenes de las marcas del nido premium son menores que lo que predice el logit.`)),
      Q('Calcule la razón de desvío de A hacia B y hacia C con el anidado y con el logit.', [['$D_{A\\to B}$ (anid.)', dAB], ['$D_{A\\to C}$ (anid.)', dC], ['$D_{A\\to B}$ (logit)', dABl]],
        eq(R`D_{AB}=-\frac{\partial s_B/\partial p_A}{\partial s_A/\partial p_A}=${pc(dAB)},\qquad D_{AC}=${pc(dC)}`) +
        eq(R`D_{AB}^{logit}=\frac{s_B}{1-s_A}=${pc(dABl)}`) +
        p('En el anidado, los clientes que dejan A van sobre todo a B (mismo nido); en el logit, solo en proporción a la cuota. Esa diferencia determina la evaluación de una fusión entre A y B.')),
      Q('Si A y B se fusionaran, calcule el GUPPI de A (presión alcista de primer orden) con el anidado y compárelo con el que daría el logit. ¿Qué concluye?', [['GUPPI$_A$ (anid.)', g], ['GUPPI$_A$ (logit)', dABl * mkL[1] / pr[0]]],
        eq(R`GUPPI_A=D_{AB}\,\frac{p_B-c_B}{p_A}=${pc(dAB)}\cdot\frac{${L(mk[1], 2)}}{${pr[0]}}=${pc(g)}`) +
        eq(R`GUPPI_A^{logit}=${pc(dABl)}\cdot\frac{${L(mkL[1], 2)}}{${pr[0]}}=${pc(dABl * mkL[1] / pr[0])}`) +
        p(`Con nidos hay dos fuerzas opuestas: el desvío hacia B es <b>mayor</b> (${pc(dAB)} frente a ${pc(dABl)}) pero el margen de B antes de la fusión es <b>menor</b> (${L(mk[1], 2)} frente a ${L(mkL[1], 2)}), porque la misma cercanía que genera desvío ya disciplinaba los precios. El resultado neto (${pc(g)} frente a ${pc(dABl * mkL[1] / pr[0])}) puede ir en cualquier dirección: ${g > dABl * mkL[1] / pr[0] ? 'aquí el anidado indica mayor presión alcista' : 'aquí el logit sobrestima la presión alcista, pues atribuye márgenes demasiado altos'}. Lección: no basta la razón de desvío; importan también los márgenes que el modelo implica, y ambos dependen de la demanda estimada. Una fusión entre A y C (nidos distintos) tendría un desvío mucho menor (${pc(dC)}).`))
    ] };
  }

  // ================= BLP: dos tipos de consumidores =================
  D.addFamilia({
    id: 'blp2', nombre: 'Coeficientes aleatorios',
    casos: [{ nombre: 'Dos tipos de consumidores: de la heterogeneidad a la sustitución', sel: {} }],
    gen() {
      const prod = ['Económico', 'Medio', 'Lujo'];
      const pr = pick([[10, 20, 40], [12, 22, 44]]), d = pick([[3, 4.5, 6.5], [3.2, 4.6, 6.6]]);
      const aL = pick([0.25, 0.3]), aH = pick([0.04, 0.05]), w = pick([0.5, 0.6]);
      const types = [{ a: aL, w: w, nom: 'bajo ingreso' }, { a: aH, w: 1 - w, nom: 'alto ingreso' }];
      const calc = ty => { const e = d.map((x, j) => ex(x - ty.a * pr[j])), den = 1 + e.reduce((a, b) => a + b, 0); return e.map(x => x / den); };
      const si = types.map(calc), s = [0, 1, 2].map(j => types[0].w * si[0][j] + types[1].w * si[1][j]), s0 = 1 - s.reduce((a, b) => a + b, 0);
      const aMed = types[0].w * aL + types[1].w * aH;
      const ownI = j => -pr[j] / s[j] * types.reduce((a, ty, i) => a + ty.w * ty.a * si[i][j] * (1 - si[i][j]), 0);
      const crs = (j, k) => pr[k] / s[j] * types.reduce((a, ty, i) => a + ty.w * ty.a * si[i][j] * si[i][k], 0);
      const dv = (j, k) => types.reduce((a, ty, i) => a + ty.w * ty.a * si[i][j] * si[i][k], 0) / types.reduce((a, ty, i) => a + ty.w * ty.a * si[i][j] * (1 - si[i][j]), 0);
      const dl = d.map((x, j) => ln(s[j] / s0));
      // logit con mismas cuotas: elasticidades cruzadas = alfa_med * p_k * s_k pero alfa se recalibra; usamos razón de desvío por cuotas
      const dvL = (j, k) => s[k] / (1 - s[j]);
      // contracción desde delta inicial logit
      let dd = s.map(x => ln(x / s0)), it = 0, err1 = 0, errs = [];
      const sobs = s.slice();
      // reiniciar desde un punto distinto para mostrar convergencia (delta0 = logit sobre cuotas observadas)
      const modelS = dv_ => { const out = [0, 0, 0]; types.forEach(ty => { const e = dv_.map((x, j) => ex(x - (ty.a - aMed) * pr[j])), den = 1 + e.reduce((a, b) => a + b, 0); e.forEach((x, j) => out[j] += ty.w * x / den); }); return out; };
      const traj = [dd.slice()];
      for (it = 0; it < 600; it++) { const m = modelS(dd), nx = dd.map((x, j) => x + ln(sobs[j]) - ln(m[j])); errs.push(Math.max(...nx.map((y, j) => Math.abs(y - dd[j])))); dd = nx; traj.push(dd.slice()); if (errs[errs.length - 1] < 1e-10) break; }
      const enunciado = p(`Un mercado tiene tres productos ($${prod.join('$, $')}$) con precios $p=(${pr.join(',\\ ')})$ y utilidad media (sin precio) $d=(${d.map(x => L(x, 1)).join(',\\ ')})$. Hay dos tipos de consumidores: bajo ingreso (proporción $${L(w, 1)}$, sensibilidad al precio $\\alpha_L=${L(aL, 2)}$) y alto ingreso (proporción $${L(1 - w, 1)}$, $\\alpha_H=${L(aH, 2)}$). Cada tipo es logit: $u_{ij}=d_j-\\alpha_ip_j+\\varepsilon_{ij}$ (es un BLP con distribución discreta de $\\alpha_i$).`);
      return { titulo: 'Coeficientes aleatorios con dos tipos', enunciado, partes: [
        Q('Calcule las cuotas de cada producto para cada tipo y la cuota agregada del mercado.', [['$s_{Econ}$', s[0]], ['$s_{Medio}$', s[1]], ['$s_{Lujo}$', s[2]], ['$s_0$', s0]],
          eq(R`s_{ij}=\frac{e^{d_j-\alpha_ip_j}}{1+\sum_ke^{d_k-\alpha_ip_k}}`) +
          eq(R`\text{Bajo ingreso: }(${si[0].map(x => L(x, 3)).join(',\\ ')}),\qquad \text{Alto ingreso: }(${si[1].map(x => L(x, 3)).join(',\\ ')})`) +
          eq(R`s_j=w_Ls_{Lj}+w_Hs_{Hj}:\quad (${s.map(x => L(x, 3)).join(',\\ ')}),\quad s_0=${L(s0, 3)}`) +
          p('El tipo de bajo ingreso compra sobre todo el producto económico y el de alto ingreso el de lujo: la heterogeneidad es evidente en las cuotas por tipo. La cuota agregada es el promedio ponderado, el análogo discreto de la integral de BLP.')),
        Q('Calcule las elasticidades propias y las cruzadas del producto Económico con respecto al precio del Medio y del Lujo.', [['$\\varepsilon_{EE}$', ownI(0)], ['$\\varepsilon_{E,Medio}$', crs(0, 1)], ['$\\varepsilon_{E,Lujo}$', crs(0, 2)]],
          eq(R`\varepsilon_{jk}=\frac{p_k}{s_j}\sum_iw_i\alpha_i\,s_{ij}s_{ik}`) +
          eq(R`\varepsilon_{EE}=${L(ownI(0), 3)},\qquad \varepsilon_{E,Medio}=${L(crs(0, 1), 3)},\qquad \varepsilon_{E,Lujo}=${L(crs(0, 2), 3)}`) +
          p('Si hubiera logit con $\\alpha$ único, la cruzada de $j$ respecto de $k$ dependería solo de $s_k$ y $p_k$ y sería la misma para Económico y para Medio. Aquí la sustitución del Económico es más fuerte hacia el Medio que hacia el Lujo en relación con los precios: el Lujo es comprado por consumidores que casi no compran el Económico.')),
        Q('Calcule las razones de desvío del producto Económico hacia el Medio y hacia el Lujo. Compárelas con las del logit (por cuotas).', [['$D_{E\\to M}$ (BLP)', dv(0, 1)], ['$D_{E\\to L}$ (BLP)', dv(0, 2)], ['$D_{E\\to M}$ (logit)', dvL(0, 1)], ['$D_{E\\to L}$ (logit)', dvL(0, 2)]],
          eq(R`D_{jk}=\frac{\sum_iw_i\alpha_is_{ij}s_{ik}}{\sum_iw_i\alpha_is_{ij}(1-s_{ij})}:\quad D_{E\to M}=${pc(dv(0, 1))},\ \ D_{E\to L}=${pc(dv(0, 2))}`) +
          eq(R`D^{logit}_{jk}=\frac{s_k}{1-s_j}:\quad D_{E\to M}=${pc(dvL(0, 1))},\ \ D_{E\to L}=${pc(dvL(0, 2))}`) +
          p('La razón de desvío del logit sale solo de las cuotas del receptor; la de BLP depende de qué tipo de consumidor compra cada producto. Para una fusión entre el Económico y el Medio, el BLP indica una presión alcista distinta a la del logit.')),
        Q('Suponga que solo se observan las cuotas agregadas y se conocen $\\alpha_L,\\alpha_H$ y las proporciones. Parta del logit $\\delta^{(0)}=\\ln s_j-\\ln s_0$ y calcule los primeros pasos de la contracción de Berry. ¿Converge a $d_j$?', [['$\\delta^{(1)}_1$', traj[1][0]], ['$\\delta^{(final)}_1$', dd[0]], ['$\\delta_1=d_1-\\bar\\alpha p_1$', d[0] - aMed * pr[0]]],
          p(`La utilidad se descompone en media y desviación: $u_{ij}=\\delta_j+\\mu_{ij}$, con $\\bar\\alpha=w\\alpha_L+(1-w)\\alpha_H=${L(aMed, 3)}$, $\\delta_j=d_j-\\bar\\alpha p_j$ y $\\mu_{ij}=-(\\alpha_i-\\bar\\alpha)p_j$. Se itera $\\delta^{(t+1)}_j=\\delta^{(t)}_j+\\ln s^{obs}_j-\\ln s_j(\\delta^{(t)},\\theta_2)$ con $\\theta_2=(\\alpha_L,\\alpha_H,w)$:`) +
          eq(R`\delta^{(0)}=(${traj[0].map(x => L(x, 3)).join(',\\ ')}),\quad \delta^{(1)}=(${traj[1].map(x => L(x, 3)).join(',\\ ')}),\quad \delta^{(2)}=(${traj[2].map(x => L(x, 3)).join(',\\ ')})`) +
          eq(R`\delta^{(${traj.length - 1})}=(${dd.map(x => L(x, 3)).join(',\\ ')})\ =\ d-\bar\alpha p=(${d.map((x, j) => L(x - aMed * pr[j], 3)).join(',\\ ')})`) +
          p(`Converge (${traj.length - 1} iteraciones con tolerancia $10^{-10}$) al $\\delta$ que reproduce exactamente las cuotas observadas, que es $d_j-\\bar\\alpha p_j$ (lo que se espera). Esa $\\delta$ es la entrada de la regresión por IV: $\\delta_j=x_j'\\beta-\\bar\\alpha p_j+\\xi_j$, y los residuos $\\xi_j$ se usan en los momentos GMM.`)),
        Q('¿Cuándo tiene sentido pasar del logit a BLP en este caso y qué costo tiene?', [],
          '<ul><li><b>Tiene sentido</b> porque quienes compran cada producto difieren (ingreso), y de eso depende quién sustituye a quién, lo que influye en fusiones y en precios óptimos.</li><li><b>Costo:</b> hay que estimar $\\theta_2$ por GMM con contracción en cada evaluación, instrumentos fuertes y datos con variación suficiente; aquí se asumieron conocidos para ilustrar.</li><li><b>Limitación:</b> la distribución de $\\alpha_i$ (aquí dos tipos) es supuesta; con otra distribución, las razones de desvío cambian.</li></ul>')
      ] };
    }
  });

  // ================= Fusión con diferenciación (logit) =================
  D.addFamilia({
    id: 'fusdif', nombre: 'Simulación de fusión',
    casos: [{ nombre: 'Fusión entre dos marcas: costos, equilibrio posterior y eficiencias', sel: {} }],
    gen() {
      const al = pick([0.08, 0.1, 0.12]);
      const pr = [pick([30, 32]), pick([34, 36]), pick([30, 31])], sh = pick([[0.15, 0.2, 0.1], [0.2, 0.15, 0.1], [0.1, 0.2, 0.15]]);
      const s0 = 1 - sh.reduce((a, b) => a + b, 0), d = sh.map((x, j) => ln(x / s0) + al * pr[j]);
      const c = pr.map((x, j) => x - 1 / (al * (1 - sh[j])));
      const own = [0, 0, 1];
      const eqm = (cc, ow) => { let pn = pr.slice(); for (let it = 0; it < 2000; it++) { const r = logitS(d.map((x, j) => x - al * pn[j])); const S = r.s.map((_, j) => r.s.reduce((a, y, k) => a + (ow[k] === ow[j] ? y : 0), 0)); const nx = cc.map((x, j) => x + 1 / (al * (1 - S[j]))); const er = Math.max(...nx.map((y, j) => Math.abs(y - pn[j]))); pn = nx; if (er < 1e-11) break; } return pn; };
      const pn = eqm(c, own), rn = logitS(d.map((x, j) => x - al * pn[j])), dp = pn.map((x, j) => x / pr[j] - 1);
      const SA = sh[0] + sh[1], mkF = 1 / (al * (1 - SA)), fo = mkF / (pr[0] - c[0]) - 1;
      const cs = (ln(1 / rn.s0) - ln(1 / s0)) / al;
      const ben0 = pr.map((x, j) => (x - c[j]) * sh[j]).reduce((a, b) => a + b, 0), ben1 = pn.map((x, j) => (x - c[j]) * rn.s[j]);
      // eficiencias necesarias para que p1 no suba
      let lo = 0, hi = 0.9;
      for (let k = 0; k < 80; k++) { const e = (lo + hi) / 2, cc = c.map((x, j) => j < 2 ? x * (1 - e) : x); const pe = eqm(cc, own); if (pe[0] > pr[0]) lo = e; else hi = e; }
      const eStar = (lo + hi) / 2;
      const enunciado = p(`Tres productos con demanda logit, $\\alpha=${L(al, 2)}$, precios $p=(${pr.join(',\\ ')})$ y participaciones $s=(${sh.map(x => L(x, 2)).join(',\\ ')})$ (bien externo $s_0=${L(s0, 2)}$). Hoy cada producto es de una firma distinta (Bertrand). Las firmas de los productos 1 y 2 anuncian una fusión.`);
      return { titulo: 'Simulación de fusión con logit', enunciado, partes: [
        Q('Recupere las utilidades medias $\\delta_j$ y los costos marginales implícitos antes de la fusión.', [['$c_1$', c[0]], ['$c_2$', c[1]], ['$c_3$', c[2]]],
          eq(R`\delta_j=\ln s_j-\ln s_0:\ \ (${d.map((x, j) => L(x - al * pr[j], 3)).join(',\\ ')})`) +
          eq(R`c_j=p_j-\frac{1}{\alpha(1-s_j)}=(${c.map(x => L(x, 2)).join(',\\ ')})`) +
          p('Es el paso (1) de la simulación: los costos se recuperan de la CPO bajo Bertrand uniproducto.')),
        Q('Calcule el alza de precio de primer orden del producto 1 si los costos y las participaciones no cambian.', [['Margen post', mkF], ['Alza primer orden (%)', fo * 100]],
          eq(R`\text{margen}_1'=\frac{1}{\alpha(1-S_f)},\quad S_f=s_1+s_2=${L(SA, 2)}:\ \ ${L(mkF, 2)}\ \ (\text{antes }${L(pr[0] - c[0], 2)})`) +
          p(`El margen del producto 1 subiría ${pc(fo)}, es decir, ${L(mkF - (pr[0] - c[0]), 2)} unidades. Es una presión de primer orden, útil como cribado.`)),
        Q('Calcule el equilibrio posterior a la fusión (precios y participaciones) y el cambio porcentual de precios.', [['$\\Delta p_1/p_1$ (%)', dp[0] * 100], ['$\\Delta p_2/p_2$ (%)', dp[1] * 100], ['$\\Delta p_3/p_3$ (%)', dp[2] * 100]],
          p('Con costos fijos y propiedad nueva, $p_j=c_j+\\frac{1}{\\alpha(1-S_{f(j)})}$ con $S_f$ la cuota conjunta de la firma, que depende de $p$. Se itera hasta converger:') +
          eq(R`p'=(${pn.map(x => L(x, 2)).join(',\\ ')}),\qquad s'=(${rn.s.map(x => L(x, 3)).join(',\\ ')}),\quad s_0'=${L(rn.s0, 3)}`) +
          eq(R`\Delta p/p=(${dp.map(x => pc(x)).join(',\\ ')})`) +
          p('Los productos fusionados suben de precio y el rival (3) también sube, pues se vuelve menos presionado (efecto de "reacción estratégica"). Los consumidores sustituyen hacia el bien externo.')),
        Q('Calcule el cambio del excedente del consumidor por consumidor potencial y el de los beneficios totales de las firmas por unidad de mercado.', [['$\\Delta CS$', cs], ['$\\Delta$ beneficios', ben1.reduce((a, b) => a + b, 0) - ben0]],
          eq(R`\Delta CS=\frac1\alpha\big[\ln(1+\textstyle\sum e^{\delta'_k})-\ln(1+\sum e^{\delta_k})\big]=\frac1\alpha\ln\frac{s_0}{s_0'}\cdot(-1)\cdot(-1)=${L(cs, 3)}`) +
          eq(R`\Pi=\sum_j(p_j-c_j)s_j:\ \ ${L(ben0, 3)}\to ${L(ben1.reduce((a, b) => a + b, 0), 3)}`) +
          p('El consumidor pierde y las firmas ganan (las de la fusión, y también el rival, que se beneficia de la subida de precios). El efecto total sobre el bienestar suma ambas.')),
        Q('¿Qué reducción de costos marginales de los productos 1 y 2 compensaría el alza y dejaría el precio del producto 1 sin variación?', [['Eficiencia necesaria (%)', eStar * 100]],
          p('Se busca $e$ tal que, con $mc_j^{new}=(1-e)mc_j$ para $j=1,2$, el equilibrio post-fusión da $p_1^{post}=p_1$ (búsqueda numérica sobre el equilibrio):') +
          eq(R`e^*\approx ${pc(eStar)}`) +
          p('Las eficiencias deben ser <b>específicas de la fusión</b>, verificables y trasladables al consumidor para que la autoridad las acepte. Este cálculo muestra la magnitud que se exigiría: no es una prueba de que existan.')),
        Q('¿Qué limita la confianza en este resultado?', [],
          '<ul><li>La demanda logit impone IIA: si 1 y 2 son sustitutos más cercanos que lo que sugieren las cuotas, el alza real es <b>mayor</b>.</li><li>El equilibrio es estático: sin entrada, reposicionamiento ni dinámica; sin efectos coordinados.</li><li>Los costos salen de la CPO: si $\\alpha$ está sesgado (instrumentos débiles), los costos y las alzas lo están.</li><li>El tamaño de mercado $M$ afecta a $s_0$ y por tanto al alza.</li></ul>')
      ] };
    }
  });
})();
