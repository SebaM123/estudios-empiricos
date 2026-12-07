// Ejercicios de discriminación de precios: primer grado, versioning (Mussa–Rosen), tarifa en dos partes y tercer grado.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  D.addFamilia({
    id: 'discgrados', nombre: 'Discriminación de precios',
    casos: [
      { nombre: 'Primer grado: precio único frente a discriminación perfecta', sel: { t: 'pd' } },
      { nombre: 'Segundo grado: versiones de calidad (Mussa–Rosen con dos tipos)', sel: { t: 'mr' } },
      { nombre: 'Segundo grado: tarifa en dos partes con dos tipos de clientes', sel: { t: 'tp' } },
      { nombre: 'Tercer grado: dos grupos, precio único y bienestar', sel: { t: 'g3' } }
    ],
    gen(sel) { return { pd, mr, tp, g3 }[sel.t](); }
  });

  function pd() {
    const a = pick([10, 12, 20]), c = pick([2, 4]), d = a - c;
    const enunciado = p(`Un monopolista enfrenta la demanda $P=${a}-Q$ y tiene costo marginal constante $c=${c}$.`);
    return { titulo: 'Primer grado frente a precio único', enunciado, partes: [
      Q('Calcule cantidad, precio, beneficio, excedente del consumidor y peso muerto con precio único.', [['$Q^M$', d / 2], ['$P^M$', (a + c) / 2], ['$\\pi^M$', d * d / 4], ['$CS$', d * d / 8], ['Peso muerto', d * d / 8]],
        eq(R`a-2Q=c\ \Rightarrow\ Q^M=\frac{a-c}2=${L(d / 2, 2)},\quad P^M=a-Q^M=${L((a + c) / 2, 2)}`) +
        eq(R`\pi^M=(P^M-c)Q^M=${L(d * d / 4, 2)},\quad CS=\tfrac12Q^M(a-P^M)=${L(d * d / 8, 2)},\quad DWL=${L(d * d / 8, 2)}`)),
      Q('Calcule lo mismo con discriminación perfecta (cada unidad a su disposición a pagar).', [['$Q^{PD}$', d], ['$\\pi^{PD}$', d * d / 2], ['$CS$', 0], ['Peso muerto', 0]],
        p('Se produce hasta que el precio de la última unidad iguala el costo marginal: $a-Q=c$.') +
        eq(R`Q^{PD}=a-c=${L(d, 2)},\qquad \pi^{PD}=\tfrac12(a-c)^2=${L(d * d / 2, 2)}`) +
        p('No hay peso muerto (la cantidad es la competitiva) y el consumidor queda con excedente cero: todo el excedente total va al vendedor.')),
      Q('¿Mejora la discriminación perfecta el bienestar total? ¿Y el de los consumidores?', [['Excedente total (precio único)', d * d / 4 + d * d / 8], ['Excedente total (perfecta)', d * d / 2]],
        p(`El excedente total sube de $${L(d * d / 4 + d * d / 8, 2)}$ a $${L(d * d / 2, 2)}$: es <b>más eficiente</b>. Pero el excedente del consumidor cae de $${L(d * d / 8, 2)}$ a 0. Eficiencia y bienestar del consumidor no coinciden.`))
    ] };
  }

  function mr() {
    const tl = pick([1, 1.5]), th = pick([2, 3]), lam = pick([0.55, 0.6, 0.7, 0.3]);
    const qLraw = tl - (1 - lam) / lam * (th - tl), qL = Math.max(0, qLraw), excl = qLraw <= 0;
    const qH = th, pL = tl * qL, pH = th * qH - (th - tl) * qL;
    const rent = (th - tl) * qL;
    const prof = excl ? (1 - lam) * th * th / 2 : lam * (pL - qL * qL / 2) + (1 - lam) * (pH - qH * qH / 2);
    const pfb = lam * tl * tl / 2 + (1 - lam) * th * th / 2;
    const enunciado = p(`Un monopolista vende calidad $q$ con costo $C(q)=\\tfrac12q^2$. Un cliente de tipo $\\theta$ obtiene $U=\\theta q-p$. Hay una proporción $\\lambda=${lam}$ de clientes de tipo bajo $\\theta_L=${tl}$ y $1-\\lambda$ de tipo alto $\\theta_H=${th}$. El vendedor no ve el tipo.`);
    return { titulo: 'Versiones de calidad (Mussa–Rosen)', enunciado, partes: [
      Q('Con información perfecta (ve el tipo de cada cliente), ¿qué calidad ofrece, qué cobra y cuánto gana?', [['$q_L$', tl], ['$q_H$', th], ['Beneficio', pfb]],
        p('Sin restricciones de incentivos, cada tipo recibe la calidad eficiente $q=\\theta$ y paga todo su excedente, $p=\\theta q$.') +
        eq(R`q_L=${L(tl, 1)},\ q_H=${L(th, 1)},\ p_L=${L(tl * tl, 2)},\ p_H=${L(th * th, 2)},\quad \pi=\lambda\tfrac{\theta_L^2}2+(1-\lambda)\tfrac{\theta_H^2}2=${L(pfb, 3)}`)),
      Q('Con información privada, ¿qué restricciones atan y cuál es la calidad óptima de cada versión?', [['$q_L$ (sin truncar)', qLraw], ['$q_L$', qL], ['$q_H$', qH]],
        p('Atan la participación del tipo bajo ($U_L=0$) y la compatibilidad de incentivos del tipo alto (no debe preferir el contrato del bajo). Entonces $p_L=\\theta_Lq_L$ y $p_H=\\theta_Hq_H-(\\theta_H-\\theta_L)q_L$.') +
        eq(R`q_H=\theta_H=${L(th, 1)}\ \text{(sin distorsión)},\qquad q_L=\theta_L-\frac{1-\lambda}{\lambda}(\theta_H-\theta_L)=${L(qLraw, 3)}`) +
        p(excl ? `El valor es negativo: conviene <b>excluir</b> al tipo bajo ($q_L=0$) y servir solo al alto con $q_H=${th}$ y $p_H=${L(th * th, 2)}$.` : `Es positivo, así que se sirve a ambos. La calidad del tipo bajo queda <b>por debajo</b> de la eficiente (${L(tl, 1)}): está dañada a propósito para que el tipo alto no la prefiera.`)),
      Q('Calcule precios, la renta del tipo alto y el beneficio.', [['$p_L$', pL], ['$p_H$', excl ? th * th : pH], ['Renta del tipo alto', excl ? 0 : rent], ['Beneficio', prof]],
        eq(R`p_L=\theta_Lq_L=${L(pL, 3)},\qquad p_H=\theta_Hq_H-(\theta_H-\theta_L)q_L=${L(excl ? th * th : pH, 3)}`) +
        eq(R`U_H=(\theta_H-\theta_L)q_L=${L(excl ? 0 : rent, 3)},\qquad \pi=${L(prof, 3)}`) +
        p(`El beneficio con información privada ($${L(prof, 3)}$) es menor que con información perfecta ($${L(pfb, 3)}$): la diferencia de $${L(pfb - prof, 3)}$ es el costo de no conocer el tipo.`)),
      Q('Verifique que el tipo alto no prefiere el contrato del bajo y que el bajo no prefiere el del alto.', [],
        excl ? p('Si solo existe el contrato del tipo alto y el bajo no compra, no hay nada que verificar: el bajo prefiere no comprar ($\\theta_Lq_H-p_H\\lt0$).') :
          eq(R`U_H^{\text{su contrato}}=\theta_Hq_H-p_H=${L(rent, 3)},\qquad U_H^{\text{contrato bajo}}=\theta_Hq_L-p_L=${L(th * qL - pL, 3)}`) +
          eq(R`U_L^{\text{contrato alto}}=\theta_Lq_H-p_H=${L(tl * qH - pH, 3)}\ \lt\ 0=U_L^{\text{su contrato}}`) +
          p('El alto queda indiferente (IC ata) y el bajo prefiere el suyo.'))
    ] };
  }

  function tp() {
    const aL = pick([8, 9]), aH = pick([10, 12]), c = pick([2, 3]);
    const pStar = c + (aH - aL) / 2, F = (aL - pStar) * (aL - pStar) / 2;
    const prof = pp => (aL - pp) * (aL - pp) + (pp - c) * (aL + aH - 2 * pp);
    const pi = prof(pStar), pc = prof(c), hOnly = (aH - c) * (aH - c) / 2;
    const enunciado = p(`Un monopolista tiene costo marginal $c=${c}$ y vende a dos grupos de igual tamaño (1 cada uno) con demandas individuales $q_L=${aL}-p$ y $q_H=${aH}-p$. Quiere cobrar una tarifa en dos partes: un cargo fijo $F$ por acceder y un precio $p$ por unidad. El mismo contrato se ofrece a ambos.`);
    return { titulo: 'Tarifa en dos partes', enunciado, partes: [
      Q('Si ambos grupos compran, ¿cuál es el cargo fijo máximo para un precio $p$ dado y cuál es el beneficio $\\Pi(p)$?', [['$F(p)$ con $p=c$', (aL - c) * (aL - c) / 2], ['$\\Pi(p=c)$', pc]],
        p('El cargo fijo no puede superar el excedente del grupo bajo, $F=\\tfrac12(a_L-p)^2$, o éste no entra.') +
        eq(R`\Pi(p)=2F+(p-c)\big[(a_L-p)+(a_H-p)\big]=(a_L-p)^2+(p-c)(a_L+a_H-2p)`) +
        p(`Con $p=c=${c}$: $F=${L((aL - c) * (aL - c) / 2, 2)}$ y $\\Pi=${L(pc, 2)}$.`)),
      Q('Encuentre el precio por unidad óptimo y el cargo fijo. ¿Es mayor o menor que el costo marginal?', [['$p^*$', pStar], ['$F^*$', F], ['$\\Pi^*$', pi]],
        eq(R`\Pi'(p)=(a_H-a_L)-2(p-c)=0\ \Rightarrow\ p^*=c+\frac{a_H-a_L}2=${L(pStar, 2)}`) +
        eq(R`F^*=\tfrac12(a_L-p^*)^2=${L(F, 3)},\qquad \Pi^*=${L(pi, 3)}`) +
        p(`El precio por unidad queda <b>sobre</b> el costo marginal ($${L(pStar, 2)}>${c}$): el monopolista renuncia a algo de eficiencia en el margen para sacarle renta al grupo que más consume.`)),
      Q('¿Le conviene servir solo al grupo alto? Compare.', [['Beneficio solo alto', hOnly], ['Beneficio servir a ambos', pi]],
        p(`Servir solo al grupo alto con $p=c$ y $F=\\tfrac12(a_H-c)^2$ da $${L(hOnly, 2)}$. Servir a ambos da $${L(pi, 3)}$.`) +
        p(pi >= hOnly ? 'Conviene servir a ambos.' : 'Conviene <b>excluir al grupo bajo</b>.')),
      Q('¿Qué pierde la sociedad respecto del primer mejor?', [['Excedente total máximo', ((aL - c) * (aL - c) + (aH - c) * (aH - c)) / 2]],
        p(`El excedente total máximo sería $\\tfrac12[(a_L-c)^2+(a_H-c)^2]=${L(((aL - c) * (aL - c) + (aH - c) * (aH - c)) / 2, 2)}$ (con $p=c$). La tarifa óptima distorsiona el precio por unidad ($p^*\\gt c$), así que se pierde algo de excedente; a cambio, el vendedor se queda con casi todo lo que se genera.`))
    ] };
  }

  function g3() {
    const A1 = pick([10, 12]), A2 = pick([6, 8]), c = 2;
    const p1 = (A1 + c) / 2, p2 = (A2 + c) / 2, q1 = A1 - p1, q2 = A2 - p2;
    const pu = (A1 + A2 + 2 * c) / 4, u1 = A1 - pu, u2 = A2 - pu, ok = pu < A2;
    const pid = (p1 - c) * q1 + (p2 - c) * q2, piu = (pu - c) * (u1 + u2);
    const cs = (a, pp) => (a - pp) * (a - pp) / 2;
    const csd = cs(A1, p1) + cs(A2, p2), csu = cs(A1, pu) + cs(A2, pu);
    const enunciado = p(`Un monopolista con costo marginal $c=${c}$ vende en dos mercados con demandas $q_1=${A1}-p_1$ y $q_2=${A2}-p_2$. Puede distinguir a los grupos y evitar la reventa.`);
    return { titulo: 'Tercer grado y bienestar', enunciado, partes: [
      Q('Con discriminación de tercer grado, ¿qué precio y cantidad fija en cada mercado?', [['$p_1$', p1], ['$p_2$', p2], ['$q_1$', q1], ['$q_2$', q2], ['Beneficio', pid]],
        p('En cada mercado, ingreso marginal igual a costo marginal: $A_k-2q_k=c$, de donde $p_k=\\tfrac{A_k+c}2$.') +
        eq(R`p_1=${L(p1, 2)},\ q_1=${L(q1, 2)};\qquad p_2=${L(p2, 2)},\ q_2=${L(q2, 2)};\qquad \pi=${L(pid, 2)}`) +
        p('Paga más el grupo 1, cuya demanda es menos elástica a igual precio (mayor disposición a pagar).')),
      Q('Calcule el precio único óptimo (si ambos mercados se atienden) y el beneficio.', [['$p$ único', pu], ['$q_1$', u1], ['$q_2$', u2], ['Beneficio', piu]],
        p('La demanda agregada es $Q=A_1+A_2-2p$, y el monopolista fija $p=\\dfrac{A_1+A_2+2c}4$.') +
        eq(R`p=${L(pu, 2)},\ q_1=${L(u1, 2)},\ q_2=${L(u2, 2)},\quad \pi=${L(piu, 2)}`) +
        p(ok ? 'El precio es menor que la disposición máxima del grupo 2 ($A_2$), así que ambos mercados se atienden.' : 'El precio supera la disposición máxima del grupo 2: con precio único ese grupo no se atiende, y la discriminación <b>abre un mercado</b>.')),
      Q('Compare producto total, beneficio, excedente del consumidor y bienestar. ¿Aumenta el bienestar? ¿Quién gana y quién pierde?', [['Producto total (discriminación)', q1 + q2], ['Producto total (único)', u1 + u2], ['Bienestar (discriminación)', pid + csd], ['Bienestar (único)', piu + csu]],
        `<table class="cmp"><thead><tr><th></th><th>Precio único</th><th>Discriminación</th></tr></thead><tbody><tr><td>Producto total</td><td>${D.fmt(u1 + u2, 2)}</td><td>${D.fmt(q1 + q2, 2)}</td></tr><tr><td>Beneficio</td><td>${D.fmt(piu, 2)}</td><td>${D.fmt(pid, 2)}</td></tr><tr><td>Excedente del consumidor</td><td>${D.fmt(csu, 2)}</td><td>${D.fmt(csd, 2)}</td></tr><tr><td>Bienestar total</td><td>${D.fmt(piu + csu, 2)}</td><td>${D.fmt(pid + csd, 2)}</td></tr></tbody></table>` +
        p(`Con demandas lineales y ambos mercados atendidos, el producto total no cambia, así que la discriminación <b>reduce</b> el bienestar (Robinson, Schmalensee): se asigna peor la misma cantidad. Gana el grupo 2 (su precio baja de ${L(pu, 2)} a ${L(p2, 2)}) y pierde el grupo 1 (de ${L(pu, 2)} a ${L(p1, 2)}).`))
    ] };
  }
})();
