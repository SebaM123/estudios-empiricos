// Ejercicios de monopolio: costo creciente, elasticidad constante, impuesto y traspaso, precio máximo, multiplanta, aproximación de Harberger y monopolio local de Hotelling.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  D.addFamilia({
    id: 'monopolio2', nombre: 'Monopolio: herramientas',
    casos: [
      { nombre: 'Costo marginal creciente: equilibrio y peso muerto', sel: { t: 'cc' } },
      { nombre: 'Demanda de elasticidad constante: Lerner y precio', sel: { t: 'el' } },
      { nombre: 'Impuesto específico: traspaso, incidencia y bienestar', sel: { t: 'imp' } },
      { nombre: 'Precio máximo regulado', sel: { t: 'pm' } },
      { nombre: 'Monopolista con dos plantas', sel: { t: 'mp' } },
      { nombre: 'Aproximación de Harberger al peso muerto', sel: { t: 'hb' } },
      { nombre: 'Monopolio local de Hotelling y entrada', sel: { t: 'ho' } }
    ],
    gen(sel) { return { cc, el, imp, pm, mp, hb, ho }[sel.t](); }
  });

  function cc() {
    const a = pick([100, 120]), b = pick([1, 2]), c = pick([10, 20]), d = pick([1, 2]);
    const QM = (a - c) / (2 * b + d), PM = a - b * QM, pi = PM * QM - (c * QM + d * QM * QM / 2), CS = b * QM * QM / 2;
    const QC = (a - c) / (b + d), PC = a - b * QC;
    const W = q => (a - c) * q - (b + d) * q * q / 2;
    const dwl = W(QC) - W(QM);
    const k = x => (x === 1 ? '' : x);
    const enunciado = p(`Un monopolista enfrenta la demanda inversa $P=${a}-${k(b)}Q$ y tiene costo total $C(Q)=${c}Q+\\tfrac{${d}}{2}Q^2$ (costo marginal $${c}+${k(d)}Q$).`);
    return { titulo: 'Monopolio con costo marginal creciente', enunciado, partes: [
      Q('Plantee la condición de primer orden y encuentre cantidad y precio de monopolio.', [['$Q^M$', QM], ['$P^M$', PM]],
        eq(R`IMg=a-2bQ=c+dQ\ \Rightarrow\ Q^M=\frac{a-c}{2b+d}=\frac{${a - c}}{${2 * b + d}}=${L(QM, 3)}`) +
        eq(R`P^M=a-bQ^M=${L(PM, 3)}`)),
      Q('Calcule el beneficio, el excedente del consumidor y el margen de Lerner.', [['$\\pi^M$', pi], ['$CS$', CS], ['$L$', (PM - (c + d * QM)) / PM]],
        eq(R`\pi^M=P^MQ^M-C(Q^M)=${L(pi, 2)},\qquad CS=\tfrac12bQ_M^2=${L(CS, 2)}`) +
        eq(R`L=\frac{P^M-CMg(Q^M)}{P^M}=\frac{${L(PM, 2)}-${L(c + d * QM, 2)}}{${L(PM, 2)}}=${L((PM - (c + d * QM)) / PM, 3)}`)),
      Q('Calcule el equilibrio competitivo y el peso muerto del monopolio.', [['$Q^C$', QC], ['$P^C$', PC], ['Peso muerto', dwl]],
        eq(R`P=CMg\ \Rightarrow\ Q^C=\frac{a-c}{b+d}=${L(QC, 3)},\quad P^C=${L(PC, 3)}`) +
        p(`El excedente total es $W(Q)=(a-c)Q-\\tfrac{b+d}2Q^2$: $W(Q^C)=${L(W(QC), 2)}$ y $W(Q^M)=${L(W(QM), 2)}$. El peso muerto es $${L(dwl, 2)}$.`))
    ] };
  }

  function el() {
    const e = pick([2, 3, 4]), c = pick([10, 20]), A = 10000;
    const P = e * c / (e - 1), q = A * Math.pow(P, -e), L0 = 1 / e;
    const enunciado = p(`La demanda de un bien tiene elasticidad constante $\\varepsilon=${e}$: $Q=${A}\\,P^{-${e}}$. Un monopolista tiene costo marginal constante $c=${c}$.`);
    return { titulo: 'Elasticidad constante', enunciado, partes: [
      Q('Aplique la regla de Lerner para obtener el precio y el margen.', [['$P^M$', P], ['$L$', L0]],
        eq(R`\frac{P-c}{P}=\frac1\varepsilon=${L(L0, 3)}\ \Rightarrow\ P=\frac{\varepsilon}{\varepsilon-1}\,c=\frac{${e}}{${e - 1}}\cdot${c}=${L(P, 2)}`)),
      Q('Calcule la cantidad y el beneficio.', [['$Q^M$', q], ['$\\pi^M$', (P - c) * q]],
        eq(R`Q^M=${A}\cdot${L(P, 2)}^{-${e}}=${L(q, 3)},\qquad \pi^M=(P-c)Q^M=${L((P - c) * q, 3)}`)),
      Q('¿Qué pasaría si $\\varepsilon\\le1$? ¿Y cómo cambia el precio si el costo sube a $c+1$?', [['$P$ con $c+1$', e * (c + 1) / (e - 1)], ['Traspaso', e / (e - 1)]],
        p('Si $\\varepsilon\\le1$, $1-\\frac1\\varepsilon\\le0$ y el ingreso marginal es negativo o cero: no puede igualar el costo marginal; el monopolista siempre querría subir más el precio. Opera solo donde $\\varepsilon\\gt1$.') +
        eq(R`P'=\frac{${e}}{${e - 1}}(${c}+1)=${L(e * (c + 1) / (e - 1), 2)}\ \Rightarrow\ \rho=\frac{dP}{dc}=\frac\varepsilon{\varepsilon-1}=${L(e / (e - 1), 2)}`) +
        p('El traspaso es <b>mayor que 1</b>: por cada peso de aumento del costo, el precio sube más de un peso.'))
    ] };
  }

  function imp() {
    const a = pick([100, 120]), b = 1, c = pick([20, 30]), t = pick([10, 20]);
    const P0 = (a + c) / 2, Q0 = (a - c) / 2, P1 = (a + c + t) / 2, Q1 = (a - c - t) / 2;
    const T = t * Q1, pi0 = (P0 - c) * Q0, pi1 = (P1 - c - t) * Q1, cs0 = Q0 * Q0 / 2, cs1 = Q1 * Q1 / 2;
    const W0 = cs0 + pi0, W1 = cs1 + pi1 + T;
    const enunciado = p(`Un monopolista con demanda $P=${a}-Q$ y costo marginal $c=${c}$ enfrenta un impuesto específico de $t=${t}$ por unidad.`);
    return { titulo: 'Impuesto a un monopolista', enunciado, partes: [
      Q('Calcule precio y cantidad antes y después del impuesto, y el traspaso.', [['$P$ antes', P0], ['$P$ después', P1], ['$Q$ después', Q1], ['Traspaso', (P1 - P0) / t]],
        p('El impuesto eleva el costo marginal efectivo a $c+t$:') +
        eq(R`P=\frac{a+c+t}{2}=${L(P1, 2)},\quad Q=\frac{a-c-t}{2}=${L(Q1, 2)}\quad(\text{antes: }P=${L(P0, 2)},\ Q=${L(Q0, 2)})`) +
        p(`El precio sube $${L(P1 - P0, 2)}$ de un impuesto de $${t}$: traspaso de $${L((P1 - P0) / t * 100, 0)}$ %. Con demanda lineal, el monopolista traspasa la mitad.`)),
      Q('¿Quién paga el impuesto? Calcule la recaudación y la parte que absorbe el monopolista.', [['Recaudación', T], ['Paga el consumidor', (P1 - P0) * Q1], ['Absorbe el monopolista', (t - (P1 - P0)) * Q1]],
        eq(R`T=t\,Q=${L(T, 1)},\qquad \text{consumidores}: (P'-P)Q'=${L((P1 - P0) * Q1, 1)},\qquad \text{monopolista}: ${L((t - (P1 - P0)) * Q1, 1)}`)),
      Q('Calcule el excedente total antes y después (incluya la recaudación). ¿Hay peso muerto adicional?', [['$W$ antes', W0], ['$W$ después', W1], ['Pérdida', W0 - W1]],
        eq(R`W_0=CS+\pi=${L(cs0, 1)}+${L(pi0, 1)}=${L(W0, 1)},\qquad W_1=CS+\pi+T=${L(cs1, 1)}+${L(pi1, 1)}+${L(T, 1)}=${L(W1, 1)}`) +
        p(`El excedente total cae $${L(W0 - W1, 1)}$: el impuesto agrava la distorsión del monopolio (ya produce menos que lo eficiente). Con elasticidad constante, el traspaso superaría el 100 %.`))
    ] };
  }

  function pm() {
    const a = 100, c = pick([20, 30]), pb = pick([40, 45, 50]);
    const PM = (a + c) / 2, QM = (a - c) / 2, QC = a - c;
    const Q1 = a - pb, pi = (pb - c) * Q1, cs = Q1 * Q1 / 2, W = cs + pi, W0 = QM * QM / 2 + (PM - c) * QM, Wc = QC * QC / 2;
    const enunciado = p(`Un monopolista con demanda $P=${a}-Q$ y costo marginal $c=${c}$ está sujeto a un precio máximo $\\bar p=${pb}$.`);
    return { titulo: 'Precio máximo', enunciado, partes: [
      Q('Sin regulación, ¿cuánto produce y cobra? ¿Es efectivo el precio máximo?', [['$P^M$', PM], ['$Q^M$', QM]],
        eq(R`P^M=\frac{a+c}2=${L(PM, 1)},\quad Q^M=${L(QM, 1)}`) +
        p(pb < PM ? `Como $\\bar p=${pb}\\lt P^M=${L(PM, 1)}$, el precio máximo es <b>efectivo</b>.` : `Como $\\bar p\\ge P^M$, la regulación no es efectiva: el monopolista cobra $P^M$.`)),
      Q('Con el precio máximo, calcule cantidad, beneficio, excedente del consumidor y total.', [['$Q$', pb < PM ? Q1 : QM], ['$\\pi$', pb < PM ? pi : (PM - c) * QM], ['$CS$', pb < PM ? cs : QM * QM / 2], ['$W$', pb < PM ? W : W0]],
        p(pb < PM ? 'Con $c\\le\\bar p\\lt P^M$, el monopolista vende la cantidad que demanda el mercado al precio máximo:' : 'No cambia nada.') +
        eq(R`Q=a-\bar p=${L(Q1, 1)},\quad \pi=(\bar p-c)Q=${L(pi, 1)},\quad CS=\tfrac12Q^2=${L(cs, 1)},\quad W=${L(W, 1)}`) +
        p(`Frente a $W=${L(W0, 1)}$ sin regulación: el precio máximo <b>sube</b> la cantidad y el bienestar.`)),
      Q('¿Qué precio máximo es óptimo y qué pasa si se fija bajo el costo marginal?', [['$\\bar p$ óptimo', c], ['$W$ en el óptimo', Wc]],
        p(`El máximo se alcanza con $\\bar p=c=${c}$: $Q=${QC}$, $W=${L(Wc, 1)}$ (el nivel competitivo), pero el monopolista no gana renta ($\\pi=0$). Con $\\bar p\\lt c$, cada unidad se vende con pérdida y el monopolista <b>deja de producir</b> (o reduce la calidad): hay escasez. Por eso el regulador debe conocer el costo; con información imperfecta suele fijar un tope algo sobre el costo.`))
    ] };
  }

  function mp() {
    const a = pick([100, 120]), m1 = pick([1, 2]), m2 = pick([2, 3]);
    const lam = a / (1 + 2 * (1 / m1 + 1 / m2)), q1 = lam / m1, q2 = lam / m2, Qt = q1 + q2, P = a - Qt;
    const pi = P * Qt - m1 * q1 * q1 / 2 - m2 * q2 * q2 / 2;
    const enunciado = p(`Un monopolista con demanda $P=${a}-Q$ produce en dos plantas con costos marginales $CMg_1=${m1 === 1 ? '' : m1}q_1$ y $CMg_2=${m2}q_2$.`);
    return { titulo: 'Monopolio multiplanta', enunciado, partes: [
      Q('Plantee la condición de óptimo y encuentre la producción de cada planta.', [['$q_1$', q1], ['$q_2$', q2], ['$IMg$', lam]],
        p('El monopolista iguala el ingreso marginal al costo marginal de cada planta:') +
        eq(R`IMg=a-2Q=CMg_1=CMg_2=\lambda\ \Rightarrow\ q_1=\frac\lambda{${m1}},\ q_2=\frac\lambda{${m2}}`) +
        eq(R`a-2\lambda\Big(\tfrac1{${m1}}+\tfrac1{${m2}}\Big)=\lambda\ \Rightarrow\ \lambda=${L(lam, 3)},\quad q_1=${L(q1, 3)},\ q_2=${L(q2, 3)}`)),
      Q('Calcule el precio, la cantidad total y el beneficio.', [['$Q$', Qt], ['$P$', P], ['$\\pi$', pi]],
        eq(R`Q=${L(Qt, 3)},\quad P=a-Q=${L(P, 3)},\quad \pi=PQ-C_1-C_2=${L(pi, 2)}`)),
      Q('¿Por qué no se reparte la producción por igual entre las plantas?', [],
        p('Porque lo que importa es igualar los <b>costos marginales</b>, no las cantidades: se produce más en la planta con menor costo marginal. Repartir por igual elevaría el costo total de producir la misma cantidad.'))
    ] };
  }

  function hb() {
    const a = pick([100, 120]), b = pick([1, 2]), c = pick([20, 40]);
    const QM = (a - c) / (2 * b), PM = (a + c) / 2, e = PM / (b * QM), Ll = (PM - c) / PM, pq = PM * QM;
    const dwl = (a - c) * (a - c) / (8 * b), apr = 0.5 * e * Ll * Ll * pq;
    const enunciado = p(`Un monopolista tiene demanda $P=${a}-${b === 1 ? '' : b}Q$ y costo marginal $c=${c}$.`);
    return { titulo: 'Aproximación de Harberger', enunciado, partes: [
      Q('Calcule el equilibrio de monopolio, la elasticidad en ese punto y el Lerner.', [['$P^M$', PM], ['$Q^M$', QM], ['$\\varepsilon$', e], ['$L$', Ll]],
        eq(R`Q^M=${L(QM, 2)},\quad P^M=${L(PM, 2)},\quad \varepsilon=\frac{P}{bQ}=${L(e, 3)},\quad L=${L(Ll, 3)}`)),
      Q('Calcule el peso muerto exacto con demanda lineal.', [['Peso muerto', dwl]],
        eq(R`PM=\frac{(a-c)^2}{8b}=${L(dwl, 2)}`)),
      Q('Aplique la aproximación $PM\\approx\\tfrac12\\varepsilon L^2PQ$ y compare.', [['Aproximación', apr]],
        eq(R`\tfrac12\varepsilon L^2\,P^MQ^M=\tfrac12\cdot${L(e, 3)}\cdot${L(Ll * Ll, 3)}\cdot${L(pq, 2)}=${L(apr, 2)}`) +
        p('Con demanda lineal la aproximación coincide con el valor exacto. Con otras formas de demanda (curvadas), es solo una aproximación de primer orden, útil para estimar el peso muerto a partir del margen y la elasticidad, sin necesidad de toda la curva de demanda.'))
    ] };
  }

  function ho() {
    const v = pick([8, 10]), c = 2, t = pick([5, 6]);
    const pm_ = (v + c) / 2, x = (v - c) / (2 * t), pi = (v - c) * (v - c) / (4 * t), pd = c + t, cond = (v - c) < 2 * t;
    const enunciado = p(`Una farmacia es la única en el extremo izquierdo de una ciudad lineal $[0,1]$ con consumidores uniformes. Un consumidor ubicado en $x$ obtiene $u=v-p-tx$ si compra, con $v=${v}$, $t=${t}$ (costo de transporte) y costo marginal $c=${c}$.`);
    return { titulo: 'Monopolio local de Hotelling', enunciado, partes: [
      Q('Encuentre el consumidor marginal, el precio de monopolio y la fracción del mercado atendida.', [['$p^M$', pm_], ['$x^*$', x], ['$\\pi^M$', pi]],
        eq(R`v-p-tx=0\ \Rightarrow\ x=\frac{v-p}{t},\qquad \max_p\ (p-c)\frac{v-p}t\ \Rightarrow\ p^M=\frac{v+c}2=${L(pm_, 2)}`) +
        eq(R`x^*=\frac{v-c}{2t}=${L(x, 3)},\qquad \pi^M=\frac{(v-c)^2}{4t}=${L(pi, 3)}`) +
        p(x < 1 ? `El mercado no está totalmente cubierto: el ${L(x * 100, 0)} % de los consumidores compra.` : 'El mercado queda cubierto.')),
      Q('Si entra un segundo local en el extremo derecho (duopolio con cobertura total), ¿cuál es el precio de equilibrio?', [['$p^D$', pd]],
        eq(R`p_1^D=p_2^D=c+t=${L(pd, 2)}`)),
      Q('Compare. ¿Puede la entrada subir el precio?', [['$p^D-p^M$', pd - pm_]],
        p(cond ? `Como $v-c=${v - c}\\lt2t=${2 * t}$, el precio de monopolio local ($${L(pm_, 2)}$) es <b>menor</b> que el de duopolio ($${L(pd, 2)}$). La entrada <b>sube</b> el precio: el monopolista, con cobertura parcial, ya fijaba un precio bajo para atraer a consumidores lejanos (elásticos); en el duopolio con cobertura total, el entrante se queda con esos y cada local atiende solo a los cercanos, menos sensibles al precio.` : `Aquí $v-c\\ge2t$: el monopolista cubriría todo el mercado y la entrada baja el precio, como en la intuición habitual.`) +
        p('Es el mecanismo de la <i>competencia que sube precios</i> (Chen y Riordan, 2008; ver farmacias populares).'))
    ] };
  }
})();
