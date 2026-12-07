// Parte VI (complemento): mecanismos bajo información privada, cooperación climática y congestión.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'mecanismos', nombre: 'Mecanismos e información privada',
    casos: [
      { nombre: 'Mecanismo de Groves para un bien público', sel: { t: 'g' } },
      { nombre: 'Subasta de Montero (2008): revelación de costos de abatimiento', sel: { t: 'm' } },
      { nombre: 'Ganancias inesperadas (windfall) con permisos gratuitos', sel: { t: 'w' } }
    ],
    gen(sel) { return { g: groves, m: montero, w: windfall }[sel.t](); }
  });
  DASH.addFamilia({
    id: 'clima', nombre: 'Cooperación climática',
    casos: [
      { nombre: 'Nordhaus: no cooperación, primer mejor y clubes', sel: { t: 'n' } },
      { nombre: 'Barrett y Dannenberg: dilema del prisionero y tipping game', sel: { t: 'b' } }
    ],
    gen(sel) { return sel.t === 'n' ? nordhaus() : barrett(); }
  });
  DASH.addFamilia({
    id: 'congestion', nombre: 'Congestión',
    casos: [{ nombre: 'Congestión: cargo pigouviano, restricción vehicular y exención pagada', sel: {} }],
    gen() { return congestion(); }
  });

  // ================= Groves =================
  function groves() {
    const x = [pick([4, 5]), pick([3, 4]), pick([2, 3])], c = pick([6, 8]), n = 3;
    const S = x.reduce((a, b) => a + b, 0), build = S >= c;
    const t = x.map((v, j) => build ? S - v - c : 0), U = x.map((v, j) => build ? v + t[j] : 0);
    const defic = (n - 1) * (S - c);
    const sub = S - x[0] - c, under = Math.max(S - x[0] - c, 0);
    const enunciado = p(`Tres agentes deciden construir un puente (bien público) que cuesta $c=${c}$. Las valoraciones privadas son $x=(${x.join(',\\ ')})$. Con la regla eficiente se construye si $\\sum_ix_i\\ge c$. Un mecanismo de Groves paga a cada agente $t_j(\\hat x)=\\sum_{i\\neq j}\\hat x_i-c$ si $\\sum\\hat x_i\\ge c$ (y $0$ en otro caso); la utilidad es $U_j=zx_j+t_j$.`);
    return { titulo: 'Groves/VCG: revelación veraz de valoraciones', enunciado, partes: [
      Q('¿Se construye el puente? Calcule las transferencias y utilidades si todos reportan la verdad.', [['$\\sum x_i$', S], ['$t_1$', t[0]], ['$t_2$', t[1]], ['$t_3$', t[2]], ['$U_1$', U[0]]],
        eq(R`\sum_ix_i=${S}${build ? '\\ge' : '<'}c=${c}\ \Rightarrow\ ${build ? 'se construye' : 'no se construye'}`) +
        eq(R`t_j=\sum_{i\neq j}x_i-c:\quad t_1=${L(t[0], 0)},\ t_2=${L(t[1], 0)},\ t_3=${L(t[2], 0)}`) +
        eq(R`U_j=x_j+t_j=\sum_ix_i-c=${L(build ? S - c : 0, 0)}\ \ \forall j`) +
        p('Cada agente recibe como pago neto su contribución al excedente total: es el mecanismo <b>pivotal</b> (Vickrey–Clarke–Groves).')),
      Q('Muestre que al agente 1 no le conviene mentir: calcule su utilidad si reporta $0$ y si reporta un valor muy alto.', [['$U_1$ si reporta verdad', U[0]], ['$U_1$ si reporta 0', S - x[0] >= c ? x[0] + (S - x[0]) - c : 0], ['$U_1$ si reporta mucho', S >= c ? U[0] : (x[0] + (S - x[0]) - c)]],
        p(`Si reporta $\\hat x_1=0$: la suma de reportes es $${S - x[0]}$; ${S - x[0] >= c ? 'el puente se construye igual y su utilidad es la misma que al decir la verdad' : 'el puente no se construye'}${build && S - x[0] < c ? ', y pierde el excedente ' + L(S - c, 0) + ' que obtenía' : ''}. Si reporta un valor muy alto: el puente se construye siempre, y su utilidad es $x_1+\\sum_{i\\neq1}x_i-c=${L(S - c, 0)}$ ${build ? '(lo mismo que con la verdad)' : '(negativa: debería no construirse)'}.`) +
        p('Decir la verdad es una <b>estrategia dominante</b>: la transferencia de cada agente depende de los reportes de los otros, no del propio, y el agente internaliza el excedente total.')),
      Q('Calcule el balance presupuestario del mecanismo. ¿Está balanceado?', [['Déficit', defic]],
        eq(R`\sum_jt_j=(n-1)\sum_ix_i-nc=${L((n - 1) * S - n * c, 0)}\ \Rightarrow\ \text{déficit del planificador}=(n-1)(\textstyle\sum x_i-c)=${L(defic, 0)}`) +
        p('Las transferencias de Groves <b>no</b> están balanceadas: el planificador debe poner fondos (esto es inevitable: los esquemas de Groves son esencialmente los únicos mecanismos con revelación veraz en estrategias dominantes). Si hay que balancear el presupuesto se debe renunciar a estrategias dominantes (Spulber, 1988; Martimort y Sand-Zantman, 2015).'))
    ] };
  }

  // ================= Montero =================
  function montero() {
    const a = pick([100, 120]), b = pick([2, 4]), d = pick([2, 3]);
    const z = a / (b + d), pp = d * z, Dz = d * z * z / 2, alpha = 0.5, reb = alpha * pp * z, pago = pp * z - reb;
    const zu = a / b, Bz = a * z - b * z * z / 2, cost = (a * zu - b * zu * zu / 2) - Bz;
    const enunciado = p(`Una firma tiene beneficio marginal de emitir $P(z)=${a}-${b}z$ (su costo marginal de abatimiento es $-C'(z)=P(z)$, información privada). El daño de las emisiones es $D(z)=\\tfrac{${d}}{2}z^2$. El regulador diseña una subasta (Montero, 2008): (1) la firma reporta $\\hat P(z)$; (2) el regulador fija $l$ y el precio $p$ con $p=\\hat P(l)=D'(l)$; (3) devuelve un rebate $\\alpha(l)\\,p\\,l$.`);
    return { titulo: 'Montero (2008): subasta con revelación veraz', enunciado, partes: [
      Q('Obtenga el nivel óptimo de emisiones y el precio sombra si el regulador conociera la curva.', [['$z^*$', z], ['$p^*$', pp]],
        eq(R`P(z)=D'(z)\ \Rightarrow\ ${a}-${b}z=${d}z\ \Rightarrow\ z^*=\frac{${a}}{${b + d}}=${L(z)},\qquad p^*=D'(z^*)=${L(pp)}`) +
        p('Sin regulación la firma emitiría $z=a/b='+L(zu)+'$.')),
      Q('Obtenga la regla de rebate $\\alpha(l)$ que alinea los incentivos (el pago de la firma debe ser $D(l)$) y calcule el rebate y el pago neto.', [['$\\alpha$', alpha], ['Rebate', reb], ['Pago neto', pago]],
        eq(R`p\,l\,(1-\alpha)=D(l)\ \Rightarrow\ d\,l^2(1-\alpha)=\tfrac d2l^2\ \Rightarrow\ \alpha=\tfrac12`) +
        eq(R`\text{rebate}=\alpha\,p\,l=${L(reb)},\qquad \text{pago neto}=p\,l-\text{rebate}=${L(pago)}=D(z^*)=${L(Dz)}`) +
        p('La firma paga exactamente el daño que causa, y su problema coincide con el del regulador: reporta la verdad (si exagera o subestima su beneficio marginal, el regulador elegirá un $l$ distinto del óptimo social y ella pierde).')),
      Q('Compare el costo de abatimiento de la firma con tres instrumentos: subasta (Montero), impuesto de Pigou y permisos gratuitos (grandfathering), en términos de transferencia neta de la firma al Estado.', [['Subasta/Montero', pago], ['Impuesto $p^*z^*$', pp * z], ['Permisos gratuitos', 0]],
        p('Los tres inducen el mismo nivel de emisiones $z^*$ y el mismo costo de abatimiento (cuando el regulador conoce la curva), pero distribuyen distinto:') +
        eq(R`\text{impuesto}=p^*z^*=${L(pp * z)},\qquad \text{Montero}=${L(pago)},\qquad \text{permisos gratuitos}=0`) +
        p('Con permisos gratuitos la firma retiene la renta del permiso; con impuesto la transfiere toda; el mecanismo de Montero la deja pagando solo el daño. Con información privada, solo el mecanismo de Montero (y el de Groves) induce la revelación veraz sin que el regulador conozca la curva.'))
    ] };
  }

  // ================= Windfall =================
  function windfall() {
    const Qq = pick([100, 200]), e = pick([0.8, 1]), pe = pick([20, 25]), rho = pick([0.5, 1]);
    const costo = e * pe * Qq, ing = rho * costo, wind = ing - 0, subasta = ing - costo;
    const enunciado = p(`Una generadora eléctrica produce $Q=${Qq}$ MWh con una intensidad de emisiones de $e=${e}$ t/MWh. Se introduce un mercado de permisos con precio $p=${pe}$ por tonelada. Con asignación gratuita (grandfathering), la generadora recibe permisos para cubrir todas sus emisiones. Cada MWh tiene un costo de oportunidad $ep$ (el permiso podría venderse) que el mercado traspasa al precio de la electricidad en una fracción $\\rho=${rho}$.`);
    return { titulo: 'Ganancias inesperadas con permisos gratuitos', enunciado, partes: [
      Q('Calcule el costo de oportunidad de los permisos y el aumento de ingresos por el alza del precio de la electricidad.', [['Costo de oportunidad', costo], ['Aumento de ingresos', ing]],
        eq(R`\text{costo de oportunidad}=e\,p\,Q=${e}\cdot${pe}\cdot${Qq}=${L(costo)}`) +
        eq(R`\Delta\text{ingreso}=\rho\,e\,p\,Q=${L(ing)}`)),
      Q('Con permisos gratuitos, ¿cuál es la ganancia inesperada (windfall) de la generadora? ¿Y si los permisos se subastan?', [['Windfall con permisos gratuitos', wind], ['Windfall con subasta', subasta]],
        p('Con permisos gratuitos, la firma recibe el aumento del precio sin pagar los permisos (su costo es de oportunidad, no de caja):') +
        eq(R`\text{windfall}=\Delta\text{ingreso}-0=${L(wind)}`) +
        p('Con subasta, debe pagar los permisos en efectivo y el windfall es $\\rho epQ-epQ=' + L(subasta) + '$' + (rho === 1 ? ' (cero con traspaso completo).' : ' (negativo: pierde con traspaso parcial).')) +
        p('Las noticias citadas en tus apuntes (BBC, 2006; The Guardian, 2012) describen estos "beneficios inesperados" en el esquema europeo: la asignación gratuita transfiere rentas a las firmas sin que cambie el abatimiento. La subasta evita la transferencia y recauda ingresos para el Estado.')),
      Q('¿Cambia el nivel de abatimiento por la forma de asignación? ¿Por qué importa para el diseño de política?', [],
        p('No (Montgomery, 1972): el precio del permiso, y por tanto el abatimiento, no depende de la asignación inicial. Importa la <b>distribución</b>: con asignación gratuita hay rentas privadas; con subasta, ingresos públicos, que valen más si los fondos públicos son costosos (capítulo {{cap:ambiental}}). Si la asignación depende de la producción (basada en output), se agrega un subsidio implícito que reduce la fuga pero aumenta la distorsión.'))
    ] };
  }

  // ================= Nordhaus =================
  function nordhaus() {
    const th = pick([[0.4, 0.25, 0.15, 0.12, 0.08], [0.35, 0.3, 0.15, 0.12, 0.08], [0.5, 0.2, 0.15, 0.1, 0.05]]);
    const k = pick([0.6, 0.8]);
    const H = th.reduce((s, x) => s + x * x, 0), muNC = th.map(x => k * x);
    const S1 = th[0] + th[1], abS = k * (S1 * S1 + th.slice(2).reduce((s, x) => s + x * x, 0)), muS = k * S1;
    const ab = (arr) => arr.reduce((s, m, i) => s + th[i] * m, 0);
    const enunciado = p(`Hay cinco países con participaciones $\\theta=(${th.map(x => L(x, 2)).join(',\\ ')})$ en el producto mundial. Cada país $i$ elige su tasa de abatimiento $\\mu_i$; el costo es $A_i=\\alpha\\mu_i^2\\theta_iQ_w$ y el daño que internaliza es $D_i=\\gamma\\theta_i\\sum_kE_k$ con $E_k=(1-\\mu_k)\\sigma\\theta_kQ_w$ (Nordhaus, 2015). Sea $\\kappa\\equiv\\frac{\\gamma\\sigma}{2\\alpha}=${k}$.`);
    return { titulo: 'Clubes climáticos: bien público global y free-riding', enunciado, partes: [
      Q('Calcule la tasa de abatimiento de cada país en el equilibrio no cooperativo y su "precio de carbono" implícito como fracción del daño $\\gamma$.', [['$\\mu_1^{NC}$', muNC[0]], ['$\\mu_5^{NC}$', muNC[4]], ['$\\tau_1^{NC}/\\gamma$', th[0]]],
        eq(R`\frac{\partial W_i}{\partial\mu_i}=-2\alpha\mu_i\theta_iQ_w+\gamma\sigma\theta_i^2Q_w=0\ \Rightarrow\ \mu_i^{NC}=\kappa\,\theta_i`) +
        eq(R`\mu^{NC}=(${muNC.map(x => L(x, 3)).join(',\\ ')}),\qquad \tau_i^{NC}=\gamma\,\theta_i`) +
        p('Cada país internaliza solo la fracción $\\theta_i$ del daño global: los países pequeños casi no abaten (free-riding).')),
      Q('Obtenga la solución cooperativa (primer mejor) y compare el abatimiento mundial con el no cooperativo: calcule el índice de Herfindahl.', [['$\\mu^{FB}$', k], ['Abatimiento mundial NC', ab(muNC)], ['Índice de Herfindahl', H]],
        eq(R`\max\sum_iW_i\ \Rightarrow\ \mu_i^{FB}=\frac{\gamma\sigma}{2\alpha}=\kappa=${k}\ \ \forall i,\qquad \tau^{FB}=\gamma`) +
        eq(R`\text{abatimiento mundial}=\sum_i\theta_i\mu_i:\quad NC:\ \kappa\sum_i\theta_i^2=\kappa H=${L(ab(muNC), 3)},\qquad FB:\ \kappa=${k}`) +
        eq(R`H=\sum_i\theta_i^2=${L(H, 3)}\ \Rightarrow\ \frac{NC}{FB}=H`) +
        p('El abatimiento no cooperativo es una fracción $H$ del cooperativo: con más países y más parecidos ($H$ bajo), la brecha crece. Mayor concentración ayuda (como en un oligopolio, con $n$ países iguales $H=1/n$).')),
      Q('Los dos mayores países forman un club y coordinan su abatimiento (maximizan su bienestar conjunto). Calcule su tasa común y el abatimiento mundial.', [['$\\mu$ de los miembros', muS], ['Abatimiento mundial', abS]],
        eq(R`\max_{\mu_i,\,i\in S}\sum_{i\in S}W_i\ \Rightarrow\ \mu_i=\kappa\,\theta_S,\qquad \theta_S=\sum_{i\in S}\theta_i=${L(S1, 2)}\ \Rightarrow\ \mu_S=${L(muS, 3)}`) +
        eq(R`\text{abatimiento mundial}=\kappa\Big[\theta_S^2+\sum_{j\notin S}\theta_j^2\Big]=${L(abS, 3)}\quad(\text{NC: }${L(ab(muNC), 3)})`) +
        p('Un club internaliza el daño sobre todos sus miembros. Sin sanciones a los no miembros hay free-riding; Nordhaus propone aranceles a los países que no participan para hacer atractivo el club.')),
      Q('Si se acuerda un precio único de carbono (Weitzman, 2016) o una cuota total, ¿cuál es más fácil de negociar?', [],
        p('Weitzman (2016): con regla de mayoría, <b>votar por un precio</b> es más simple: cada país elige el precio que maximiza su utilidad ($P_i\\approx m\\,b_i$, con la mediana cerca del precio de Samuelson–Lindahl $P^*=\\sum_ib_i$). Votar por una <b>cantidad total</b> exige una regla de reparto $\\hat E_i(E)=a_i+\\lambda_iE$ y el reparto inicial $a_i$ sesga la negociación. Por eso los precios dominan en el diseño del acuerdo.') +
        p('<b>Otras ideas</b> (según tus apuntes): Spulber (1988): el balance presupuestario implica rentas de información; Martimort y Sand-Zantman (2015): autoselección en acuerdos, algunos países abaten y otros financian; Harstad et al. (2022): precios vs. cantidades en juegos repetidos sin compromiso.'))
    ] };
  }

  // ================= Barrett–Dannenberg =================
  function barrett() {
    const N = pick([5, 10]), b = pick([2, 3]);
    const c = b * (N / 2) + pick([0.5, 1]); // bN > c > b
    const al = pick([0, 1]), bt = pick([4, 5]), cc = pick([8, 10]), dd = pick([2, 3]);
    const tau = (cc + dd - bt) / (bt - al), okReg = (cc + dd > bt) && (N * (bt - al) > cc + dd - al);
    const enunciado = p(`Dos juegos de cooperación climática con $N=${N}$ países. <b>Cantidades (contribución):</b> $q_i\\in\\{0,1\\}$; si $k$ otros contribuyen, $\\pi_i(1;k)=b(k+1)-c$ y $\\pi_i(0;k)=bk$, con $b=${b}$ y $c=${L(c, 1)}$ ($bN>c>b>0$). <b>Estándares (tipping game):</b> $y_i\\in\\{0,1\\}$; si $m$ otros adoptan, $\\pi_i(1;m)=b'(m+1)-c'-d$ y $\\pi_i(0;m)=\\alpha m$, con $b'=${bt}$, $c'=${cc}$, $d=${dd}$, $\\alpha=${al}$.`);
    return { titulo: 'Barrett y Dannenberg: ¿cantidades o estándares?', enunciado, partes: [
      Q('En el juego de contribución, ¿cuál es el equilibrio de Nash? Compare el pago de cada país con el óptimo social.', [['Pago en Nash', 0], ['Pago si todos contribuyen', b * N - c]],
        eq(R`\pi_i(1;k)-\pi_i(0;k)=b-c<0\ \forall k\ \Rightarrow\ \text{contribuir es dominado}`) +
        p(`El único equilibrio es que <b>nadie contribuye</b> (pago 0), aunque si todos contribuyeran cada uno obtendría $bN-c=${L(b * N - c, 1)}>0$. Es un <b>dilema del prisionero</b> con $N$ jugadores.`)),
      Q('En el tipping game, calcule el umbral de adopción $\\tau$ y describa los equilibrios.', [['$\\tau$', tau], ['¿Se cumplen los supuestos de regularidad? (1 = sí)', okReg ? 1 : 0]],
        eq(R`\pi_i(1;m)>\pi_i(0;m)\iff b'(m+1)-c'-d>\alpha m\iff m>\tau=\frac{c'+d-b'}{b'-\alpha}=${L(tau, 3)}`) +
        p(`Hay dos equilibrios en estrategias puras: <b>todos adoptan</b> y <b>nadie adopta</b>; si más de ${L(tau, 1)} países adoptan, a los demás les conviene sumarse. Es un juego de coordinación con externalidades de red.`)),
      Q('¿Qué instrumento conviene negociar y por qué? Relacione con la evidencia de laboratorio.', [],
        p('En el laboratorio (Barrett y Dannenberg, 2017, según tus apuntes), un juego de <b>cantidades</b> reproduce el dilema del prisionero: el único equilibrio es no contribuir. Un acuerdo de <b>estándares tecnológicos</b> convierte el problema en un juego de tipping: con múltiples equilibrios, la coordinación es difícil pero posible (el problema pasa de incentivos a coordinación). Un estándar, aunque sea menos eficiente que un mercado de permisos ($d>0$), puede lograr más cooperación efectiva.'))
    ] };
  }

  // ================= Congestión =================
  function congestion() {
    const c = pick([0.2, 0.3]), g = pick([0.5, 1.5, 2]), Rr = pick([0.4, 0.6]);
    const xni = (1 - c) / (1 + g), xfb = (1 - c) / (1 + 2 * g), tau = g * xfb;
    const S = (x) => (1 - c) * x - x * x / 2 - g * x * x;
    const Sni = S(xni), Sfb = S(xfb);
    const xu = (1 - c) / (1 + g * Rr), Sr = Rr * (1 - c) ** 2 / (2 * (1 + g * Rr) ** 2);
    const dSdR = (1 - c) ** 2 * (1 - g * Rr) / (2 * (1 + g * Rr) ** 3);
    const zs = (1 - Rr * g) / (g * (1 - Rr)), valid = g > 1 && Rr * g < 1;
    const enunciado = p(`Una masa unitaria de conductores homogéneos elige los km $x_i$ que maneja. Beneficio marginal $B'(x)=1-x$, costo marginal $c=${c}$ y costo de congestión $T(x_i,x_{-i})=\\gamma x_{-i}x_i$ con $\\gamma=${g}$ (Barahona et al., 2020, según tus apuntes).`);
    return { titulo: 'Congestión: cargo, restricción y exención', enunciado, partes: [
      Q('Obtenga el nivel de manejo sin intervención y el óptimo social (primer mejor). ¿Cuánto se maneja de más?', [['$x^{ni}$', xni], ['$x^{fb}$', xfb], ['Exceso (%)', (xni / xfb - 1) * 100]],
        eq(R`B'(x)-c-\gamma x_{-i}=0\ \Rightarrow\ x^{ni}=\frac{1-c}{1+\gamma}=${L(xni, 3)}`) +
        eq(R`\max_xS(x,x)=(1-c)x-\tfrac{x^2}2-\gamma x^2\ \Rightarrow\ x^{fb}=\frac{1-c}{1+2\gamma}=${L(xfb, 3)}`) +
        p('Se maneja de más porque cada conductor no internaliza el costo de congestión que impone a los demás (doble que el que sufre): la externalidad marginal es $\\gamma x_{-i}$.')),
      Q('Calcule el cargo por congestión pigouviano y el bienestar con y sin él.', [['$\\tau^{fb}$', tau], ['$S^{ni}$', Sni], ['$S^{fb}$', Sfb]],
        eq(R`\tau^{fb}=\gamma\,x^{fb}=${L(tau, 3)}`) +
        eq(R`S^{ni}=\frac{(1-c)^2}{2(1+\gamma)^2}=${L(Sni, 4)},\qquad S^{fb}=${L(Sfb, 4)}`) +
        p('Con el cargo, cada conductor maximiza $B-C-\\tau x-T$ y elige $x^{fb}$: el cargo restaura el primer mejor.')),
      Q(`Sin precios, la autoridad aplica una restricción que racionaliza proporcionalmente: cada conductor puede usar el auto una fracción $R=${Rr}$ de los días. Calcule el bienestar y su derivada respecto de $R$.`, [['$S^r(R)$', Sr], ['$\\partial S^r/\\partial R$', dSdR]],
        eq(R`x^u=\frac{1-c}{1+\gamma R},\qquad S^r(R)=\frac{R(1-c)^2}{2(1+\gamma R)^2}=${L(Sr, 4)}`) +
        eq(R`\frac{\partial S^r}{\partial R}=\frac{(1-c)^2(1-\gamma R)}{2(1+\gamma R)^3}=${L(dSdR, 4)}`) +
        p(dSdR > 0 ? `Como $\\gamma R=${L(g * Rr, 2)}<1$, la derivada es <b>positiva</b>: restringir más (bajar $R$) <b>reduce</b> el bienestar: se destruyen viajes valiosos y se mantienen otros de poco valor.` : `Como $\\gamma R=${L(g * Rr, 2)}>1$, la derivada es negativa: con congestión suficientemente alta, restringir sí mejora el bienestar.`) +
        p('Es el resultado "desagradable" del racionamiento proporcional: solo conviene si la congestión es alta ($\\gamma R>1$).')),
      Q('Con una exención mediante un cargo fijo (como en Bogotá desde 2020), ¿qué fracción de conductores paga? Use la fórmula de tus apuntes.', [['$z^*$', valid ? zs : 0], ['Condiciones interiores (1 = sí)', valid ? 1 : 0]],
        eq(R`z^*=\frac{1-R\gamma}{\gamma(1-R)}=${L(zs, 3)}`) +
        p(valid ? `Hay solución interior ($R\\gamma<1$ y $\\gamma>1$): paga la exención una fracción $${L(zs, 2)}$ de los conductores, los que más valoran sus viajes. La exención introduce un <i>precio</i> al uso del cupo y recupera selección por valor.` : `No hay solución interior ($R\\gamma<1$ y $\\gamma>1$ no se cumplen a la vez): el regulador fija el cargo para que $z^*=0$ (se mantiene la restricción) o $z^*=1$ (se elimina).`) +
        p('En el ajuste de 2021 (cargo por viaje, $p\\ge0$) el bienestar es mayor que con restricción pura, aunque se maneja más; la política se acerca al óptimo basado en precios.'))
    ] };
  }
})();
