// Parte V (segunda tanda): tying y bundling (Whinston, Greenlee et al.), must-have (Ide y Montero) y loss leading (Chen y Rey).
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'tying', nombre: 'Tying y bundling',
    casos: [
      { nombre: 'Whinston (1990): tying irreversible y disuasión de entrada', sel: { t: 'wh' } },
      { nombre: 'Greenlee et al. (2008): tying sin compromiso ex-ante', sel: { t: 'gr' } }
    ],
    gen(sel) { return sel.t === 'wh' ? whinston() : greenlee(); }
  });
  DASH.addFamilia({
    id: 'musthave', nombre: 'Must-have',
    casos: [{ nombre: 'Ide y Montero (2024): producto must-have y políticas', sel: {} }],
    gen() { return musthave(); }
  });
  DASH.addFamilia({
    id: 'lossleading', nombre: 'Loss leading',
    casos: [{ nombre: 'Chen y Rey (2012): venta bajo el costo como discriminación', sel: {} }],
    gen() { return lossleading(); }
  });

  // ================= Whinston =================
  function whinston() {
    const cA = 40, mA = pick([15, 20]), vA = cA + mA, cBI = 40, cE = pick([10, 15, 20]), vB = 70;
    const G = cBI - cE, f = G - mA / 2, pEmax = cBI - mA, gross = pEmax - cE, net = gross - f;
    const piTie = mA + (vB - cBI), piNo = mA;
    const enunciado = p(`Una masa unitaria de consumidores quiere una unidad de $A$ y una de $B$, con valoraciones $v_A=${vA}$ y $v_B=${vB}$. El incumbente $I$ es monopolista de $A$ (costo $c_A=${cA}$) y compite en $B$ con un posible entrante $E$. En $B$, $I$ tiene costo $c_B^I=${cBI}$ y $E$ tiene costo $c_E=${cE}$ (más eficiente), pero debe pagar un costo fijo hundido $f=${L(f)}$ para entrar. Orden: en $t=0$ $I$ decide si ata irreversiblemente $A$ y $B$ (solo vende el paquete); en $t=1$ $E$ decide si entra; en $t=2$ se compite en precios.`);
    return { titulo: 'Whinston (1990): el tying como compromiso', enunciado, partes: [
      Q('Sin tying: ¿entra $E$? Calcule su beneficio neto y el beneficio de $I$.', [['Margen de $E$', G], ['Beneficio neto de $E$', G - f], ['$\\pi_I$', piNo]],
        p('Sin tying, la competencia en $B$ es Bertrand: el precio es el costo de la rival menos eficiente, $c_B^I$, y $E$ gana su ventaja de costo:') +
        eq(R`\pi_E=c_B^I-c_E-f=${cBI}-${cE}-${L(f)}=${L(G - f)}>0\ \Rightarrow\ E\text{ entra}`) +
        eq(R`\pi_I=(v_A-c_A)+0=${L(mA)}`) +
        p('$I$ solo gana el margen de $A$: en $B$ pierde todo (precio igual a su costo).')),
      Q('Con tying irreversible, ¿qué precio máximo puede cobrar $E$ por $B$? ¿Entra?', [['$p_E$ máximo', pEmax], ['Margen de $E$', gross], ['Beneficio neto de $E$', net]],
        p('Si $E$ vende $B$, el consumidor renuncia al bien $A$ (solo se vende en el paquete). Compra al entrante solo si su utilidad no es menor que la del paquete: $v_B-p_E\\ge v_A+v_B-p_{AB}$, es decir $p_E\\le p_{AB}-v_A$.') +
        p(`$I$ puede bajar el precio del paquete hasta su costo, $p_{AB}=c_A+c_B^I=${cA + cBI}$, porque perder un consumidor significa perder la venta de ambos bienes. Entonces:`) +
        eq(R`p_E\le p_{AB}-v_A=c_B^I-(v_A-c_A)=${cBI}-${mA}=${L(pEmax)}`) +
        eq(R`\pi_E=p_E-c_E-f=${L(pEmax)}-${cE}-${L(f)}=${L(net)}<0\ \Rightarrow\ E\text{ no entra}`) +
        p('El tying cambia los incentivos de $I$: como arriesga el margen de $A$ en cada venta de $B$ que pierda, compite en $B$ de forma mucho más agresiva. Anticipando eso, $E$ no entra.')),
      Q('Calcule el costo fijo máximo $f$ para el cual el tying disuade la entrada, y compárelo con el umbral sin tying.', [['$f$ umbral sin tying', G], ['$f$ umbral con tying', G - mA]],
        eq(R`\text{sin tying: entra si }f<c_B^I-c_E=${L(G)};\qquad \text{con tying: entra si }f<c_B^I-c_E-(v_A-c_A)=${L(G - mA)}`) +
        p(`El tying reduce el beneficio bruto del entrante en el margen de $A$ ($${mA}$). Para costos fijos entre ${L(G - mA)} y ${L(G)}, el tying cambia el resultado: sin él habría entrada, con él no. Aquí $f=${L(f)}$ está en ese rango.`)),
      Q('Si el tying disuade, calcule el beneficio de $I$ y compárelo con el de no atar. ¿Es rentable atar?', [['$\\pi_I$ con tying', piTie], ['$\\pi_I$ sin tying', piNo], ['Ganancia', piTie - piNo]],
        eq(R`\pi_I^{tying}=(v_A-c_A)+(v_B-c_B^I)=${L(mA)}+${L(vB - cBI)}=${L(piTie)}`) +
        p('Sin entrada, $I$ vende el paquete a $v_A+v_B$ y captura también el margen de $B$. La ganancia (el margen de $B$) es lo que $I$ logra al excluir a un entrante más eficiente.')),
      Q('¿Por qué el tying debe ser irreversible? ¿Dónde falla la crítica de Chicago?', [],
        p('<b>Compromiso.</b> Si $I$ pudiera deshacer el tying después de la entrada, $E$ lo anticiparía: una vez que $E$ ha pagado $f$, a $I$ le conviene vender $A$ y $B$ por separado y competir en $B$ con margen normal. Por eso Whinston (1990) supone un tying tecnológico (como "quemar las naves"); Nalebuff (2004) muestra que un compromiso a vender solo el paquete hace lo mismo.') +
        p('<b>Chicago.</b> El argumento del "monopolio único" dice que $I$ ya cobra toda la renta de $A$, y atar no puede darle más. Pero el tying no extrae dos veces la renta de $A$: <i>cambia la competencia en $B$</i> y excluye a un rival eficiente. La crítica solo reaparece cuando $I$ puede extraer toda la renta de $A$ por otro medio (por ejemplo, tarifas en dos partes) y el tying deja de agregar nada.'))
    ] };
  }

  // ================= Greenlee et al. =================
  function greenlee() {
    const a = 100, cA = pick([20, 30]), b = pick([60, 70]), cB = pick([10, 20]);
    const al = a - cA, K = b - cB, slack = al * al >= 3 * K * K;
    const pAm = (a + cA) / 2, pBm = (b + cB) / 2;
    const PiNo = al * al / 4, CSno = al * al / 8 + K * K / 2, Wno = CSno + PiNo;
    const rt = Math.sqrt(al * al + K * K);
    const u = slack ? al / 2 : K * al / rt, w = slack ? K / 2 : K * K / rt;
    const pA = a - u, pB = b - w, PiT = (pA - cA) * u + (pB - cB) * w, CST = (u * u + w * w) / 2, WT = CST + PiT;
    const Pi2 = al * al / 2;
    const enunciado = p(`Un único minorista $R$ enfrenta demandas lineales $D_A=${a}-p_A$ y $D_B=${b}-p_B$. El incumbente $I$ produce ambos bienes con costos $c_A=${cA}$ y $c_B=${cB}$ y es el único proveedor de $A$ (el bien <i>esencial</i>); en $B$ existe un borde competitivo que lo ofrece a costo $c_B=${cB}$. $I$ puede ofrecer solo el paquete $(A,B)$ y no puede comprometerse ex-ante a ello. Sea $\\alpha=a-c_A=${al}$ y $K=b-c_B=${K}$.`);
    return { titulo: 'Greenlee et al. (2008): tying sin compromiso ex-ante', enunciado, partes: [
      Q('Sin tying: calcule los precios, el beneficio de $I$, y el excedente del minorista.', [['$p_A^m$', pAm], ['$\\Pi_I$', PiNo], ['Excedente de $R$', CSno]],
        eq(R`p_A^m=\frac{a+c_A}{2}=${L(pAm)},\qquad \Pi_I=\frac{\alpha^2}{4}=${L(PiNo)}`) +
        p('En $B$, el borde fija $p_B=c_B$ y $I$ no gana nada. El excedente del minorista es la suma de ambos:') +
        eq(R`EC=\frac{(a-p_A^m)^2}{2}+\frac{K^2}{2}=\frac{\alpha^2}{8}+\frac{K^2}{2}=${L(CSno)}`)),
      Q('Con tying, $I$ ofrece solo el paquete: si $R$ no lo acepta, no puede comprar $A$ y se queda con el borde en $B$. Plantee el problema de $I$ y resuélvalo.', [['$p_A$', pA], ['$p_B$', pB], ['$\\Pi_I$ con tying', PiT]],
        p('Sea $u=a-p_A$ y $w=b-p_B$. El minorista acepta el paquete si su excedente no es menor que el de comprar solo $B$ al borde:') +
        eq(R`\frac{u^2}{2}+\frac{w^2}{2}\ \ge\ \frac{K^2}{2}`) +
        eq(R`\max_{u,w}\ (\alpha-u)u+(K-w)w`) +
        (slack
          ? p(`Sin la restricción, $I$ elegiría los precios de monopolio en ambos bienes: $u=\\alpha/2$, $w=K/2$. Como $\\alpha^2=${L(al * al, 0)}\\ge3K^2=${L(3 * K * K, 0)}$, la restricción <b>no resta</b>: el excedente en $A$ es tan grande que $I$ puede monopolizar ambos mercados.`) +
            eq(R`p_A=${L(pA)},\quad p_B=\frac{b+c_B}{2}=${L(pB)},\quad \Pi_I=\frac{\alpha^2+K^2}{4}=${L(PiT)}`)
          : p('Con la restricción activa, $u^2+w^2=K^2$ y el beneficio es $\\alpha u+Kw-K^2$, que se maximiza sobre el círculo en') +
            eq(R`u=\frac{K\alpha}{\sqrt{\alpha^2+K^2}}=${L(u)},\quad w=\frac{K^2}{\sqrt{\alpha^2+K^2}}=${L(w)}\ \Rightarrow\ p_A=${L(pA)},\ p_B=${L(pB)}`) +
            eq(R`\Pi_I=K\sqrt{\alpha^2+K^2}-K^2=${L(PiT)}`)) +
        p(`En ambos casos $p_B=${L(pB)}>c_B=${cB}$: el tying permite cobrar sobre el costo en $B$ a pesar del borde competitivo. <b>$I$ no necesita compromiso ex-ante</b>: el paquete es creíble porque $A$ es esencial y controla las opciones del minorista.`)),
      Q('Compare con el caso sin tying: beneficio de $I$, excedente del minorista y bienestar total.', [['$\\Delta\\Pi_I$', PiT - PiNo], ['$EC$ con tying', CST], ['$W$ con tying', WT], ['$W$ sin tying', Wno]],
        eq(R`\Delta\Pi_I=${L(PiT)}-${L(PiNo)}=${L(PiT - PiNo)},\qquad EC^{tying}=\frac{u^2+w^2}{2}=${L(CST)}\ \text{vs.}\ ${L(CSno)}`) +
        eq(R`W^{tying}=EC+\Pi_I=${L(WT)}\ \ \text{vs.}\ \ W^{sin}=${L(Wno)}`) +
        p(`El tying sube el beneficio de $I$ (${L(PiT - PiNo)}) pero reduce el excedente del minorista y el bienestar total: ${WT < Wno ? 'hay una pérdida neta de bienestar' : 'el efecto sobre el bienestar total es ambiguo'}. Además el borde pierde sus ventas en $B$: <b>foreclosure</b>.`)),
      Q('Suponga que $I$ puede cobrar una tarifa en dos partes en $A$. ¿Cambia el análisis?', [['$\\Pi_I$ con 2PT, sin tying', Pi2], ['$\\Pi_I$ con tying lineal', PiT]],
        p('Con una tarifa en dos partes $(w_A=c_A,\\ F_A)$, $I$ extrae todo el excedente del minorista en $A$:') +
        eq(R`w_A=c_A,\qquad F_A=\frac{\alpha^2}{2}\ \Rightarrow\ \Pi_I=\frac{\alpha^2}{2}=${L(Pi2)}`) +
        p(`Esto supera al tying lineal (${f2(PiT)}) y, una vez extraída toda la renta de $A$, <b>no hay renta adicional</b> que $I$ pueda usar para forzar un sobreprecio en $B$: el tying deja de ser rentable y $B$ queda competitivo ($p_B=c_B$). Reaparece la crítica de Chicago: "no se pueden obtener las rentas monopólicas dos veces". El tying solo importa cuando hay <b>renta no extraída</b> en $A$ (por ejemplo, porque $I$ no puede usar tarifas en dos partes).`))
    ] };
  }

  // ================= Must-have =================
  function musthave() {
    const a = 100, cA = pick([20, 30]), b = pick([60, 70]), cB = pick([10, 20]);
    const al = a - cA, K = b - cB, slack = al * al >= 3 * K * K, rt = Math.sqrt(al * al + K * K);
    const u = slack ? al / 2 : K * al / rt, w = slack ? K / 2 : K * K / rt;
    const pA = a - u, pB = b - w, Pi = (pA - cA) * u + (pB - cB) * w, CS = (u * u + w * w) / 2;
    const PiP = al * al / 4, CSP = al * al / 8 + K * K / 2;
    const enunciado = p(`Un fabricante $M$ produce $A$ (costo $c_A=${cA}$) y $B$ (costo $c_B=${cB}$) y los vende a dos distribuidores que compiten a la Bertrand por consumidores que hacen <i>one-stop shopping</i>. Las demandas finales son lineales: $Q_A=${a}-p_A$ y $Q_B=${b}-p_B$. En $B$ hay un borde competitivo con costo $c_B$. $A$ es un <b>must-have</b>: el distribuidor que no lo ofrece pierde todos los consumidores. Sea $\\alpha=a-c_A=${al}$ y $K=b-c_B=${K}$.`);
    return { titulo: 'Ide y Montero (2024): productos must-have', enunciado, partes: [
      Q('Sin must-have ($A$ no es indispensable), ¿puede $M$ monopolizar $B$? Describa el equilibrio.', [['$p_B$', cB], ['$\\Pi_M$ en $B$', 0]],
        p('Sin un producto que canalice todo el tráfico, cualquier aumento del precio mayorista de $B$ eleva el pago de reserva del distribuidor más rápido que las ganancias del canal, y el borde (a $c_B$) disciplina. El equilibrio es $w_B=c_B$, $p_B=c_B$ y $M$ gana cero en $B$ (Proposición 1).')),
      Q('Con $A$ must-have, $M$ ofrece el paquete $(A,B)$. Plantee la restricción de participación y encuentre los precios óptimos.', [['$p_A$', pA], ['$p_B$', pB], ['$\\Pi_M$', Pi], ['Excedente del consumidor', CS]],
        p('Un distribuidor que rechaza el paquete queda fuera por one-stop shopping, así que acepta mientras el excedente de los consumidores con el paquete no sea menor que el de ir al borde en $B$:') +
        eq(R`v_A(p_A)+v_B(p_B)\ \ge\ v_B(c_B),\qquad v_k(p)=\frac{(a_k-p)^2}{2}`) +
        (slack
          ? p(`Se cumple $v_A(p_A^m)+v_B(p_B^m)\\ge v_B(c_B)$ (equivalentemente $\\alpha^2\\ge3K^2$: ${L(al * al, 0)}\\ge${L(3 * K * K, 0)}$), de modo que $M$ <b>monopoliza ambos mercados</b>:`) +
            eq(R`p_A=${L(pA)},\quad p_B=${L(pB)},\quad \Pi_M=\frac{\alpha^2+K^2}{4}=${L(Pi)},\quad EC=${L(CS)}`)
          : p('La restricción obliga a "equilibrar" los precios (precios de Ramsey): bajar el de $A$ por debajo de monopolio para poder subir el de $B$.') +
            eq(R`u=\frac{K\alpha}{\sqrt{\alpha^2+K^2}},\ w=\frac{K^2}{\sqrt{\alpha^2+K^2}}\ \Rightarrow\ p_A=${L(pA)},\ p_B=${L(pB)},\ \Pi_M=${L(Pi)},\ EC=${L(CS)}`))),
      Q('Se prohíben el tying y las exclusividades, pero $M$ puede negarse a vender. ¿Cambia el resultado?', [['$\\Pi_M$', Pi], ['Excedente del consumidor', CS]],
        p('<b>No cambia.</b> Aunque el paquete esté prohibido, $M$ puede negarse a abastecer $A$ a uno de los distribuidores. Ese distribuidor pierde a todos los consumidores (one-stop shopping), y con un solo distribuidor activo, $M$ usa una tarifa en dos partes para extraer la renta del must-have y de $B$. El resultado es equivalente al de laissez-faire:') +
        eq(R`\Pi_M=${L(Pi)},\qquad EC=${L(CS)}`)),
      Q('Ahora se prohíbe además la negativa a vender y la discriminación entre distribuidores. Calcule precios, beneficio y excedente del consumidor, y el cambio respecto de laissez-faire.', [['$p_A$', pAm(a, cA)], ['$p_B$', cB], ['$\\Pi_M$', PiP], ['$EC$', CSP], ['$\\Delta EC$', CSP - CS]],
        p('Si $M$ debe vender $A$ a todos en el mismo contrato y no puede negarse, pierde la capacidad de usar el must-have para controlar $B$: el borde disciplina otra vez.') +
        eq(R`p_A=p_A^m=${L(pAm(a, cA))},\qquad p_B=c_B=${cB},\qquad \Pi_M=\frac{\alpha^2}{4}=${L(PiP)},\qquad EC=\frac{\alpha^2}{8}+\frac{K^2}{2}=${L(CSP)}`) +
        p(`El excedente del consumidor sube en ${L(CSP - CS)} respecto de laissez-faire. La política efectiva combina <b>ban de tying o exclusividades</b> con <b>prohibición de negarse a vender y de discriminar</b>; una prohibición aislada del tying es inefectiva.`))
    ] };
  }
  const pAm = (a, cA) => (a + cA) / 2;

  // ================= Loss leading =================
  function lossleading() {
    const uA = 10, cf = 2, uB = pick([6, 7]), s = uB - cf + pick([0, 1]), cL = pick([3, 4]), th = 0.5;
    const ok = s >= uB - cf;          // los consumidores de costo alto no compran en el fringe
    const pm = uA + uB - s, piAlone = pm - cL;
    const piAlt = (1 - th) * (uA + uB - cL);
    const pAns = pm - cL, piNS = pAns;                           // sin loss leading: p_B = c_L
    const pAs = Math.min(uA, pm - cf), piS = (1 - th) * pAs + th * (pAs + cf - cL);
    const csLow_ns = (uA - pAns) + (uB - cf), csLow_s = (uA - pAs) + (uB - cf), csHigh = pm >= 0 ? uA + uB - pm : 0;
    const enunciado = p(`Un gran retailer $L$ vende $A$ y $B$ ($c_A=0$, $c_B^L=${cL}$). Un fringe de retailers pequeños $S$ vende solo $B$ a costo $c_B^f=${cf}$. Cada consumidor desea a lo más una unidad de $A$ y una de $B$, con valoraciones $u_A=${uA}$ y $u_B=${uB}$. Hay un costo de compra (traslado) adicional $s$ por visitar una segunda tienda: la mitad de los consumidores tiene $s=${s}$ (alto) y la otra mitad $s=0$ (bajo). $L$ fija precios $p_A$ y $p_B$.`);
    return { titulo: 'Chen y Rey (2012): loss leading como discriminación', enunciado, partes: [
      Q('Si $L$ estuviera solo en el mercado, ¿qué precio cobra por el paquete y cuál es su beneficio?', [['$p^m$ (paquete)', pm], ['$\\pi_L$', piAlone]],
        eq(R`p^m=u_A+u_B-s=${uA}+${uB}-${s}=${L(pm)}\ \Rightarrow\ \pi_L=p^m-c_B^L=${L(piAlone)}`) +
        p(`Cobrar $p=u_A+u_B=${uA + uB}$ vendería solo a los consumidores de bajo costo: $\\tfrac12(${uA + uB}-${cL})=${L(piAlt)}$ ${piAlt < piAlone ? 'es menor' : 'no es menor'}. Se vende a todos al precio $p^m$.`)),
      Q('Entra el fringe $S$. Si $L$ no vende bajo el costo ($p_B=c_B^L$), ¿qué cobra por $A$ y cuánto gana?', [['$p_A$', pAns], ['$\\pi_L$', piNS]],
        p('Los consumidores de bajo costo compran $B$ al fringe ($c_B^f$ es menor que $c_B^L$) y solo compran $A$ a $L$; los de costo alto compran todo en $L$. Si $L$ mantiene el precio total $p^m$:') +
        eq(R`p_B=c_B^L=${cL},\quad p_A=p^m-c_B^L=${L(pAns)},\quad \pi_L=p_A=${L(piNS)}`) +
        p('El beneficio es igual al del monopolio: el fringe no lo afecta, porque $L$ ya extraía todo con su paquete.')),
      Q('$L$ vende $B$ bajo su costo (a $c_B^f$) y sube el precio de $A$. Calcule precios y beneficio. ¿Es rentable el loss leading?', [['$p_B$', cf], ['$p_A$', pAs], ['$\\pi_L$', piS], ['Ganancia vs. sin loss leading', piS - piNS]],
        p(`Con $p_B=c_B^f=${cf}<c_B^L=${cL}$ ($L$ pierde ${L(cL - cf)} por cada $B$) y manteniendo el precio total $p^m$ para los de costo alto (que no se cambian al fringe porque ${ok ? '$u_B-c_B^f-s\\le0$' : '$u_B-c_B^f-s>0$ (<b>no se cumple</b>)'}), $L$ sube el precio de $A$:`) +
        eq(R`p_A=\min\{u_A,\ p^m-c_B^f\}=${L(pAs)}`) +
        eq(R`\pi_L=\tfrac12\,p_A+\tfrac12\,(p_A+p_B-c_B^L)=\tfrac12(${L(pAs)})+\tfrac12(${L(pAs + cf - cL)})=${L(piS)}`) +
        p(`El beneficio sube de ${f2(piNS)} a ${f2(piS)}: <b>el loss leading es rentable</b> gracias a la presencia del fringe. Es una forma de <i>discriminación (screening)</i>: separa a los consumidores de bajo costo de traslado, que sí compran $B$ en el fringe, de los de costo alto, y extrae más de los primeros por medio de $A$. No hay "recoupment" posterior como en la depredación.`)),
      Q('Calcule el efecto sobre los consumidores. ¿Quién gana y quién pierde?', [['Excedente de bajo costo sin LL', csLow_ns], ['Excedente de bajo costo con LL', csLow_s], ['Excedente de costo alto', csHigh]],
        eq(R`EC_{bajo}^{sin}=(u_A-p_A^{ns})+(u_B-c_B^f)=${L(csLow_ns)},\qquad EC_{bajo}^{LL}=(u_A-p_A^{s})+(u_B-c_B^f)=${L(csLow_s)}`) +
        eq(R`EC_{alto}=u_A+u_B-p^m=s=${L(csHigh)}\ \text{(sin cambio)}`) +
        p(`Los consumidores de bajo costo pierden ${L(csLow_ns - csLow_s)} por unidad, y los de costo alto no cambian. $L$ gana a costa de ellos y el fringe, aunque no sale del mercado, ve reducido su margen. <b>Aunque no hay intención predatoria</b>, hay daño al consumidor y a los rivales: una práctica que parece "precios bajos" es explotación vía discriminación.`)),
      Q('¿Qué la distingue de la depredación y qué implica para la política de competencia?', [],
        p('En la depredación hay sacrificio de beneficios <i>para excluir</i> a un rival y recuperar el sacrificio después (recoupment). Aquí el rival no sale, no hay recoupment posterior y la pérdida en $B$ se compensa de inmediato con el mayor margen de $A$. Los tests de depredación por precio-costo no capturan el daño: se requiere un análisis de efectos sobre consumidores y rivales. El caso ilustra por qué la autoridad (por ejemplo, la <i>Competition Commission</i> del Reino Unido en supermercados) debe distinguir entre competencia intensa y explotación.'))
    ] };
  }
})();
