// Parte VI: regulación y medio ambiente. Weitzman, costo de fondos públicos, permisos y fugas, revisiones técnicas, monopolio natural.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'weitzman', nombre: 'Impuesto vs. cuota',
    casos: [
      { nombre: 'Weitzman: impuesto o cuota bajo incertidumbre de costos', sel: { t: 'w' } },
      { nombre: 'Impuesto óptimo con costo de fondos públicos', sel: { t: 'f' } }
    ],
    gen(sel) { return sel.t === 'w' ? weitzman() : fondos(); }
  });
  DASH.addFamilia({
    id: 'permisos', nombre: 'Permisos y fugas',
    casos: [
      { nombre: 'Estándar uniforme vs. permisos transables', sel: { t: 'p' } },
      { nombre: 'Fuga de carbono y el impuesto óptimo', sel: { t: 'l' } }
    ],
    gen(sel) { return sel.t === 'p' ? permisos() : fuga(); }
  });
  DASH.addFamilia({
    id: 'smog', nombre: 'Revisiones técnicas',
    casos: [{ nombre: 'Competencia y corrupción en revisiones técnicas', sel: {} }],
    gen() { return smog(); }
  });
  DASH.addFamilia({
    id: 'regulacion', nombre: 'Monopolio natural',
    casos: [
      { nombre: 'Monopolio natural: precio al costo marginal, costo medio y tarifa en dos partes', sel: { t: 'n' } },
      { nombre: 'Precios de Ramsey en dos mercados', sel: { t: 'r' } }
    ],
    gen(sel) { return sel.t === 'n' ? natural() : ramsey(); }
  });

  // ============ Weitzman ============
  function weitzman() {
    const a = 100, v = 20, b = pick([1, 2, 3]), c = pick([1, 2, 4, 6].filter(x => x !== b)), s2 = pick([16, 25, 36]), rho = pick([2, 4, 6]);
    const qs = (a - v) / (b + c), ps = a - b * qs;
    const lq = s2 / (2 * (b + c)), lp = b * b * s2 / (2 * c * c * (b + c)), dW = lq - lp, dF = (c - b) * s2 / (2 * c * c);
    const dS = dF - rho / c;
    const enunciado = p(`Un regulador debe limitar una contaminación cuyo beneficio marginal de abatimiento es $B'(q)=${a}-${b}q$ y cuyo costo marginal es $C'(q,\\theta)=${v}+${c}q+\\theta$, donde $q$ es el abatimiento y $\\theta$ es un shock de costos que el regulador no observa al elegir el instrumento, con $E[\\theta]=0$ y $E[\\theta^2]=\\sigma^2=${s2}$. Puede fijar un impuesto (precio $\\bar p$) o una cuota (cantidad $\\bar q$) antes de conocer $\\theta$.`);
    return { titulo: 'Weitzman (1974): precios vs. cantidades', enunciado, partes: [
      Q('Obtenga el abatimiento y el precio óptimos si no hubiera incertidumbre ($\\theta=0$).', [['$q^*$', qs], ['$p^*$', ps]],
        eq(R`B'(q)=C'(q)\ \Rightarrow\ ${a}-${b}q=${v}+${c}q\ \Rightarrow\ q^*=\frac{a-v}{b+c}=${L(qs)},\qquad p^*=B'(q^*)=${L(ps)}`) +
        p('Con certeza, un impuesto $\\bar p=p^*$ y una cuota $\\bar q=q^*$ son equivalentes (y los permisos transables, con precio $p^*$, también).')),
      Q('Con incertidumbre: calcule la pérdida esperada de bienestar (respecto del óptimo ex post) bajo la cuota $\\bar q=q^*$ y bajo el impuesto $\\bar p=p^*$.', [['Pérdida con cuota', lq], ['Pérdida con impuesto', lp]],
        p('Dado $\\theta$, el abatimiento óptimo ex post es $q^{fb}=q^*-\\theta/(b+c)$. La pérdida de elegir $q$ es $\\tfrac12(b+c)(q-q^{fb})^2$.') +
        p('<b>Cuota:</b> $q=q^*$, por lo que $q-q^{fb}=\\theta/(b+c)$. <b>Impuesto:</b> la firma abate hasta $C\'=\\bar p$, es decir $q=q^*-\\theta/c$, y $q-q^{fb}=\\theta b/[c(b+c)]$.') +
        eq(R`E[\text{pérdida}]_q=\frac{\sigma^2}{2(b+c)}=${L(lq, 3)},\qquad E[\text{pérdida}]_p=\frac{b^2\sigma^2}{2c^2(b+c)}=${L(lp, 3)}`)),
      Q('Calcule la ventaja esperada del impuesto sobre la cuota, $\\Delta W_{pq}$, y concluya qué instrumento conviene.', [['$\\Delta W_{pq}$', dW]],
        eq(R`\Delta W_{pq}=\frac{c-b}{2c^2}\,\sigma^2=\frac{${c}-${b}}{2\cdot${c * c}}\cdot${s2}=${L(dF, 3)}`) +
        p(c > b
          ? `Como $c=${c}>b=${b}$ (el costo marginal es <b>más empinado</b> que el beneficio marginal), conviene el <b>impuesto</b>: errar en cantidad cuesta poco en beneficio y el impuesto deja que las firmas se ajusten al shock de costos.`
          : `Como $c=${c}<b=${b}$ (el beneficio marginal es <b>más empinado</b>), conviene la <b>cuota</b>: el daño crece rápido con el abatimiento y conviene fijar la cantidad.`) +
        p('La regla es de pendientes: no depende de cuál es la fuente de la incertidumbre, sino de qué curva es más empinada (Weitzman, 1974).')),
      Q(`Los shocks de costos y de beneficios están positivamente correlacionados, $E[\\theta\\eta]=${rho}$ (Stavins, 1995). Recalcule la ventaja del impuesto.`, [['$\\Delta W_{pq}$ con correlación', dS]],
        eq(R`\Delta W_{pq}=\frac{c-b}{2c^2}\sigma^2-\frac1cE[\theta\eta]=${L(dF, 3)}-\frac{${rho}}{${c}}=${L(dS, 3)}`) +
        p(dS > 0 ? 'El impuesto sigue siendo preferible.' : 'La correlación positiva favorece a la <b>cuota</b>: cuando el costo sube el beneficio también sube, y el ajuste del impuesto va en sentido equivocado.'))
    ] };
  }

  // ============ Costo de fondos públicos ============
  function fondos() {
    const C = pick([100, 120]), d = pick([20, 30]), lam = pick([0.2, 0.3, 0.5]);
    const tau = (d + lam * C) / (1 + 2 * lam), F = x => x / C, f = 1 / C;
    const W = t => (d * t - t * t / 2) / C + lam * t * (1 - t / C);
    const eta = tau / (C - tau), lhs = (tau - d / (1 + lam)) / tau, rhs = lam / (1 + lam) / eta;
    const enunciado = p(`Un continuo de firmas de masa unitaria emite una unidad de contaminación cada una. Abatir cuesta $c$, distribuido uniforme en $[0,${C}]$. El daño marginal es constante, $d=${d}$. Una firma abate si $c\\le\\tau$, donde $\\tau$ es un impuesto por unidad. Los fondos públicos tienen un costo social $\\lambda$ por unidad recaudada.`);
    return { titulo: 'Impuesto óptimo con costo de fondos públicos', enunciado, partes: [
      Q('Si $\\lambda=0$, ¿cuál es el impuesto óptimo y qué fracción de firmas abate?', [['$\\tau^*$', d], ['Fracción que abate', d / C]],
        eq(R`W(\tau)=\int_0^\tau(d-c)f(c)\,dc\ \Rightarrow\ W'(\tau)=f(\tau)(d-\tau)=0\ \Rightarrow\ \tau^*=d=${d}`) +
        eq(R`F(\tau^*)=\frac{${d}}{${C}}=${L(d / C, 3)}`) +
        p('Es el resultado de Pigou: el impuesto iguala el daño marginal.')),
      Q(`Con $\\lambda=${lam}$, el bienestar es $W(\\tau)=\\int_0^\\tau(d-c)f\\,dc+\\lambda\\tau[1-F(\\tau)]$. Obtenga la condición de primer orden y el impuesto óptimo.`, [['$\\tau^*$', tau]],
        eq(R`W'(\tau)=(d-\tau)f(\tau)+\lambda\big[1-F(\tau)-\tau f(\tau)\big]=0`) +
        eq(R`\tau^*=\frac{d}{1+\lambda}+\frac{\lambda}{1+\lambda}\cdot\frac{1-F(\tau^*)}{f(\tau^*)}`) +
        p('Con $c$ uniforme en $[0,C]$, $\\frac{1-F}{f}=C-\\tau$, luego $(1+\\lambda)\\tau=d+\\lambda(C-\\tau)$:') +
        eq(R`\tau^*=\frac{d+\lambda C}{1+2\lambda}=\frac{${d}+${lam}\cdot${C}}{${L(1 + 2 * lam, 1)}}=${L(tau)}`) +
        p(`Compare con Pigou ($\\tau=d=${d}$): el impuesto óptimo es ${tau > d ? 'mayor' : 'menor'}. Los ingresos del impuesto valen más que su costo social, así que conviene subirlo si el daño es bajo relativo a $C$.`)),
      Q('Verifique la forma de Ramsey: calcule la elasticidad $\\eta=f\\tau/(1-F)$ y compruebe $\\frac{\\tau^*-d/(1+\\lambda)}{\\tau^*}=\\frac{\\lambda}{1+\\lambda}\\frac1\\eta$.', [['$\\eta$', eta], ['Lado izquierdo', lhs], ['Lado derecho', rhs]],
        eq(R`\eta=\frac{f(\tau^*)\,\tau^*}{1-F(\tau^*)}=\frac{\tau^*}{C-\tau^*}=${L(eta, 3)}`) +
        eq(R`\frac{\tau^*-d/(1+\lambda)}{\tau^*}=${L(lhs, 3)}=\frac{\lambda}{1+\lambda}\frac1\eta=${L(rhs, 3)}`) +
        p('Es una regla tipo Ramsey: el impuesto se desvía de $d/(1+\\lambda)$ en proporción inversa a la elasticidad de la base gravable.')),
      Q('Compare el bienestar con el impuesto de Pigou y con el impuesto óptimo.', [['$W(d)$', W(d)], ['$W(\\tau^*)$', W(tau)], ['Ganancia', W(tau) - W(d)]],
        eq(R`W(\tau)=\frac{d\tau-\tau^2/2}{C}+\lambda\tau\Big(1-\frac\tau C\Big):\quad W(d)=${L(W(d), 3)},\quad W(\tau^*)=${L(W(tau), 3)}`) +
        p('Cuando financiar al Estado es costoso, ignorar $\\lambda$ y fijar $\\tau=d$ pierde bienestar. Es la base de las políticas que priorizan a las firmas con mayor capacidad de abatimiento y que se autoseleccionan (Ahlvik, 2022, según tus apuntes).'))
    ] };
  }

  // ============ Permisos ============
  function permisos() {
    const c1 = pick([1, 2]), c2 = pick([3, 4, 6]), Qb = pick([60, 90, 120]), e0 = 100;
    const qu = Qb / 2, cu = (c1 * qu * qu + c2 * qu * qu) / 2;
    const pp = Qb / (1 / c1 + 1 / c2), q1 = pp / c1, q2 = pp / c2, ce = (c1 * q1 * q1 + c2 * q2 * q2) / 2;
    const trade = q1 - qu, pay = pp * trade;
    const g1 = (c1 * qu * qu / 2) - (c1 * q1 * q1 / 2) + pay, g2 = (c2 * qu * qu / 2) - (c2 * q2 * q2 / 2) - pay;
    const subastaPago = [pp * (e0 - q1), pp * (e0 - q2)];
    const enunciado = p(`Dos firmas emiten $e_0=${e0}$ cada una. Abatir $q_i$ cuesta $C_i(q_i)=\\tfrac12c_iq_i^2$ (costo marginal $c_iq_i$) con $c_1=${c1}$ y $c_2=${c2}$. El regulador quiere un abatimiento total $\\bar Q=${Qb}$.`);
    return { titulo: 'Estándar uniforme vs. permisos transables', enunciado, partes: [
      Q('Con un estándar uniforme (cada firma abate $\\bar Q/2$), calcule los costos de abatimiento.', [['Abatimiento por firma', qu], ['Costo total', cu]],
        eq(R`q_1=q_2=\frac{\bar Q}{2}=${L(qu)},\qquad C=\frac{(c_1+c_2)}{2}q^2=${L(cu)}`) +
        p('El estándar ignora que los costos marginales difieren: $c_1q_1=' + L(c1 * qu) + ' \\neq c_2q_2=' + L(c2 * qu) + '$.')),
      Q('Obtenga la asignación eficiente (costo mínimo) y el precio sombra del abatimiento.', [['$q_1$', q1], ['$q_2$', q2], ['Precio $p$', pp], ['Costo total', ce]],
        p('Se minimiza $C_1+C_2$ sujeto a $q_1+q_2=\\bar Q$: la condición es igualar costos marginales, $c_1q_1=c_2q_2=p$.') +
        eq(R`q_i=\frac{p}{c_i},\quad \bar Q=p\Big(\frac1{c_1}+\frac1{c_2}\Big)\Rightarrow p=${L(pp)},\quad q_1=${L(q1)},\ q_2=${L(q2)}`) +
        eq(R`C=\frac{p\,\bar Q}{2}=${L(ce)}\quad(\text{estándar: }${L(cu)})`) +
        p(`El ahorro es ${L(cu - ce)} (${L((cu - ce) / cu * 100, 1)} %): la firma de menor costo abate más.`)),
      Q('Con permisos transables repartidos según el estándar (cada firma debe cubrir $e_0-\\bar Q/2$), ¿cuántos permisos se transan, a qué precio y cuánto gana cada firma respecto del estándar?', [['Permisos transados', trade], ['Precio', pp], ['Ganancia firma 1', g1], ['Ganancia firma 2', g2]],
        p('El precio de equilibrio del permiso es el costo marginal de abatimiento común, $p=' + L(pp) + '$. La firma 1 abate más que la cuota y vende los permisos sobrantes a la firma 2:') +
        eq(R`\text{permisos transados}=q_1-\frac{\bar Q}2=${L(trade)},\qquad \text{pago}=p\cdot ${L(trade)}=${L(pay)}`) +
        eq(R`\Delta_1=${L(g1)},\qquad \Delta_2=${L(g2)}`) +
        p('Ambas firmas ganan: el comercio reparte el ahorro de costos. El mercado replica la asignación eficiente sin que el regulador conozca los costos de cada firma.')),
      Q('Compare la asignación inicial por subasta con la gratuita (grandfathering). ¿Cambia el abatimiento? ¿Quién paga?', [['Pago firma 1 (subasta)', subastaPago[0]], ['Pago firma 2 (subasta)', subastaPago[1]]],
        p('<b>El abatimiento no cambia</b> (Montgomery, 1972): con costos de transacción bajos y sin poder de mercado, el equilibrio no depende de la asignación inicial. Lo que cambia es la distribución:') +
        eq(R`\text{subasta: la firma }i\text{ paga }p(e_0-q_i):\quad ${L(subastaPago[0])}\ \text{y}\ ${L(subastaPago[1])}`) +
        p('Con asignación gratuita, esos pagos son rentas para las firmas. Con subasta, ingresos fiscales (que valen más si los fondos públicos son costosos). La subasta equivale a un impuesto $p$ por unidad emitida.'))
    ] };
  }

  // ============ Fuga ============
  function fuga() {
    const A = 300, B = pick([2, 3]), dd = 4, df = pick([3, 6]), e = 1, ef = pick([0.6, 1]), d = pick([20, 40]);
    const Dn = B + dd + df;
    const eqm = t => { const pr = (A + dd * e * t) / Dn; const Sd = dd * (pr - t * e), Sf = df * pr; return { pr, Sd, Sf, Qm: A - B * pr, E: e * Sd + ef * Sf }; };
    const Wf = t => { const m = eqm(t); return (A - B * m.pr) ** 2 / (2 * B) + dd * (m.pr - t * e) ** 2 / 2 + df * m.pr ** 2 / 2 + t * e * m.Sd - d * m.E; };
    const m0 = eqm(0), m1 = eqm(d), dE = m0.E - m1.E, leak = ef * (m1.Sf - m0.Sf) / (e * (m0.Sd - m1.Sd));
    const ell = df / (B + df), tstar = d * (1 - ef / e * ell), m2 = eqm(tstar);
    const enunciado = p(`Un bien se produce en un país con regulación y en el exterior, donde no hay regulación. Demanda $Q=${A}-${B}p$; oferta nacional $S_d=${dd}(p-te)$ (con un precio del carbono $t$ por unidad de emisión, y $e=${e}$ unidades de emisión por unidad de producto); oferta extranjera $S_f=${df}p$, con intensidad de emisiones $e_f=${ef}$. El costo social de una unidad de emisión es $d=${d}$ (indiferente de dónde se emite).`);
    return { titulo: 'Fuga de carbono: el impuesto óptimo es menor que el daño', enunciado, partes: [
      Q('Calcule el equilibrio sin regulación: precio, producción nacional y extranjera, y emisiones totales.', [['$p$', m0.pr], ['$S_d$', m0.Sd], ['$S_f$', m0.Sf], ['Emisiones', m0.E]],
        eq(R`p=\frac{A+d_d\,e\,t}{B+d_d+d_f}\ \Rightarrow\ p_0=\frac{${A}}{${Dn}}=${L(m0.pr)},\quad S_d=${L(m0.Sd)},\quad S_f=${L(m0.Sf)}`) +
        eq(R`E_0=e\,S_d+e_f\,S_f=${L(m0.E)}`)),
      Q(`El país aplica un precio del carbono $t=d=${d}$ (internaliza todo el daño). Calcule el nuevo equilibrio, la reducción de emisiones y la tasa de fuga.`, [['$p$', m1.pr], ['Reducción de emisiones', dE], ['Tasa de fuga', leak]],
        eq(R`p_1=\frac{${A}+${dd}\cdot${e}\cdot${d}}{${Dn}}=${L(m1.pr)},\quad S_d=${L(m1.Sd)},\quad S_f=${L(m1.Sf)}`) +
        eq(R`E_1=${L(m1.E)}\ \Rightarrow\ \Delta E=${L(dE)}`) +
        eq(R`\text{fuga}=\frac{e_f\,\Delta S_f}{e\,|\Delta S_d|}=${L(leak, 3)}`) +
        p('Parte de la reducción nacional se "fuga": la producción extranjera sube porque el precio del bien aumenta y los productores extranjeros no pagan el carbono.')),
      Q('Obtenga el precio del carbono que maximiza el bienestar mundial y compárelo con el daño $d$.', [['$t^*$', tstar], ['$t^*/d$', tstar / d]],
        p('El bienestar es $W(t)=EC+EP_d+EP_f+t\\,e\\,S_d-d\\,E$. Derivando (el efecto del precio sobre excedentes se cancela porque $Q=S_d+S_f$):') +
        eq(R`W'(t)=(te-de)\frac{dS_d}{dt}-d\,e_f\frac{dS_f}{dt}=0\ \Rightarrow\ t^*=d\Big[1-\frac{e_f}{e}\cdot\frac{d_f}{B+d_f}\Big]`) +
        eq(R`t^*=${d}\Big[1-\frac{${ef}}{${e}}\cdot\frac{${df}}{${B + df}}\Big]=${L(tstar)}`) +
        p('Como hay fuga, el impuesto óptimo es <b>menor</b> que el daño: internalizar el costo completo desplaza producción hacia donde se emite más. (Fowlie, Reguant y Ryan, 2016, según tus apuntes: "nunca es óptimo internalizar completamente la externalidad".)')),
      Q('Compare el bienestar con $t=0$, con $t=d$ y con $t=t^*$.', [['$W(0)$', Wf(0)], ['$W(d)$', Wf(d)], ['$W(t^*)$', Wf(tstar)]],
        eq(R`W(0)=${L(Wf(0))},\qquad W(d)=${L(Wf(d))},\qquad W(t^*)=${L(Wf(tstar))}`) +
        p('El óptimo es el mayor de los tres. Las políticas que reducen la fuga (ajustes fronterizos, asignación basada en producción) acercan el óptimo al daño completo.'))
    ] };
  }

  // ============ Smog ============
  function smog() {
    const pr = pick([40, 50, 60]), g = pick([0.5, 1, 2]), cfrac = pick([0.1, 0.25, 0.4]), c = pr * cfrac;
    const th = g / (1 + 2 * g), T1 = pr / (1 + 2 * g), T2 = pr / (2 * (1 + g));
    const pCC = (pr - c) / 2, pNN = pr / 2, pCN = (pr - c) * (1 - th), pNC = pr * th;
    const eqCC = c <= T1, eqNN = c >= T2, eqCN = c >= T1 && c <= T2;
    const lista = [eqCC ? '(C,C)' : '', eqNN ? '(NC,NC)' : ''].filter(Boolean).join(' y ') || 'ninguno';
    const enunciado = p(`Dos estaciones de revisión técnica compiten por una masa unitaria de conductores con tipos $\\theta\\sim U[0,1]$ ($\\theta$ es la probabilidad de que un auto falle una revisión honesta). Ambas cobran el mismo precio $p=${pr}$. Cada estación elige ser corrupta ($C$: aprueba el auto aunque deba fallar) u honesta ($NC$). Trampear cuesta $c=${L(c, 1)}$ por inspección (probabilidad de ser detectada por la sanción). Un conductor que visita la estación $i$ obtiene $u_{\\theta i}=\\theta a_i-\\gamma D_i-p$, con $a_i=1$ si la estación es corrupta, $D_i$ su demanda y $\\gamma=${g}$ la desutilidad de esperar.`);
    return { titulo: 'Barahona, Montero y Skorin: competencia y corrupción en revisiones técnicas', enunciado, partes: [
      Q('Calcule los beneficios por estación cuando ambas son corruptas y cuando ambas son honestas.', [['$\\pi(C,C)$', pCC], ['$\\pi(NC,NC)$', pNN]],
        p('Con perfiles simétricos y precios iguales el reparto es $D_i=1/2$:') +
        eq(R`\pi(C,C)=(p-c)\cdot\tfrac12=${L(pCC)},\qquad \pi(NC,NC)=p\cdot\tfrac12=${L(pNN)}`) +
        p('Conjuntamente, ser honestas rinde más: $p/2>(p-c)/2$.')),
      Q('Si la estación 1 es corrupta y la 2 honesta, calcule el conductor indiferente $\\tilde\\theta$, las demandas y los beneficios.', [['$\\tilde\\theta$', th], ['$\\pi(C,NC)$', pCN], ['$\\pi(NC,C)$', pNC]],
        eq(R`-\gamma\tilde\theta-p=\tilde\theta-\gamma(1-\tilde\theta)-p\ \Rightarrow\ \tilde\theta=\frac{\gamma}{1+2\gamma}=${L(th, 3)}`) +
        eq(R`D_C=1-\tilde\theta=${L(1 - th, 3)},\quad D_{NC}=\tilde\theta=${L(th, 3)}`) +
        eq(R`\pi(C,NC)=(p-c)D_C=${L(pCN)},\qquad \pi(NC,C)=p\,D_{NC}=${L(pNC)}`) +
        p('Los autos con mayor probabilidad de fallar prefieren la estación corrupta; la congestión (γ) reparte al resto hacia la honesta.')),
      Q('Obtenga las condiciones para que $(C,C)$, $(NC,NC)$ y $(C,NC)$ sean equilibrios y clasifique con los datos.', [['Umbral $p/(1+2\\gamma)$', T1], ['Umbral $p/[2(1+\\gamma)]$', T2], ['$c$', c]],
        p('<b>$(C,C)$:</b> la estación no se desvía a $NC$ si $\\pi(C,C)\\ge\\pi(NC,C)$:') +
        eq(R`\frac{p-c}{2}\ge p\tilde\theta\iff c\le\frac{p}{1+2\gamma}=${L(T1)}`) +
        p('<b>$(NC,NC)$:</b> no se desvía a $C$ si $\\pi(NC,NC)\\ge\\pi(C,NC)$:') +
        eq(R`\frac p2\ge(p-c)(1-\tilde\theta)\iff c\ge\frac{p}{2(1+\gamma)}=${L(T2)}`) +
        p('<b>$(C,NC)$</b> exigiría ambas condiciones de desvío a la vez: $c\\ge p/(1+2\\gamma)$ y $c\\le p/[2(1+\\gamma)]$, pero $\\frac{1}{1+2\\gamma}>\\frac{1}{2(1+\\gamma)}$, es decir, es imposible: <b>no hay equilibrio con especialización</b>.') +
        p(`Con $c=${L(c, 1)}$: ${c} ${c <= T1 ? '≤' : '>'} ${L(T1)} y ${c} ${c >= T2 ? '≥' : '<'} ${L(T2)}. Equilibrio(s) en estrategias puras: <b>${lista}</b>${eqCC && eqNN ? ' (hay <i>múltiples equilibrios</i>: problema de coordinación)' : ''}.`)),
      Q('Suponga que se delega la revisión en una sola estación (monopolio de la concesión). ¿Será corrupta? Compare la proporción de autos defectuosos aprobados.', [['$\\pi$ honesta', pr], ['$\\pi$ corrupta', pr - c], ['Defectuosos aprobados con $(C,C)$', 0.5]],
        p('Sin rival, la estación atiende a todos igual y no necesita atraer clientes con "seguros". Corromperse solo agrega el costo $c$:') +
        eq(R`\pi_{NC}=p=${L(pr)}>\pi_C=p-c=${L(pr - c)}\ \Rightarrow\ \text{honesta}`) +
        p('Con competencia en el equilibrio $(C,C)$ se aprueban todos los autos, y la masa de autos que debieron fallar es $E[\\theta]=0{,}5$. Con la concesión monopólica no se aprueba ninguno. <b>La competencia entre estaciones, que parece buena, debilita el cumplimiento</b> (de ahí "A Case for Monopoly Delegation"). Alternativa: elevar $c$ (fiscalización) sobre el umbral $p/(1+2\\gamma)$.'))
    ] };
  }

  // ============ Monopolio natural ============
  function natural() {
    const a = 100, c = 20, b = pick([1, 2]), F = pick([300, 500, 700]);
    const QM = (a - c) / (2 * b), PM = (a + c) / 2, PiM = (PM - c) * QM - F, CSM = 0.5 * b * QM * QM, WM = CSM + PiM;
    const Qc = (a - c) / b, WMC = 0.5 * b * Qc * Qc - F;
    const disc = (a - c) ** 2 - 4 * b * F, QA = (a - c + Math.sqrt(disc)) / (2 * b), PA = a - b * QA, WA = 0.5 * b * QA * QA + 0 ;
    const enunciado = p(`Un monopolio natural abastece un mercado con demanda $P=${a}-${b === 1 ? '' : b}Q$ y costo total $C(Q)=${F}+${c}Q$ (costo fijo $F=${F}$ y costo marginal $c=${c}$). El regulador evalúa distintas políticas.`);
    return { titulo: 'Regulación de un monopolio natural', enunciado, partes: [
      Q('Sin regulación: calcule cantidad, precio, beneficio y excedente total.', [['$Q^M$', QM], ['$P^M$', PM], ['$\\Pi^M$', PiM], ['$W^M$', WM]],
        eq(R`Q^M=\frac{a-c}{2b}=${L(QM)},\quad P^M=\frac{a+c}{2}=${L(PM)},\quad \Pi^M=(P^M-c)Q^M-F=${L(PiM)}`) +
        eq(R`W^M=EC+\Pi=${L(CSM)}+${L(PiM)}=${L(WM)}`)),
      Q('Precio igual al costo marginal ($P=c$). ¿Cuánto es la pérdida de la firma y el bienestar? ¿Puede sostenerse sin subsidio?', [['$Q$', Qc], ['Pérdida de la firma', -F], ['$W$ (con transferencia neta)', WMC]],
        eq(R`Q=\frac{a-c}{b}=${L(Qc)},\qquad \Pi=(P-c)Q-F=-F=${L(-F)}`) +
        eq(R`W=\tfrac12bQ^2-F=${L(WMC)}`) +
        p(`Es eficiente en el margen, pero la firma pierde el costo fijo: necesita un <b>subsidio</b> de ${L(F)}. Si financiarlo cuesta ($\\lambda>0$ en impuestos distorsionantes), la ganancia se reduce.`)),
      Q('Precio igual al costo medio (beneficio cero, sin subsidio). Calcule cantidad, precio y bienestar.', [['$Q^{AC}$', QA], ['$P^{AC}$', PA], ['$W$', WA]],
        p('Se resuelve $a-bQ=F/Q+c$, es decir $bQ^2-(a-c)Q+F=0$, y se toma la raíz mayor (cuando el costo medio es decreciente):') +
        eq(R`Q^{AC}=\frac{(a-c)+\sqrt{(a-c)^2-4bF}}{2b}=${L(QA)},\qquad P^{AC}=a-bQ^{AC}=${L(PA)}`) +
        eq(R`W=EC+\Pi=\tfrac12b\,(Q^{AC})^2+0=${L(WA)}`) +
        p(`Es la solución de segundo mejor sin subsidios: el precio sobre el costo marginal genera un peso muerto, pero el bienestar es mayor que el del monopolio sin regular (${f2(WA)} vs ${f2(WM)}).`)),
      Q('Una tarifa en dos partes: precio $c$ por unidad más cargo fijo $F$. ¿Es factible y cómo queda el bienestar?', [['Cargo fijo', F], ['$W$', WMC]],
        p(`El consumidor consume $Q=(a-c)/b=${L(Qc)}$ y obtiene un excedente de $\\tfrac12bQ^2=${L(0.5 * b * Qc * Qc)}$, mayor que el cargo fijo $F=${F}$, así que acepta:`) +
        eq(R`\Pi=(c-c)Q+F-F=0,\qquad W=\tfrac12bQ^2-F=${L(WMC)}`) +
        p('La tarifa en dos partes logra el óptimo (precio al costo marginal) y financia el costo fijo sin subsidio; es la solución típica si todos los consumidores son iguales. Con consumidores heterogéneos el cargo fijo expulsa a los de menor valoración, y se usan precios de Ramsey o tarifas no lineales.'))
    ] };
  }

  // ============ Ramsey ============
  function ramsey() {
    const c = pick([10, 20]), e1 = pick([1.5, 2]), e2 = pick([3, 4]), A1 = pick([1000, 2000]), A2 = pick([1000, 3000]), lam = pick([0.2, 0.3]);
    const pf = (e) => c / (1 - lam / e), p1 = pf(e1), p2 = pf(e2);
    const q1 = A1 * Math.pow(p1, -e1), q2 = A2 * Math.pow(p2, -e2), pi1 = (p1 - c) * q1, pi2 = (p2 - c) * q2;
    const enunciado = p(`Una empresa regulada con costo marginal $c=${c}$ vende a dos mercados con demandas de elasticidad constante: $q_1=${A1}p_1^{-${e1}}$ y $q_2=${A2}p_2^{-${e2}}$. Debe cubrir un costo fijo con los márgenes, y el regulador aplica la regla de Ramsey–Boiteux con multiplicador $\\lambda=${lam}$: $\\frac{p_i-c}{p_i}=\\frac{\\lambda}{\\varepsilon_i}$.`);
    return { titulo: 'Precios de Ramsey–Boiteux', enunciado, partes: [
      Q('Calcule los precios de Ramsey y los márgenes en cada mercado.', [['$p_1$', p1], ['$p_2$', p2], ['Margen mercado 1', (p1 - c) / p1], ['Margen mercado 2', (p2 - c) / p2]],
        eq(R`p_i=\frac{c}{1-\lambda/\varepsilon_i}:\quad p_1=\frac{${c}}{1-${lam}/${e1}}=${L(p1)},\quad p_2=\frac{${c}}{1-${lam}/${e2}}=${L(p2)}`) +
        p('El margen es inversamente proporcional a la elasticidad: se recarga más en el mercado con demanda menos elástica, porque ahí la distorsión de eficiencia por unidad de ingreso recaudado es menor.')),
      Q('Calcule las cantidades y la contribución de cada mercado a cubrir el costo fijo.', [['$q_1$', q1], ['$q_2$', q2], ['Contribución total', pi1 + pi2]],
        eq(R`q_i=A_ip_i^{-\varepsilon_i}:\quad q_1=${L(q1)},\quad q_2=${L(q2)}`) +
        eq(R`\sum_i(p_i-c)q_i=${L(pi1)}+${L(pi2)}=${L(pi1 + pi2)}`) +
        p('El valor de $\\lambda$ se elige para que la contribución total iguale el costo fijo; con un costo fijo mayor se necesita $\\lambda$ mayor.')),
      Q('¿Cuál es la lógica de bienestar de Ramsey y qué ocurre con una regla "justa" de igual margen en ambos mercados?', [],
        p('Ramsey–Boiteux minimiza la pérdida de bienestar sujeto a la restricción presupuestaria: se recarga más donde la demanda es más inelástica. Un recargo uniforme es más "simple" pero distorsiona más el mercado elástico y genera más peso muerto para la misma recaudación. El costo es distributivo: el mercado inelástico (con frecuencia, usuarios cautivos) paga más; por eso, en la práctica, la regulación mezcla Ramsey con restricciones de equidad.'))
    ] };
  }
})();
