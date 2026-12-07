// Ejercicios: monopsonio, firma dominante con franja y estrategias contra rivales (depredación, precio límite, elevar costos).
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f1 = x => D.fmt(x, 1), f2 = x => D.fmt(x, 2), f3 = x => D.fmt(x, 3), pc = x => D.fmt(x * 100, 1) + '\\%';
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  // ================= MONOPSONIO =================
  D.addFamilia({
    id: 'monopsonio', nombre: 'Monopsonio',
    casos: [{ nombre: 'Monopsonio laboral: salario, empleo, pérdida de eficiencia y salario mínimo', sel: {} }],
    gen() {
      const A = pick([80, 100, 120]), c = pick([1, 2]), al = pick([10, 20]), be = pick([1, 2]);
      const Lc = (A - al) / (c + be), wc = al + be * Lc, Lm = (A - al) / (c + 2 * be), wm = al + be * Lm;
      const vpm = A - c * Lm, mk = (vpm - wm) / wm, eps = wm / (be * Lm), dwl = 0.5 * be * Lm * (Lc - Lm);
      const wbar = Math.round((wm + wc) / 2), Lw = (wbar - al) / be;
      const wbar2 = Math.ceil(wc + 10), Lw2 = Math.max((A - wbar2) / c, 0);
      const enunciado = p(`Una firma es la única empleadora de una localidad. El valor del producto marginal del trabajo es $VPM(L)=${A}-${c}L$ (la demanda de trabajo en competencia) y la oferta de trabajo es $w(L)=${al}+${be}L$, con $L$ en miles de horas y $w$ en $/hora.`);
      return { titulo: 'Monopsonio en el mercado laboral', enunciado, partes: [
        Q('Calcule el empleo y el salario si el mercado laboral fuera competitivo.', [['$L_c$', Lc], ['$w_c$', wc]],
          eq(R`VPM=w:\quad ${A}-${c}L=${al}+${be}L\ \Rightarrow\ L_c=${L(Lc, 2)},\qquad w_c=${L(wc, 2)}`)),
        Q('Calcule el empleo y el salario del monopsonista. ¿Cuánto es el gasto marginal en el óptimo?', [['$L_m$', Lm], ['$w_m$', wm], ['$ME$', al + 2 * be * Lm]],
          p('El gasto total es $wL=(' + al + '+' + be + 'L)L$ y el gasto marginal, $ME=' + al + '+' + (2 * be) + 'L$, supera al salario porque al contratar a uno más hay que subir el salario a todos.') +
          eq(R`VPM=ME:\quad ${A}-${c}L=${al}+${2 * be}L\ \Rightarrow\ L_m=${L(Lm, 2)}`) +
          eq(R`w_m=${al}+${be}L_m=${L(wm, 2)}\qquad(ME=${L(al + 2 * be * Lm, 2)}=VPM)`) +
          p('El monopsonista contrata menos que en competencia y paga menos: $L_m<L_c$ y $w_m<w_c$.')),
        Q('Calcule el mark-down $(VPM-w)/w$, verifique que es $1/\\varepsilon_S$ y calcule la pérdida de eficiencia.', [['Mark-down', mk], ['$1/\\varepsilon_S$', 1 / eps], ['Pérdida de eficiencia', dwl]],
          eq(R`\frac{VPM-w}{w}=\frac{${L(vpm, 2)}-${L(wm, 2)}}{${L(wm, 2)}}=${L(mk, 3)},\qquad \varepsilon_S=\frac{w}{\beta L}=${L(eps, 3)}\ \Rightarrow\ \frac1{\varepsilon_S}=${L(1 / eps, 3)}`) +
          eq(R`DWL=\tfrac12\beta L_m(L_c-L_m)=\tfrac12\cdot${be}\cdot${L(Lm, 2)}\cdot${L(Lc - Lm, 2)}=${L(dwl, 2)}`) +
          p('El mark-down es la inversa de la elasticidad de la oferta: cuanto más inelástica la oferta de trabajo, mayor el recorte del salario. Los trabajadores pierden renta; parte pasa a la firma y otra parte es pérdida irrecuperable.')),
        Q(`Se impone un salario mínimo de $\\bar w=${wbar}$. ¿Qué pasa con el empleo? ¿Y con $\\bar w=${wbar2}$?`, [['Empleo con $\\bar w$ intermedio', Lw], ['Empleo con $\\bar w$ alto', Lw2]],
          p(`Con $\\bar w=${wbar}$ (entre $w_m=${L(wm, 2)}$ y $w_c=${L(wc, 2)}$), el gasto marginal es el propio $\\bar w$ hasta que la oferta lo alcanza, y la firma contrata hasta $L=(\\bar w-\\alpha)/\\beta$:`) +
          eq(R`L(\bar w)=\frac{${wbar}-${al}}{${be}}=${L(Lw, 2)}>L_m=${L(Lm, 2)}`) +
          p(`<b>El empleo sube.</b> Con $\\bar w=${wbar2}>w_c$ el empleo lo determina la demanda: $L=(${A}-${wbar2})/${c}=${L(Lw2, 2)}$, menor que $L_c=${L(Lc, 2)}$ y ${Lw2 > Lm ? 'todavía mayor' : 'ya menor'} que $L_m=${L(Lm, 2)}$: ${Lw2 > Lm ? 'un mínimo algo sobre el competitivo aún deja más empleo que el monopsonio, pero menos que la competencia' : 'un mínimo muy alto destruye empleo incluso respecto del monopsonio'}. Un mínimo bajo $w_m$ no tiene efecto. <b>Limitación:</b> el resultado exige que el empleador tenga poder de monopsonio; en un mercado competitivo cualquier mínimo sobre $w_c$ reduce el empleo.`))
      ] };
    }
  });

  // ================= FIRMA DOMINANTE =================
  const dom = (a, b, s, c, t = 0, d = 0) => {
    const k = b + s, cd = c + d, pr = (a + s * t + k * cd) / (2 * k), qd = (a + s * t - k * cd) / 2, qf = s * (pr - t), Q = a - b * pr;
    return { k, cd, p: pr, qd, qf, Q, sh: qd / Q, pi: k * (pr - cd) * (pr - cd) };
  };
  D.addFamilia({
    id: 'dominante', nombre: 'Firma dominante',
    casos: [
      { nombre: 'Equilibrio con una franja competitiva', sel: { t: 'eq' } },
      { nombre: 'Poder de mercado: cuota, elasticidades y Lerner', sel: { t: 'ler' } }
    ],
    gen(sel) { return sel.t === 'eq' ? eqf() : ler(); }
  });
  function par() {
    const a = pick([100, 120, 150]), b = pick([1, 2]), s = pick([1, 2, 3]), c = pick([5, 10, 15]);
    return { a, b, s, c };
  }
  function eqf() {
    const { a, b, s, c } = par(), r = dom(a, b, s, c), pm = (a + b * c) / (2 * b), qm = (a - b * pm);
    const enunciado = p(`Una firma dominante con costo marginal constante $c=${c}$ enfrenta una demanda de mercado $D(p)=${a}-${b}p$. Una franja de pequeñas firmas toma el precio y ofrece $S(p)=${s}p$.`);
    return { titulo: 'Firma dominante con franja competitiva', enunciado, partes: [
      Q('Obtenga la demanda residual de la dominante.', [['Intercepto', a], ['Pendiente', r.k]],
        eq(R`R(p)=D(p)-S(p)=${a}-${b}p-${s}p=${a}-${r.k}p\ \Rightarrow\ p=\frac{${a}-q}{${r.k}}`) +
        p('Es la demanda que le queda a la dominante después de que la franja vende lo que quiere a cada precio.')),
      Q('Calcule el precio, la cantidad de la dominante, la de la franja y la cuota de la dominante.', [['$p^*$', r.p], ['$q_d$', r.qd], ['$q_f$', r.qf], ['Cuota dominante (%)', r.sh * 100]],
        eq(R`\max_p\ (p-${c})(${a}-${r.k}p)\ \Rightarrow\ p^*=\frac{a+(b+s)c}{2(b+s)}=\frac{${a}+${r.k}\cdot${c}}{${2 * r.k}}=${L(r.p, 2)}`) +
        eq(R`q_d=R(p^*)=${L(r.qd, 2)},\quad q_f=s\,p^*=${L(r.qf, 2)},\quad Q=D(p^*)=${L(r.Q, 2)}`) +
        eq(R`s_d=\frac{q_d}{Q}=${pc(r.sh)}`)),
      Q('Compare con el monopolio puro (sin franja) y con la competencia. ¿Qué enseña?', [['$p$ monopolio', pm], ['$p$ competencia', c]],
        eq(R`p^M=\frac{a+bc}{2b}=${L(pm, 2)}\qquad p^{comp}=c=${c}\qquad p^*=${L(r.p, 2)}`) +
        p(`La franja mantiene el precio (${L(r.p, 2)}) entre el competitivo (${c}) y el de monopolio (${L(pm, 2)}). Con $s\\to\\infty$ el precio tiende a $c$; con $s=0$ es el monopolio. <b>Tener cuota alta no equivale a tener poder:</b> la respuesta de la franja lo limita.`)),
      Q('¿Qué ocurre si la franja es más sensible al precio ($s$ el doble)?', [['$p^*$ nuevo', dom(a, b, 2 * s, c).p], ['Cuota nueva (%)', dom(a, b, 2 * s, c).sh * 100]],
        p(`Con $s'=${2 * s}$, $b+s'=${b + 2 * s}$:`) +
        eq(R`p^*=\frac{${a}+${b + 2 * s}\cdot${c}}{${2 * (b + 2 * s)}}=${L(dom(a, b, 2 * s, c).p, 2)},\qquad s_d=${pc(dom(a, b, 2 * s, c).sh)}`) +
        p('El precio baja y la cuota de la dominante cae: una franja más flexible reduce el poder de mercado. Por eso, en un análisis de dominancia importa tanto la facilidad de expansión de los rivales como su cuota actual.'))
    ] };
  }
  function ler() {
    const { a, b, s, c } = par(), r = dom(a, b, s, c);
    const epsD = b * r.p / r.Q, epsS = s * r.p / r.qf, lern = (r.p - c) / r.p, lf = r.sh / (epsD + epsS * (1 - r.sh));
    const enunciado = p(`Mercado con demanda $D(p)=${a}-${b}p$, franja con oferta $S(p)=${s}p$ y una firma dominante con costo marginal $c=${c}$. Se quiere medir su poder de mercado.`);
    return { titulo: 'Poder de mercado de la firma dominante', enunciado, partes: [
      Q('Calcule el equilibrio y la cuota de la dominante.', [['$p^*$', r.p], ['Cuota (%)', r.sh * 100]],
        eq(R`p^*=\frac{a+(b+s)c}{2(b+s)}=${L(r.p, 2)},\quad Q=${L(r.Q, 2)},\quad q_d=${L(r.qd, 2)},\quad s_d=${pc(r.sh)}`)),
      Q('Calcule las elasticidades de la demanda de mercado y de la oferta de la franja en el equilibrio.', [['$\\varepsilon_D$', epsD], ['$\\varepsilon_S$', epsS]],
        eq(R`\varepsilon_D=\frac{b\,p^*}{Q}=${L(epsD, 3)},\qquad \varepsilon_S=\frac{s\,p^*}{q_f}=${L(epsS, 3)}\ (\text{lineal por el origen: }=1)`)),
      Q('Calcule el índice de Lerner directamente y con la fórmula $L=s_d/[\\varepsilon_D+\\varepsilon_S(1-s_d)]$.', [['Lerner directo', lern], ['Lerner con fórmula', lf]],
        eq(R`L=\frac{p^*-c}{p^*}=${L(lern, 3)}`) +
        eq(R`L=\frac{s_d}{\varepsilon_D+\varepsilon_S(1-s_d)}=\frac{${L(r.sh, 3)}}{${L(epsD, 3)}+${L(epsS, 3)}\cdot${L(1 - r.sh, 3)}}=${L(lf, 3)}`) +
        p('Coinciden: la fórmula de Landes y Posner descompone el poder de la dominante en su cuota, la elasticidad de la demanda y la elasticidad de oferta de la franja.')),
      Q('Con cuota $s_d$ constante, ¿qué pasa con el poder si la oferta de la franja se vuelve más elástica?', [],
        p('El denominador crece con $\\varepsilon_S$, de modo que $L$ cae. Una cuota alta con una franja que puede expandirse (por ejemplo, importaciones o entrantes potenciales) da poco poder. Al revés, con una cuota moderada pero una franja rígida (capacidad limitada o barreras), el poder puede ser alto. Esto justifica examinar la <b>capacidad de expansión de los rivales</b> y las barreras, no solo las cuotas.'))
    ] };
  }

  // ================= ESTRATEGIA =================
  D.addFamilia({
    id: 'estrategia', nombre: 'Estrategias contra rivales',
    casos: [
      { nombre: 'Depredación: rentabilidad, fusión como alternativa y test de costos', sel: { t: 'dep' } },
      { nombre: 'Precio límite: disuadir o acomodar la entrada', sel: { t: 'lim' } },
      { nombre: 'Elevar los costos de los rivales (Salop–Scheffman)', sel: { t: 'rrc' } }
    ],
    gen(sel) { return { dep, lim, rrc }[sel.t](); }
  });

  function dep() {
    const pM = pick([100, 120]), pD = pick([35, 40]), Lp = pick([20, 30, 40]), k = pick([2, 3, 4]), r = pick([0.1, 0.05]);
    const Tstar = k * Lp / (pM - pD);
    const pvL = Lp * (1 - Math.pow(1 + r, -k)) / r, pvG = (pM - pD) / r * Math.pow(1 + r, -k), net = pvG - pvL;
    const mer = (pM - 2 * pD) / r;
    const precio = pick([8, 12, 16, 22]), avc = 14, atc = 20;
    const cl = precio < avc ? 'por debajo del costo variable medio: se presume predatorio' : precio < atc ? 'entre el costo variable medio y el total: se presume lícito (zona intermedia)' : 'sobre el costo total medio: lícito';
    const enunciado = p(`Una firma incumbente comparte el mercado con un entrante. Cada firma gana $\\pi_D=${pD}$ por período en duopolio y el incumbente ganaría $\\pi_M=${pM}$ por período si fuera monopolista. Para sacar al entrante, el incumbente fija precios bajo el costo: pierde $${Lp}$ por período durante $k=${k}$ períodos; tras la salida recupera $\\pi_M$ para siempre. Tasa de descuento: $r=${L(r * 100, 0)}\\%$ por período.`);
    return { titulo: 'Depredación', enunciado, partes: [
      Q('¿Cuántos períodos necesita recuperar el incumbente para compensar las pérdidas (sin descuento)?', [['$T^*$ (períodos)', Tstar]],
        eq(R`T^*=\frac{kL}{\pi_M-\pi_D}=\frac{${k}\cdot${Lp}}{${pM}-${pD}}=${L(Tstar, 2)}`) +
        p('Si la recuperación dura menos de $T^*$ períodos (por ejemplo, porque nuevos entrantes aparecen), la depredación no se paga.')),
      Q('Calcule el valor presente de las pérdidas, de la recuperación y el resultado neto de depredar.', [['VP pérdidas', pvL], ['VP recuperación', pvG], ['Neto', net]],
        eq(R`VP_{perd}=L\sum_{t=1}^{k}(1+r)^{-t}=${L(pvL, 1)}`) +
        eq(R`VP_{rec}=\frac{\pi_M-\pi_D}{r}\,(1+r)^{-k}=${L(pvG, 1)}`) +
        eq(R`\text{Neto}=${L(pvG, 1)}-${L(pvL, 1)}=${L(net, 1)}`) +
        p(net > 0 ? 'Con estos números la depredación es rentable: la ganancia futura supera el costo.' : 'Con estos números la depredación <b>no</b> es rentable.') +
        p('Es un cálculo que supone que la recuperación es segura y permanente. Si el entrante puede volver cuando suben los precios, la recuperación es menor.')),
      Q('Compare con la alternativa de comprar al entrante (fusión). ¿Qué dice la crítica de McGee?', [['Ganancia de fusión (VP)', mer]],
        eq(R`\text{Ganancia de fusionarse}=\frac{\pi_M-2\pi_D}{r}=\frac{${pM}-${2 * pD}}{${L(r, 2)}}=${L(mer, 1)}`) +
        p(`Pagando al entrante el valor de sus ganancias ($\\pi_D/r$), el incumbente se queda con el monopolio sin sufrir pérdidas durante la guerra: ${L(mer, 1)} frente a ${L(net, 1)} de depredar. <b>McGee:</b> si la fusión es posible, es más barata que la depredación. La depredación es plausible solo si la fusión está prohibida o si hay efectos de reputación sobre futuros entrantes.`)),
      Q(`El incumbente fija un precio de $${precio}$ con costo variable medio $AVC=${avc}$ y costo total medio $ATC=${atc}$. Aplique el test de Areeda–Turner.`, [['Precio', precio]],
        p(`Precio $${precio}$ frente a $AVC=${avc}$ y $ATC=${atc}$: <b>${cl}</b>.`) +
        p('El test es simple, pero (i) no considera si hay recuperación, (ii) el costo marginal es difícil de medir (se usa el costo variable medio) y (iii) un precio bajo costo puede ser una promoción legítima. Por eso, la jurisprudencia agrega la exigencia de poder para recuperar las pérdidas.'))
    ] };
  }

  function lim() {
    const a = pick([100, 120]), c = pick([20, 30]), F = pick([25, 64, 100, 225, 400, 900]), m = a - c, qM = m / 2, qL = m - 2 * Math.sqrt(F);
    const piM = m * m / 4, piS = m * m / 8, blq = qL <= qM, piL = (m - qL) * qL, qE = (m - Math.max(qL, 0)) / 2, piE = qE * qE - F;
    const dec = blq ? 'bloqueada' : (piL > piS ? 'disuade' : 'acomoda');
    const qBR = (m - qE) / 2;
    const enunciado = p(`Un incumbente es monopolista en un mercado con demanda $P=${a}-Q$ y costo marginal $c=${c}$. Un entrante potencial tiene el mismo costo marginal y debe pagar un costo fijo de entrada $F=${F}$. El entrante cree que, si entra, el incumbente mantendrá su producción $q_I$ (postulado de Sylos).`);
    return { titulo: 'Precio límite', enunciado, partes: [
      Q('Calcule la producción de monopolio y la producción límite $q_L$ que disuade al entrante.', [['$q_M$', qM], ['$q_L$', qL]],
        eq(R`q_M=\frac{a-c}{2}=${L(qM, 1)}`) +
        p('Dada $q_I$, el entrante elige $q_E=\\frac{a-c-q_I}{2}$ y gana $\\pi_E=\\frac{(a-c-q_I)^2}{4}-F$. No entra si $\\pi_E\\le0$:') +
        eq(R`q_I\ge q_L=a-c-2\sqrt F=${m}-2\sqrt{${F}}=${L(qL, 1)}`)),
      Q('¿Está bloqueada la entrada? Si no, ¿conviene disuadir o acomodar?', [['$\\pi_L$ (disuadir)', blq ? piM : piL], ['$\\pi_S$ (acomodar)', piS]],
        p(blq ? `Como $q_L=${L(qL, 1)}\\le q_M=${L(qM, 1)}$, el monopolista ya produce lo suficiente para disuadir: la entrada está <b>bloqueada</b> y no distorsiona su producción (beneficio $\\pi_M=${L(piM, 1)}$).` :
          `Como $q_L=${L(qL, 1)}>q_M=${L(qM, 1)}$, disuadir exige sobreproducir.`) +
        (blq ? '' : eq(R`\pi_L=(a-c-q_L)\,q_L=${L(piL, 1)}\qquad \pi_S=\frac{(a-c)^2}{8}=${L(piS, 1)}`) +
          p(piL > piS ? 'Conviene <b>disuadir</b>: $\\pi_L>\\pi_S$.' : 'Conviene <b>acomodar</b> la entrada: $\\pi_L<\\pi_S$ (disuadir cuesta demasiado).')) +
        p(`Decisión: <b>${dec === 'bloqueada' ? 'entrada bloqueada' : dec === 'disuade' ? 'disuade' : 'acomoda'}</b>.`)),
      Q('Si el entrante entrara de todas formas con $q_I=q_L$, ¿es creíble que el incumbente mantenga $q_L$?', [['Mejor respuesta del incumbente', qBR], ['$q_L$', qL]],
        p(blq ? 'Aquí no hace falta disuadir. Supongamos de todas formas que el incumbente produce $q_L$ y el entrante entra con $q_E=\\frac{a-c-q_L}{2}$:' : 'Si el entrante entra con $q_E=\\frac{a-c-q_L}{2}$:') +
        eq(R`q_E=${L(qE, 1)},\qquad \text{mejor respuesta del incumbente}=\frac{a-c-q_E}{2}=${L(qBR, 1)}`) +
        p(`La mejor respuesta del incumbente (${L(qBR, 1)}) es <b>menor</b> que $q_L=${L(Math.max(qL, 0), 1)}$: después de la entrada no le conviene mantener la producción alta. La amenaza no es creíble a menos que se haya comprometido antes (capacidad instalada, costos hundidos). <b>Dixit (1980):</b> la inversión en capacidad convierte el postulado de Sylos en una amenaza creíble.`)),
      Q('¿Qué enseña el modelo para el análisis de competencia?', [],
        '<ul><li>Un precio bajo antes de la entrada no prueba depredación: puede ser el precio de monopolio con costos bajos o una respuesta a la amenaza de entrada.</li><li>Lo que importa es si el incumbente puede <b>comprometerse</b> con una conducta que dañe al entrante después; sin compromiso, la amenaza no es creíble.</li><li>Si el costo fijo de entrada es grande, la entrada está bloqueada por una barrera natural; no hay conducta que sancionar.</li></ul>')
    ] };
  }

  function rrc() {
    const { a, b, s, c } = par();
    const t = pick([4, 6, 8, 10]), d = pick([1, 2, 3, 4]), k = b + s;
    const r0 = dom(a, b, s, c), r1 = dom(a, b, s, c, t, d);
    const cond = s * t > k * d, umbral = k * d / s;
    const csf = pp => Math.pow(a - b * pp, 2) / (2 * b), dcs = csf(r1.p) - csf(r0.p);
    const enunciado = p(`Mercado con demanda $D(p)=${a}-${b}p$, franja competitiva con oferta $S(p)=${s}p$ y una firma dominante con costo marginal $c=${c}$. La dominante puede obtener un contrato exclusivo con un proveedor clave que eleva en $t=${t}$ el costo marginal de la franja (su oferta pasa a $S(p)=${s}(p-${t})$), aunque eleva en $d=${d}$ su propio costo.`);
    return { titulo: 'Elevar los costos de los rivales', enunciado, partes: [
      Q('Calcule el equilibrio y el beneficio de la dominante antes del contrato.', [['$p^*$', r0.p], ['$\\pi_d$', r0.pi]],
        eq(R`p^*=\frac{a+(b+s)c}{2(b+s)}=${L(r0.p, 2)},\quad q_d=${L(r0.qd, 2)},\quad \pi_d=(b+s)(p^*-c)^2=${L(r0.pi, 1)}`)),
      Q('Calcule el equilibrio y el beneficio después del contrato.', [['$p^*$ nuevo', r1.p], ['$\\pi_d$ nuevo', r1.pi]],
        p('La demanda residual pasa a ser $R=a+st-(b+s)p$ y el costo de la dominante es $c+d$:') +
        eq(R`p^*=\frac{a+st+(b+s)(c+d)}{2(b+s)}=${L(r1.p, 2)},\quad q_d=\frac{a+st-(b+s)(c+d)}{2}=${L(r1.qd, 2)}`) +
        eq(R`\pi_d=\frac{[a+st-(b+s)(c+d)]^2}{4(b+s)}=${L(r1.pi, 1)}`)),
      Q('¿Es rentable la estrategia? Compruebe la condición $s\\,t>(b+s)\\,d$.', [['$st$', s * t], ['$(b+s)d$', k * d], ['$\\Delta\\pi$', r1.pi - r0.pi]],
        eq(R`st=${s * t}\ \ ${cond ? '>' : '\\le'}\ \ (b+s)d=${k * d}`) +
        p(cond ? `Sí: ${L(r1.pi, 1)} frente a ${L(r0.pi, 1)}. Elevar el costo de la franja en $t$ ($t>${L(umbral, 2)}$) más que compensa el costo propio.` : `No: el beneficio cae de ${L(r0.pi, 1)} a ${L(r1.pi, 1)}. Se necesitaría $t>${L(umbral, 2)}$ para que fuera rentable.`)),
      Q('¿Cómo cambia el excedente del consumidor? ¿Pasaría una prueba de precio frente a costo?', [['$\\Delta CS$', dcs]],
        eq(R`CS=\frac{(a-bp)^2}{2b}:\ \ ${L(csf(r0.p), 1)}\to ${L(csf(r1.p), 1)},\qquad \Delta CS=${L(dcs, 1)}`) +
        p('El precio sube y el consumidor pierde. Ninguna rebaja de precios está involucrada: <b>no pasa el test de Areeda–Turner porque el daño no ocurre vía precios bajos</b>, sino vía costos de los rivales. Por eso el análisis debe buscar contratos de exclusividad con insumos, regulaciones sesgadas y otras formas de encarecer a los rivales.'))
    ] };
  }
})();
