// Pendientes: extensiones de Hotelling (Salop, competencia que sube precios, búsqueda), precios de lista (Cussen–Montero),
// shopping costs y conglomerados (guía final P7), exclusión dinámica con descuentos (guía final P8) y colusión contra el regulador ambiental.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const f2 = x => D.fmt(x, 2);
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  DASH.addFamilia({
    id: 'hotelling2', nombre: 'Extensiones de Hotelling',
    casos: [
      { nombre: 'Ciudad circular de Salop: $N$ firmas y entrada libre', sel: { t: 's' } },
      { nombre: 'Competencia que aumenta precios (monopolio local vs. duopolio)', sel: { t: 'm' } },
      { nombre: 'Fricciones de búsqueda: más tiendas, precios más altos', sel: { t: 'b' } }
    ],
    gen(sel) { return { s: salop, m: monoLocal, b: busqueda }[sel.t](); }
  });
  DASH.addFamilia({
    id: 'listas', nombre: 'Precios de lista (Cussen y Montero)',
    casos: [{ nombre: 'Precios de lista, borde competitivo y negociación bilateral', sel: {} }],
    gen() { return listas(); }
  });
  DASH.addFamilia({
    id: 'shopping', nombre: 'Shopping costs y conglomerados',
    casos: [{ nombre: 'Conglomerado que vende paquetes con costos de visita (guía final, P7)', sel: {} }],
    gen() { return shopping(); }
  });
  DASH.addFamilia({
    id: 'dinamica', nombre: 'Exclusión dinámica',
    casos: [{ nombre: 'Descuentos por unidad en dos períodos (guía final, P8)', sel: {} }],
    gen() { return dinamica(); }
  });
  DASH.addFamilia({
    id: 'colamb', nombre: 'Colusión contra el regulador',
    casos: [{ nombre: 'Colusión en el cumplimiento ambiental y multas collusion-proof', sel: {} }],
    gen() { return colamb(); }
  });

  // ================= Salop =================
  function salop() {
    const t = pick([2, 4]), c = pick([2, 4]), N = pick([3, 4, 6]), N0 = pick([3, 4, 5]), F = t / (N0 * N0);
    const pS = c + t / N, pi = t / (N * N), Nst = Math.sqrt(t / F), No = Math.sqrt(t / (4 * F));
    const enunciado = p(`Hay $N=${N}$ firmas equiespaciadas en un círculo de longitud 1 con consumidores uniformes (ciudad de Salop), costo marginal $c=${c}$, costo de transporte lineal $t=${t}$ y mercado cubierto ($v$ alto). Cada firma compite con sus dos vecinas.`);
    return { titulo: 'Ciudad circular de Salop', enunciado, partes: [
      Q('Obtenga la demanda de la firma $i$ y el equilibrio simétrico de precios.', [['$p^*$', pS], ['$\\pi$ por firma (sin costo fijo)', pi]],
        eq(R`D_i=\frac1N+\frac{p_{i+1}+p_{i-1}-2p_i}{2t},\qquad \pi_i=(p_i-c)D_i`) +
        eq(R`\frac{\partial\pi_i}{\partial p_i}=D_i-\frac{p_i-c}{t}=0\ \Rightarrow\ p_i=c+\frac tN+\frac{p_{i+1}+p_{i-1}-2p_i}{2}`) +
        eq(R`p_i=p:\quad p^*=c+\frac tN=${L(pS, 3)},\qquad \pi=\frac{t}{N^2}=${L(pi, 3)}`) +
        p('El precio cae con más entrada, pero la competencia es <b>local</b>: cada firma compite directamente solo con sus dos vecinas.')),
      Q(`Con un costo fijo de entrada $F=${L(F, 3)}$ y entrada libre, ¿cuántas firmas hay en equilibrio?`, [['$N^*$', Nst]],
        eq(R`\frac{t}{N^2}-F=0\ \Rightarrow\ N^*=\sqrt{\frac tF}=${L(Nst, 2)}`) +
        p('La entrada continúa mientras el beneficio operativo cubre el costo fijo.')),
      Q('Compare con el óptimo social, que minimiza los costos de transporte más los costos fijos: $\\min_N\\ \\frac{t}{4N}+NF$. ¿Hay entrada excesiva?', [['$N^o$', No], ['$N^*/N^o$', Nst / No]],
        eq(R`-\frac{t}{4N^2}+F=0\ \Rightarrow\ N^o=\sqrt{\frac{t}{4F}}=${L(No, 2)}=\frac{N^*}{2}`) +
        p('Hay <b>entrada excesiva</b>: el equilibrio tiene el doble de firmas que el óptimo (el entrante no internaliza que roba clientes a sus vecinas), una versión del "exceso de entrada" (Mankiw y Whinston, 1986).'))
    ] };
  }

  // ================= Competencia que sube precios =================
  function monoLocal() {
    const t = pick([2, 4]), c = pick([2, 4]), k = pick([0.8, 1.2, 1.6]), vc = k * t, v = c + vc;
    const pm = (v + c) / 2, xm = vc / (2 * t), pim = vc * vc / (4 * t), pd = c + t;
    const CSm = vc * vc / (8 * t), CSd = vc - 5 * t / 4;
    const enunciado = p(`Una línea de largo 1 con consumidores uniformes. Un monopolio local está en $x=0$; la utilidad de comprar es $v-p-tx$ con $v=${L(v, 2)}$ (de modo que $v-c=${L(vc, 2)}<2t$, el mercado no está cubierto), $c=${c}$ y $t=${t}$. Luego entra una segunda firma en $x=1$ y el mercado queda cubierto.`);
    return { titulo: 'Competencia que aumenta precios', enunciado, partes: [
      Q('Calcule el precio, la cobertura y el beneficio del monopolio local.', [['$p^m$', pm], ['$x^m$ (cobertura)', xm], ['$\\pi^m$', pim]],
        eq(R`\max_p\ (p-c)\frac{v-p}{t}\ \Rightarrow\ p^m=\frac{v+c}{2}=${L(pm, 3)},\quad x^m=\frac{v-c}{2t}=${L(xm, 3)}<1,\quad \pi^m=\frac{(v-c)^2}{4t}=${L(pim, 3)}`)),
      Q('Calcule el precio de duopolio (con cobertura total y firmas en los extremos) y compárelo con el del monopolio.', [['$p^D$', pd], ['$p^D-p^m$', pd - pm]],
        eq(R`p^D=c+t=${L(pd, 3)}\ \Rightarrow\ p^D-p^m=${L(pd - pm, 3)}`) +
        p(`Como $v-c=${L(vc, 2)}<2t$, el monopolista cobra <b>menos</b> que el precio de duopolio: $p^m=\\frac{v+c}2<c+t=p^D$. El monopolista baja el precio para ampliar la cobertura; con dos firmas, cada una atiende un lado y no necesita ampliar, así que sube. La entrada <b>sube</b> el precio.`)),
      Q('Compare el excedente de los consumidores antes y después de la entrada.', [['$EC$ monopolio', CSm], ['$EC$ duopolio', CSd]],
        eq(R`EC^m=\frac{(v-c)^2}{8t}=${L(CSm, 3)},\qquad EC^D=v-p^D-\frac t4=${L(CSd, 3)}`) +
        p(CSd < CSm ? 'El consumidor <b>pierde</b> con la entrada, aunque se atiende a más consumidores: el aumento de precio supera la ganancia de cobertura.' : 'El consumidor gana con la entrada: la ganancia de cobertura supera el aumento de precio.') +
        p('<b>Condición general:</b> cuando las mejores respuestas son crecientes (complementariedad estratégica) y la entrada cambia con quién compite cada firma, el precio puede subir. Hay evidencia de episodios así (antiácidos, marcas propias en alimentos, comida rápida, según tus apuntes).'))
    ] };
  }

  // ================= Búsqueda =================
  function busqueda() {
    const c = pick([10, 20]), e0 = pick([3, 4]), e1 = e0 - pick([0.5, 1]);
    const p0 = e0 / (e0 - 1) * c, p1 = e1 / (e1 - 1) * c;
    const enunciado = p(`Una firma con costo marginal $c=${c}$ fija el margen óptimo frente a una demanda con elasticidad percibida $\\varepsilon$. Antes de la entrada de nuevas tiendas, $\\varepsilon_0=${e0}$. Con más tiendas, parte de los consumidores deja de comparar (menos búsqueda) y la elasticidad percibida cae a $\\varepsilon_1=${L(e1, 1)}$.`);
    return { titulo: 'Fricciones de búsqueda', enunciado, partes: [
      Q('Calcule el precio óptimo antes y después, y el cambio porcentual.', [['$p_0$', p0], ['$p_1$', p1], ['Cambio (%)', (p1 / p0 - 1) * 100]],
        eq(R`p^*=\frac{\varepsilon}{\varepsilon-1}\,c:\quad p_0=${L(p0, 2)},\qquad p_1=${L(p1, 2)}`) +
        p(`El precio sube ${L((p1 / p0 - 1) * 100, 1)} % al caer la elasticidad percibida, aunque haya más competidores.`)),
      Q('Distinga las dos explicaciones de que la entrada suba precios: cambio en la red de sustitución y fricciones de búsqueda. ¿Cómo se distinguirían empíricamente?', [],
        p('<b>(i) Red de sustitución:</b> la entrada cambia con quién compite cada firma (roba clientes a los vecinos y no al incumbente focal) y las mejores respuestas crecientes empujan los precios al alza. <b>(ii) Búsqueda:</b> con más tiendas, los consumidores comparan menos, reduciendo la elasticidad percibida.') +
        p('Para distinguirlas se estiman las pendientes de mejor respuesta (complementariedad) y el efecto de la entrada sobre elasticidades y participaciones; si la entrada baja la elasticidad sin cambiar la red de sustitución, es búsqueda. Según tus apuntes, también se pondera la distancia por flujos efectivos (rutas) y se testea la "competencia que sube precios".'))
    ] };
  }

  // ================= Listas =================
  function listas() {
    const enunciado = p('Tres comentes sobre Cussen y Montero (2023, 2024) a partir de los exámenes de tus apuntes. El marco: proveedores que fijan precios de lista públicos, compradores que negocian bilateralmente y, en algunos casos, un borde competitivo de pequeños compradores.');
    return { titulo: 'Precios de lista: ¿qué rol juegan?', enunciado, partes: [
      Q('A primera vista, que los proveedores fijen precios de lista altos que excluyen al borde de pequeños compradores parece contradictorio con que dicho borde sea necesario para sostener la colusión. Comente.', [],
        p('<b>Se resuelve porque el borde no necesita ser <i>activo</i>, solo <i>creíble</i>.</b> En equilibrio colusivo, los proveedores pueden fijar un precio de lista por encima del precio aguas abajo porque:') +
        '<ul><li>el borde de pequeños compradores sigue existiendo <i>fuera de equilibrio</i>, como amenaza disciplinante ante una desviación;</li><li>un precio de lista alto y público funciona como mecanismo de <b>coordinación</b> entre proveedores: al renunciar a servir al borde reducen la presión competitiva y facilitan la estabilidad del cartel.</li></ul>' +
        p('El borde es una amenaza fuera de equilibrio, no necesariamente una demanda activa en equilibrio.')),
      Q('Crítica: en ambientes donde solo hay grandes compradores que negocian bilateralmente, los precios de lista no juegan ningún rol. ¿No podrían servir como outside option si la negociación falla? Comente.', [],
        p('Cussen y Montero muestran que cuando solo hay grandes compradores que negocian bilateralmente, los precios de lista <b>pierden relevancia</b> porque no existe un mercado <i>spot</i> donde comprar al precio de lista (no hay borde competitivo) y el precio negociado surge endógenamente del poder de negociación bilateral: el precio de lista no disciplina.') +
        p('Si existiera un <b>borde competitivo</b> de pequeños compradores dispuestos a comprar a ese precio, el precio de lista sí sería una outside option, fortalecería la posición negociadora del proveedor y facilitaría la colusión. Los precios de lista solo cumplen un rol estratégico cuando hay <b>demanda residual externa</b> que les da contenido económico.')),
      Q('¿Qué conexión hay con la negociación Nash-en-Nash de la sección de relaciones verticales y con la política de competencia?', [],
        p('Tus apuntes señalan que Crawford y Yurukoglu (2012) y Cussen y Montero (2024) resuelven el equilibrio de negociación simultánea como un <b>Nash-en-Nash</b> entre múltiples enlaces verticales. La integración aguas arriba eleva precios si los productos son sustitutos y los reduce si son complementarios. Para la política de competencia, los precios de lista públicos pueden facilitar la coordinación entre proveedores (transparencia), un motivo para mirar su publicación y el rol del borde competitivo.'))
    ] };
  }

  // ================= Shopping =================
  function shopping() {
    const sb = pick([3, 6, 9]), c = pick([2, 4]);
    const sst = sb / 3, PA = 2 * c + 2 * sb / 3, pB = c + sb / 6, piA = 4 * sb / 9, piB = sb / 18;
    const cost1 = sb, cost2 = 5 * sb / 9, dCS = -sb / 9, dW = 4 * sb / 9;
    const enunciado = p(`Dos mercados no relacionados (ropa y alimentos); en cada uno hay dos empresas que compiten a la Bertrand con costo marginal $c=${c}$: $A_1,B_1$ y $A_2,B_2$. Una masa unitaria de consumidores quiere una unidad de cada producto, valorada en $v$ (alto). Cada visita a una tienda cuesta un <i>shopping cost</i> $s\\sim U[0,${sb}]$. Se pregunta qué ocurre si $A_1$ y $A_2$ forman un conglomerado que vende solo el paquete.`);
    return { titulo: 'Shopping costs y conglomerados', enunciado, partes: [
      Q('Con cuatro empresas independientes, obtenga los precios y el costo de visitas esperado de un consumidor.', [['Precio', c], ['Costo esperado de visitas', cost1]],
        eq(R`p_{A_1}=p_{B_1}=p_{A_2}=p_{B_2}=c,\qquad u(s)=2v-2c-2s,\qquad E[2s]=${L(cost1)}`) +
        p('Cada consumidor visita dos tiendas (una por producto) y paga dos veces el costo de visita: es el Bertrand clásico en cada mercado.')),
      Q('$A$ vende solo el paquete a precio $P_A$ y $B_1,B_2$ fijan $p_B$. Encuentre el umbral $s^*$ de costo de visita y el equilibrio (con el sistema de la guía).', [['$s^*$', sst], ['$P_A$', PA], ['$p_B$', pB]],
        p('Un consumidor compra el paquete de $A$ si $2v-P_A-s\\ge2v-2p_B-2s$, es decir, si $s\\ge s^*=P_A-2p_B$. Con $F(s)=s/\\bar s$, las condiciones de la guía son:') +
        eq(R`\text{A: } 1-F(s^*)=(P_A-2c)f(s^*),\qquad \text{B: } F(s^*)=2(p_B-c)f(s^*),\qquad s^*=P_A-2p_B`) +
        eq(R`\bar s-s^*=P_A-2c,\quad s^*=2(p_B-c)\ \Rightarrow\ s^*=\frac{\bar s}{3},\quad P_A=2c+\frac{2\bar s}{3}=${L(PA, 3)},\quad p_B=c+\frac{\bar s}6=${L(pB, 3)}`) +
        p('Nota: la condición de $B_k$ usa $\\partial s^*/\\partial p_B=-2$ (los dos precios de $B$ se mueven juntos), como en la solución de la guía.')),
      Q('¿El precio del paquete es mayor o menor que la suma de los precios individuales? ¿Es rentable la fusión de $A_1$ y $A_2$?', [['$P_A-2p_B$', PA - 2 * pB], ['$\\pi_A$', piA], ['$\\pi_B$ por empresa', piB]],
        eq(R`P_A-2p_B=s^*=${L(PA - 2 * pB, 3)}>0`) +
        eq(R`\pi_A=(P_A-2c)[1-F(s^*)]=\frac{2\bar s}{3}\cdot\frac23=${L(piA, 3)},\qquad \pi_{B_k}=(p_B-c)F(s^*)=${L(piB, 3)}`) +
        p('El paquete cuesta <b>más</b> que la suma: el conglomerado cobra una prima por ahorrar un costo de visita. Antes de la fusión $A_1$ y $A_2$ ganaban cero (Bertrand); ahora ganan ' + L(piA, 3) + ': la fusión es <b>rentable</b>. Además, las empresas $B$ ganan algo porque el conglomerado ya no compite a precio de costo.')),
      Q('Calcule el efecto sobre el costo total de visitas, el excedente de los consumidores y el bienestar total.', [['Costo de visitas después', cost2], ['$\\Delta$ excedente consumidores', dCS], ['$\\Delta$ bienestar total', dW]],
        eq(R`E[\text{visitas}]=\int_0^{\bar s/3}\!2s\,\frac{ds}{\bar s}+\int_{\bar s/3}^{\bar s}\!s\,\frac{ds}{\bar s}=${L(cost2, 3)}\ <\ ${L(cost1, 3)}`) +
        eq(R`\Delta W=${L(cost1 - cost2, 3)},\qquad \text{beneficios}=\pi_A+2\pi_B=${L(piA + 2 * piB, 3)}\ \Rightarrow\ \Delta EC=\Delta W-\text{beneficios}=${L(dCS, 3)}`) +
        p('El bienestar total <b>sube</b> (menos costos de visita por el one-stop shopping) pero el excedente de los consumidores <b>baja</b>: el conglomerado captura más que el ahorro. Con un estándar de bienestar del consumidor, la autoridad rechazaría la fusión; con un estándar de bienestar total, la aprobaría. Si se prohíbe el bundling pero el conglomerado sigue existiendo, el consumidor aún ahorra una visita, pero se pierde el instrumento de fijar el precio del paquete.'))
    ] };
  }

  // ================= Dinámica =================
  function dinamica() {
    const cI = 10, dl = pick([4, 6]), cE = cI - dl, k = pick([1.2, 1.5, 1.8]), F = k * dl;
    const p2 = cE + F, p1 = F + 2 * cE - cI, pi = 2 * F - 3 * dl, d = dl;
    const rent = F > 1.5 * dl;
    const enunciado = p(`Un incumbente $I$ (costo $c_I=${cI}$) y un entrante potencial $E$ (costo $c_E=${cE}$, costo fijo hundido $F=${L(F, 2)}$) compiten a la Bertrand con producto homogéneo y mercado de masa 1, durante dos períodos sin descuento. $E$ puede entrar en $t=1$ o en $t=2$. Se cumple $c_I-c_E<F<2(c_I-c_E)$: con dos períodos de rentas $E$ entra; con uno solo, no.`);
    return { titulo: 'Exclusión dinámica con descuentos por unidad', enunciado, partes: [
      Q('Si $E$ no entró en $t=1$, ¿qué precio fija $I$ en $t=2$ para disuadir la entrada?', [['$p_I^2$', p2]],
        eq(R`\pi_E^2=(p_E-c_E)-F\ge0\iff p_E\ge c_E+F\ \Rightarrow\ p_I^2=c_E+F-\varepsilon=${L(p2, 2)}`) +
        p('El precio límite deja a $E$ justo con beneficio cero si entra: no entra.')),
      Q('Obtenga el precio de $I$ en $t=1$ (el descuento por unidad) que hace indiferente a $E$ entre entrar en $t=1$ y no entrar.', [['$d^*=c_I-c_E$', d], ['$p_I^1$', p1]],
        p('Si $E$ entra en $t=1$ ganará, tras hundir $F$, el margen $c_I-c_E$ en $t=2$ (competencia con $I$ a precio $c_I$):') +
        eq(R`(p_I^1-c_E)+(c_I-c_E)-F=0\ \Rightarrow\ p_I^1=F+2c_E-c_I=${L(p1, 2)}`) +
        eq(R`d^*=p_I^2-p_I^1=c_I-c_E=${L(d, 2)}`) +
        p('El descuento por unidad es el mínimo que quita el incentivo de entrar en $t=1$.')),
      Q('Calcule el beneficio de $I$ con este esquema y compárelo con no excluir. ¿Cuándo es rentable?', [['$\\Pi_I$ con exclusión', pi], ['$\\Pi_I$ sin exclusión', 0], ['Umbral $F>\\tfrac32(c_I-c_E)$', 1.5 * dl]],
        eq(R`\Pi_I=(p_I^1-c_I)+(p_I^2-c_I)=2F-3(c_I-c_E)=${L(pi, 2)}`) +
        p(`Sin exclusión, $E$ entra y $I$ obtiene prácticamente cero. El esquema es rentable si $F>\\tfrac32(c_I-c_E)=${L(1.5 * dl, 2)}$; aquí $F=${L(F, 2)}$, luego ${rent ? '<b>es rentable</b>' : (F === 1.5 * dl ? 'el beneficio es cero' : '<b>no es rentable</b>')}.`)),
      Q('¿Es el precio de $I$ en $t=1$ predatorio? ¿Qué lo distingue de la depredación clásica?', [['$p_I^1-c_I$', p1 - cI]],
        eq(R`p_I^1-c_I=F-2(c_I-c_E)=${L(p1 - cI, 2)}<0`) +
        p('Sí, es un precio bajo el costo. Pero no sigue la lógica de "predar hoy para monopolizar mañana": en $t=2$ el incumbente cobra solo el precio límite ($c_E+F$), que sigue disciplinado por la amenaza de entrada. Las rentas que financian la pérdida de $t=1$ salen del precio límite de $t=2$. Muestra que con descuentos por unidad (no lump-sum) puede haber exclusión en un entorno dinámico.')),
      Q('¿Qué pasa si $F>2(c_I-c_E)$ o si $F<c_I-c_E$?', [],
        p('<b>$F>2(c_I-c_E)$:</b> el entrante es demasiado ineficiente: no entraría ni con dos períodos de rentas, aun si $I$ cobrara $c_I$; la ausencia de entrada se explica por $F$ y no hay nada que excluir. <b>$F<c_I-c_E$:</b> el entrante es tan eficiente que un solo período de rentas cubre $F$; aunque $I$ predara en $t=1$, $E$ entraría en $t=2$ y la exclusión mediante descuentos no es viable.'))
    ] };
  }

  // ================= Colusión contra el regulador =================
  function colamb() {
    const a = pick([10, 12]), d = pick([4, 5]), pr = 0.2, F0 = pick([15, 20]), N = pick([2, 3]);
    const sInd = pr * F0, sCol = sInd / N;
    const B = e => a * e - e * e / 2, eInd = a - sInd, eCol = a - sCol, eOpt = a - d;
    const PSi = B(eInd) - sInd * eInd, PSc = B(eCol) - sCol * eCol, Wf = e => B(e) - d * e;
    const Fcp = d * N / pr;
    const enunciado = p(`Cada firma elige emisiones $e$ con beneficio privado $B(e)=${a}e-e^2/2$. El regulador detecta el incumplimiento con probabilidad $p=${pr}$ y la multa es $F=${F0}$ por unidad emitida, de modo que la sanción esperada es $s=pF$ por unidad. El daño social es $d=${d}$ por unidad. Con colusión entre $N=${N}$ firmas, la responsabilidad se diluye: la sanción por firma cae a $pF/N$ (según los comentes de tus apuntes, Ale-Chilet et al.).`);
    return { titulo: 'Colusión contra el regulador (cumplimiento ambiental)', enunciado, partes: [
      Q('Obtenga las emisiones de una firma que decide sola y las del óptimo social.', [['$e^{ind}$', eInd], ['$e^*$ (óptimo social)', eOpt], ['Sanción esperada $pF$', sInd]],
        eq(R`B'(e)=s\ \Rightarrow\ a-e=pF\ \Rightarrow\ e^{ind}=${a}-${L(sInd, 2)}=${L(eInd, 2)}`) +
        eq(R`e^*=a-d=${L(eOpt, 2)}`) +
        p(sInd < d ? 'Como $pF<d$, la sanción esperada no internaliza el daño: las emisiones exceden el óptimo.' : 'La sanción esperada alcanza o supera el daño: las emisiones son menores o iguales al óptimo.')),
      Q('Con colusión (sanción por firma $pF/N$), obtenga las emisiones y compare el excedente de los productores y el bienestar social con el caso sin colusión.', [['$e^{col}$', eCol], ['$EP$ ind.', PSi], ['$EP$ col.', PSc], ['$W$ ind.', Wf(eInd)], ['$W$ col.', Wf(eCol)]],
        eq(R`e^{col}=a-\frac{pF}N=${L(eCol, 2)},\qquad EP=B(e)-s\,e:\quad ${L(PSi, 2)}\ \to\ ${L(PSc, 2)}`) +
        eq(R`W=B(e)-d\,e:\quad ${L(Wf(eInd), 2)}\ \to\ ${L(Wf(eCol), 2)}`) +
        p('La colusión <b>aumenta el excedente de los productores</b> (menor sanción esperada, más producción) pero <b>reduce el bienestar social</b> por el mayor daño ambiental. A diferencia de un cartel de precios, aquí la colusión aumenta la cantidad (y puede bajar precios): es un contraejemplo a la identificación mecánica "colusión = menos producto".')),
      Q('Diseñe la multa <i>collusion-proof</i>: ¿qué multa mínima por unidad hace que, aun coludidas, la sanción por firma iguale el daño?', [['$F^{CP}$', Fcp]],
        eq(R`\frac{pF^{CP}}{N}\ge d\ \Rightarrow\ F^{CP}\ge\frac{dN}{p}=\frac{${d}\cdot${N}}{${pr}}=${L(Fcp, 1)}`) +
        p(`Es bastante mayor que la multa que resulta de un análisis estático por firma ($F=d/p=${L(d / pr, 1)}$): la multa debe internalizar el daño y también la ganancia de coludirse. En la práctica se combina con responsabilidad individual, auditorías aleatorias y monitoreo robusto.`)),
      Q('Conecte con la literatura de cumplimiento imperfecto y de colusión contra el principal.', [],
        p('Las firmas son agentes de un principal regulador. La literatura de cumplimiento imperfecto muestra que las firmas responden a la probabilidad de detección y a la sanción esperada; la de colusión contra el principal (Che–Kim; Laffont–Martimort) muestra que agentes supervisados pueden coordinarse para manipular el mecanismo o las señales. Las políticas deben ser robustas no solo a la colusión en precios sino también a la colusión en el cumplimiento.'))
    ] };
  }
})();
