// Ejercicios: firma y costos, información y publicidad, bienes durables, innovación y comercio internacional.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const pc = x => D.fmt(x * 100, 1) + '\\%';
  const Q = (enun, resp, sol) => ({ enun, resp, sol });

  // ================= FIRMA Y COSTOS =================
  D.addFamilia({
    id: 'firma', nombre: 'Firma, costos y fusiones',
    casos: [
      { nombre: 'Costos, escala mínima eficiente y número de plantas', sel: { t: 'esc' } },
      { nombre: 'Economías de alcance con costo fijo común', sel: { t: 'alc' } },
      { nombre: 'Deuda, capital y proyectos riesgosos', sel: { t: 'deu' } },
      { nombre: 'Fusión: ¿poder de mercado o eficiencia? (precios de rivales)', sel: { t: 'fus' } }
    ],
    gen(sel) { return { esc, alc, deu, fus }[sel.t](); }
  });

  function esc() {
    const F = pick([400, 800, 1600]), c = pick([5, 10, 20]), d = pick([0.01, 0.02, 0.04]), Qm = pick([1000, 2000, 4000]);
    const qs = Math.sqrt(F / d), acm = 2 * Math.sqrt(F * d) + c, n = Qm / qs;
    const q1 = qs / 2, S1 = (F / q1 + c + d * q1) / (c + 2 * d * q1), q2 = qs * 2, S2 = (F / q2 + c + d * q2) / (c + 2 * d * q2);
    const enunciado = p(`Una planta tiene costo total $C(q)=${F}+${c}q+${L(d, 2)}q^2$. El mercado total es $Q=${Qm}$.`);
    return { titulo: 'Costos y economías de escala', enunciado, partes: [
      Q('Calcule el costo medio, el costo marginal y la escala mínima eficiente (MES).', [['MES', qs], ['Costo medio mínimo', acm]],
        eq(R`AC=\frac{F}{q}+c+dq,\qquad MC=c+2dq`) +
        eq(R`\frac{dAC}{dq}=0:\ \ q^*=\sqrt{F/d}=\sqrt{${F}/${L(d, 2)}}=${L(qs, 1)},\qquad AC(q^*)=2\sqrt{Fd}+c=${L(acm, 2)}`) +
        p('En la MES, $AC=MC$: el costo medio deja de bajar.')),
      Q('Calcule la medida de escala $S=AC/MC$ en $q^*/2$ y en $2q^*$. Interprete.', [['$S(q^*/2)$', S1], ['$S(2q^*)$', S2]],
        eq(R`S(q^*/2)=${L(S1, 3)}>1,\qquad S(2q^*)=${L(S2, 3)}<1`) +
        p('Bajo la MES hay economías de escala ($S>1$): el costo marginal está bajo el medio. Sobre la MES hay deseconomías ($S<1$). En $q^*$, $S=1$.')),
      Q('¿Cuántas plantas de escala mínima eficiente caben en el mercado? ¿Qué implica para la competencia?', [['$Q/q^*$', n]],
        eq(R`n\approx\frac{Q}{q^*}=\frac{${Qm}}{${L(qs, 1)}}=${L(n, 1)}`) +
        p(n < 2 ? 'Menos de dos plantas eficientes: el mercado es un <b>monopolio natural</b>; la competencia no es viable.' : n < 5 ? 'Pocas plantas eficientes: un <b>oligopolio</b> es la estructura natural; la entrada es difícil.' : 'Muchas plantas eficientes caben: la escala no es barrera relevante.') +
        p('Si hay costos de transporte altos, conviene más plantas y menos escala por planta. Regla: cuanto mayor la MES respecto del mercado, más concentrada la industria.'))
    ] };
  }

  function alc() {
    const Fc = pick([600, 1000, 1500]), c1 = pick([10, 15]), c2 = pick([8, 12]), q1 = pick([40, 60]), q2 = pick([30, 50]);
    const C = (a, b) => (a > 0 || b > 0 ? Fc : 0) + c1 * a + c2 * b;
    const j = C(q1, q2), s1 = C(q1, 0), s2 = C(0, q2), SC = (s1 + s2 - j) / j, aic1 = (j - C(0, q2)) / q1;
    const enunciado = p(`Una firma produce dos bienes con un costo fijo común (por ejemplo, una red o planta compartida): $C(q_1,q_2)=${Fc}+${c1}q_1+${c2}q_2$ si produce algo, y $0$ si no produce nada. Producción: $q_1=${q1}$, $q_2=${q2}$.`);
    return { titulo: 'Economías de alcance', enunciado, partes: [
      Q('Calcule el costo de producir ambos juntos y por separado.', [['Juntos', j], ['Separados', s1 + s2]],
        eq(R`C(q_1,q_2)=${Fc}+${c1}\cdot${q1}+${c2}\cdot${q2}=${L(j, 0)}`) +
        eq(R`C(q_1,0)+C(0,q_2)=(${Fc}+${c1 * q1})+(${Fc}+${c2 * q2})=${L(s1 + s2, 0)}`)),
      Q('Calcule el grado de economías de alcance $SC$ y el costo incremental promedio del bien 1.', [['$SC$', SC], ['$AIC_1$', aic1]],
        eq(R`SC=\frac{C(q_1,0)+C(0,q_2)-C(q_1,q_2)}{C(q_1,q_2)}=\frac{${L(s1 + s2, 0)}-${L(j, 0)}}{${L(j, 0)}}=${L(SC, 3)}>0`) +
        eq(R`AIC_1=\frac{C(q_1,q_2)-C(0,q_2)}{q_1}=\frac{${L(j - C(0, q2), 0)}}{${q1}}=${L(aic1, 2)}=c_1`) +
        p('Hay economías de alcance porque el costo fijo se comparte. El costo incremental de agregar el bien 1 es solo $c_1$: el costo fijo ya se pagó por el bien 2.')),
      Q('¿Qué implica para la competencia y la regulación?', [],
        '<ul><li>El costo es <b>subaditivo</b> (una firma es más barata que dos): hay un monopolio natural en el conjunto de productos.</li><li>Una fusión entre productores de los dos bienes puede ser eficiente; la autoridad debe verificar que el ahorro sea específico de la fusión y trasladable al consumidor.</li><li>Los precios regulados deben cubrir el costo incremental de cada bien y el costo fijo repartido (precios de Ramsey).</li></ul>')
    ] };
  }

  function deu() {
    const Dd = pick([500, 600]), safe = pick([1000, 1100]), win = pick([1800, 1900, 2000]);
    const failp = pick([0.5]), lose = 2 * safe - win;   // mismo valor esperado
    const Lo = Math.max(lose, 0), eS = safe - Dd, eR = failp * (win - Dd) + (1 - failp) * Math.max(Lo - Dd, 0);
    const dS = Math.min(safe, Dd), dR = failp * Math.min(win, Dd) + (1 - failp) * Math.min(Lo, Dd);
    const enunciado = p(`Una corporación debe $${Dd}$ a sus acreedores (reclamo de deuda) y puede elegir entre dos proyectos. El proyecto <b>seguro</b> paga $${safe}$ con certeza. El proyecto <b>riesgoso</b> paga $${win}$ con probabilidad $0{,}5$ y $${Lo}$ con probabilidad $0{,}5$. Los accionistas tienen responsabilidad limitada.`);
    return { titulo: 'Conflicto entre deudores y accionistas', enunciado, partes: [
      Q('Compare el pago esperado total de ambos proyectos.', [['Seguro', safe], ['Riesgoso', failp * win + (1 - failp) * Lo]],
        eq(R`E[\text{seguro}]=${safe},\qquad E[\text{riesgoso}]=0{,}5\cdot${win}+0{,}5\cdot${Lo}=${L(failp * win + (1 - failp) * Lo, 0)}`) +
        p('Valen lo mismo en promedio: la elección no cambia el valor total esperado, solo cómo se reparte.')),
      Q('Calcule el pago esperado de los acreedores y de los accionistas en cada proyecto.', [['Acreedores, seguro', dS], ['Acreedores, riesgoso', dR], ['Accionistas, seguro', eS], ['Accionistas, riesgoso', eR]],
        p('Los acreedores cobran $\\min(\\text{pago},D)$ y los accionistas el resto, $\\max(\\text{pago}-D,0)$:') +
        eq(R`\text{Acreedores: seguro }${L(dS, 0)},\ \text{riesgoso }${L(dR, 1)}\qquad \text{Accionistas: seguro }${L(eS, 0)},\ \text{riesgoso }${L(eR, 1)}`)),
      Q('¿Qué proyecto prefiere cada grupo? ¿Qué problema muestra?', [],
        p(`Los accionistas prefieren el <b>${eR > eS ? 'riesgoso' : 'seguro'}</b> (${L(eR, 1)} frente a ${L(eS, 0)}) y los acreedores el <b>${dS > dR ? 'seguro' : 'riesgoso'}</b> (${L(dS, 0)} frente a ${L(dR, 1)}). Con responsabilidad limitada, los accionistas se quedan con la ganancia si el proyecto sale bien y trasladan la pérdida a los acreedores si sale mal: el riesgo es una opción valiosa para ellos. Por eso los acreedores incluyen cláusulas (covenants) y cobran tasas mayores a firmas muy endeudadas. Es un ejemplo de conflicto de interés dentro de la firma, junto con el de directivos y accionistas.`))
    ] };
  }

  function fus() {
    const dr = pick([2.5, 3.5, 4.5]), dm = pick([-2, -3, -4]);
    const enunciado = p(`Dos firmas de una industria anuncian una fusión. Un estudio de eventos mide la reacción de las acciones de las <b>rivales</b> ese día: en el escenario A suben ${L(dr, 1)}\\%; en el escenario B bajan ${L(-dm, 1)}\\%.`);
    return { titulo: 'Fusión: lectura de las acciones de los rivales', enunciado, partes: [
      Q('¿Qué sugiere cada escenario sobre los motivos de la fusión?', [],
        p('<b>Escenario A</b> (los rivales ganan): si la fusión crea poder de mercado y sube el precio, los rivales venden más caro y sus acciones suben. Sugiere poder de mercado (efecto unilateral o coordinado).') +
        p('<b>Escenario B</b> (los rivales pierden): si la fusión crea eficiencias, la fusionada será un competidor más duro y baja el precio, perjudicando a los rivales. Sugiere eficiencia.')),
      Q('¿Qué limitaciones tiene esta prueba?', [],
        '<ul><li>Los rivales pueden reaccionar por otros motivos: señales sobre la industria, probabilidad de ser los siguientes en fusionarse (los rivales suben porque podrían ser adquiridos).</li><li>El mercado puede haber anticipado la fusión antes del anuncio.</li><li>La fusión puede tener ambos efectos (poder de mercado y eficiencias); el signo solo muestra cuál domina.</li><li>Es una evidencia complementaria: no reemplaza el análisis de mercado relevante, concentración y efectos unilaterales (capítulo {{cap:fusiones}}).</li></ul>'),
      Q('Según la literatura revisada por Carlton y Perloff, ¿cuál es el resultado típico de fusiones en valor conjunto y en rentabilidad?', [],
        p('El valor conjunto de las firmas sube entre 2 % y 7,5 %, y los accionistas de la adquirida reciben un premio de 16 % a 25 %. Con datos contables, pocos estudios encuentran más rentabilidad. El aumento de valor no suele deberse a poder de mercado, lo que es consistente con (pero no prueba) eficiencias o con mejoras de gestión.'))
    ] };
  }

  // ================= INFORMACIÓN Y PUBLICIDAD =================
  D.addFamilia({
    id: 'informacion', nombre: 'Información y publicidad',
    casos: [
      { nombre: 'Mercado de limones (selección adversa)', sel: { t: 'lim' } },
      { nombre: 'Costos de búsqueda y precio (paradoja de Diamond)', sel: { t: 'dia' } },
      { nombre: 'Regla de publicidad de Dorfman–Steiner', sel: { t: 'dor' } }
    ],
    gen(sel) { return { lim, dia, dor }[sel.t](); }
  });

  function lim() {
    const m = pick([1.5, 1.8, 2, 2.4]), pr = pick([0.4, 0.6, 0.8]);
    const ok = m >= 2, avg = pr / 2, pay = m * avg;
    const enunciado = p(`En un mercado de autos usados, la calidad $q$ es uniforme en $[0,1]$. El vendedor valora su auto en $q$ y el comprador en $m\\,q$ con $m=${L(m, 2)}$. Los compradores no observan $q$; el precio $p$ es el mismo para todos.`);
    return { titulo: 'Mercado de limones', enunciado, partes: [
      Q(`Si el precio es $p=${L(pr, 1)}$, ¿qué autos se ofrecen y cuál es su calidad media?`, [['Calidad media', avg]],
        p(`Solo venden quienes valoran su auto en menos que el precio: $q\\le p=${L(pr, 1)}$.`) +
        eq(R`E[q\mid q\le p]=\frac p2=${L(avg, 2)}`)),
      Q('¿Cuánto está dispuesto a pagar el comprador por un auto del mercado? ¿Es consistente con el precio?', [['Disposición a pagar', pay], ['Precio', pr]],
        eq(R`m\cdot E[q\mid q\le p]=${L(m, 2)}\cdot${L(avg, 2)}=${L(pay, 3)}\ ${pay >= pr - 1e-9 ? '\\ge' : '<'}\ p=${L(pr, 1)}`) +
        p(ok ? 'Con $m\\ge2$ el comprador paga al menos el precio: el equilibrio es consistente.' : 'El comprador pagaría menos que el precio: no compra. Con $m<2$, esto ocurre a <b>todo</b> precio positivo.')),
      Q('¿Existe mercado en equilibrio? ¿Qué se pierde?', [['$m$', m]],
        p(ok ? `Con $m=${L(m, 2)}\\ge2$ todos los autos se venden: la información asimétrica no desarma el mercado porque la ganancia de intercambio es grande.` : `Con $m=${L(m, 2)}<2$ el mercado <b>se desarma</b>: solo $p=0$ es de equilibrio. Se pierden las ganancias de intercambio $(m-1)q$ que beneficiaban a ambos.`) +
        p('Es <b>selección adversa</b>: el precio atrae a los vendedores de peor calidad.')),
      Q('¿Qué instrumentos pueden restablecer el mercado?', [],
        '<ul><li><b>Garantías:</b> el vendedor de calidad alta ofrece una garantía que al de baja calidad le costaría demasiado cumplir (señalización).</li><li><b>Certificación o inspección</b> por un tercero (y su regulación: ver el capítulo de revisiones técnicas).</li><li><b>Reputación y marcas</b>: la firma pierde ventas futuras si engaña.</li><li><b>Obligaciones legales</b> de divulgar defectos.</li></ul>')
    ] };
  }

  function dia() {
    const v = pick([100, 120]), s = pick([2, 5]), c = pick([40, 50]);
    const enunciado = p(`Hay muchas tiendas idénticas con costo marginal $c=${c}$. Cada consumidor quiere una unidad y la valora en $v=${v}$. Visitar otra tienda cuesta $s=${s}$. Cada consumidor visita una tienda al azar y compra si el precio no supera $v$, o busca en otra pagando $s$.`);
    return { titulo: 'Costos de búsqueda: la paradoja de Diamond', enunciado, partes: [
      Q('Suponga que todas las tiendas cobran $p<v$. ¿Puede una tienda subir su precio sin perder clientes?', [['Alza máxima sin perder clientes', s]],
        p(`Un consumidor que está en una tienda que sube su precio a $p+\\varepsilon$ compara con buscar en otra tienda, lo que cuesta $s=${s}$ y le da un precio $p$. No busca si $\\varepsilon\\le s$.`) +
        eq(R`\text{Alza posible}=s=${s}`)),
      Q('¿Cuál es el equilibrio? ¿Qué precio pagan los consumidores?', [['Precio de equilibrio', v], ['Margen', v - c]],
        p(`Mientras $p<v$, cada tienda tiene incentivo a subir $p$ en hasta $s$. El proceso se repite hasta que $p=v=${v}$. El único equilibrio es el precio de <b>monopolio</b>:`) +
        eq(R`p^*=v=${v},\qquad \text{margen}=v-c=${v - c}`)),
      Q('¿Qué ocurre si una fracción de los consumidores está informada de todos los precios? ¿Qué política sirve?', [],
        p('Si una fracción es informada, las tiendas compiten por ella: aparecen equilibrios con <b>dispersión de precios</b> (unas cobran el precio bajo para atraer a los informados y otras el alto para explotar a los demás) y el precio medio cae al aumentar la fracción de informados. Las políticas que <b>reducen los costos de búsqueda</b> (publicar precios, precios unitarios, comparadores) bajan el precio incluso para los no informados.'))
    ] };
  }

  function dor() {
    const ea = pick([0.1, 0.2, 0.3]), ep = pick([2, 3, 4]), c = pick([20, 30]);
    const ratio = ea / ep, pstar = c * ep / (ep - 1), L0 = 1 / ep;
    const enunciado = p(`Una firma fija su precio y su gasto en publicidad $A$. La elasticidad precio de la demanda es $\\varepsilon_p=${ep}$, la elasticidad de la demanda a la publicidad es $\\varepsilon_A=${L(ea, 1)}$ y el costo marginal es $c=${c}$.`);
    return { titulo: 'Publicidad óptima (Dorfman–Steiner)', enunciado, partes: [
      Q('Calcule el precio óptimo y el índice de Lerner.', [['$p^*$', pstar], ['Lerner', L0]],
        eq(R`\frac{p-c}{p}=\frac{1}{\varepsilon_p}\ \Rightarrow\ p^*=\frac{\varepsilon_p}{\varepsilon_p-1}c=\frac{${ep}}{${ep - 1}}\cdot${c}=${L(pstar, 2)}`)),
      Q('Obtenga la razón de gasto publicitario a ventas.', [['$A/(pq)$', ratio]],
        p('La condición de primer orden en $A$ es $(p-c)\\frac{\\partial q}{\\partial A}=1$. Multiplicando por $A/q$ y dividiendo por $p$:') +
        eq(R`\frac{p-c}{p}\,\varepsilon_A=\frac{A}{pq}\ \Rightarrow\ \frac{A}{pq}=\frac{\varepsilon_A}{\varepsilon_p}=\frac{${L(ea, 1)}}{${ep}}=${L(ratio, 3)}`) +
        p(`La firma gasta ${pc(ratio)} de sus ventas en publicidad.`)),
      Q('¿Qué pasa con la razón si la demanda es más sensible al precio ($\\varepsilon_p$ mayor) o a la publicidad ($\\varepsilon_A$ mayor)?', [['$A/(pq)$ con $\\varepsilon_p+1$', ea / (ep + 1)]],
        p('La razón $\\varepsilon_A/\\varepsilon_p$ aumenta con la sensibilidad a la publicidad y disminuye con la sensibilidad al precio. Productos muy diferenciados (demanda inelástica al precio) y donde la publicidad convence mucho tienen razones altas de publicidad a ventas (ej.: marcas, cosméticos). <b>Limitación:</b> no distingue publicidad informativa de persuasiva; el efecto en bienestar es distinto.'))
    ] };
  }

  // ================= BIENES DURABLES =================
  D.addFamilia({
    id: 'durables', nombre: 'Bienes durables',
    casos: [{ nombre: 'Monopolista de un bien durable en dos períodos: vender o arrendar', sel: {} }],
    gen() {
      const dl = pick([0.5, 0.8, 0.9]);
      const vs = (2 - dl) / (4 - 3 * dl), p1 = vs * (1 - dl / 2), p2 = vs / 2;
      const pi = p1 * (1 - vs) + dl * p2 * (vs - p2), rent = 0.25 * (1 + dl);
      const enunciado = p(`Un monopolista sin costos vende un bien durable por dos períodos. Las valoraciones del servicio por período son $v\\sim U[0,1]$ y el factor de descuento es $\\delta=${L(dl, 1)}$. Los consumidores anticipan los precios futuros.`);
      return { titulo: 'Conjetura de Coase en dos períodos', enunciado, partes: [
        Q('Obtenga el precio óptimo del segundo período dado que quedan consumidores con $v\\in[0,v^*]$.', [['$p_2/v^*$', 0.5]],
          eq(R`\max_{p_2}\ p_2(v^*-p_2)\ \Rightarrow\ p_2=\frac{v^*}{2}`) +
          p('La demanda residual es uniforme en $[0,v^*]$: el monopolista actúa como si fuera un monopolio sobre los consumidores que no compraron.')),
        Q('Obtenga $p_1$ y la cantidad vendida en el primer período en función de $v^*$, y calcule el óptimo.', [['$v^*$', vs], ['$p_1$', p1], ['$p_2$', p2]],
          p('El consumidor marginal es indiferente: $v^*-p_1=\\delta(v^*-p_2)$, de donde $p_1=v^*(1-\\delta/2)$. El beneficio total y su óptimo:') +
          eq(R`\pi(v^*)=v^*\Big(1-\frac\delta2\Big)(1-v^*)+\frac\delta4v^{*2}\ \Rightarrow\ v^*=\frac{2-\delta}{4-3\delta}=${L(vs, 3)}`) +
          eq(R`p_1=${L(p1, 3)},\qquad p_2=${L(p2, 3)}`)),
        Q('Calcule el beneficio y compárelo con el monopolio estático ($\\frac14$).', [['Beneficio', pi], ['Monopolio estático', 0.25]],
          eq(R`\pi=p_1(1-v^*)+\delta p_2(v^*-p_2)=${L(pi, 4)}<\frac14`) +
          p('El beneficio es menor que el del monopolio estático: la firma compite contra sí misma, porque el precio de mañana limita el de hoy. Es la <b>conjetura de Coase</b> (con más períodos, el beneficio cae aún más).')),
        Q('¿Qué ocurre si el monopolista arrienda el bien período a período?', [['Beneficio arrendando', rent]],
          p('Arrendando, el consumidor paga cada período por el servicio. La firma cobra $r=1/2$ y vende a los consumidores con $v\\ge1/2$, ganando $\\frac14$ cada período:') +
          eq(R`\pi_{arriendo}=\frac14(1+\delta)=${L(rent, 3)}>\pi_{venta}=${L(pi, 3)}`) +
          p('El arriendo resuelve el problema de inconsistencia: no hay unidades usadas que compitan con las nuevas. Por eso las firmas con poder de mercado arriendan (o usan garantías de precio, planes de recompra) y las autoridades las analizan con cuidado.'))
      ] };
    }
  });

  // ================= INNOVACIÓN =================
  D.addFamilia({
    id: 'innovacion', nombre: 'Innovación y patentes',
    casos: [
      { nombre: 'Valor privado y social de una innovación con patente', sel: { t: 'pat' } },
      { nombre: 'El efecto de reemplazo de Arrow', sel: { t: 'arr' } }
    ],
    gen(sel) { return sel.t === 'pat' ? pat() : arr(); }
  });
  function pat() {
    const a = pick([100, 120]), c = pick([30, 40]), c1 = pick([10, 20]), T = pick([5, 10, 20]), r = pick([0.05, 0.1]);
    const Qc = a - c, pi = (c - c1) * Qc, sg = 0.5 * Math.pow(a - c1, 2) - 0.5 * Math.pow(a - c, 2), dwl = sg - pi;
    const vp = pi * (1 - Math.pow(1 + r, -T)) / r;
    const pm1 = (a + c1) / 2, drast = pm1 <= c;
    const enunciado = p(`Mercado con demanda $P=${a}-Q$ y costo marginal $c=${c}$ (competencia). Una innovación baja el costo a $c'=${c1}$ y queda protegida por una patente durante $T=${T}$ años. Tasa de descuento $r=${L(r * 100, 0)}\\%$. Considere el beneficio por año.`);
    return { titulo: 'Valor privado y social de una patente', enunciado, partes: [
      Q('Calcule el beneficio anual del inventor con patente (precio límite) y el valor presente por los $T$ años.', [['Beneficio anual', pi], ['Valor presente', vp]],
        p(`Como $c'=${c1}$ y el monopolio sin restricción cobraría $(a+c')/2=${L(pm1, 1)}${drast ? '\\le c' : '>c'}$, la innovación ${drast ? 'es drástica' : 'no es drástica'}: ${drast ? 'el inventor cobra el precio de monopolio.' : 'el inventor cobra apenas menos que $c$ (precio límite) y vende todo el mercado.'}`) +
        eq(drast ? R`\pi=\frac{(a-c')^2}{4}=${L(Math.pow(a - c1, 2) / 4, 1)}` : R`\pi=(c-c')(a-c)=(${c}-${c1})\cdot${Qc}=${L(pi, 1)}`) +
        eq(R`VP=\pi\,\frac{1-(1+r)^{-T}}{r}=${L(vp, 1)}`)),
      Q('Calcule la ganancia social anual de la innovación (sin patente) y la pérdida estática durante la patente.', [['Ganancia social anual', sg], ['Pérdida estática anual', dwl]],
        eq(R`\Delta W=\tfrac12(a-c')^2-\tfrac12(a-c)^2=${L(sg, 1)}`) +
        eq(R`DWL=\Delta W-\pi=${L(sg, 1)}-${L(pi, 1)}=${L(dwl, 1)}`) +
        p('El inventor captura solo una parte del valor social; el resto va a los consumidores. La patente impide que el precio baje hasta $c\'$ durante $T$ años (esa es la pérdida estática).')),
      Q('¿Qué fracción del valor social captura el inventor? ¿Qué enseña sobre el incentivo privado?', [['Fracción apropiada', pi / sg]],
        eq(R`\frac{\pi}{\Delta W}=${pc(pi / sg)}`) +
        p('El incentivo privado es menor que el valor social, de modo que sin patente se innovaría poco. Pero una patente más larga aumenta la pérdida estática: la duración óptima equilibra ambos efectos (Nordhaus).'))
    ] };
  }
  function arr() {
    const a = pick([100, 120]), c = pick([20, 30]), dl = pick([1, 2]);
    const qM = (a - c) / 2, qC = a - c, gM = dl * qM, gC = dl * qC;
    const enunciado = p(`La demanda es $P=${a}-Q$ y el costo marginal es $c=${c}$. Una innovación pequeña reduce el costo en $\\Delta=${dl}$ por unidad. Compare el incentivo a innovar de un monopolista y de una firma de una industria competitiva que, con patente, cobra apenas bajo el costo de los rivales.`);
    return { titulo: 'Efecto de reemplazo', enunciado, partes: [
      Q('Calcule el beneficio adicional para un monopolista (aproximación de primer orden, teorema de la envolvente).', [['$\\Delta q_M$', gM]],
        eq(R`\Delta\pi_M\approx\Delta\cdot q_M=${dl}\cdot\frac{a-c}{2}=${L(gM, 1)}`)),
      Q('Calcule el beneficio adicional para la firma competitiva con patente.', [['$\\Delta q_C$', gC]],
        eq(R`\Delta\pi_C\approx\Delta\cdot Q(c)=${dl}\cdot(a-c)=${L(gC, 1)}`) +
        p('La firma competitiva con patente cobra casi $c$ y vende a todo el mercado $Q(c)=a-c$ con el margen $\\Delta$ extra.')),
      Q('Compare ambos incentivos. ¿Qué enseña?', [['Razón competitiva/monopolio', gC / gM]],
        eq(R`\frac{\Delta\pi_C}{\Delta\pi_M}=\frac{Q(c)}{q_M}=${L(gC / gM, 2)}`) +
        p('La firma competitiva tiene el doble de incentivo: el monopolista "se reemplaza a sí mismo" (Arrow, 1962), pues la innovación desplaza sus beneficios actuales. Es un argumento a favor de la competencia para innovar. <b>Contrapunto schumpeteriano:</b> las firmas grandes financian mejor la I+D y las rentas de monopolio pueden ser el premio. Ninguno de los dos argumentos domina en general; la evidencia es mixta.'))
    ] };
  }

  // ================= COMERCIO =================
  D.addFamilia({
    id: 'comercio', nombre: 'Comercio internacional',
    casos: [
      { nombre: 'Dumping recíproco (Brander–Krugman)', sel: { t: 'dum' } },
      { nombre: 'Subsidio estratégico a la exportación (Brander–Spencer)', sel: { t: 'sub' } }
    ],
    gen(sel) { return sel.t === 'dum' ? dum() : sub(); }
  });
  function dum() {
    const a = pick([100, 120]), c = pick([20, 30]), tau = pick([4, 6, 8]);
    const qi = (a - c + tau) / 3, qe = (a - c - 2 * tau) / 3, P = (a + 2 * c + tau) / 3, neto = P - tau, aut = (a + c) / 2;
    const enunciado = p(`Dos países idénticos tienen cada uno una firma, con demanda $P=${a}-Q$ en cada mercado y costo marginal $c=${c}$. Exportar cuesta $\\tau=${tau}$ por unidad en transporte. Cada firma elige cuánto vender en cada mercado (Cournot). Sin comercio, cada firma sería monopolista local.`);
    return { titulo: 'Dumping recíproco', enunciado, partes: [
      Q('Calcule la producción de cada firma en su mercado interno y en el externo.', [['$q_{int}$', qi], ['$q_{ext}$', qe]],
        p('En el mercado de la firma 1, la firma 1 tiene costo $c$ y la rival $c+\\tau$:') +
        eq(R`q_{int}=\frac{a-2c+(c+\tau)}{3}=\frac{a-c+\tau}{3}=${L(qi, 2)},\qquad q_{ext}=\frac{a-c-2\tau}{3}=${L(qe, 2)}`) +
        p(qe > 0 ? 'Cada firma exporta una cantidad positiva: hay comercio.' : 'La cantidad exportada no es positiva: no hay comercio.')),
      Q('Calcule el precio de mercado y el precio neto de transporte que recibe la firma por sus exportaciones. ¿Hay dumping?', [['$P$', P], ['$P-\\tau$', neto]],
        eq(R`P=a-Q=\frac{a+2c+\tau}{3}=${L(P, 2)}`) +
        eq(R`P-\tau=${L(neto, 2)}<P=${L(P, 2)}`) +
        p('Sí: la firma recibe menos por una unidad exportada que por una vendida en casa. Es <b>dumping recíproco</b>, sin intención predatoria, y proviene de la competencia a la Cournot en cada mercado.')),
      Q('Compare con el precio de autarquía. ¿Mejora el bienestar el comercio?', [['$P$ con comercio', P], ['$P$ sin comercio', aut]],
        eq(R`P^{aut}=\frac{a+c}{2}=${L(aut, 2)}\ >\ P=${L(P, 2)}`) +
        p('El comercio baja el precio: aumenta la competencia en cada mercado (se rompe el monopolio local), y el excedente del consumidor sube. Pero cada unidad exportada incurre en costo de transporte, parte del cual es desperdicio (cada firma vende lo mismo en el otro país). El efecto neto es positivo si el transporte no es demasiado alto. <b>Implicancia:</b> las leyes antidumping, al sancionar este comportamiento, pueden proteger al productor local más que a la competencia.'))
    ] };
  }
  function sub() {
    const a = pick([100, 120]), c = pick([20, 30]), m = a - c, s0 = m / 4;
    const W = s => (m + 2 * s) * (m - s) / 9, W0 = W(0), Ws = W(s0), s2 = pick([0.5, 1.5]) * s0;
    const enunciado = p(`Una firma local y una extranjera compiten a la Cournot en un tercer país con demanda $P=${a}-q_1-q_2$ y costo marginal $c=${c}$ para ambas. El gobierno local puede dar un subsidio $s$ por unidad exportada a su firma.`);
    return { titulo: 'Subsidio estratégico a la exportación', enunciado, partes: [
      Q('Calcule el equilibrio de Cournot sin subsidio y el bienestar nacional (beneficio de la firma local).', [['$q_1$', m / 3], ['$W(0)$', W0]],
        eq(R`q_1=q_2=\frac{a-c}{3}=${L(m / 3, 2)},\qquad W(0)=\pi_1=\frac{(a-c)^2}{9}=${L(W0, 2)}`)),
      Q('Con el subsidio $s$, obtenga las cantidades y el bienestar nacional $W(s)=\\pi_1-sq_1$.', [['$q_1(s)$ para $s=s^*$', (m + 2 * s0) / 3], ['$q_2(s^*)$', (m - s0) / 3]],
        eq(R`q_1=\frac{a-c+2s}{3},\quad q_2=\frac{a-c-s}{3},\quad P-c=\frac{a-c-s}{3}`) +
        eq(R`W(s)=(P-c+s)q_1-sq_1=\frac{(a-c+2s)(a-c-s)}{9}`) +
        p('Con subsidio la firma local produce más y la extranjera menos: el subsidio funciona como compromiso a ser un líder de Stackelberg.')),
      Q('Obtenga el subsidio óptimo y el bienestar resultante.', [['$s^*$', s0], ['$W(s^*)$', Ws]],
        eq(R`\frac{dW}{ds}=0:\ \ 2(a-c-s)-(a-c+2s)=0\ \Rightarrow\ s^*=\frac{a-c}{4}=${L(s0, 2)}`) +
        eq(R`W(s^*)=\frac{(a-c)^2}{8}=${L(Ws, 2)}>W(0)=${L(W0, 2)}`)),
      Q(`¿Qué pasa si el subsidio es $s=${L(s2, 2)}$? ¿Y si el otro país responde subsidiando también?`, [['$W(s)$', W(s2)]],
        eq(R`W(${L(s2, 2)})=${L(W(s2), 2)}${W(s2) > W0 ? '>' : '<'}W(0)`) +
        p('Un subsidio demasiado alto reduce el bienestar (el costo del subsidio supera la ganancia de participación). Y si el otro país subsidia también, ambos terminan produciendo más y con menor precio: ambos pierden respecto del equilibrio sin subsidios (dilema del prisionero), y los consumidores del tercer país ganan. La política estratégica es frágil: requiere que el gobierno conozca los costos y que no haya represalias.'))
    ] };
  }
})();
