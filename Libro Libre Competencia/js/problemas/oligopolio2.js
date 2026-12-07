// Ejercicios de oligopolio: Cournot con n firmas, costos asimétricos, Cournot frente a Bertrand diferenciado, entrada libre, disuasión de Stackelberg y shock de costos.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  D.addFamilia({
    id: 'oligopolio2', nombre: 'Oligopolio: herramientas',
    casos: [
      { nombre: 'Cournot con $n$ firmas: Lerner, HHI y traspaso', sel: { t: 'cn' } },
      { nombre: 'Cournot con costos asimétricos: participaciones y concentración', sel: { t: 'as' } },
      { nombre: 'Productos diferenciados: Cournot frente a Bertrand', sel: { t: 'cb' } },
      { nombre: 'Entrada libre: ¿cuántas firmas y cuántas conviene?', sel: { t: 'el' } },
      { nombre: 'Stackelberg y disuasión de entrada', sel: { t: 'st' } },
      { nombre: 'Shock de costos en una firma: efectos sobre cuotas y precio', sel: { t: 'sh' } }
    ],
    gen(sel) { return { cn, as, cb, el, st, sh }[sel.t](); }
  });

  function cn() {
    const a = pick([100, 120]), c = pick([20, 40]), n = pick([2, 3, 4, 5]), b = 1, A = a - c;
    const q = A / ((n + 1) * b), Qt = n * q, P = a - b * Qt, pi = (P - c) * q, eps = P / (b * Qt), Ll = (P - c) / P;
    const hh = 1 / n, dc = n / (n + 1);
    const enunciado = p(`$n=${n}$ firmas idénticas compiten a la Cournot con demanda $P=${a}-Q$ y costo marginal $c=${c}$.`);
    return { titulo: 'Cournot con $n$ firmas', enunciado, partes: [
      Q('Encuentre la cantidad por firma, la total, el precio y el beneficio por firma.', [['$q^*$', q], ['$Q^*$', Qt], ['$P^*$', P], ['$\\pi^*$', pi]],
        eq(R`q^*=\frac{a-c}{(n+1)b}=${L(q, 2)},\quad Q^*=nq^*=${L(Qt, 2)},\quad P^*=a-Q^*=${L(P, 2)},\quad \pi^*=(P^*-c)q^*=${L(pi, 2)}`)),
      Q('Calcule la elasticidad de la demanda en el equilibrio, el Lerner y verifique $L=HHI/\\varepsilon$.', [['$\\varepsilon$', eps], ['$L$', Ll], ['HHI', hh]],
        eq(R`\varepsilon=\frac{P}{bQ}=${L(eps, 3)},\quad L=\frac{P-c}{P}=${L(Ll, 3)},\quad HHI=\tfrac1n=${L(hh, 3)},\quad \frac{HHI}{\varepsilon}=${L(hh / eps, 3)}`)),
      Q(`Si el costo marginal común sube en 1, ¿cuánto sube el precio? Compare con monopolio y competencia.`, [['Traspaso', dc]],
        eq(R`P^*=c+\frac{a-c}{n+1}\ \Rightarrow\ \frac{dP}{dc}=\frac{n}{n+1}=${L(dc, 3)}`) +
        p('Con monopolio ($n=1$) el traspaso es $\\frac12$; con competencia perfecta ($n\\to\\infty$) es 1. Más firmas, más traspaso.'))
    ] };
  }

  function as() {
    const a = 100, b = 1, c = pick([[20, 30], [20, 40], [30, 30]]), c3 = pick([20, 40]);
    const cs = [c[0], c[1], c3], n = 3, Qt = (n * a - cs.reduce((x, y) => x + y, 0)) / ((n + 1) * b);
    const qs = cs.map(ci => (a - ci) / b - Qt), P = a - b * Qt, ok = qs.every(x => x > 0);
    const sh = qs.map(x => x / Qt), hh = sh.reduce((x, s) => x + s * s, 0), eps = P / (b * Qt);
    const lw = sh.reduce((x, s, i) => x + s * (P - cs[i]) / P, 0), pis = qs.map((x, i) => (P - cs[i]) * x);
    const enunciado = p(`Tres firmas compiten a la Cournot con demanda $P=${a}-Q$ y costos marginales $c=(${cs.join(',\\ ')})$.`);
    return { titulo: 'Cournot con costos asimétricos', enunciado, partes: [
      Q('Encuentre la cantidad total, la de cada firma y el precio.', [['$Q^*$', Qt], ['$q_1$', qs[0]], ['$q_2$', qs[1]], ['$q_3$', qs[2]], ['$P^*$', P]],
        eq(R`Q^*=\frac{na-\sum c_i}{(n+1)b}=${L(Qt, 2)},\quad q_i=\frac{a-c_i}b-Q^*=(${qs.map(x => L(x, 2)).join(',\\ ')}),\quad P^*=${L(P, 2)}`) +
        p(ok ? 'Todas producen cantidades positivas.' : 'Hay una cantidad no positiva: esa firma no produce y se recalcula con las restantes.')),
      Q('Calcule las participaciones, el HHI y verifique que el Lerner ponderado es $HHI/\\varepsilon$.', [['HHI', hh], ['$\\varepsilon$', eps], ['$\\bar L$', lw]],
        eq(R`s=(${sh.map(x => L(x, 3)).join(',\\ ')}),\quad HHI=${L(hh, 3)},\quad \varepsilon=\frac{P}{bQ}=${L(eps, 3)}`) +
        eq(R`\bar L=\sum_is_i\frac{P-c_i}{P}=${L(lw, 3)},\qquad \frac{HHI}{\varepsilon}=${L(hh / eps, 3)}`)),
      Q('Calcule el beneficio de cada firma. ¿Qué firma gana más y por qué?', [['$\\pi_1$', pis[0]], ['$\\pi_2$', pis[1]], ['$\\pi_3$', pis[2]]],
        eq(R`\pi_i=(P-c_i)q_i=(${pis.map(x => L(x, 1)).join(',\\ ')})`) +
        p('La firma de menor costo produce más, tiene mayor participación y mayor margen: gana más. La asimetría de costos concentra el mercado aunque el número de firmas sea el mismo.'))
    ] };
  }

  function cb() {
    const a = 10, c = 2, g = pick([0.3, 0.5, 0.7, 0.9]);
    const pC = (a + (1 + g) * c) / (2 + g), pB = ((1 - g) * a + c) / (2 - g);
    const qC = (a - c) / (2 + g), qB = (a - pB) / (1 + g) * 1; // q con p_i = a - q_i - g q_j y precios iguales: q=(a-p)/(1+g)
    const piC = (pC - c) * qC, piB = (pB - c) * qB;
    const enunciado = p(`Dos firmas con costo marginal $c=${c}$ ofrecen productos sustitutos con demanda inversa $p_i=${a}-q_i-g\\,q_j$ y $g=${L(g, 1)}$. Se comparan competencia en cantidades y en precios.`);
    return { titulo: 'Cournot frente a Bertrand diferenciado', enunciado, partes: [
      Q('Encuentre el equilibrio de Cournot (precio, cantidad y beneficio por firma).', [['$p^C$', pC], ['$q^C$', qC], ['$\\pi^C$', piC]],
        eq(R`a-2q_i-gq_j-c=0\ \Rightarrow\ q^C=\frac{a-c}{2+g}=${L(qC, 3)},\quad p^C=a-(1+g)q^C=${L(pC, 3)},\quad \pi^C=${L(piC, 3)}`)),
      Q('Encuentre el equilibrio de Bertrand (precio, cantidad y beneficio por firma).', [['$p^B$', pB], ['$q^B$', qB], ['$\\pi^B$', piB]],
        p('Invirtiendo la demanda: $q_i=\\dfrac{(1-g)a-p_i+gp_j}{1-g^2}$. La condición de primer orden da $(1-g)a-2p_i+gp_j+c=0$.') +
        eq(R`p^B=\frac{(1-g)a+c}{2-g}=${L(pB, 3)},\quad q^B=\frac{a-p^B}{1+g}=${L(qB, 3)},\quad \pi^B=${L(piB, 3)}`)),
      Q('Compare. ¿Qué modo de competencia es más competitivo?', [['$p^C-p^B$', pC - pB]],
        p(`El precio de Cournot ($${L(pC, 2)}$) es mayor que el de Bertrand ($${L(pB, 2)}$); la cantidad y el excedente del consumidor son mayores en Bertrand y los beneficios menores ($${L(piC, 2)}$ frente a $${L(piB, 2)}$). Con productos sustitutos, <b>Bertrand es más competitivo</b> (Singh y Vives, 1984): las mejores respuestas en precios son complementos estratégicos y la competencia en precios es más agresiva que en cantidades. La diferencia crece con $g$ y desaparece si los productos son independientes ($g=0$).`))
    ] };
  }

  function el() {
    const A = pick([80, 100]), F = pick([100, 200, 400]), b = 1;
    const nlib = A / Math.sqrt(b * F) - 1;
    const W = n => { const Qn = n * A / ((n + 1) * b); return A * Qn - b * Qn * Qn / 2 - n * F; };
    let best = 1, bw = -1e9; for (let n = 1; n <= 30; n++) { if (W(n) > bw) { bw = W(n); best = n; } }
    const nl = Math.floor(nlib + 1e-9);
    const enunciado = p(`Un mercado tiene demanda $P=c+${A}-Q$ (es decir $a-c=${A}$, $b=1$). Cada firma que entra paga un costo fijo $F=${F}$ y luego compite a la Cournot con costo marginal $c$.`);
    return { titulo: 'Entrada libre y número óptimo de firmas', enunciado, partes: [
      Q('¿Cuál es el beneficio de Cournot por firma con $n$ firmas y cuántas firmas entran con entrada libre?', [['$n$ libre (exacto)', nlib], ['$n$ libre (entero)', nl]],
        eq(R`\pi^*(n)=\frac{(a-c)^2}{(n+1)^2b}\ge F\ \Rightarrow\ n^{libre}=\frac{a-c}{\sqrt{bF}}-1=\frac{${A}}{${L(Math.sqrt(F), 2)}}-1=${L(nlib, 2)}`) +
        p(`Entran ${nl} firmas (el beneficio neto de la última es cero o apenas positivo).`)),
      Q('Calcule el excedente total $W(n)$ para algunos valores de $n$ y encuentre el número óptimo.', [['$n$ óptimo', best], ['$W(n^*)$', bw], ['$W(n^{libre})$', W(nl)]],
        eq(R`W(n)=(a-c)Q-\tfrac b2Q^2-nF,\qquad Q=\frac{n(a-c)}{(n+1)b}`) +
        p(`$W(1)=${L(W(1), 0)}$, $W(2)=${L(W(2), 0)}$, $W(3)=${L(W(3), 0)}$, $W(${nl})=${L(W(nl), 0)}$. El máximo está en $n=${best}$.`)),
      Q('Compare el número de entrada libre con el óptimo y explique la diferencia.', [['Entrada libre menos óptimo', nl - best]],
        p(nl > best ? `Con entrada libre entran ${nl} firmas pero el óptimo social es ${best}: <b>entrada excesiva</b> (Mankiw y Whinston). Cada entrante captura ventas de las demás (robo de negocio) y ese beneficio privado no es un beneficio social, además de pagar un costo fijo $F$.` : 'Aquí la entrada libre no excede el óptimo.') +
        p('La implicancia es que reducir las barreras de entrada no siempre mejora el bienestar cuando los costos fijos son relevantes.'))
    ] };
  }

  function st() {
    const a = 100, c = 20, b = 1, F = pick([100, 225, 400]);
    const qL = (a - c) / (2 * b), qF = (a - c) / (4 * b), P = a - qL - qF, piL = (P - c) * qL, piF = (P - c) * qF - F;
    const qlim = (a - c) / b - 2 * Math.sqrt(F / b), qFlim = (a - c - b * qlim) / (2 * b), Pl = a - b * qlim - b * qFlim, piFl = (Pl - c) * qFlim - F;
    const ent = piF > 0, Pd = a - b * qlim, piLd = (Pd - c) * qlim;
    const enunciado = p(`Una líder y una seguidora (entrante potencial) con demanda $P=${a}-Q$ y costo marginal $c=${c}$. La seguidora paga un costo fijo $F=${F}$ si entra.`);
    return { titulo: 'Stackelberg y disuasión', enunciado, partes: [
      Q('Si la líder acomoda la entrada, ¿cuánto produce cada una y qué gana cada una? ¿Entra la seguidora?', [['$q_L$', qL], ['$q_F$', qF], ['$\\pi_L$', piL], ['$\\pi_F$ (neto de $F$)', piF]],
        eq(R`q_L=\frac{a-c}{2b}=${L(qL, 1)},\quad q_F=\frac{a-c}{4b}=${L(qF, 1)},\quad P=${L(P, 1)}`) +
        eq(R`\pi_L=${L(piL, 1)},\qquad \pi_F=(P-c)q_F-F=${L(piF, 1)}`) +
        p(ent ? 'La seguidora gana más que cero: <b>entra</b>.' : 'La seguidora pierde: no entra (disuasión natural).')),
      Q('Calcule la cantidad límite que deja a la seguidora sin beneficio y verifique.', [['$q^{lim}$', qlim], ['$q_F$ si entra', qFlim], ['$\\pi_F$', piFl]],
        eq(R`q^{lim}=\frac{a-c}b-2\sqrt{F/b}=${L(a - c, 0)}-2\sqrt{${F}}=${L(qlim, 1)}`) +
        p(`Si la líder produce $${L(qlim, 1)}$, la seguidora que entrara produciría $${L(qFlim, 1)}$, con precio $${L(Pl, 1)}$ y beneficio neto $${L(piFl, 2)}$: indiferente. Con una cantidad apenas mayor no entra.`)),
      Q('¿Le conviene a la líder disuadir o acomodar?', [['Beneficio disuadiendo', piLd], ['Beneficio acomodando', piL]],
        eq(R`\pi_L^{disuadir}=(P-c)q^{lim}=(${L(Pd, 1)}-${c})\cdot${L(qlim, 1)}=${L(piLd, 1)}`) +
        p(piLd > piL ? `Disuadir da $${L(piLd, 1)}$ frente a $${L(piL, 1)}$ al acomodar: <b>conviene disuadir</b>, produciendo más que en Stackelberg.` : `Acomodar da $${L(piL, 1)}$, más que los $${L(piLd, 1)}$ de disuadir: conviene acomodar la entrada.`) +
        p('El costo fijo $F$ determina cuán costoso es disuadir: cuanto mayor $F$, menor la cantidad límite y más barato disuadir.'))
    ] };
  }

  function sh() {
    const a = 100, b = 1, c1 = 30, c2 = 30, d = pick([5, 10]);
    const f = (cs) => { const n = cs.length, Qt = (n * a - cs.reduce((x, y) => x + y, 0)) / ((n + 1) * b); return { Qt, P: a - b * Qt, q: cs.map(ci => (a - ci) / b - Qt) }; };
    const e0 = f([c1, c2]), e1 = f([c1 - d, c2]);
    const enunciado = p(`Dos firmas compiten a la Cournot con demanda $P=${a}-Q$ y costos marginales iguales $c_1=c_2=${c1}$. La firma 1 reduce su costo a $${c1 - d}$ (innovación).`);
    return { titulo: 'Shock de costos asimétrico', enunciado, partes: [
      Q('Calcule el equilibrio antes y después.', [['$P$ antes', e0.P], ['$P$ después', e1.P], ['$q_1$ después', e1.q[0]], ['$q_2$ después', e1.q[1]]],
        eq(R`\text{antes}:\ q_i=${L(e0.q[0], 2)},\ P=${L(e0.P, 2)};\qquad \text{después}:\ q_1=${L(e1.q[0], 2)},\ q_2=${L(e1.q[1], 2)},\ P=${L(e1.P, 2)}`) +
        p('La firma 1 produce más y la 2 menos (sustitutos estratégicos): la rival reduce su producción cuando la otra es más agresiva.')),
      Q('¿Cómo cambian las participaciones, el HHI y el precio?', [['$s_1$', e1.q[0] / e1.Qt], ['HHI después', Math.pow(e1.q[0] / e1.Qt, 2) + Math.pow(e1.q[1] / e1.Qt, 2)]],
        eq(R`s_1=${L(e1.q[0] / e1.Qt, 3)},\quad s_2=${L(e1.q[1] / e1.Qt, 3)},\quad HHI=${L(Math.pow(e1.q[0] / e1.Qt, 2) + Math.pow(e1.q[1] / e1.Qt, 2), 3)}\ (\text{antes: }0{,}5)`) +
        p(`El precio baja de $${L(e0.P, 2)}$ a $${L(e1.P, 2)}$: la innovación beneficia al consumidor aunque <b>la concentración sube</b>. Es un ejemplo de que el HHI solo no basta: la mayor concentración proviene de una firma más eficiente.`)),
      Q('Compare la caída del precio con el ahorro de costo. ¿Cuánto del ahorro llega al consumidor?', [['Traspaso', (e0.P - e1.P) / d]],
        eq(R`\frac{\Delta P}{\Delta c_1}=\frac{${L(e0.P - e1.P, 2)}}{${d}}=${L((e0.P - e1.P) / d, 3)}`) +
        p('En Cournot con dos firmas, una baja de costo de una sola firma se traspasa solo en parte al precio de mercado ($\\frac13$ del ahorro): el resto aumenta el margen y la cuota de la firma eficiente.'))
    ] };
  }
})();
