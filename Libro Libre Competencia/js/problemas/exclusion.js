// Parte V (primera tanda): crítica de Chicago, exclusividad (Aghion–Bolton, naked exclusion) y rebates.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'chicago', nombre: 'Crítica de Chicago',
    casos: [{ nombre: '¿Puede el incumbente comprar la exclusividad?', sel: {} }],
    gen() { return chicago(); }
  });
  DASH.addFamilia({
    id: 'exclusion', nombre: 'Exclusividad y rebates',
    casos: [
      { nombre: 'Aghion–Bolton: penalidades y exclusión de rivales eficientes', sel: { t: 'ab' } },
      { nombre: 'Naked exclusion: divide y vencerás', sel: { t: 'dc' } },
      { nombre: 'Rebates: precio efectivo y competidor igualmente eficiente', sel: { t: 'rb' } }
    ],
    gen(sel) { return { ab, dc, rb }[sel.t](); }
  });

  // ================= Crítica de Chicago =================
  function chicago() {
    const a = pick([100, 120]), b = pick([1, 2]), cI = pick([40, 50]), cE = cI - pick([10, 20]), A = a - cI;
    const QM = A / (2 * b), PM = (a + cI) / 2, PiM = A * A / (4 * b), CSM = 0.5 * b * QM * QM;
    const QE = A / b, CSE = 0.5 * b * QE * QE, piE = (cI - cE) * QE;
    const comp = CSE - CSM, neto = PiM - comp, WE = CSE + piE, WM = CSM + PiM;
    const bb = b === 1 ? '' : b;
    const enunciado = p(`Un incumbente $I$ con costo marginal $c_I=${cI}$ abastece un mercado con demanda $P=${a}-${bb}Q$ (los compradores son los consumidores finales). Un entrante $E$ con costo $c_E=${cE}<c_I$ amenaza con entrar. Si entra, ambos compiten en precios y el precio es el límite $P=c_I$ (el entrante abastece todo el mercado). El incumbente puede ofrecer a los compradores un contrato de exclusividad antes de la entrada, con una compensación $T$. Analice el argumento de Chicago.`);
    return { titulo: 'La crítica de Chicago a la exclusividad', enunciado, partes: [
      Q('Calcule el equilibrio si $E$ entra: precio, cantidad, excedente del consumidor y beneficios.', [['$P$', cI], ['$Q$', QE], ['$EC_E$', CSE], ['$\\pi_E$', piE]],
        eq(R`P=c_I=${cI},\qquad Q_E=\frac{a-c_I}{b}=${L(QE)},\qquad EC_E=\frac12bQ_E^2=${L(CSE)}`) +
        eq(R`\pi_E=(c_I-c_E)Q_E=${L(piE)},\qquad \pi_I=0`)),
      Q('Calcule el equilibrio si $I$ logra la exclusividad y queda como monopolista.', [['$P^M$', PM], ['$Q^M$', QM], ['$\\Pi^M$', PiM], ['$EC_M$', CSM]],
        eq(R`Q^M=\frac{a-c_I}{2b}=${L(QM)},\qquad P^M=\frac{a+c_I}{2}=${L(PM)},\qquad \Pi^M=\frac{(a-c_I)^2}{4b}=${L(PiM)},\qquad EC_M=${L(CSM)}`)),
      Q('Aplique el argumento de Chicago: ¿cuánto es lo máximo que $I$ puede pagar por la exclusividad y cuánto necesitan los compradores? ¿Es rentable?', [['Máximo que puede pagar $\\Pi^M$', PiM], ['Compensación mínima $EC_E-EC_M$', comp], ['Beneficio neto de $I$', neto]],
        p('Los compradores aceptan la exclusividad solo si la compensación $T$ cubre lo que pierden al renunciar a la entrada:') +
        eq(R`T\ge EC_E-EC_M=${L(CSE)}-${L(CSM)}=${L(comp)}`) +
        p('Lo máximo que el incumbente puede pagar es lo que gana, $\\Pi^M$ (su beneficio con entrada es cero):') +
        eq(R`\Pi^M-T\le\Pi^M-(EC_E-EC_M)=${L(PiM)}-${L(comp)}=${L(neto)}`) +
        p('El beneficio neto es negativo: la exclusividad <b>no es rentable</b>. Es la crítica de Chicago (Director y Levi, 1956; Posner, 1976; Bork, 1978): si el entrante es más eficiente, el excedente total con entrada es mayor, y por eso el monopolista no puede compensar a los compradores y quedarse con ganancias.')),
      Q('Compare el excedente total con y sin exclusividad.', [['$W$ con entrada', WE], ['$W$ con exclusividad', WM], ['Pérdida social por exclusión', WE - WM]],
        eq(R`W_E=EC_E+\pi_E=${L(WE)},\qquad W_M=EC_M+\Pi^M=${L(WM)}`) +
        p('La exclusión de un entrante más eficiente reduce el excedente total. Chicago concluye que, como esto la vuelve irrentable, <i>no se observará</i>: si se observa, debe tener una justificación eficiente (por ejemplo, proteger inversiones de la relación vertical).')),
      Q('¿En qué supuestos del argumento se apoyan los modelos post-Chicago para obtener exclusión rentable?', [],
        p('El argumento supone que el incumbente <b>negocia con todos los compradores a la vez</b>, que la entrada es <b>independiente</b> de los contratos y que los compradores <b>internalizan</b> el efecto de su decisión. Los modelos post-Chicago rompen estos supuestos y generan <b>externalidades</b> que hacen rentable la exclusión aun de un rival más eficiente:') +
        '<ul><li><b>Rent shifting</b> (Aghion y Bolton, 1987): incertidumbre sobre el costo del entrante; el contrato extrae rentas del entrante.</li><li><b>Naked exclusion</b> (Rasmussen, Ramseyer y Wiley, 1991; Segal y Whinston, 2000): economías de escala del entrante y varios compradores que no coordinan.</li><li><b>Competencia aguas abajo</b> (Simpson y Wickelgren, 2007): la exclusividad cambia la intensidad de la competencia final.</li><li><b>Información asimétrica</b> (Calzolari y Denicolò, 2015).</li></ul>')
    ] };
  }

  // ================= Aghion–Bolton =================
  function ab() {
    const v = pick([100, 120]), cI = pick([60, 80]), lam = pick([0.2, 0.25]);
    const piI = (1 - lam) * (v - cI), piB = lam * (v - cI);
    const w = v - piB, ct = cI / 2, Dd = lam * (w - ct);
    const gain = lam * ct * (cI - ct) / cI, piEx = piI + gain, prob = 0.5, loss = lam * (cI - ct) ** 2 / (2 * cI);
    const Dcap = lam * (w - cI);
    const enunciado = p(`Un comprador $B$ demanda una unidad de cada uno de los bienes de una masa unitaria de consumidores, y los revende a $v=${v}$ por unidad. El incumbente $I$ puede abastecer todo con costo $c_I=${cI}$; el entrante $E$ solo puede abastecer una fracción $\\lambda=${lam}$ (demanda contestable). El costo de $E$, $c_E$, es incierto y distribuye uniforme en $[0,c_I]$; la entrada siempre es socialmente eficiente. Antes de que $E$ aparezca, $I$ puede ofrecer a $B$ un contrato de exclusividad $(w,D)$: $B$ paga $w$ por unidad y una penalidad $D$ si compra al entrante.`);
    return { titulo: 'Aghion y Bolton (1987): exclusión de un entrante más eficiente', enunciado, partes: [
      Q('Calcule los beneficios de $I$ y $B$ sin contrato (el entrante fija el precio límite $c_I$).', [['$\\pi_I^{NC}$', piI], ['$\\pi_B^{NC}$', piB]],
        p('Sin contrato, $E$ entra y fija un precio apenas menor que $c_I$ por la fracción $\\lambda$; $I$ vende el resto $(1-\\lambda)$ a $v$ (o con un cargo fijo equivalente). Entonces:') +
        eq(R`\pi_I^{NC}=(1-\lambda)(v-c_I)=${L(piI)},\qquad \pi_B^{NC}=\lambda(v-c_I)=${L(piB)}`)),
      Q('Obtenga la condición de cambio de $B$ y el precio máximo $w_E$ que puede cobrar el entrante bajo el contrato. ¿Qué entrantes pueden entrar?', [['$\\tilde c_E$ (si $D=0$)', w]],
        p('$B$ compra al entrante si el ahorro por la fracción $\\lambda$ cubre la penalidad:') +
        eq(R`v-(1-\lambda)w-\lambda w_E-D\ \ge\ v-w\iff w_E\le w-\frac D\lambda`) +
        p('El precio efectivo $w-D/\\lambda$ actúa como un piso para los entrantes: solo entran los de costo $c_E\\le\\tilde c_E=w-D/\\lambda$. Para $c_E\\in[\\tilde c_E,c_I]$ la entrada, aunque eficiente, es excluida.')),
      Q('Resuelva el problema óptimo de $I$: precio $w^*$, umbral de exclusión $\\tilde c_E$ y penalidad $D^*$.', [['$w^*$', w], ['$\\tilde c_E$', ct], ['$D^*$', Dd]],
        p(`$B$ acepta si $v-w\\ge\\pi_B^{NC}$, luego $w^*=v-\\pi_B^{NC}=${L(w)}$. Con $D=\\lambda(w-\\tilde c_E)$ el beneficio esperado de $I$ es`) +
        eq(R`\pi_I=(1-\lambda)(v-c_I)+\lambda\,G(\tilde c_E)\,(c_I-\tilde c_E)`) +
        p('La CPO en $\\tilde c_E$ es $G(\\tilde c_E)=g(\\tilde c_E)(c_I-\\tilde c_E)$. Con $G$ uniforme en $[0,c_I]$:') +
        eq(R`\frac{\tilde c_E}{c_I}=\frac{1}{c_I}(c_I-\tilde c_E)\ \Rightarrow\ \tilde c_E=\frac{c_I}2=${L(ct)},\qquad D^*=\lambda(w^*-\tilde c_E)=${L(Dd)}`)),
      Q('Calcule el beneficio de $I$ con exclusividad, la probabilidad de exclusión de un entrante eficiente y la pérdida social esperada.', [['$\\pi_I^{ED}$', piEx], ['Prob. de exclusión', prob], ['Pérdida social esperada', loss]],
        eq(R`\pi_I^{ED}=${L(piI)}+\lambda\cdot G(\tilde c_E)(c_I-\tilde c_E)=${L(piI)}+${L(gain)}=${L(piEx)}>\pi_I^{NC}`) +
        eq(R`\Pr(\text{exclusión})=1-G(\tilde c_E)=\frac12`) +
        eq(R`\text{pérdida social}=\lambda\int_{\tilde c_E}^{c_I}(c_I-c)\,g(c)\,dc=\frac{\lambda\,(c_I-\tilde c_E)^2}{2c_I}=${L(loss)}`) +
        p('Hay <b>foreclosure</b> parcial: con probabilidad 1/2 el entrante es más eficiente que $I$ y, aun así, no entra. $I$ extrae las rentas de eficiencia del entrante y la penalidad actúa como un impuesto sobre la entrada: es la externalidad entre tipos de entrantes.')),
      Q('En el derecho común, los tribunales suelen limitar las penalidades a los daños reales: $D\\le\\lambda(w-c_I)$. ¿Qué ocurre con la exclusión?', [['$D$ máximo', Dcap], ['$\\tilde c_E$ con el tope', cI]],
        eq(R`D_{\max}=\lambda(w^*-c_I)=${L(Dcap)}\ \Rightarrow\ \tilde c_E=w^*-\frac{D_{\max}}{\lambda}=c_I`) +
        p('Con la penalidad acotada, el precio efectivo es $c_I$ y cualquier entrante más eficiente puede igualarlo: <b>no hay exclusión</b> y el beneficio de $I$ vuelve al nivel sin contrato. Una política de topes a las penalidades elimina el efecto.'))
    ] };
  }

  // ================= Naked exclusion =================
  function dc() {
    const N = pick([3, 4, 5]), m = 10, pI = 100, pE = 80, k = pick([2, 3]);
    const F = (k - 0.5) * m * pE, kStar = Math.ceil(F / (m * pE));
    const comp = m * (pI - pE), nTie = N - kStar + 1, cost = nTie * comp, gain = N * m * (pI - pE), net = gain - cost;
    const enunciado = p(`Hay $N=${N}$ minoristas, cada uno con $${m}$ unidades de demanda <i>contestable</i> (el entrante $E$ solo puede abastecer esas unidades; el resto es cautivo del incumbente $I$). Sin entrada, $I$ vende las unidades contestables a $${pI}$; si $E$ entra, las vende a $${pE}$ (el precio efectivo del entrante). $E$ tiene costo variable cero y un costo fijo de entrada $F=${F}$ (economías de escala). Los minoristas deciden por separado. Antes de la entrada, $I$ puede ofrecer exclusividades con compensación.`);
    return { titulo: 'Naked exclusion: divide y vencerás', enunciado, partes: [
      Q('¿Entra $E$ si todos los minoristas están libres? Calcule su beneficio operativo.', [['Ingreso de $E$', N * m * pE], ['Beneficio de $E$', N * m * pE - F]],
        eq(R`\text{ingreso}=N\cdot m\cdot p_E=${N}\cdot${m}\cdot${pE}=${L(N * m * pE)}\ >\ F=${L(F)}`) +
        p('Con todos los minoristas disponibles, $E$ cubre su costo fijo y entra.')),
      Q('¿Cuántos minoristas debe atar $I$ para impedir la entrada? Calcule el número mínimo $k^*$ de minoristas que $E$ necesita y el de exclusividades requeridas.', [['$k^*$', kStar], ['Exclusividades necesarias', nTie]],
        eq(R`k^*=\Big\lceil\frac{F}{m\,p_E}\Big\rceil=\Big\lceil\frac{${L(F)}}{${m * pE}}\Big\rceil=${kStar}`) +
        p(`$E$ necesita al menos ${kStar} minoristas para cubrir $F$. Si $I$ ata a ${N - kStar + 1}, solo quedan ${kStar - 1} disponibles y $E$ no puede entrar.`)),
      Q('Calcule la compensación que necesita cada minorista que firma la exclusividad.', [['Compensación por minorista', comp], ['Costo total', cost]],
        p('Un minorista pierde, si no entra $E$, el ahorro de $(p_I-p_E)$ en sus unidades contestables. Esa es la compensación mínima:') +
        eq(R`T=m(p_I-p_E)=${m}\cdot${pI - pE}=${L(comp)},\qquad \text{costo total}=${nTie}\cdot${L(comp)}=${L(cost)}`)),
      Q('Calcule la ganancia neta del incumbente con la estrategia de dividir y vencer.', [['Ganancia bruta', gain], ['Ganancia neta', net]],
        eq(R`\text{ganancia bruta}=N\,m\,(p_I-p_E)=${L(gain)}`) +
        eq(R`\text{neta}=${L(gain)}-${L(cost)}=(k^*-1)\,m\,(p_I-p_E)=${L(net)}`) +
        p('La ganancia neta es igual a lo que $I$ extrae de los minoristas <i>no atados</i>: paga a algunos para bloquear la entrada y explota a los demás. Los minoristas atados están compensados, y los no atados no internalizan que su decisión (no firmar) habría permitido la entrada.')),
      Q('¿Pueden los rebates replicar este resultado?', [],
        p('<b>No.</b> Los rebates operan ex-post: el comprador observa las ofertas de $I$ y de $E$ antes de decidir, y no está comprometido. $E$ puede entonces usar la rentabilidad del minorista no atado para compensar generosamente al minorista atado, y revertir el esquema. Las exclusividades, en cambio, crean un <b>compromiso ex-ante</b> mediante la penalidad. Ide, Montero y Figueroa (2016) muestran que los rebates solo pueden ser parcialmente excluyentes cuando son lump-sum y hay competencia intensa aguas abajo (pass-through bajo), como en AMD v. Intel.'))
    ] };
  }

  // ================= Rebates =================
  function rb() {
    const PL = 100, N = 100, nc = pick([10, 20]), x = pick([0.05, 0.09]), cI = pick([50, 60, 70]);
    const peff = PL * (1 - x * N / nc), xs = (1 - cI / PL) * nc / N;
    const cE = cI - 10, excl = peff < cE;
    const enunciado = p(`Un minorista necesita $N=${N}$ unidades de un producto. El entrante $E$ solo podría abastecer $n_c=${nc}$ de ellas (demanda contestable); el resto solo lo vende el incumbente $I$, cuyo costo marginal es $c_I=${cI}$. El precio de lista de $I$ es $P_L=${PL}$. $I$ ofrece un <b>descuento retroactivo</b> de $x=${L(x * 100, 0)}\\%$ sobre <i>todas</i> las unidades si el minorista le compra exclusivamente; si compra algo a $E$, paga el precio de lista por las unidades que le compre a $I$.`);
    return { titulo: 'Rebates retroactivos y exclusión', enunciado, partes: [
      Q('Calcule el precio efectivo que debe ofrecer $E$ por las unidades contestables para que el minorista le compre.', [['Precio efectivo $p_{eff}$', peff]],
        p('Con exclusividad el minorista paga $(1-x)P_LN$. Si compra $n_c$ a $E$ a precio $p_E$ y el resto a lista:') +
        eq(R`n_c\,p_E+(N-n_c)P_L\ \le\ (1-x)P_LN\ \Rightarrow\ p_E\le p_{eff}=P_L\Big(1-x\frac{N}{n_c}\Big)=${L(peff)}`) +
        p('El descuento sobre <i>todas</i> las unidades se concentra en las pocas unidades disputadas: el entrante debe compensar el descuento perdido en las $N$ unidades.')),
      Q('Aplique el test del competidor igualmente eficiente: compare el precio efectivo con el costo del incumbente.', [['$p_{eff}$', peff], ['$c_I$', cI], ['$p_{eff}-c_I$', peff - cI]],
        eq(R`p_{eff}=${L(peff)}\ \text{vs.}\ c_I=${cI}`) +
        p(peff < cI
          ? `El precio efectivo está <b>bajo el costo</b> del incumbente: un entrante tan eficiente como $I$ (costo $${cI}$) no puede competir sin perder dinero. El rebate puede excluir rivales eficientes.`
          : 'El precio efectivo es mayor que el costo del incumbente: un entrante igual de eficiente puede competir. Con estos parámetros el rebate no excluiría a un rival tan eficiente como $I$.') +
        p('Es la lógica del test de precio-costo de los rebates (competidor igualmente eficiente) usada en casos como <i>Michelin II</i> o <i>Intel</i>; la discusión se centra en qué costo comparar (costo medio evitable, costo incremental) y en si la práctica tiene justificaciones eficientes.')),
      Q('¿Cuál es el descuento máximo que no excluye a un competidor tan eficiente como $I$?', [['$x^*$ (%)', xs * 100]],
        p('Se iguala el precio efectivo al costo $c_I$:') +
        eq(R`P_L\Big(1-x^*\frac N{n_c}\Big)=c_I\ \Rightarrow\ x^*=\Big(1-\frac{c_I}{P_L}\Big)\frac{n_c}{N}=${L(xs * 100, 1)}\%`) +
        p(`Descuentos mayores que ${f2(xs * 100)} % hacen que el precio efectivo caiga bajo $c_I$. La fracción contestable importa: mientras menor $n_c/N$, menor es el descuento que ya excluye.`)),
      Q(`Un entrante con costo $c_E=${cE}$ (más eficiente que $I$) ¿puede competir con el descuento ofrecido?`, [['$p_{eff}-c_E$', peff - cE]],
        eq(R`p_{eff}-c_E=${L(peff)}-${cE}=${L(peff - cE)}`) +
        p(excl ? 'El precio efectivo es menor que el costo del entrante: queda <b>excluido</b> a pesar de ser más eficiente que $I$.' : 'El precio efectivo supera su costo: puede entrar y competir.') +
        p('Contraste con la exclusividad pura: el rebate funciona como un precio predatorio selectivo sobre las unidades contestables, pero financiado por la renta de las unidades cautivas.'))
    ] };
  }
})();
