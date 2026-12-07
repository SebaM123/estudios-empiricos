// Ejercicios de fusiones: mercado relevante, Cournot, GUPPI/UPP, efectos coordinados, fusión vertical y trade-off de Williamson.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  D.addFamilia({
    id: 'fusiones2', nombre: 'Fusiones: herramientas',
    casos: [
      { nombre: 'Mercado relevante: pérdida crítica (SSNIP)', sel: { t: 'ssnip' } },
      { nombre: 'Fusión en Cournot: rentabilidad, precio y ahorro necesario', sel: { t: 'cou' } },
      { nombre: 'Productos diferenciados: razón de desvío, GUPPI y UPP', sel: { t: 'gup' } },
      { nombre: 'Efectos coordinados: umbral del factor de descuento', sel: { t: 'coord' } },
      { nombre: 'Fusión vertical: doble marginalización frente a cierre', sel: { t: 'vert' } },
      { nombre: 'Eficiencias: el trade-off de Williamson', sel: { t: 'will' } }
    ],
    gen(sel) { return { ssnip, cou, gup, coord, vert, will }[sel.t](); }
  });

  function ssnip() {
    const m = pick([0.3, 0.4, 0.5]), dp = pick([0.05, 0.1]), e1 = pick([1.2, 1.8]), e2 = pick([2.5, 3.5]);
    const cl = dp / (dp + m), ec = cl / dp;
    const enunciado = p(`Se evalúa si un conjunto de productos es un mercado relevante. El margen de precio sobre costo es $m=${L(m * 100, 0)}$ %. El test usa un aumento de precio de $${L(dp * 100, 0)}$ %.`);
    return { titulo: 'Test del monopolista hipotético', enunciado, partes: [
      Q('Calcule la pérdida crítica de ventas y la elasticidad crítica.', [['$CL$', cl], ['Elasticidad crítica', ec]],
        p('Subir el precio $\\Delta p$ gana $\\Delta p$ por cada unidad que se sigue vendiendo y pierde el margen $m$ en cada unidad que se deja de vender. Se está en indiferencia cuando las ventas perdidas son la fracción $CL$:') +
        eq(R`CL=\frac{\Delta p}{\Delta p+m}=\frac{${L(dp, 2)}}{${L(dp, 2)}+${L(m, 2)}}=${L(cl, 3)},\qquad \varepsilon^{crit}=\frac{CL}{\Delta p}=${L(ec, 2)}`)),
      Q(`Si la elasticidad de la demanda del conjunto es ${e1}, ¿es un mercado relevante?`, [['Pérdida efectiva', e1 * dp], ['$CL$', cl]],
        eq(R`\text{pérdida efectiva}=\varepsilon\cdot\Delta p=${L(e1, 1)}\cdot${L(dp, 2)}=${L(e1 * dp, 3)}`) +
        p(e1 * dp < cl ? `Como $${L(e1 * dp, 3)}\\lt${L(cl, 3)}$, la subida es <b>rentable</b>: el conjunto es un mercado relevante.` : `Como $${L(e1 * dp, 3)}\\gt${L(cl, 3)}$, la subida no es rentable: hay que <b>ampliar</b> el conjunto con los sustitutos más cercanos.`)),
      Q(`¿Y si la elasticidad fuera ${e2}?`, [['Pérdida efectiva', e2 * dp], ['$CL$', cl]],
        eq(R`\text{pérdida efectiva}=${L(e2, 1)}\cdot${L(dp, 2)}=${L(e2 * dp, 3)}`) +
        p(e2 * dp < cl ? `Es menor que la crítica: el conjunto es un mercado.` : `Es mayor que la crítica (${L(cl, 3)}): la subida <b>no</b> es rentable, y se amplía el mercado con el siguiente sustituto más cercano. Se repite hasta que un monopolista hipotético pueda subir el precio.`) +
        p('<b>Falacia del celofán:</b> si el precio de partida ya incluye poder de mercado, la demanda ya es más elástica y el mercado sale demasiado amplio.'))
    ] };
  }

  function cou() {
    const a = pick([100, 120]), c = pick([40, 20]), n = pick([3, 4, 5]), A = a - c;
    const P0 = c + A / (n + 1), P1 = c + A / n, pi0 = A * A / Math.pow(n + 1, 2), pi1 = A * A / Math.pow(n, 2);
    const dc = A / (n + 1);
    const enunciado = p(`Un mercado tiene $n=${n}$ firmas idénticas que compiten a la Cournot con demanda $P=${a}-Q$ y costo marginal $c=${c}$. Dos de ellas se fusionan y no hay sinergias de costo.`);
    return { titulo: 'Fusión en Cournot', enunciado, partes: [
      Q('Calcule precio, cantidad y beneficio por firma antes de la fusión.', [['$P$', P0], ['$Q$', n * A / (n + 1)], ['Beneficio por firma', pi0]],
        eq(R`Q=\frac{nA}{n+1}=${L(n * A / (n + 1), 2)},\qquad P=c+\frac{A}{n+1}=${L(P0, 2)},\qquad \pi=\frac{A^2}{(n+1)^2}=${L(pi0, 2)}`)),
      Q('Tras la fusión quedan $n-1$ firmas idénticas. Calcule precio y cuánto sube.', [['$P$ después', P1], ['Alza (%)', (P1 / P0 - 1) * 100]],
        eq(R`P'=c+\frac{A}{n}=${L(P1, 2)}\ \Rightarrow\ \frac{P'}{P}-1=${L((P1 / P0 - 1) * 100, 1)}\,\%`)),
      Q('¿Es rentable la fusión para las partes? Compare lo que ganaban juntas con lo que gana la fusionada.', [['Antes (dos firmas)', 2 * pi0], ['Después (la fusionada)', pi1]],
        eq(R`2\pi=${L(2 * pi0, 2)}\quad\text{frente a}\quad \pi'=\frac{A^2}{n^2}=${L(pi1, 2)}`) +
        p(pi1 > 2 * pi0 ? 'La fusión es rentable.' : `<b>No es rentable</b>: el beneficio baja, porque los rivales aumentan su producción y capturan el alza de precio. Es la paradoja de la fusión (Salant, Switzer y Reynolds). Si igual se propone, probablemente hay eficiencias u otras razones.`)),
      Q('¿Qué reducción de costo de la firma fusionada neutralizaría exactamente el alza de precio?', [['$\\Delta c$', dc], ['Como % del costo', dc / c * 100]],
        eq(R`\Delta c=\frac{a-c}{n+1}=\frac{${L(A, 0)}}{${n + 1}}=${L(dc, 2)}`) +
        p(`Eso es el $${L(dc / c * 100, 1)}$ % del costo: un ahorro muy grande para atribuirlo a la fusión.`))
    ] };
  }

  function gup() {
    const D12 = pick([0.2, 0.3, 0.4]), p1 = 10, p2 = 10, c1 = pick([5, 6]), c2 = pick([5, 6]), E = pick([0.05, 0.1]);
    const g = D12 * (p2 - c2) / p1, upp = D12 * (p2 - c2) - E * c1;
    const enunciado = p(`Dos productos $1$ y $2$ de distintas firmas se fusionan. Sus precios son $p_1=p_2=${p1}$, sus costos marginales $c_1=${c1}$ y $c_2=${c2}$, y la razón de desvío del producto 1 al 2 es $D_{12}=${L(D12, 2)}$.`);
    return { titulo: 'GUPPI y UPP', enunciado, partes: [
      Q('Explique qué significa $D_{12}$ y calcule el GUPPI del producto 1.', [['$GUPPI_1$', g]],
        p(`$D_{12}=${L(D12, 2)}$ significa que, de las ventas que el producto 1 pierde al subir su precio, el $${L(D12 * 100, 0)}$ % pasa al producto 2. Tras la fusión esa venta no se pierde para la firma, así que subir $p_1$ es más atractivo.`) +
        eq(R`GUPPI_1=D_{12}\cdot\frac{p_2-c_2}{p_1}=${L(D12, 2)}\cdot\frac{${p2}-${c2}}{${p1}}=${L(g, 3)}`)),
      Q('Interprete: ¿es una presión alcista relevante? (Se suele usar 5 % como señal.)', [['$GUPPI_1$ (%)', g * 100]],
        p(g > 0.05 ? `El $GUPPI=${L(g * 100, 1)}$ % supera el 5 %: hay <b>presión alcista relevante</b> y la fusión merece un análisis detallado (por ejemplo, simulación).` : `El $GUPPI=${L(g * 100, 1)}$ % queda bajo el 5 %: la presión alcista es baja y la fusión probablemente no requiera análisis adicional.`)),
      Q(`Si la fusión genera una reducción de costo marginal de $${L(E * 100, 0)}$ % del producto 1, calcule el UPP.`, [['$UPP_1$', upp]],
        eq(R`UPP_1=D_{12}(p_2-c_2)-E\,c_1=${L(D12, 2)}\cdot${p2 - c2}-${L(E, 2)}\cdot${c1}=${L(upp, 3)}`) +
        p(upp > 0 ? 'El UPP es positivo: la presión alcista persiste aun después de acreditar la eficiencia.' : 'El UPP es negativo: la eficiencia compensa la presión alcista y el precio no tendería a subir.'))
    ] };
  }

  function coord() {
    const n = pick([3, 4, 5]), d0 = 1 - 1 / n, d1 = 1 - 1 / (n - 1);
    const enunciado = p(`En un mercado con $n=${n}$ firmas simétricas, el beneficio colusivo es el de monopolio repartido en partes iguales ($\\pi^M/n$), el beneficio de desviarse es $\\pi^M$ y el de competir es $0$. Se evalúa una fusión de dos firmas.`);
    return { titulo: 'Efectos coordinados', enunciado, partes: [
      Q('Calcule el factor de descuento crítico antes de la fusión, con estrategia gatillo.', [['$\\delta^*$ antes', d0]],
        eq(R`\delta^*=\frac{\pi^D-\pi^C}{\pi^D-\pi^N}=\frac{\pi^M-\pi^M/n}{\pi^M-0}=1-\frac1n=${L(d0, 3)}`)),
      Q('Calcule el umbral después de la fusión y compare.', [['$\\delta^*$ después', d1]],
        eq(R`\delta^{*\prime}=1-\frac1{n-1}=${L(d1, 3)}`) +
        p(`El umbral baja de $${L(d0, 3)}$ a $${L(d1, 3)}$: la colusión se sostiene con firmas más impacientes. Con menos firmas el beneficio de cooperar es mayor y el de desviarse pesa menos.`)),
      Q('¿Qué otros factores pueden contrarrestar el efecto? (Miller y Weinberg, 2017)', [],
        p('Según los cuatro mecanismos: (+) mayor cuota de la fusionada y (+) menos rivales a quienes quitar clientes, pero (−) si las partes tenían <b>costos muy distintos</b>, el mercado queda más heterogéneo y coordinar es más difícil. Además, la fusión puede eliminar a un <i>maverick</i> (aumenta el riesgo) o hacerlo más fuerte; las eficiencias cambian el perfil de costos.'))
    ] };
  }

  function vert() {
    const a = pick([10, 12]), c = pick([2, 4]), A = a - c;
    const w = (a + c) / 2, Qs = (a - w) / 2, ps = a - Qs, pu = (w - c) * Qs, pdv = (ps - w) * Qs;
    const pi = (a + c) / 2, qi = A / 2, ppi = (pi - c) * qi;
    const enunciado = p(`Un proveedor monopolista con costo marginal $c=${c}$ vende a un distribuidor monopolista que enfrenta la demanda $P=${a}-Q$. Con precios mayoristas lineales, el proveedor fija $w$ y el distribuidor elige la cantidad. Se evalúa una fusión vertical entre ambos.`);
    return { titulo: 'Fusión vertical y doble marginalización', enunciado, partes: [
      Q('Sin la fusión: encuentre $w$, el precio final, la cantidad y las ganancias.', [['$w$', w], ['$p$', ps], ['$Q$', Qs], ['Ganancia proveedor', pu], ['Ganancia distribuidor', pdv]],
        p('El distribuidor elige $Q=\\frac{a-w}2$. El proveedor maximiza $(w-c)\\frac{a-w}2$ y fija $w=\\frac{a+c}2$.') +
        eq(R`w=${L(w, 2)},\ Q=${L(Qs, 2)},\ p=a-Q=${L(ps, 2)},\quad \pi_U=${L(pu, 2)},\ \pi_D=${L(pdv, 2)}`)),
      Q('Con la fusión: precio, cantidad y beneficio. ¿Qué pasa con los consumidores?', [['$p$', pi], ['$Q$', qi], ['Beneficio integrado', ppi], ['Excedente consumidor (sin)', Qs * Qs / 2], ['Excedente consumidor (con)', qi * qi / 2]],
        eq(R`p=\frac{a+c}2=${L(pi, 2)},\quad Q=\frac{a-c}2=${L(qi, 2)},\quad \pi=${L(ppi, 2)}`) +
        p(`El precio <b>baja</b> de $${L(ps, 2)}$ a $${L(pi, 2)}$ y la cantidad sube de $${L(Qs, 2)}$ a $${L(qi, 2)}$. El excedente del consumidor pasa de $${L(Qs * Qs / 2, 2)}$ a $${L(qi * qi / 2, 2)}$ y el beneficio conjunto, de $${L(pu + pdv, 2)}$ a $${L(ppi, 2)}$. Es la eliminación de la doble marginalización: el ahorro del margen apilado beneficia a todos.`)),
      Q('Si el distribuidor tuviera un competidor que depende de este proveedor, ¿qué otro efecto habría que evaluar?', [],
        p('El <b>cierre del mercado</b>: el integrado podría negarse a vender el insumo al rival o encarecérselo (<i>raising rivals\' costs</i>). Habría que evaluar tres cosas: (i) <b>capacidad</b> (¿es un insumo esencial sin alternativas?), (ii) <b>incentivo</b> (¿gana más cerrando que vendiendo?) y (iii) <b>daño</b> (¿suben los precios finales o se debilita la competencia?). El efecto neto compara el ahorro de la doble marginalización con el posible cierre.'))
    ] };
  }

  function will() {
    const P0 = 10, Q0 = 100, e = 1, dpp = pick([0.05, 0.1]), dP = P0 * dpp, dQ = Q0 * e * dpp, Q1 = Q0 - dQ;
    const dwl = 0.5 * dP * dQ, smin = dwl / Q1, dcs = dP * Q1 + dwl;
    const enunciado = p(`Un mercado competitivo tiene $P=c=${P0}$ y $Q=${Q0}$, con elasticidad de la demanda ${e}. Una fusión sube el precio $${L(dpp * 100, 0)}$ % (sin cambiar el costo marginal) y la cantidad cae en la misma proporción por la elasticidad.`);
    return { titulo: 'Trade-off de Williamson', enunciado, partes: [
      Q('Calcule el nuevo precio, la cantidad y el peso muerto (triángulo).', [['$P$ después', P0 + dP], ['$Q$ después', Q1], ['Peso muerto', dwl]],
        eq(R`\Delta P=${L(dP, 2)},\quad \Delta Q=${L(dQ, 2)},\ Q'=${L(Q1, 2)},\quad DWL=\tfrac12\Delta P\,\Delta Q=${L(dwl, 3)}`)),
      Q('¿Qué ahorro de costo por unidad compensaría el peso muerto (estándar de excedente total)?', [['$s$ mínimo', smin], ['Como % del costo', smin / P0 * 100]],
        eq(R`s\,Q'\ge DWL\ \Rightarrow\ s\ge\frac{${L(dwl, 3)}}{${L(Q1, 1)}}=${L(smin, 4)}`) +
        p(`Es solo el $${L(smin / P0 * 100, 2)}$ % del costo: bajo un estándar de excedente total, <b>una eficiencia pequeña basta</b> para aprobar. Es el argumento de Williamson.`)),
      Q('¿Cuánto pierde el excedente del consumidor? ¿Cambia la conclusión bajo un estándar de excedente del consumidor?', [['$\\Delta CS$', -dcs]],
        eq(R`\Delta CS=-\big(\Delta P\,Q'+DWL\big)=-(${L(dP, 2)}\cdot${L(Q1, 1)}+${L(dwl, 3)})=${L(-dcs, 2)}`) +
        p('El consumidor pierde mucho más que el peso muerto (la mayor parte es transferencia al vendedor). Bajo un estándar de excedente del consumidor, la fusión solo se aprobaría si el ahorro se <b>traspasa</b> casi totalmente al precio. La elección del estándar cambia el resultado: por eso importa saber cuál usa la autoridad.'))
    ] };
  }
})();
