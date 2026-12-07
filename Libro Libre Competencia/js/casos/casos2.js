// Casos (segunda tanda): clima, mecanismo de Groves, negociación vertical, bundling, add-ons y precios personalizados.
(function () {
  const D = DASH, R = String.raw, L = (x, d = 2) => D.L(x, d);
  const eq = s => '<div class="eq">$$' + s + '$$</div>';
  const nota = '<p class="nota">Los números son <b>ilustrativos</b> (para ver la lógica). Los hechos y la estructura de cada modelo están tomados de tus apuntes.</p>';

  // ============ Clima: Nordhaus ============
  D.addCasos('clima', [() => {
    const g = 0.3, s = 1, al = 0.25, th = [0.5, 0.3, 0.2], k = g * s / (2 * al);
    const mu = th.map(t => k * t), tau = th.map(t => g * t);
    const hh = th.reduce((a, t) => a + t * t, 0), ab = th.reduce((a, t, i) => a + t * mu[i], 0);
    const fila = (n, i) => `<tr><td>País ${n}</td><td>${L(th[i], 2)}</td><td>${L(mu[i], 3)}</td><td>${L(tau[i], 3)}</td><td>${L(k, 3)}</td><td>${L(g, 3)}</td></tr>`;
    return {
      titulo: 'Clubes climáticos: por qué cada país abate menos de lo que conviene',
      etiqueta: 'Nordhaus (2015)',
      hechos: `<p>El cambio climático es un <b>bien público global</b>: el beneficio de abatir se reparte entre todos y el costo lo paga quien abate, así que hay incentivos a ser <i>free rider</i>. Nordhaus propone <b>clubes climáticos</b>: una coalición que coopera y castiga a los que se quedan fuera. Marco: el país $i$ produce una fracción $\\theta_i$ del producto mundial $Q_w$ ($\\sum\\theta_i=1$), emite $\\sigma$ por unidad de producto, elige una tasa de abatimiento $\\mu_i$ con costo $\\alpha\\mu_i^2Q_i$ y sufre un daño $\\gamma\\theta_i\\sum_kE_k$ proporcional a su tamaño.</p>`,
      pregunta: '¿Cuánto abate cada país sin cooperar, cuánto convendría globalmente y cómo se relaciona la brecha con la concentración?',
      pasos: [
        { t: 'Equilibrio no cooperativo.', h: `<p>El país $i$ elige $\\mu_i$ para maximizar $W_i=\\theta_iQ_w-\\alpha\\mu_i^2\\theta_iQ_w-\\gamma\\theta_i\\sum_kE_k$ tomando $\\mu_{-i}$ como dado. Como $\\partial E_i/\\partial\\mu_i=-\\sigma\\theta_iQ_w$:</p>${eq(R`\frac{\partial W_i}{\partial\mu_i}=-2\alpha\mu_i\theta_iQ_w+\gamma\sigma\,\theta_i^2Q_w=0\ \Rightarrow\ \mu_i^{nc}=\frac{\gamma\sigma}{2\alpha}\,\theta_i`)}<p>Cada país internaliza solo <b>su fracción $\\theta_i$ del daño global</b>.</p>` },
        { t: 'Primer mejor.', h: `<p>Un planificador suma los bienestares: el daño total es $\\gamma(\\sum_i\\theta_i)\\sum_kE_k=\\gamma\\sum_kE_k$, así que internaliza todo el daño. La condición pasa a $-2\\alpha\\mu_i\\theta_iQ_w+\\gamma\\sigma\\theta_iQ_w=0$, es decir</p>${eq(R`\mu^*=\frac{\gamma\sigma}{2\alpha}\quad\text{para todos los países}`)}` },
        { t: 'Con números.', h: `<p>Sea $\\gamma=${g}$, $\\sigma=${s}$, $\\alpha=${al}$, de modo que $\\gamma\\sigma/(2\\alpha)=${L(k, 2)}$. Tres países:</p><table class="cmp"><thead><tr><th></th><th>$\\theta_i$</th><th>$\\mu^{nc}_i$</th><th>Precio implícito $\\tau^{nc}_i=\\gamma\\theta_i$</th><th>$\\mu^*$</th><th>$\\tau^*=\\gamma$</th></tr></thead><tbody>${fila('A', 0)}${fila('B', 1)}${fila('C', 2)}</tbody></table><p>El país grande abate la mitad de lo que conviene y el chico, una quinta parte. El precio implícito del carbono es una fracción $\\theta_i$ del que serviría al mundo.</p>` },
        { t: 'Relación con la concentración.', h: `<p>La abatimiento mundial sin cooperar es $\\sum_i\\theta_i\\mu_i^{nc}=\\dfrac{\\gamma\\sigma}{2\\alpha}\\sum_i\\theta_i^2$, es decir el óptimo multiplicado por el <b>índice de Herfindahl</b> de los países. Aquí $H=${L(hh, 2)}$ y el abatimiento es ${L(ab, 3)} frente a ${L(k, 2)}. Cuanto más concentrado el producto, menor la brecha: pocos países grandes internalizan más. Con muchos países pequeños, $H\\to0$ y casi nadie abate.</p>` },
        { t: 'Por qué un club.', h: `<p>Los países no pueden ser forzados, pero sí pueden <b>cooperar en un subgrupo</b> y aplicar sanciones (por ejemplo, aranceles) a quienes no participan, de modo que quedarse fuera deje de ser gratis. La estabilidad de las coaliciones es la pregunta central (de tus apuntes: coaliciones y clubes).</p>` }
      ],
      leccion: `<ul><li>Cada país internaliza solo su fracción del daño: $\\mu^{nc}_i=\\theta_i\\,\\mu^*$.</li><li>El abatimiento agregado sin cooperar es $H\\cdot\\mu^*$: depende de cuán concentrado esté el producto.</li><li>Hace falta un mecanismo que haga costoso no participar.</li></ul>${nota}`,
      prueba: 'derivar $\\mu^{nc}_i$ y $\\mu^*$, calcular la brecha para tres países y relacionarla con el Herfindahl.'
    };
  }, () => {
    const b = 1, kA = 0.25, kB = 1;
    const dr = (k) => (b - k) / (2 * b), dg = k => k / (b + 2 * k);
    return {
      titulo: 'Acuerdos climáticos en repetición: ¿precios o cantidades?',
      etiqueta: 'Harstad et al. (2022)',
      hechos: `<p>$N$ países homogéneos. En cada uno, firmas tomadoras de precios invierten en renovables $r_{it}$ y usan fósiles $g_{it}$. El beneficio de la energía es cuadrático, el costo ambiental global es lineal ($c$ por unidad de fósil) y la inversión cuesta $\\tfrac k2r^2$. Los gobiernos <b>no tienen compromiso</b>: deciden cada período. Dos regímenes: <b>cantidades</b> (metas o mandatos) y <b>precios</b> (impuesto a emisiones y subsidio a la inversión).</p>`,
      pregunta: '¿Se puede sostener el primer mejor en repetición y qué régimen lo logra con gobiernos más impacientes?',
      pasos: [
        { t: 'Resultados de un período.', h: `<p>Sin cooperar, cada país fija $\\tau^b=c$ (internaliza solo su propio daño); cooperando se internaliza el de los $N$ países: $\\tau^*=Nc$. En un período, precios y cantidades son <b>equivalentes</b> y basta un instrumento.</p>` },
        { t: 'Sostener el primer mejor en repetición.', h: `<p>Con castigo de volver al equilibrio no cooperativo (<i>BAU</i>), cada país cumple si es suficientemente paciente: $\\delta\\ge\\bar\\delta$. La diferencia clave: con <b>precios</b>, las firmas ajustan su inversión ante cambios <i>esperados</i> en políticas futuras; los mandatos de cantidad son fijos.</p>` },
        { t: 'Umbrales con cantidades.', h: `<p>Hay dos desvíos posibles: en inversión $r$ y en emisiones $g$. El descuento mínimo para sostener el óptimo es</p>${eq(R`\bar\delta_q=\max\Big\{\underbrace{\tfrac{b-k}{2b}}_{r},\ \underbrace{\tfrac{k}{b+2k}}_{g}\Big\}`)}<p>Con $b=${b}$ y $k=${kA}$ (invertir es barato): $\\bar\\delta^r_q=${L(dr(kA), 3)}$ y $\\bar\\delta^g_q=${L(dg(kA), 3)}$, de modo que ata el desvío en inversión. Con $k=${kB}$ (invertir caro): $\\bar\\delta^r_q=${L(dr(kB), 3)}$ y $\\bar\\delta^g_q=${L(dg(kB), 3)}$: ata el desvío en emisiones.</p>` },
        { t: 'Qué cambia con precios.', h: `<p>Con precios la restricción que ata es siempre la de emisiones $g$. Si $k/b\\gt1/2$ (invertir caro) <b>ambos regímenes coinciden</b>. Si $k/b\\lt1/2$ (invertir barato, como en el primer caso, $k/b=${L(kA / b, 2)}$), <b>los precios dominan</b>: un acuerdo de precios implementa el primer mejor incluso para $\\delta\\in[${L(dg(kA), 3)},${L(dr(kA), 3)}]$, donde con cantidades ya no se sostendría.</p>` },
        { t: 'Intuición.', h: `<p>Con precios las firmas privadas responden a la política <i>futura esperada</i> invirtiendo más, y eso hace menos tentador desviarse: la inversión funciona como una garantía de que los precios se mantendrán. Con mandatos de cantidad, el desvío en inversión es simple de ocultar y de aprovechar.</p>` }
      ],
      leccion: `<ul><li>En un solo período precios y cantidades son equivalentes; <b>en repetición no</b>.</li><li>Cuando invertir es barato ($k/b\\lt1/2$), los precios sostienen el óptimo con gobiernos más impacientes.</li><li>Cuando invertir es caro, el desvío relevante es en emisiones y ambos regímenes coinciden.</li></ul>${nota}`,
      prueba: 'te dan $b$ y $k$ y piden los umbrales $\\bar\\delta^r_q$, $\\bar\\delta^g_q$ y qué régimen domina.'
    };
  }]);

  // ============ Mecanismo de Groves ============
  D.addCasos('mecanismos', [() => {
    const x = [4, 3, 5], c = 10, S = x.reduce((a, v) => a + v, 0);
    const t = x.map((v, i) => S - v - c);
    return {
      titulo: 'Financiar un puente: mecanismo de Groves (VCG)',
      etiqueta: 'Diseño de mecanismos · Montero',
      hechos: `<p>Un proyecto público (un puente) de costo $c$ se financia entre $n$ agentes. Nadie puede ser excluido una vez construido, así que cada uno tiene incentivo a <b>ocultar cuánto lo valora</b> para que paguen otros. La regla eficiente: construir si $\\sum x_i\\ge c$. Utilidad del agente $i$: $z\\,x_i+t_i$, con $z=1$ si se construye. El mecanismo de Groves paga a cada agente la suma de las valoraciones <i>reportadas</i> de los demás menos $c$.</p>`,
      pregunta: '¿Por qué conviene reportar la verdad, y qué defecto tiene el mecanismo?',
      pasos: [
        { t: 'Datos.', h: `<p>$n=3$, valoraciones privadas $x=(${x.join(', ')})$ y costo $c=${c}$. La suma es $${S}\\ge${c}$: es eficiente construir, con excedente neto $${S}-${c}=${S - c}$.</p>` },
        { t: 'Las transferencias.', h: `<p>$t_j(\\hat x)=\\sum_{i\\ne j}\\hat x_i-c$ si $\\sum\\hat x_i\\ge c$, y $0$ en otro caso. Diciendo la verdad: $t_1=${x[1] + x[2]}-${c}=${t[0]}$, $t_2=${x[0] + x[2]}-${c}=${t[1]}$, $t_3=${x[0] + x[1]}-${c}=${t[2]}$. (Un valor negativo es un pago.)</p>` },
        { t: 'Utilidades.', h: `<p>$U_j=x_j+t_j$: $U_1=${x[0]}${t[0]}=${x[0] + t[0]}$, $U_2=${x[1]}${t[1]}=${x[1] + t[1]}$ y $U_3=${x[2]}${t[2]}=${x[2] + t[2]}$. Cada uno recibe <b>exactamente el excedente total</b> $${S - c}$: su contribución al excedente.</p>` },
        { t: 'Veracidad.', h: `<p>La utilidad de $j$ es $x_j+\\sum_{i\\ne j}\\hat x_i-c$ si se construye (y 0 si no). El agente <b>solo influye en la decisión de construir</b>, y quiere construir exactamente cuando $x_j+\\sum_{i\\ne j}\\hat x_i\\ge c$, que es lo que logra reportando $\\hat x_j=x_j$. Si el agente 1 miente a la baja y dice 0, la suma reportada es $${x[1] + x[2]}\\lt${c}$: no se construye y su utilidad cae de ${x[0] + t[0]} a 0. Si miente al alza (dice 20) se construye igual y paga lo mismo: nada gana. Decir la verdad es <b>estrategia dominante</b>, no importa lo que digan los demás.</p>` },
        { t: 'El defecto: presupuesto.', h: `<p>Los pagos totales son $${-(t[0] + t[1] + t[2])}$ (cada uno paga ${-t[0]}, ${-t[1]} y ${-t[2]}) y el puente cuesta $${c}$: hay un <b>déficit de ${c + (t[0] + t[1] + t[2])}</b> que alguien debe cubrir. Los mecanismos de Groves son esencialmente los únicos con revelación veraz en estrategias dominantes y no están, en general, balanceados presupuestariamente. Si se exige balance, la estrategia dominante es un concepto demasiado exigente.</p>` },
        { t: 'Conexión con la regulación ambiental.', h: `<p>Las empresas conocen sus costos de abatimiento y el regulador los necesita para decidir cuánto abatir. Un <b>VCG indirecto</b> hace que cada empresa pague (o reciba) el efecto de su reporte sobre el excedente de los demás, y con eso revele sus costos. Si los fondos públicos son costosos, la transferencia tiene un costo social y hay que diseñar con cuidado (impuesto Pigouviano con costo de fondos $\\lambda$: se recupera $\\tau^*=d$ cuando $\\lambda=0$).</p>` }
      ],
      leccion: `<ul><li>Pagar a cada uno <b>su contribución al excedente</b> alinea incentivos.</li><li>Veracidad en estrategias dominantes <b>cuesta</b>: déficit presupuestario o transferencias costosas.</li></ul>${nota}`,
      prueba: 'calcular las transferencias, mostrar que mentir no conviene con un ejemplo y calcular el déficit.'
    };
  }]);

  // ============ Verticales: Horn y Wolinsky ============
  D.addCasos('verticales', [() => {
    const a = 7, w = a / 7, x = (a - w) / 3, p = (a + 2 * w) / 3, pi = (a - w) * (a - w) / 9, Pi = w * x;
    return {
      titulo: 'Negociación bilateral entre proveedores y distribuidores: Nash-in-Nash',
      etiqueta: 'Horn y Wolinsky (1988) · Crawford y Yurukoglu (2012)',
      hechos: `<p>Dos proveedores $U_1,U_2$ y dos distribuidores $D_1,D_2$. Cada par $(U_i,D_i)$ negocia un precio mayorista lineal $w_i$; después los distribuidores compiten en cantidades (Cournot) con demanda $p=a-x_1-x_2$. El equilibrio se interpreta como <b>Nash-in-Nash</b>: cada negociación bilateral es óptima dado que las demás también lo son y que los distribuidores compiten racionalmente en la etapa siguiente. Es la base de los modelos empíricos de negociación, como el de la televisión por cable de Crawford y Yurukoglu o el de Cussen y Montero (2024).</p>`,
      pregunta: '¿Cuál es el precio mayorista de equilibrio y qué pasa si los proveedores se fusionan?',
      pasos: [
        { t: 'Etapa 2: competencia aguas abajo.', h: `<p>Con $w_i,w_j$ dados, $D_i$ maximiza $(a-x_i-x_j-w_i)x_i$: $x_i=\\dfrac{a+w_j-2w_i}{3}$ y el precio final es $p=\\dfrac{a+w_1+w_2}{3}$. Los beneficios son</p>${eq(R`\pi_i=\frac{(a+w_j-2w_i)^2}{9},\qquad \Pi_i=w_i\,\frac{a+w_j-2w_i}{3}`)}` },
        { t: 'Etapa 1: Nash bargaining.', h: `<p>Cada par resuelve $\\max_{w_i}\\,[\\Pi_i]^{\\beta}[\\pi_i]^{1-\\beta}$ con utilidades de reserva cero, tomando $w_j$ como dado. Con $\\beta=1/2$ el producto es proporcional a $w_i\\,(A-2w_i)^3$ con $A=a+w_j$. Derivando: $(A-2w_i)^3-6w_i(A-2w_i)^2=0\\Rightarrow A=8w_i$.</p>` },
        { t: 'Imponer simetría después.', h: `<p>Con $w_i=w_j=w$: $a+w=8w$, de modo que</p>${eq(R`w^*=\frac a7`)}<p>Con $a=${a}$: $w^*=${L(w, 2)}$, $x_i=${L(x, 2)}$, $p=${L(p, 2)}$, $\\pi_i=${L(pi, 2)}$ y $\\Pi_i=${L(Pi, 2)}$. (Ojo: es importante variar $w_i$ <i>sin</i> imponer antes $w_j=w_i$; eso es lo que significa <i>in-Nash</i>.)</p><p class="nota">En tus apuntes aparece $w^*=a/3$ y $x^*=a/3$; al derivar con la condición de primer orden de aquí me da $w^*=a/7$, y la cantidad es $(a-w)/3$. Conviene que lo revises.</p>` },
        { t: 'Fusión aguas arriba.', h: `<p>Si $U_1$ y $U_2$ se fusionan, el proveedor $U$ maximiza $w_1x_1+w_2x_2$ y al negociar con $D_1$ internaliza el efecto de $w_1$ sobre las ventas de $D_2$. Resultado de Horn y Wolinsky con $p_i=a-x_i-\\varepsilon x_j$:</p>${eq(R`w^{**}\gt w^*\ \ (\varepsilon\gt0,\ \text{sustitutos}),\qquad w^{**}\lt w^*\ \ (\varepsilon\lt0,\ \text{complementos})`)}` },
        { t: 'Intuición.', h: `<p>Si los bienes son <b>sustitutos</b>, antes los proveedores se competían entre sí al bajar el mayorista; al fusionarse eso desaparece y $w$ sube: suben precios finales y cae el bienestar. Si son <b>complementos</b>, el fusionado internaliza una externalidad positiva y coordina precios a la baja: los consumidores ganan.</p>` }
      ],
      leccion: `<ul><li>En Nash-in-Nash cada contrato maximiza el producto de ganancias <b>dado</b> que los demás están fijos.</li><li>Los efectos de una fusión aguas arriba dependen de si los bienes son <b>sustitutos o complementos</b>.</li><li>Es la estructura de los modelos de negociación aplicados (cable, hospitales y aseguradoras, supermercados).</li></ul>${nota}`,
      prueba: 'resolver la etapa 2, plantear la negociación y encontrar $w^*$; luego discutir el signo del efecto de una fusión según el tipo de bienes.'
    };
  }]);

  // ============ Bundling y discriminación avanzada ============
  D.addCasos('bundling', [() => {
    const neg = [[9, 1], [1, 9]], pos = [[9, 9], [1, 1]];
    const calc = V => {
      const ps = [...new Set(V.flat())];
      let best = 0, bp = 0; for (const pp of ps) { let r = 0; for (let g = 0; g < 2; g++) r += pp * V.filter(v => v[g] >= pp).length; if (r > best) { best = r; bp = pp; } }
      const bs = V.map(v => v[0] + v[1]); let bb = 0, bbp = 0; for (const pp of bs) { const r = pp * bs.filter(v => v >= pp).length; if (r > bb) { bb = r; bbp = pp; } }
      return { best, bp, bb, bbp };
    };
    const n = calc(neg), q = calc(pos);
    return {
      titulo: 'Televisión por cable: ¿vender canales por paquete o à la carte?',
      etiqueta: 'Crawford y Yurukoglu (2012) · Armstrong y Vickers (2010)',
      hechos: `<p>La FCC discutió obligar a los operadores a vender canales individualmente (<i>à la carte</i>) para beneficiar a los consumidores, sobre todo cuando las valoraciones de distintos canales son <b>negativamente correlacionadas</b>. Crawford y Yurukoglu notan que ese razonamiento omite el mercado <b>mayorista</b>: programadores y operadores negocian bilateralmente (Nash-in-Nash), y el régimen de venta aguas abajo cambia el poder de negociación y los precios mayoristas. Armstrong y Vickers (2010) agregan que el bundling puede ser <b>procompetitivo</b> cuando comprar en varios lugares es costoso.</p>`,
      pregunta: '¿Cuándo el paquete es más rentable que vender por separado, y por qué obligar al à la carte no basta para que los consumidores ganen?',
      pasos: [
        { t: 'Por qué el paquete reduce la dispersión.', h: `<p>Con valoraciones negativamente correlacionadas, la <i>suma</i> de lo que valora cada consumidor es muy parecida entre consumidores, aunque cada canal sea valorado muy distinto. Eso permite fijar un único precio de paquete que casi todos aceptan y extraer más.</p>` },
        { t: 'Ejemplo con correlación negativa.', h: `<p>Dos consumidores con valoraciones $(A,B)$: $(9,1)$ y $(1,9)$. Vendiendo por separado, el mejor precio de cada canal es ${n.bp}, con un ingreso de <b>${n.best}</b>. Vendiéndolos en paquete, cada uno valora el paquete en 10 y el precio ${n.bbp} da un ingreso de <b>${n.bb}</b>. El paquete gana.</p>` },
        { t: 'Con correlación positiva el paquete no ayuda.', h: `<p>Con $(9,9)$ y $(1,1)$: por separado, el ingreso es <b>${q.best}</b> (precio ${q.bp}); en paquete, los valores son 18 y 2 y el ingreso máximo es <b>${q.bb}</b>. No hay ganancia: sin dispersión que reducir, el paquete no aporta.</p>` },
        { t: 'Efecto directo del à la carte.', h: `<p>Si los costos de comprar contenido no cambian, el à la carte beneficia al consumidor cuando las valoraciones son negativamente correlacionadas: cada uno compra solo lo que valora y evita pagar canales irrelevantes. Es el argumento de la FCC.</p>` },
        { t: 'Efecto indirecto en el mercado mayorista.', h: `<p>Cambiar de paquete a à la carte altera la capacidad del operador de explotar complementariedades en la demanda; con eso cambia su disposición a pagar por contenido y los precios mayoristas $w_{ij}$ (Nash-in-Nash: $\\arg\\max[\\pi_i-\\pi_i^{out}]^{\\beta}[\\pi_j-\\pi_j^{out}]^{1-\\beta}$). Si los programadores suben el mayorista, los consumidores pueden terminar pagando más pese a elegir canales a la carta.</p>` },
        { t: 'Crítica.', h: `<p>El trabajo no enfatiza suficientemente el posible efecto <b>procompetitivo</b> del bundling (Armstrong y Vickers): con costos de comprar en varios lugares, el paquete puede reducir precios al coordinar endógenamente la fijación de precios.</p>` }
      ],
      leccion: `<ul><li>El paquete rinde más cuando las valoraciones son <b>negativamente correlacionadas</b> (menos dispersión de la suma).</li><li>Una política de à la carte debe evaluarse con el <b>mercado mayorista</b> incluido.</li><li>El bundling no es siempre anticompetitivo.</li></ul>${nota}`,
      prueba: 'te dan una tabla de valoraciones y piden el ingreso por separado y en paquete, y luego comentar qué efecto tendría una regla de à la carte.'
    };
  }, () => {
    const c = 10, ah = 0.8, al = 1.2, ab = (ah + al) / 2, pH = c + 1 / ab;
    return {
      titulo: 'Add-ons: precio base bajo y adicionales caros (hoteles, arriendo de autos)',
      etiqueta: 'Ellison (2005, QJE)',
      hechos: `<p>Se publicita un precio base y, en el punto de venta, se ofrecen <b>adicionales</b> a precios altos no anunciados. Ejemplos: minibar, películas y lavandería en hoteles; seguros, gasolina prepagada y GPS al arrendar un auto. La crítica de Chicago dice que las rentas de los add-ons se compiten bajando el precio base. Modelo: dos firmas en los extremos de una línea de Hotelling, con un producto base $L$ y uno de alta calidad $H$ (que incluye $L$ más adicionales por un valor $w$); los consumidores difieren en ubicación y en su sensibilidad al precio $\\alpha\\in\\{\\alpha_\\ell,\\alpha_h\\}$, y buscar el precio de $H$ cuesta un pequeño $s$.</p>`,
      pregunta: '¿Por qué los add-ons pueden aumentar los precios aunque haya competencia por el precio base, y qué pasa con la transparencia?',
      pasos: [
        { t: 'Cuando los tipos son parecidos: no hay discriminación.', h: `<p>Si $\\alpha_\\ell/\\alpha_h\\le1{,}6$, existen equilibrios simétricos donde <b>todos compran $H$</b> a la tienda más cercana al precio $p_H^*=c+1/\\bar\\alpha$ con $\\bar\\alpha=(\\alpha_h+\\alpha_\\ell)/2$. Con $c=${c}$, $\\alpha_h=${ah}$ y $\\alpha_\\ell=${al}$ (razón ${L(al / ah, 2)}): $\\bar\\alpha=${L(ab, 2)}$ y $p_H^*=${L(pH, 2)}$.</p>` },
        { t: 'Con add-ons ocultos.', h: `<p>La tienda publica $p_L$ y fija el recargo $r$ <b>después</b> de que el consumidor paga el costo de buscar: $p_H=p_L+r$. Con un precio base bajo atrae tráfico y luego extrae renta de los consumidores de <b>baja sensibilidad al precio</b> (los que terminan en $H$).</p>` },
        { t: 'Selección adversa deliberada.', h: `<p>El add-on crea una selección: quienes llegan atraídos por el precio base bajo y compran el adicional son los menos sensibles al precio. Las tiendas diseñan $p_L$ para atraer tráfico y $r$ para exprimirlo.</p>` },
        { t: 'Por qué falla Chicago.', h: `<p>La crítica supone que bajar el precio base disipa las rentas del add-on. Aquí <b>no necesariamente</b>: las firmas no erosionan el precio base hasta compensar, porque los consumidores no conocen el recargo antes de llegar y la búsqueda es costosa.</p>` },
        { t: 'Política.', h: `<p>Obligar a <b>publicitar los precios de los add-ons</b> puede mejorar el bienestar. A veces es tecnológicamente difícil, pero más transparencia tiende a ser beneficiosa.</p>` }
      ],
      leccion: `<ul><li>Un precio base bajo puede ser el anzuelo de un precio total alto.</li><li>La transparencia de los adicionales reduce la capacidad de extraer renta de los menos sensibles.</li><li>La crítica de Chicago requiere que los consumidores conozcan todo el precio.</li></ul>${nota}`,
      prueba: 'te piden resolver el precio $p_H^*$ cuando los tipos son parecidos y luego comentar por qué cambiaría con add-ons ocultos.'
    };
  }, () => ({
    titulo: 'Precios personalizados en camionetas: ¿las firmas discriminan a cada comprador?',
    etiqueta: 'Sagl (2024)',
    hechos: `<p>La personalización de precios usa información granular del consumidor (demográfica, geográfica, de comportamiento). Hay poca evidencia empírica sobre tres preguntas: ¿se personalizan precios?, ¿cuánta información usan las firmas?, ¿es bueno o malo para el bienestar? Sagl analiza el mercado de camionetas (<i>pickups</i>) en EE.UU. con un <b>panel transaccional de nueve años</b>: demografía del comprador (edad, género, raza, ingreso, ubicación), especificaciones exactas del vehículo (<i>window stickers</i>) y un subconjunto de compradores repetidos.</p>`,
    pregunta: '¿Cómo se estudia la personalización de precios con datos transaccionales y qué se encuentra?',
    pasos: [
      { t: 'El problema de medición.', h: `<p>Los precios observados varían por muchas razones (versión del vehículo, negociación, inventario). Para probar personalización hay que <b>controlar por las características exactas del vehículo</b> y comparar a compradores distintos que adquieren el mismo producto. Por eso importan los window stickers.</p>` },
      { t: 'Estrategia estructural.', h: `<p>Se estima un modelo de <b>equilibrio discreto con precios personalizados</b>: cada firma fija $p_i(c_j,x_j)$ como función del tipo del consumidor $x_j$ y del producto $c_j$. Permite hacer <b>contrafactuales</b> variando cuánta información del consumidor se usa.</p>` },
      { t: 'Resultados.', h: `<ul><li>Sí hay personalización: explica cerca del <b>25 %</b> de la dispersión de precios.</li><li>Las mujeres pagan unos <b>US$900</b> más por la misma camioneta y los consumidores hispanos unos <b>US$500</b> más.</li><li>Pero las variables demográficas explican una fracción <b>pequeña</b> de la variación: la mayor parte viene de información granular (comportamiento, historial).</li></ul>` },
      { t: 'Compradores repetidos.', h: `<p>El subconjunto que compra más de una vez permite estudiar <b>persistencia</b>: si el mismo comprador recibe sistemáticamente precios más altos, el efecto no es ruido de una transacción.</p>` },
      { t: 'Bienestar.', h: `<p>La discriminación de tercer grado y la personalizada tienen efectos ambiguos: hay transferencias entre grupos y puede ampliar o reducir el consumo total. La relación con Rhodes y Zhou (2024): el efecto sobre la <b>cobertura del mercado</b> importa para decidir si es buena o mala.</p>` }
    ],
    leccion: `<ul><li>Con datos transaccionales se identifica la personalización <b>comparando el mismo producto entre distintos compradores</b>.</li><li>La personalización existe, pero el grueso viene de información no demográfica.</li><li>El juicio sobre bienestar es empírico, no está dado por la teoría.</li></ul>${nota}`,
    prueba: 'plantear cómo se probaría que una firma discrimina por género y qué amenazas habría (versiones del producto, negociación, selección).'
  })]);
})();
