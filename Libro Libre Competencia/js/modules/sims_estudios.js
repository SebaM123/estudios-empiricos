// Simuladores para los estudios de mercado de la FNE (EM01 a EM07). Son modelos estilizados que ilustran el mecanismo económico de cada estudio;
// no reproducen los datos ni las cifras de los informes. Se carga después de js/estudios/datos3.js.
(function () {
  const D = DASH, el = D.el;
  const card = (root, S, title, cv, out) => root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
    el('div', { class: 'card' }, el('h3', {}, title), cv)), out);

  // ---------- EM01 Rentas vitalicias: elegir la mejor oferta ----------
  const EMAX = [0, 0, 0.564, 0.846, 1.029, 1.163, 1.267, 1.352, 1.424, 1.485, 1.539, 1.586, 1.629, 1.668, 1.703, 1.736];
  D.register({
    id: 'sim_em01', seccion: 'Simuladores', titulo: 'Rentas vitalicias: cuánto cuesta no elegir la mejor oferta',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Un pensionado recibe varias ofertas: ¿qué pierde si no elige la mejor?'),
        el('p', { class: 'lead', html: 'Las ofertas difieren en la pensión que pagan (desviación estándar $\\sigma$, como % de la pensión). Una fracción $q$ de los pensionados elige la mejor; el resto acepta una oferta al azar. Con $n$ ofertas normales, la mejor supera a la oferta típica en $\\sigma\\,e_n$, donde $e_n$ es el máximo esperado de $n$ normales estándar. La pérdida promedio es $(1-q)\\,\\sigma\\,e_n$.' }));
      D.mate(root);
      const S = {
        n: D.slider({ label: 'Ofertas recibidas <i>n</i>', min: 2, max: 15, step: 1, value: 6, onChange: upd }),
        s: D.slider({ label: 'Dispersión de las pensiones ofrecidas <i>σ</i> (%)', min: 0.5, max: 5, step: 0.1, value: 2, dec: 1, onChange: upd }),
        q: D.slider({ label: 'Fracción que elige la mejor oferta <i>q</i>', min: 0, max: 1, step: 0.01, value: 0.3, dec: 2, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Pérdida de pensión según la fracción que elige bien', cv, out);
      function upd() {
        const n = S.n.get(), s = S.s.get(), q = S.q.get(), L = (m, qq) => (1 - qq) * s * EMAX[m];
        const ln = m => [[0, L(m, 0)], [1, 0]];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 1, ymax: s * EMAX[15] * 1.1, xlabel: 'fracción que elige la mejor oferta, q', ylabel: 'pérdida de pensión (%)',
          lines: [{ pts: ln(n), color: '--c1', label: 'n elegido = ' + n }, { pts: ln(3), color: '--c3', label: 'n = 3' }, { pts: ln(15), color: '--c4', label: 'n = 15' }],
          points: [{ x: q, y: L(n, q), color: '--c1', label: 'Situación elegida' }] }));
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Ganancia de elegir la mejor', D.fmt(s * EMAX[n], 2) + ' %', 'σ · e_n, e_n = ' + D.fmt(EMAX[n], 3)),
          D.stat('Pérdida promedio', D.fmt(L(n, q), 2) + ' %', '(1 − q) σ e_n'), D.stat('Con la mejor oferta por defecto (q = 1)', '0,00 %', 'regla de la FNE')),
          el('div', { class: 'note', html: '<b>Lectura:</b> más ofertas hacen más valiosa la mejor, pero también más difícil de reconocer, así que sin ayuda la pérdida <i>crece</i> con $n$ si $q$ no sube. Una regla por defecto que haga ganadora a la mejor oferta lleva $q$ a 1 y elimina la pérdida sin cambiar la oferta. El estudio de la FNE estima pensiones 2,4 % más altas si cada pensionado hubiera elegido la mejor oferta homogénea (unos USD 61 millones al año); este simulador usa supuestos normales y <b>no</b> reproduce esa cifra.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- EM02 Notarios: precio regulado con entrada cerrada ----------
  D.register({
    id: 'sim_em02', seccion: 'Simuladores', titulo: 'Notarios: precio regulado con entrada cerrada',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Monopolio legal: renta y pérdida de eficiencia según el precio regulado'),
        el('p', { class: 'lead', html: 'Demanda $P=a-bQ$, costo marginal $c$ y número fijo de notarías. Con libre entrada el precio sería $c$. Si el precio regulado $P_r$ queda por sobre $c$, la entrada cerrada deja una renta $(P_r-c)Q$ y una pérdida de eficiencia por las transacciones que no se hacen.' }));
      D.mate(root);
      const S = {
        c: D.slider({ label: 'Costo marginal <i>c</i>', min: 10, max: 60, step: 1, value: 40, onChange: upd }),
        p: D.slider({ label: 'Precio regulado <i>P<sub>r</sub></i>', min: 10, max: 90, step: 1, value: 65, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Demanda, precio regulado y costo', cv, out);
      function upd() {
        const a = 100, b = 1, c = S.c.get(), Pr = Math.max(S.p.get(), c), Q = (a - Pr) / b, Qc = (a - c) / b;
        const ln = [[0, a], [a / b, 0]];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 100, ymax: 100, xlabel: 'transacciones Q', ylabel: 'precio',
          areas: [{ pts: [[0, c], [Q, c], [Q, Pr], [0, Pr]], color: '--c4', alpha: 0.45, label: 'Renta de las notarías', tag: 'renta' }, { pts: [[Q, c], [Qc, c], [Q, Pr]], color: '--c5', alpha: 0.45, label: 'Pérdida de eficiencia', tag: 'pérdida' }],
          lines: [{ pts: ln, color: '--c1', label: 'Demanda' }, { pts: [[0, Pr], [100, Pr]], color: '--c4', label: 'Precio regulado' }, { pts: [[0, c], [100, c]], color: '--c2', label: 'Costo marginal' }] }));
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Margen sobre el precio', D.fmt((Pr - c) / Pr * 100, 0) + ' %', '(P_r − c) / P_r'), D.stat('Renta', D.fmt((Pr - c) * Q, 0)),
          D.stat('Pérdida de eficiencia', D.fmt(0.5 * (Pr - c) * (Qc - Q), 0)), D.stat('Precio con libre entrada', D.fmt(c, 0), 'competencia: P = c')),
          el('div', { class: 'note', html: '<b>Lectura:</b> mientras la entrada esté cerrada, fijar el precio por decreto no elimina la renta; solo la acota. Si el precio regulado fuera el de monopolio ($(a+c)/2$) la renta sería máxima. Si además el precio efectivo no se respeta, la renta sería aún mayor. El estudio de notarios compara un margen operacional de 39 % con 23 % de un benchmark; este simulador no replica esos datos, solo muestra el mecanismo. Los precios por decreto no sustituyen a la competencia: la recomendación del estudio es abrir la entrada.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- EM03 Medicamentos: quien decide no paga ----------
  D.register({
    id: 'sim_em03', seccion: 'Simuladores', titulo: 'Medicamentos: quien decide no paga',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Si quien elige no paga, la demanda que enfrenta la marca es más inelástica'),
        el('p', { class: 'lead', html: 'Supón que una fracción $\\rho$ de la decisión la toma alguien que no ve el precio (el médico que receta una marca) y el resto es sensible con elasticidad $\\varepsilon$. La elasticidad que enfrenta la marca es $(1-\\rho)\\varepsilon$ y su margen de Lerner es $L=\\dfrac{1}{(1-\\rho)\\varepsilon}$ (como máximo 1 en este modelo simple).' }));
      D.mate(root);
      const S = {
        e: D.slider({ label: 'Elasticidad del paciente <i>ε</i>', min: 1.5, max: 6, step: 0.1, value: 3, dec: 1, onChange: upd }),
        r: D.slider({ label: 'Parte de la decisión que toma quien no paga <i>ρ</i>', min: 0, max: 0.95, step: 0.01, value: 0.5, dec: 2, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Margen de la marca según quién decide', cv, out);
      function upd() {
        const e = S.e.get(), r = S.r.get(), L = (x, ee) => Math.min(1, 1 / ((1 - x) * ee)), xs = []; for (let i = 0; i <= 95; i++) xs.push(i / 100);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 0.95, ymax: 1.05, xlabel: 'parte de la decisión que toma quien no paga, ρ', ylabel: 'margen de Lerner (p − c)/p',
          lines: [{ pts: xs.map(x => [x, L(x, e)]), color: '--c1', label: 'ε elegida' }, { pts: xs.map(x => [x, L(x, 6)]), color: '--c3', label: 'ε = 6' }, { pts: xs.map(x => [x, L(x, 1.5)]), color: '--c4', label: 'ε = 1,5' }],
          points: [{ x: r, y: L(r, e), color: '--c1', label: 'Situación elegida' }] }));
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Elasticidad efectiva', D.fmt((1 - r) * e, 2), '(1 − ρ) ε'), D.stat('Margen de Lerner', D.fmt(L(r, e) * 100, 0) + ' %', '1 / ((1 − ρ) ε)'),
          D.stat('Margen si el paciente decide solo (ρ = 0)', D.fmt(L(0, e) * 100, 0) + ' %')),
          el('div', { class: 'note', html: '<b>Lectura:</b> el margen sube con $\\rho$ aunque haya muchas marcas, porque cada una compite por la receta (visitadores, fidelización) y no por precio. Es una versión estilizada del problema de agencia del estudio, no un modelo estimado. No incluye el otro hallazgo del estudio (las cadenas de farmacias pagan más que clínicas y sector público por el mismo producto), que viene de poder de negociación y discriminación de precios.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- EM04 Textos escolares: licitaciones y entrada ----------
  const auc = n => 2 / (n + 1);
  D.register({
    id: 'sim_em04', seccion: 'Simuladores', titulo: 'Licitaciones: el precio según los oferentes que entran',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Licitación de compra: cada oferente que no entra sube el precio'),
        el('p', { class: 'lead', html: 'El Estado compra con una licitación de sobre cerrado y precio de reserva 100. Cada oferente tiene un costo independiente uniforme en $[0,100]$ y ofrece por sobre su costo. En el equilibrio simétrico el precio esperado es $100\\cdot\\dfrac{2}{n+1}$ con $n$ oferentes. Si el diseño de las bases desalienta la entrada, $n$ baja y el precio sube.' }));
      D.mate(root);
      const S = {
        n: D.slider({ label: 'Oferentes que podrían entrar <i>n</i>', min: 2, max: 15, step: 1, value: 8, onChange: upd }),
        d: D.slider({ label: 'Oferentes desalentados por el diseño de las bases', min: 0, max: 13, step: 1, value: 4, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Precio esperado según el número de oferentes', cv, out);
      function upd() {
        const n = S.n.get(), ne = Math.max(1, n - S.d.get()), xs = []; for (let i = 1; i <= 15; i++) xs.push(i);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 15, ymax: 105, xlabel: 'número de oferentes', ylabel: 'precio esperado (reserva = 100)',
          lines: [{ pts: xs.map(x => [x, 100 * auc(x)]), color: '--c1', label: 'Precio esperado 200/(n+1)' }],
          points: [{ x: n, y: 100 * auc(n), color: '--c2', label: 'Todos entran' }, { x: ne, y: 100 * auc(ne), color: '--c4', label: 'Tras desalentar entrada' }] }));
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Precio con todos los oferentes', D.fmt(100 * auc(n), 1)), D.stat('Oferentes efectivos', String(ne)),
          D.stat('Precio con entrada desalentada', D.fmt(100 * auc(ne), 1)), D.stat('Aumento del precio', D.fmt((auc(ne) / auc(n) - 1) * 100, 0) + ' %')),
          el('div', { class: 'note', html: '<b>Lectura:</b> el efecto de perder oferentes es mayor cuando ya hay pocos: pasar de 2 a 1 sube el precio 33 pp de la reserva, de 14 a 13 casi nada. Por eso en licitaciones lo decisivo son los detalles de diseño que determinan quién entra (requisitos, tamaño de los lotes, costos de participar). Modelo clásico de valores privados independientes: no considera costos de participación ni colusión entre oferentes, y no usa datos del estudio de textos escolares.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- EM05 Compras públicas: licitación vs trato directo ----------
  D.register({
    id: 'sim_em05', seccion: 'Simuladores', titulo: 'Compras públicas: licitación y trato directo',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Cuánto pierde el Estado cuando compra por trato directo'),
        el('p', { class: 'lead', html: 'Una fracción $f$ de las compras se hace por trato directo (precio igual a la reserva, 100) y el resto por licitación con $n$ oferentes (precio esperado $200/(n+1)$, como en el simulador de licitaciones). El precio promedio es $f\\cdot100+(1-f)\\cdot\\dfrac{200}{n+1}$.' }));
      D.mate(root);
      const S = {
        f: D.slider({ label: 'Fracción por trato directo <i>f</i>', min: 0, max: 0.8, step: 0.01, value: 0.2, dec: 2, onChange: upd }),
        n: D.slider({ label: 'Oferentes por licitación <i>n</i>', min: 1, max: 12, step: 1, value: 3, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Precio promedio pagado según la fracción de tratos directos', cv, out);
      function upd() {
        const f = S.f.get(), n = S.n.get(), P = (ff, nn) => ff * 100 + (1 - ff) * 100 * auc(nn), xs = []; for (let i = 0; i <= 80; i++) xs.push(i / 100);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 0.8, ymax: 105, xlabel: 'fracción por trato directo, f', ylabel: 'precio promedio (reserva = 100)',
          lines: [{ pts: xs.map(x => [x, P(x, n)]), color: '--c1', label: 'n elegido' }, { pts: xs.map(x => [x, P(x, 2)]), color: '--c4', label: 'n = 2' }, { pts: xs.map(x => [x, P(x, 10)]), color: '--c3', label: 'n = 10' }],
          points: [{ x: f, y: P(f, n), color: '--c1', label: 'Situación elegida' }] }));
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Precio promedio', D.fmt(P(f, n), 1)), D.stat('Precio con todo licitado', D.fmt(P(0, n), 1)),
          D.stat('Sobreprecio por tratos directos', D.fmt((P(f, n) / P(0, n) - 1) * 100, 0) + ' %')),
          el('div', { class: 'note', html: '<b>Lectura:</b> los tratos directos pesan más cuando las licitaciones sí son competitivas (con $n$ alto el costo de salirse del sistema es mayor) y menos cuando ya hay pocos oferentes. El estudio de la FNE advierte además de licitaciones con un solo oferente y convenios marco sin competencia real, que en este modelo equivalen a $n=1$. Es un ejercicio estilizado que no usa datos de ChileCompra.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- EM07 Mercado fúnebre: cotizaciones y dispersión ----------
  D.register({
    id: 'sim_em07', seccion: 'Simuladores', titulo: 'Mercado fúnebre: cuántas cotizaciones se comparan',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Precios dispersos: lo que se paga según cuántas cotizaciones se comparan'),
        el('p', { class: 'lead', html: 'Los precios de las funerarias se reparten uniformes entre un mínimo de 100 y un máximo $100(1+d)$. Quien compara $k$ cotizaciones paga el mínimo de ellas, cuyo valor esperado es $100\\left(1+\\dfrac{d}{k+1}\\right)$. En una decisión bajo estrés y apuro, $k$ tiende a 1.' }));
      D.mate(root);
      const S = {
        d: D.slider({ label: 'Dispersión de precios <i>d</i> (% sobre el mínimo)', min: 20, max: 300, step: 10, value: 100, onChange: upd }),
        k: D.slider({ label: 'Cotizaciones que compara <i>k</i>', min: 1, max: 8, step: 1, value: 1, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Precio esperado pagado según las cotizaciones comparadas', cv, out);
      function upd() {
        const d = S.d.get() / 100, k = S.k.get(), P = (dd, kk) => 100 * (1 + dd / (kk + 1)), xs = []; for (let i = 1; i <= 8; i++) xs.push(i);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 8, ymax: 260, xlabel: 'cotizaciones comparadas, k', ylabel: 'precio esperado pagado (mínimo = 100)',
          lines: [{ pts: xs.map(x => [x, P(d, x)]), color: '--c1', label: 'd elegido' }, { pts: xs.map(x => [x, P(3, x)]), color: '--c4', label: 'd = 300 %' }, { pts: xs.map(x => [x, P(0.2, x)]), color: '--c3', label: 'd = 20 %' }],
          points: [{ x: k, y: P(d, k), color: '--c1', label: 'Situación elegida' }] }));
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Precio esperado pagado', D.fmt(P(d, k), 1), 'mínimo del mercado: 100'),
          D.stat('Con una sola cotización', D.fmt(P(d, 1), 1)), D.stat('Ahorro de comparar tres', D.fmt((P(d, 1) - P(d, 3)) / P(d, 1) * 100, 0) + ' %', 'frente a una sola')),
          el('div', { class: 'note', html: '<b>Lectura:</b> la dispersión solo se traduce en pérdida si el consumidor compara poco: con $k$ grande el precio pagado se acerca al mínimo. El primer par de cotizaciones es el que más ahorra, así que remedios baratos (transparencia, planes preferentes, comparadores) tienen mucho efecto. Modelo estilizado de búsqueda con muestreo independiente; no reproduce los datos de precios del estudio.' }));
        D.mate(out);
      }
      upd();
    }
  });


  // ---------- EM08 Hospedaje: paridad de precios (nación más favorecida) ----------
  D.register({
    id: 'sim_em08', seccion: 'Simuladores', titulo: 'Hospedaje: cláusula de paridad de precios',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Paridad de precios: ¿qué pasa con el precio directo cuando sube la comisión?'),
        el('p', { class: 'lead', html: 'Un alojamiento vende por su canal directo y por una plataforma (OTA) que cobra una comisión $\\tau$ sobre el precio. La demanda de cada canal es $Q=(100-p)/2$ y el costo es $c$. <b>Sin paridad</b> fija un precio por canal: $p_D=50+c/2$ y $p_O=50+\\dfrac{c}{2(1-\\tau)}$. <b>Con paridad</b> debe cobrar el mismo precio en ambos: $p=50+\\dfrac{c}{2-\\tau}$.' }));
      D.mate(root);
      const S = {
        c: D.slider({ label: 'Costo por reserva <i>c</i>', min: 10, max: 60, step: 1, value: 40, onChange: upd }),
        t: D.slider({ label: 'Comisión de la plataforma <i>τ</i>', min: 0, max: 0.5, step: 0.01, value: 0.15, dec: 2, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Precios según la comisión, con y sin paridad', cv, out);
      function upd() {
        const c = S.c.get(), t = S.t.get(), xs = []; for (let i = 0; i <= 50; i++) xs.push(i / 100);
        const pd = c / 2 + 50, po = x => 50 + c / (2 * (1 - x)), pp = x => 50 + c / (2 - x);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 0.5, ymax: Math.ceil((po(0.5) + 5) / 10) * 10, xlabel: 'comisión τ', ylabel: 'precio',
          lines: [{ pts: xs.map(x => [x, pd]), color: '--c2', label: 'Directo, sin paridad' }, { pts: xs.map(x => [x, po(x)]), color: '--c4', label: 'OTA, sin paridad' }, { pts: xs.map(x => [x, pp(x)]), color: '--c1', label: 'Mismo precio, con paridad' }],
          points: [{ x: t, y: pp(t), color: '--c1', label: 'Con paridad' }] }));
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Precio directo sin paridad', D.fmt(pd, 1)), D.stat('Precio OTA sin paridad', D.fmt(po(t), 1)),
          D.stat('Precio único con paridad', D.fmt(pp(t), 1)), D.stat('Cambio del precio directo', D.fmt(pp(t) - pd, 1), 'con paridad vs. sin paridad')),
          el('div', { class: 'note', html: '<b>Lectura:</b> la paridad impide que el alojamiento use el canal directo para competir con la plataforma: los clientes directos pagan más y los de la OTA, menos, y la comisión se traspasa a ambos. Es el mecanismo teórico detrás de la preocupación por las cláusulas de nación más favorecida. El modelo omite lo que puede justificarlas (evitar que el canal directo se aproveche de la búsqueda que paga la plataforma), no modela cómo la plataforma elige $\\tau$ ni mide el efecto en Chile. El estudio de la FNE halló que más de la mitad de su muestra declara alguna cláusula de paridad y recomendó evaluar una investigación; no estimó este efecto.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- EM09 Educación superior: decisión con información imperfecta ----------
  const Phi = x => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989423 * Math.exp(-x * x / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; };
  function shareNeg(mu, se) {
    let a = 0, b = 0;
    for (let v = -6; v <= 6 + mu; v += 0.02) { const w = Math.exp(-(v - mu) * (v - mu) / 2) * (se < 1e-6 ? (v > 0 ? 1 : 0) : Phi(v / se)); b += w; if (v < 0) a += w; }
    return b > 0 ? a / b : 0;
  }
  D.register({
    id: 'sim_em09', seccion: 'Simuladores', titulo: 'Educación superior: elegir con información imperfecta',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Ingresar a carreras de valor presente negativo: el papel de la información'),
        el('p', { class: 'lead', html: 'El valor presente neto (VPN) verdadero de las carreras se distribuye normal con media $\\mu$ y desviación 1. El estudiante percibe el VPN con un error de desviación $\\sigma_e$ y entra si lo percibido es positivo. A mayor ruido informativo, mayor la fracción de quienes entran a carreras cuyo VPN verdadero es negativo.' }));
      D.mate(root);
      const S = {
        m: D.slider({ label: 'VPN medio de las carreras <i>μ</i> (en desviaciones)', min: 0, max: 1.5, step: 0.05, value: 0.4, dec: 2, onChange: upd }),
        e: D.slider({ label: 'Ruido de la información que tiene el estudiante <i>σ<sub>e</sub></i>', min: 0.05, max: 3, step: 0.05, value: 1.5, dec: 2, onChange: upd }),
        r: D.slider({ label: 'Reducción del ruido por un hito informativo (%)', min: 0, max: 100, step: 5, value: 50, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Fracción de ingresantes a carreras con VPN negativo', cv, out);
      function upd() {
        const mu = S.m.get(), se = S.e.get(), red = S.r.get() / 100, xs = []; for (let i = 1; i <= 30; i++) xs.push(i / 10);
        const sh = x => shareNeg(mu, x) * 100, after = se * (1 - red);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 3, ymax: 50, xlabel: 'ruido informativo σ_e', ylabel: '% de ingresantes con VPN < 0',
          lines: [{ pts: xs.map(x => [x, sh(x)]), color: '--c1', label: 'Fracción de ingresantes con VPN negativo' }],
          points: [{ x: se, y: sh(se), color: '--c4', label: 'Sin hito informativo' }, { x: Math.max(after, 0.05), y: sh(after), color: '--c2', label: 'Con hito informativo' }] }));
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Carreras con VPN negativo (todas)', D.fmt(Phi(-mu) * 100, 0) + ' %', 'P(VPN < 0)'),
          D.stat('Ingresantes a VPN negativo, hoy', D.fmt(sh(se), 0) + ' %'), D.stat('Con hito informativo', D.fmt(sh(after), 0) + ' %'), D.stat('Reducción', D.fmt(sh(se) - sh(after), 0) + ' pp')),
          el('div', { class: 'note', html: '<b>Lectura:</b> sin ruido nadie entra a una carrera con VPN negativo; con ruido muy grande el estudiante no distingue y la fracción tiende a la de carreras malas en el total. Reducir el ruido (por ejemplo con un hito informativo obligatorio antes de matricularse) baja la fracción sin cambiar la oferta. En el estudio, el 40 % de quienes ingresaron en 2023 lo hizo a carreras con VPN negativo; este simulador <b>no</b> calibra ese número, solo muestra el mecanismo. También omite que el VPN tiene problemas como medida de calidad y que los estudiantes valoran más cosas que el retorno monetario.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- EM11 Medicamentos II: receta por marca vs. por principio activo ----------
  D.register({
    id: 'sim_em11', seccion: 'Simuladores', titulo: 'Medicamentos II: por qué el más caro puede vender más',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Receta por marca o por principio activo: quién vende más unidades'),
        el('p', { class: 'lead', html: 'Dos productos intercambiables: el barato (precio 1) y el caro (precio $r$). Una fracción $\\varphi$ de las recetas nombra una marca y la decide quien no paga; en ellas el barato recibe una fracción $s$ y el caro el resto. En el resto de las recetas (principio activo) se dispensa el más barato.' }));
      D.mate(root);
      const S = {
        r: D.slider({ label: 'Precio del caro / precio del barato <i>r</i>', min: 1, max: 5, step: 0.05, value: 2.75, dec: 2, onChange: upd }),
        s: D.slider({ label: 'Parte del barato en las recetas por marca <i>s</i>', min: 0.01, max: 0.5, step: 0.01, value: 0.1, dec: 2, onChange: upd }),
        f: D.slider({ label: 'Fracción de recetas por marca <i>φ</i>', min: 0, max: 1, step: 0.01, value: 0.7, dec: 2, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Unidades vendidas: caro respecto del barato', cv, out);
      function upd() {
        const r = S.r.get(), s = S.s.get(), f = S.f.get(), xs = []; for (let i = 0; i <= 100; i++) xs.push(i / 100);
        const ratio = x => x * (1 - s) / ((1 - x) + x * s), avg = x => (1 - x) + x * (s + (1 - s) * r);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 1, ymax: 4, xlabel: 'fracción de recetas por marca, φ', ylabel: 'unidades del caro / unidades del barato',
          lines: [{ pts: xs.map(x => [x, Math.min(ratio(x), 4)]), color: '--c1', label: 'Caro / barato' }, { pts: [[0, 1], [1, 1]], color: '--c3', label: 'Igual venta' }],
          points: [{ x: f, y: Math.min(ratio(f), 4), color: '--c4', label: 'Situación elegida' }] }));
        const cut = 1 / (2 - 2 * s);
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Unidades caro / barato', D.fmt(ratio(f), 2)), D.stat('¿El caro vende más?', ratio(f) > 1 ? 'Sí' : 'No', 'desde φ = ' + D.fmt(Math.min(cut, 1), 2)),
          D.stat('Precio medio pagado por unidad', D.fmt(avg(f), 2), 'barato = 1'), D.stat('Con receta solo por principio activo (φ = 0)', '1,00')),
          el('div', { class: 'note', html: '<b>Lectura:</b> aunque los productos sean intercambiables, si una parte suficiente de las recetas nombra la marca el producto caro vende más unidades que el barato, y el precio medio pagado sube con $\\varphi$ y con la brecha $r$. Es el patrón que el estudio de seguimiento reporta (en 8 de 11 principios activos el más caro vende más unidades) y es consistente con la recomendación de reforzar la receta por principio activo. El modelo es estilizado: no estima $\\varphi$ ni $s$ con datos y no incluye el poder de negociación de las cadenas ni los incentivos de la dispensación.' }));
        D.mate(out);
      }
      upd();
    }
  });


  // ---------- EM10 Comercio electrónico: single-homing y comisión ----------
  D.register({
    id: 'sim_em10', seccion: 'Simuladores', titulo: 'Comercio electrónico: single-homing de los vendedores',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Si los vendedores usan una sola plataforma, la comisión que puede cobrar sube'),
        el('p', { class: 'lead', html: 'Una plataforma cobra una comisión $\\tau$ sobre las ventas. Una fracción $\\sigma$ de los vendedores usa solo esta plataforma (single-homing) y su alternativa es vender por su cuenta con una fracción $o$ del alcance, así que se queda mientras $1-\\tau\\ge o$. El resto usa también otra plataforma que cobra $\\tau_r$ y se va a ella si $\\tau>\\tau_r$. La plataforma elige $\\tau$ para maximizar su ingreso.' }));
      D.mate(root);
      const S = {
        s: D.slider({ label: 'Vendedores que usan solo esta plataforma <i>σ</i>', min: 0, max: 1, step: 0.01, value: 0.7, dec: 2, onChange: upd }),
        r: D.slider({ label: 'Comisión de la plataforma rival <i>τ<sub>r</sub></i>', min: 0.05, max: 0.3, step: 0.01, value: 0.15, dec: 2, onChange: upd }),
        o: D.slider({ label: 'Alcance de vender por cuenta propia <i>o</i>', min: 0.4, max: 0.95, step: 0.01, value: 0.7, dec: 2, onChange: upd })
      };
      const cv = el('canvas'), out = el('div'); card(root, S, 'Comisión que maximiza el ingreso de la plataforma', cv, out);
      function upd() {
        const sg = S.s.get(), tr = S.r.get(), o = S.o.get(), cap = 1 - o, xs = []; for (let i = 0; i <= 100; i++) xs.push(i / 100);
        const tau = x => (cap > tr && x * cap > tr) ? cap : Math.min(tr, cap), thr = cap > tr ? tr / cap : 1;
        const rev = (t, x) => t * (x * (t <= cap ? 1 : 0) + (1 - x) * (t <= tr ? 1 : 0));
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 1, ymax: Math.max(cap, tr, 0.1) * 1.25, xlabel: 'fracción de vendedores single-homing, σ', ylabel: 'comisión',
          lines: [{ pts: xs.map(x => [x, tau(x)]), color: '--c1', label: 'Comisión óptima de la plataforma' }, { pts: [[0, tr], [1, tr]], color: '--c3', label: 'Comisión rival τ_r' }, { pts: [[0, cap], [1, cap]], color: '--c4', label: 'Máximo que aceptan los single-homers (1 − o)' }],
          points: [{ x: sg, y: tau(sg), color: '--c1', label: 'Situación elegida' }] }));
        out.replaceChildren(el('div', { class: 'stats' }, D.stat('Comisión óptima', D.fmt(tau(sg) * 100, 1) + ' %'), D.stat('Comisión rival', D.fmt(tr * 100, 1) + ' %'),
          D.stat('Umbral de single-homing', cap > tr ? D.fmt(thr, 2) : 'no hay', cap > tr ? 'por sobre este σ conviene cobrar 1 − o' : 'el tope 1 − o no supera τ_r'),
          D.stat('Ingreso de la plataforma', D.fmt(rev(tau(sg), sg) * 100, 1), 'unidades de venta')),
          el('div', { class: 'note', html: '<b>Lectura:</b> mientras pocos vendedores sean single-homing, la plataforma cobra lo mismo que la rival, porque subir la comisión la haría perder a los que pueden irse. Cuando $\\sigma$ pasa el umbral $\\tau_r/(1-o)$, le conviene dejar ir a los multihoming y cobrar a los atrapados el máximo que aceptan. Es el mecanismo por el que el single-homing y la importancia del tráfico pueden dar poder de mercado a una plataforma. El modelo es estilizado y no representa a ninguna plataforma de Chile: el estudio de la FNE no estimó comisiones ni encontró que los riesgos se estén materializando hoy; su foco es preventivo (por eso recomienda estándares mínimos de términos y condiciones, no cambios legales).' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- vínculo con los capítulos ----------
  const add = (id, nombre, modulo) => { const c = D.caps.find(x => x.id === id); if (c) { c.sims = c.sims || []; if (!c.sims.some(s => s.modulo === modulo)) c.sims.push({ nombre, modulo }); } };
  add('em01', 'Elegir la mejor oferta', 'sim_em01');
  add('em02', 'Precio regulado y entrada cerrada', 'sim_em02');
  add('em03', 'Quien decide no paga', 'sim_em03');
  add('em04', 'Licitaciones y entrada', 'sim_em04');
  add('em05', 'Licitación vs. trato directo', 'sim_em05');
  add('em06', 'Cohete y pluma (gas licuado)', 'sim_pluma');
  add('em08', 'Paridad de precios (OTA)', 'sim_em08');
  add('em09', 'Información y VPN de las carreras', 'sim_em09');
  add('em10', 'Single-homing y comisión', 'sim_em10');
  add('em11', 'Receta por marca y unidades vendidas', 'sim_em11');
  add('em07', 'Cotizaciones y dispersión', 'sim_em07');
})();
