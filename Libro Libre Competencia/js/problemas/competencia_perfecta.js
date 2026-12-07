(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;

  DASH.addFamilia({
    id: 'cperfecta', nombre: 'Competencia perfecta',
    casos: [
      { nombre: 'Corto plazo: n firmas con costo cuadrático', sel: { t: 'cp' } },
      { nombre: 'Largo plazo: entrada libre y choque de demanda', sel: { t: 'lp' } },
      { nombre: 'Impuesto específico: incidencia y peso muerto', sel: { t: 'imp' } },
      { nombre: 'Precio máximo (control de precios)', sel: { t: 'pmax' } }
    ],
    gen(sel) { return { cp, lp, imp, pmax }[sel.t](); }
  });

  const bk = x => (x === 1 ? '' : x);

  // ---------- Corto plazo ----------
  function cp() {
    const A = pick([200, 300, 400]), B = pick([1, 2]), k = pick([1, 2]), n = pick([10, 20]);
    const F = pick([20, 50, 100]);
    const pr = A / (B + n / k), Q = A - B * pr, q = Q / n, pi = k * q * q / 2 - F;
    const CS = Q * Q / (2 * B), PS = n * k * q * q / 2, W = CS + PS;
    const cm = k === 1 ? '\\tfrac12q^2' : 'q^2';
    const enunciado = D.par(`En una industria hay $n=${n}$ firmas idénticas y tomadoras de precio. Cada una tiene costo total $C(q)=${F}+${cm}$, es decir, costo marginal $CMg=${k === 1 ? '' : k}q$ y costo fijo $F=${F}$ (irrecuperable en el corto plazo). La demanda de mercado es $Q=${A}-${bk(B)}p$.`);
    const pa = {
      enun: 'Derive la oferta de una firma y la oferta de mercado. Reporte las pendientes $dq/dp$ y $dQ/dp$.',
      resp: [['$dq/dp$ individual', 1 / k], ['$dQ/dp$ de mercado', n / k]],
      sol:
        p('La firma toma el precio $p$ como dado y maximiza beneficios:') +
        eq(R`\max_q\ \pi=pq-C(q)=pq-F-\frac k2q^2`) +
        eq(R`\frac{d\pi}{dq}=p-kq=0\ \Rightarrow\ p=CMg(q)\ \Rightarrow\ q^s(p)=\frac pk=${L(1 / k)}\,p`) +
        p('La condición de segundo orden es $-k<0$. Además, la firma produce solo si $p\\ge CVMe$ mínimo; como $CVMe=kq/2$ parte en cero, la curva de oferta es toda la curva de $CMg$.') +
        eq(R`Q^S(p)=n\,q^s(p)=\frac{n}{k}p=${L(n / k)}\,p`)
    };
    const pb = {
      enun: 'Encuentre el equilibrio de corto plazo: precio, cantidad de mercado y cantidad por firma.',
      resp: [['$p^*$', pr], ['$Q^*$', Q], ['$q^*$ por firma', q]],
      sol:
        p('El precio vacía el mercado, $Q^D(p)=Q^S(p)$:') +
        eq(R`${A}-${B}p=\frac{${n}}{${k}}p\ \Rightarrow\ p^*=\frac{${A}}{${B}+${L(n / k)}}=${L(pr)}`) +
        eq(R`Q^*=${A}-${B}p^*=${L(Q)},\qquad q^*=\frac{Q^*}{n}=${L(q)}`)
    };
    const pc = {
      enun: '¿Cuánto es el beneficio de cada firma? ¿Qué se espera en el largo plazo: entrada o salida de firmas?',
      resp: [['$\\pi$ por firma', pi]],
      sol:
        eq(R`\pi=p^*q^*-C(q^*)=\frac k2(q^*)^2-F=${L(k * q * q / 2)}-${F}=${L(pi)}`) +
        p(pi > 0
          ? 'Hay beneficios económicos positivos: se espera **entrada** de firmas, que desplaza la oferta a la derecha y baja el precio hasta que $\\pi=0$.'
          : 'Hay pérdidas: en el corto plazo la firma sigue produciendo mientras $p$ cubra el costo variable, pero en el largo plazo se espera **salida** de firmas hasta que $\\pi=0$.').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
    };
    const pd = {
      enun: 'Calcule el excedente del consumidor, el excedente del productor y el excedente total.',
      resp: [['$EC$', CS], ['$EP$', PS], ['$W$', W]],
      sol:
        eq(R`EC=\frac{(A-Bp^*)^2}{2B}=\frac{(Q^*)^2}{2B}=${L(CS)}`) +
        eq(R`EP=\sum_i\Big(p^*q^*-CV(q^*)\Big)=n\cdot\frac k2(q^*)^2=${L(PS)}\qquad(=n\pi+nF)`) +
        eq(R`W=EC+EP=${L(W)}`) +
        p('El equilibrio competitivo maximiza el excedente total: es el primer teorema del bienestar. Toda desviación de $Q^*$ genera peso muerto.')
    };
    return { titulo: 'Competencia perfecta en el corto plazo', enunciado, partes: [pa, pb, pc, pd] };
  }

  // ---------- Largo plazo ----------
  function lp() {
    const k = pick([1, 2]), q0 = pick([5, 10]), N = pick([10, 20, 25]), B = pick([1, 2]);
    const F = k * q0 * q0 / 2, pL = k * q0, A = N * q0 + B * pL;
    const dA = pick([60, 100]), A2 = A + dA;
    const pS = A2 / (B + N / k), QS = A2 - B * pS, qS = QS / N, piS = k * qS * qS / 2 - F;
    const Q2 = A2 - B * pL, N2 = Q2 / q0;
    const enunciado = p(`Firmas idénticas, tomadoras de precio, con costo total $C(q)=${F}+${k === 1 ? '\\tfrac12q^2' : 'q^2'}$ (el costo fijo es evitable en el largo plazo) y entrada libre. La demanda de mercado es $Q=${A}-${bk(B)}p$.`);
    const pa = {
      enun: 'Encuentre la escala eficiente (producción por firma que minimiza el costo medio) y el precio de largo plazo.',
      resp: [['$q^{ME}$', q0], ['$p^{LP}=CMe_{\\min}$', pL]],
      sol:
        eq(R`CMe(q)=\frac Fq+\frac k2q\ \Rightarrow\ \frac{dCMe}{dq}=-\frac F{q^2}+\frac k2=0\ \Rightarrow\ q^{ME}=\sqrt{\frac{2F}{k}}=${L(q0)}`) +
        eq(R`p^{LP}=CMe(q^{ME})=kq^{ME}=CMg(q^{ME})=${L(pL)}`) +
        p('Con entrada libre el precio cae hasta que $\\pi=0$, es decir, hasta el mínimo del costo medio. Allí $p=CMg=CMe$: eficiencia productiva y asignativa a la vez. La oferta de largo plazo es horizontal en $p^{LP}$.')
    };
    const pb = {
      enun: 'Calcule la cantidad de mercado y el número de firmas en el equilibrio de largo plazo.',
      resp: [['$Q^{LP}$', A - B * pL], ['$N^{LP}$', N]],
      sol:
        eq(R`Q^{LP}=${A}-${B}\cdot${L(pL)}=${L(A - B * pL)},\qquad N^{LP}=\frac{Q^{LP}}{q^{ME}}=\frac{${L(A - B * pL)}}{${L(q0)}}=${L(N)}`)
    };
    const pc = {
      enun: `La demanda aumenta a $Q=${A2}-${bk(B)}p$. Con el número de firmas fijo en $N=${N}$ (corto plazo), calcule el nuevo precio, la cantidad por firma y el beneficio de cada una.`,
      resp: [['$p^{CP}$', pS], ['$q^{CP}$', qS], ['$\\pi^{CP}$', piS]],
      sol:
        p('Con $N$ fijo la oferta de mercado es $Q^S=Np/k$:') +
        eq(R`${A2}-${B}p=\frac{${N}}{${k}}p\ \Rightarrow\ p^{CP}=${L(pS)},\qquad Q=${L(QS)},\qquad q^{CP}=${L(qS)}`) +
        eq(R`\pi^{CP}=\frac k2(q^{CP})^2-F=${L(piS)}`) +
        p('El precio sube sobre $p^{LP}$ y las firmas existentes ganan rentas positivas en el corto plazo.')
    };
    const pd = {
      enun: 'Si hay libre entrada, ¿cuál es el nuevo equilibrio de largo plazo? Reporte el precio y el número de firmas.',
      resp: [['$p^{LP\\prime}$', pL], ['$N^{LP\\prime}$', N2]],
      sol:
        p('Las rentas atraen entrada hasta que $\\pi=0$ otra vez, es decir, hasta que el precio vuelve a $p^{LP}$ (oferta de largo plazo horizontal):') +
        eq(R`p^{LP\prime}=${L(pL)},\qquad Q'=${A2}-${B}\cdot${L(pL)}=${L(Q2)},\qquad N'=\frac{Q'}{q^{ME}}=${L(N2)}`) +
        p(`Todo el aumento de demanda se absorbe con entrada de ${L(N2 - N)} firmas nuevas; el precio de largo plazo no cambia (industria de costos constantes).`)
    };
    return { titulo: 'Competencia perfecta en el largo plazo', enunciado, partes: [pa, pb, pc, pd] };
  }

  // ---------- parámetros lineales de mercado ----------
  function mercado() {
    let a, b, c, d, ps;
    do { a = pick([200, 300, 400]); b = pick([1, 2]); c = pick([0, 20, 40]); d = pick([1, 2, 3]); ps = (a - c) / (b + d); } while (!(ps > 25));
    return { a, b, c, d, ps, Qs: c + d * ps };
  }
  const ofe = (c, d) => `Q^S=${c === 0 ? '' : c + '+'}${bk(d)}p`;

  // ---------- Impuesto específico ----------
  function imp() {
    const m = mercado(), { a, b, c, d } = m;
    const t = pick([10, 20]);
    const pc = (a - c + d * t) / (b + d), pp = pc - t, Qt = a - b * pc;
    const CS0 = (a / b - m.ps) * m.Qs / 2, PS0 = (m.ps - (-c / d)) * m.Qs / 2;
    const Tx = t * Qt, dwl = t * (m.Qs - Qt) / 2;
    const incC = d / (b + d);
    const enunciado = p(`El mercado de un bien es perfectamente competitivo, con demanda $Q^D=${a}-${bk(b)}p$ y oferta $${ofe(c, d)}$. El gobierno impone un impuesto específico de $t=${t}$ por unidad, pagado por los productores.`);
    const pa = {
      enun: 'Encuentre el equilibrio sin impuesto y los excedentes del consumidor y del productor.',
      resp: [['$p^*$', m.ps], ['$Q^*$', m.Qs], ['$EC$', CS0], ['$EP$', PS0]],
      sol:
        eq(R`${a}-${b}p=${c}+${d}p\ \Rightarrow\ p^*=\frac{${a - c}}{${b + d}}=${L(m.ps)},\qquad Q^*=${L(m.Qs)}`) +
        p(`La demanda corta el eje de precios en $p=${L(a / b)}$ y la oferta en $p=${L(-c / d)}$:`) +
        eq(R`EC=\frac12(${L(a / b)}-p^*)Q^*=${L(CS0)},\qquad EP=\frac12\big(p^*+${L(c / d)}\big)Q^*=${L(PS0)}`)
    };
    const pb = {
      enun: 'Con el impuesto, encuentre el precio que pagan los consumidores, el precio que reciben los productores y la cantidad transada.',
      resp: [['$p_c$ (consumidor)', pc], ['$p_p=p_c-t$ (productor)', pp], ['$Q_t$', Qt]],
      sol:
        p('El impuesto introduce una cuña entre el precio que paga el consumidor $p_c$ y el que recibe el productor $p_p=p_c-t$. La oferta depende de $p_p$:') +
        eq(R`a-bp_c=c+d(p_c-t)\ \Rightarrow\ p_c=\frac{a-c+dt}{b+d}=\frac{${a - c}+${d}\cdot${t}}{${b + d}}=${L(pc)}`) +
        eq(R`p_p=p_c-t=${L(pp)},\qquad Q_t=a-bp_c=${L(Qt)}`)
    };
    const pc_ = {
      enun: '¿Qué fracción del impuesto recae sobre los consumidores? Calcule la recaudación.',
      resp: [['Incidencia sobre consumidores', incC], ['Recaudación $T$', Tx]],
      sol:
        eq(R`\frac{p_c-p^*}{t}=\frac{d}{b+d}=\frac{${d}}{${b + d}}=${L(incC, 3)},\qquad \frac{p^*-p_p}{t}=\frac{b}{b+d}=${L(1 - incC, 3)}`) +
        p('Quien tiene la curva menos elástica (pendiente más empinada en precio) carga la mayor parte del impuesto. La incidencia no depende de a quién se le cobra legalmente.') +
        eq(R`T=t\,Q_t=${t}\cdot${L(Qt)}=${L(Tx)}`)
    };
    const pd = {
      enun: 'Calcule la pérdida de eficiencia (peso muerto) del impuesto.',
      resp: [['Peso muerto', dwl], ['$\\Delta Q=Q^*-Q_t$', m.Qs - Qt]],
      sol:
        eq(R`PM=\frac12\,t\,(Q^*-Q_t)=\frac12\cdot${t}\cdot${L(m.Qs - Qt)}=${L(dwl)}`) +
        p(`Las unidades entre $Q_t$ y $Q^*$ valían para los consumidores más que su costo, pero ya no se transan. El peso muerto crece con el cuadrado del impuesto y con las elasticidades de oferta y demanda.`)
    };
    return { titulo: 'Impuesto específico en un mercado competitivo', enunciado, partes: [pa, pb, pc_, pd] };
  }

  // ---------- Precio máximo ----------
  function pmax() {
    const m = mercado(), { a, b, c, d } = m;
    const pbar = Math.round(m.ps * 0.8);
    const Qs = c + d * pbar, Qd = a - b * pbar, falta = Qd - Qs;
    const pdem = (a - Qs) / b, dwl = (m.Qs - Qs) * (pdem - pbar) / 2;
    const enunciado = p(`El mercado de un bien es perfectamente competitivo, con demanda $Q^D=${a}-${bk(b)}p$ y oferta $${ofe(c, d)}$. El gobierno fija un precio máximo $\\bar p=${pbar}$ por debajo del precio de mercado.`);
    const pa = {
      enun: 'Encuentre el equilibrio sin control de precios y verifique que el precio máximo es efectivo.',
      resp: [['$p^*$', m.ps], ['$Q^*$', m.Qs]],
      sol:
        eq(R`${a}-${b}p=${c}+${d}p\ \Rightarrow\ p^*=${L(m.ps)},\qquad Q^*=${L(m.Qs)}`) +
        p(`Como $\\bar p=${pbar}<p^*=${L(m.ps)}$, el precio máximo restringe (un precio sobre $p^*$ sería irrelevante).`)
    };
    const pb = {
      enun: 'Con el precio máximo, calcule la cantidad ofrecida, la cantidad demandada y la escasez.',
      resp: [['$Q^S(\\bar p)$', Qs], ['$Q^D(\\bar p)$', Qd], ['Escasez', falta]],
      sol:
        eq(R`Q^S(\bar p)=${c}+${d}\cdot${pbar}=${L(Qs)},\qquad Q^D(\bar p)=${a}-${b}\cdot${pbar}=${L(Qd)}`) +
        eq(R`\text{Exceso de demanda}=Q^D-Q^S=${L(falta)}`) +
        p('La cantidad efectivamente transada es la menor de las dos (el lado corto del mercado): $Q=Q^S(\\bar p)$.')
    };
    const pc = {
      enun: '¿Hasta cuánto estarían dispuestos a pagar los consumidores marginales por la última unidad que se transa? (precio de mercado negro)',
      resp: [['$p^{D}(Q^S)$', pdem]],
      sol:
        p('La demanda inversa evaluada en la cantidad que realmente se ofrece:') +
        eq(R`p^D(Q^S)=\frac{a-Q^S}{b}=\frac{${a}-${L(Qs)}}{${b}}=${L(pdem)}`) +
        p(`Hay una brecha de ${L(pdem - pbar)} entre lo que se paga legalmente y la disposición a pagar: incentivo a mercados paralelos, colas y racionamiento no por precio.`)
    };
    const pd = {
      enun: 'Calcule la pérdida de eficiencia, suponiendo que la cantidad ofrecida se asigna a los consumidores de mayor disposición a pagar (racionamiento eficiente).',
      resp: [['Peso muerto', dwl]],
      sol:
        eq(R`PM=\frac12\,(Q^*-Q^S)\,\big(p^D(Q^S)-\bar p\big)=\frac12\cdot${L(m.Qs - Qs)}\cdot${L(pdem - pbar)}=${L(dwl)}`) +
        p('El área es la de las transacciones mutuamente beneficiosas que se pierden. Si el racionamiento no fuera eficiente (por ejemplo, colas), la pérdida sería mayor, porque unidades irían a consumidores con baja disposición a pagar y además se gastaría tiempo en esperar.')
    };
    return { titulo: 'Precio máximo en un mercado competitivo', enunciado, partes: [pa, pb, pc, pd] };
  }
})();
