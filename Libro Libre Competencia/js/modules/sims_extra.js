// Tres simuladores nuevos: conjetura de Coase (bienes durables), incentivo a innovar de Arrow y arancel (comercio).
(function () {
  const D = DASH, el = D.el;

  // ---------- Coase ----------
  D.register({
    id: 'sim_coase', seccion: 'Simuladores', titulo: 'Conjetura de Coase',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Monopolista de un bien durable: la conjetura de Coase'),
        el('p', { class: 'lead', html: 'Valoraciones uniformes en $[0,1]$, costo marginal 0, un monopolista que fija precio cada período y consumidores que pueden esperar (factor de descuento $\\delta$). Sin compromiso, cada período baja el precio para vender a los que quedan: los consumidores lo anticipan y esperan, y el monopolista pierde poder.' }));
      D.mate(root);
      const S = {
        d: D.slider({ label: 'Factor de descuento por período <i>δ</i>', min: 0.3, max: 0.99, step: 0.01, value: 0.9, dec: 2, onChange: upd }),
        n: D.slider({ label: 'Número de períodos <i>N</i>', min: 1, max: 15, step: 1, value: 6, onChange: upd })
      };
      const cv1 = el('canvas'), cv2 = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', {}, el('div', { class: 'card' }, el('h3', {}, 'Precio en cada período (sin compromiso)'), cv1),
          el('div', { class: 'card', style: 'margin-top:16px' }, el('h3', {}, 'Consumidores que compran en cada período'), cv2))), out);
      function upd() {
        const d = S.d.get(), N = S.n.get();
        const g = [1], pi = [0];
        for (let n = 1; n <= N; n++) { const k = 1 - d * (1 - g[n - 1]), p = 1 / (2 / k - 2 * d * pi[n - 1] / (k * k)), x = p / k; g.push(p); pi.push(p * (1 - x) + d * pi[n - 1] * x * x); }
        let v = 1, disc = 1, tot = 0; const pp = [], bought = [];
        for (let t = 0; t < N; t++) { const n = N - t, k = 1 - d * (1 - g[n - 1]), p = g[n] * v, x = p / k; pp.push([t + 1, p]); bought.push([t + 1, v - x]); tot += disc * p * (v - x); disc *= d; v = x; }
        const comp = 0.25;
        D.bindPlotOnce(cv1, () => D.plot(cv1, { xmax: Math.max(N, 2) + 0.5, ymax: 0.55, xlabel: 'período', ylabel: 'precio',
          lines: [{ pts: pp, color: '--c1', label: 'Precio sin compromiso' }, { pts: [[0.5, 0.5], [Math.max(N, 2) + 0.5, 0.5]], color: '--c4', dash: true, label: 'Precio de monopolio con compromiso (0,5)' }],
          points: pp.map(q => ({ x: q[0], y: q[1], color: '--c1' })) }));
        D.bindPlotOnce(cv2, () => D.plot(cv2, { xmax: Math.max(N, 2) + 0.5, ymax: 0.55, xlabel: 'período', ylabel: 'proporción de consumidores',
          lines: [{ pts: bought, color: '--c2', label: 'Compran en el período' }], points: bought.map(q => ({ x: q[0], y: q[1], color: '--c2' })) }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio del primer período', D.fmt(pp[0][1], 3), 'con compromiso: 0,500'),
          D.stat('Beneficio total (valor presente)', D.fmt(tot, 3), 'con compromiso: 0,250'),
          D.stat('Pérdida de beneficio por no comprometerse', D.fmt((1 - tot / comp) * 100, 1) + ' %')),
          el('div', { class: 'note', html: '<b>Lectura:</b> con un solo período es el monopolio de siempre. Al agregar períodos (o hacerlos más cortos: $\\delta$ más alto) el monopolista compite contra sí mismo en el futuro y su beneficio cae hacia 0, la <i>conjetura de Coase</i>. Soluciones para el monopolista: arrendar en vez de vender, comprometerse a no bajar el precio, garantías de reembolso o capacidad limitada.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- Arrow ----------
  D.register({
    id: 'sim_arrow', seccion: 'Simuladores', titulo: 'Incentivo a innovar (Arrow)',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Incentivo a innovar: monopolio, competencia y óptimo social'),
        el('p', { class: 'lead', html: 'Demanda $P=a-bQ$, costo marginal inicial $c$. Una innovación baja el costo en $\\varepsilon$. Compara la ganancia de un <b>monopolista</b>, la de un <b>innovador en un mercado competitivo</b> (que con una patente cobra casi $c$ y vende toda la cantidad) y el beneficio <b>social</b>.' }));
      D.mate(root);
      const S = {
        a: D.slider({ label: 'Intercepto de la demanda <i>a</i>', min: 50, max: 200, step: 5, value: 100, onChange: upd }),
        c: D.slider({ label: 'Costo marginal inicial <i>c</i>', min: 10, max: 80, step: 1, value: 40, onChange: upd }),
        e: D.slider({ label: 'Reducción de costo <i>ε</i> (marcador)', min: 1, max: 80, step: 1, value: 20, onChange: upd })
      };
      const cv = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Valor de la innovación según su tamaño'), cv)), out);
      function upd() {
        const a = S.a.get(), b = 1, c = Math.min(S.c.get(), a - 5), emax = c;
        const Qc = (a - c) / b, drastic = a - c;
        const mono = e => ((a - c + e) ** 2 - (a - c) ** 2) / (4 * b);
        const comp = e => e < drastic ? e * Qc : (a - c + e) ** 2 / (4 * b);
        const soc = e => e * Qc + e * e / (2 * b);
        const m = [], k = [], s = [], N = 80;
        for (let i = 0; i <= N; i++) { const e = emax * i / N; m.push([e, mono(e)]); k.push([e, comp(e)]); s.push([e, soc(e)]); }
        const ymax = Math.max(...s.map(v => v[1])) * 1.05, e0 = Math.min(S.e.get(), emax);
        const areaGap = [...k.map(v => [v[0], v[1]]), ...m.slice().reverse()];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: emax, ymax, xlabel: 'reducción de costo ε', ylabel: 'ganancia',
          areas: [{ pts: areaGap, color: '--c4', alpha: 0.3, label: 'Brecha: competidor valora más que el monopolista', tag: 'Brecha' }],
          lines: [{ pts: s, color: '--c3', label: 'Beneficio social' }, { pts: k, color: '--c1', label: 'Innovador competitivo' }, { pts: m, color: '--c2', label: 'Monopolista' }],
          points: [{ x: e0, y: comp(e0), color: '--c1' }, { x: e0, y: mono(e0), color: '--c2' }, { x: e0, y: soc(e0), color: '--c3' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Ganancia del monopolista', D.fmt(mono(e0), 1)), D.stat('Ganancia del innovador competitivo', D.fmt(comp(e0), 1)),
          D.stat('Beneficio social', D.fmt(soc(e0), 1)), D.stat('Innovación drástica desde', D.fmt(drastic, 0), 'ε ≥ a − c')),
          el('div', { class: 'note', html: '<b>Lectura:</b> el monopolista ya gana renta con su producto y la innovación solo <i>agrega</i> a esa renta (efecto de reemplazo de Arrow); el innovador competitivo parte de beneficio 0 y gana todo el ahorro de costo sobre la cantidad vendida. Por eso, para innovaciones pequeñas, la competencia da <b>más</b> incentivo que el monopolio, y ambos quedan <b>bajo</b> el beneficio social (el planificador internaliza también la mayor cantidad vendida). Para innovaciones drásticas ($\\varepsilon\\ge a-c$) el innovador queda como monopolista y ambas curvas se juntan.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- Arancel ----------
  D.register({
    id: 'sim_arancel', seccion: 'Simuladores', titulo: 'Arancel a la importación',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Efectos de un arancel: país pequeño'),
        el('p', { class: 'lead', html: 'Demanda interna $P=a-bQ$, oferta interna $P=s+kQ$ y precio mundial $p_w$ (el país es pequeño). Un arancel $\\tau$ sube el precio interno a $p_w+\\tau$: ganan los productores y el fisco, pierden los consumidores y hay pérdida de eficiencia.' }));
      D.mate(root);
      const S = {
        a: D.slider({ label: 'Intercepto de la demanda <i>a</i>', min: 60, max: 200, step: 5, value: 100, onChange: upd }),
        s: D.slider({ label: 'Intercepto de la oferta <i>s</i>', min: 0, max: 30, step: 1, value: 10, onChange: upd }),
        pw: D.slider({ label: 'Precio mundial <i>p<sub>w</sub></i>', min: 10, max: 60, step: 1, value: 30, onChange: upd }),
        t: D.slider({ label: 'Arancel <i>τ</i>', min: 0, max: 30, step: 1, value: 10, onChange: upd })
      };
      const cv = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Mercado interno con arancel'), cv)), out);
      function upd() {
        const a = S.a.get(), s = S.s.get(), pw = Math.max(S.pw.get(), s + 1), t = S.t.get(), b = 1, k = 1, pt = Math.min(pw + t, a - 1);
        const qd = p => (a - p) / b, qs = p => Math.max((p - s) / k, 0);
        const d0 = qd(pw), s0 = qs(pw), d1 = qd(pt), s1 = qs(pt);
        const xmax = a / b * 1.02, ymax = a * 1.05;
        const dCS = 0.5 * (d0 + d1) * (pt - pw), dPS = 0.5 * (s0 + s1) * (pt - pw), rev = (d1 - s1) * (pt - pw);
        const pe1 = 0.5 * (s1 - s0) * (pt - pw), pe2 = 0.5 * (d0 - d1) * (pt - pw);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax, ymax, xlabel: 'cantidad', ylabel: 'precio',
          lines: [{ pts: [[0, a], [a / b, 0]], color: '--c1', label: 'Demanda' }, { pts: [[0, s], [xmax, s + k * xmax]], color: '--c2', label: 'Oferta interna' },
            { pts: [[0, pw], [xmax, pw]], color: '--c4', dash: true, label: 'Precio mundial' }, { pts: [[0, pt], [xmax, pt]], color: '--c3', dash: true, label: 'Precio con arancel' }],
          areas: [{ pts: [[0, pw], [s0, pw], [s1, pt], [0, pt]], color: '--c2', label: 'Ganancia de productores', tag: 'Prod.' },
            { pts: [[s1, pw], [s1, pt], [d1, pt], [d1, pw]], color: '--c3', label: 'Recaudación', tag: 'Fisco' },
            { pts: [[s0, pw], [s1, pt], [s1, pw]], color: '--c5', alpha: 0.6, label: 'Pérdida de eficiencia (producción)', tag: 'PE' },
            { pts: [[d1, pt], [d0, pw], [d1, pw]], color: '--c5', alpha: 0.6, label: 'Pérdida de eficiencia (consumo)', tag: 'PE' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Pérdida de excedente del consumidor', D.fmt(dCS, 0)), D.stat('Ganancia de productores', D.fmt(dPS, 0)),
          D.stat('Recaudación', D.fmt(rev, 0)), D.stat('Pérdida neta del país', D.fmt(pe1 + pe2, 0), '= dos triángulos')),
          el('div', { class: 'note', html: '<b>Lectura:</b> el consumidor pierde $\\Delta EC$ = productores + fisco + dos triángulos. Los triángulos son pérdida pura: producción doméstica más cara que la importada y consumo que desaparece. Para un país pequeño el arancel siempre reduce el bienestar; la política comercial estratégica (Brander y Spencer) discute cuándo puede convenir con competencia imperfecta.' }));
        D.mate(out);
      }
      upd();
    }
  });


  // ---------- NEIO: identificación del parámetro de conducta ----------
  D.register({
    id: 'sim_neio', seccion: 'Simuladores', titulo: 'NEIO: ¿competencia o poder de mercado?',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Identificar la conducta: por qué hace falta rotar la demanda'),
        el('p', { class: 'lead', html: 'Mercado homogéneo con demanda $P=a-mQ$ y costo marginal $c+\\kappa Q$. La conducta es $P=c+\\kappa Q+\\theta\\,m\\,Q$ ($\\theta=0$ competencia, $\\theta=1$ monopolio). Con solo <b>desplazamientos paralelos</b> de la demanda, los datos trazan una recta de pendiente $\\kappa+\\theta m$ y no separan $\\kappa$ de $\\theta$. Con un cambio en la <b>pendiente</b> $m$ (rotación), sí.' }));
      D.mate(root);
      const S = {
        th: D.slider({ label: 'Conducta verdadera <i>θ</i>', min: 0, max: 1, step: 0.05, value: 0.4, dec: 2, onChange: upd }),
        k: D.slider({ label: 'Pendiente del costo marginal <i>κ</i>', min: 0, max: 1.5, step: 0.05, value: 0.5, dec: 2, onChange: upd }),
        r: D.slider({ label: 'Rotación de la demanda (cambio relativo de <i>m</i>)', min: 0, max: 1.5, step: 0.05, value: 0.8, dec: 2, onChange: upd })
      };
      const cv1 = el('canvas'), cv2 = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', {}, el('div', { class: 'card' }, el('h3', {}, 'Lo que se observa: precios y cantidades'), cv1),
          el('div', { class: 'card', style: 'margin-top:16px' }, el('h3', {}, '¿Qué pares (θ, κ) son compatibles con los datos?'), cv2))), out);
      function upd() {
        const th = S.th.get(), k = S.k.get(), r = S.r.get(), c = 10, mA = 1, mB = 1 + r, a0 = 100;
        const reg = (m, as) => as.map(a => { const Q = (a - c) / (m * (1 + th) + k); return [Q, a - m * Q]; });
        const A = reg(mA, [a0 - 20, a0, a0 + 20]), B = reg(mB, [a0 - 20, a0, a0 + 20]);
        const sA = k + th * mA, sB = k + th * mB;
        const qmax = Math.max(...A.map(p => p[0]), ...B.map(p => p[0]), 1) * 1.15;
        const dl = (m, a) => ({ pts: [[0, a], [Math.min(a / m, qmax), Math.max(a - m * qmax, 0)]] });
        D.bindPlotOnce(cv1, () => D.plot(cv1, { xmax: qmax, ymax: a0 + 25, xlabel: 'cantidad', ylabel: 'precio',
          lines: [{ ...dl(mA, a0), color: '--c1', label: 'Demanda, régimen A (pendiente ' + D.fmt(mA, 1) + ')' }, { ...dl(mB, a0), color: '--c2', label: 'Demanda, régimen B (pendiente ' + D.fmt(mB, 1) + ')' },
            { pts: A.map(p => p), color: '--c1', dash: true }, { pts: B.map(p => p), color: '--c2', dash: true }],
          points: [...A.map(p => ({ x: p[0], y: p[1], color: '--c1' })), ...B.map(p => ({ x: p[0], y: p[1], color: '--c2' }))] }));
        const kmax = Math.max(1.6, sA + 0.2, sB + 0.2), line = (s, m) => [[0, s], [1, s - m]];
        const lines = [{ pts: line(sA, mA), color: '--c1', label: 'Compatible con datos A: κ = ' + D.fmt(sA, 2) + ' − θ·' + D.fmt(mA, 1) }];
        if (r > 0.01) lines.push({ pts: line(sB, mB), color: '--c2', label: 'Compatible con datos B: κ = ' + D.fmt(sB, 2) + ' − θ·' + D.fmt(mB, 2) });
        D.bindPlotOnce(cv2, () => D.plot(cv2, { xmax: 1, ymax: kmax, xlabel: 'conducta θ', ylabel: 'pendiente del costo κ', lines,
          points: [{ x: th, y: k, color: '--c3', label: 'Verdad (θ, κ)' }] }));
        const ident = r > 0.01;
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('θ verdadero', D.fmt(th, 2)), D.stat('κ verdadero', D.fmt(k, 2)),
          D.stat('θ estimado', ident ? D.fmt((sA - sB) / (mA - mB), 2) : 'no identificado', ident ? 'a partir de las dos pendientes' : 'sin rotación, una recta de pares'),
          D.stat('Pendiente de los datos A', D.fmt(sA, 2), '= κ + θ·m')),
          el('div', { class: 'note', html: '<b>Lectura:</b> sin rotación (<i>r</i> = 0) los datos solo informan la suma $\\kappa+\\theta m$: competencia con costos crecientes y monopolio con costos planos pueden verse igual. Al rotar la demanda cambia $m$ pero no el costo, y las dos rectas se cruzan en el par verdadero. Esa es la idea de Bresnahan (1982) y Lau (1982); en la práctica la rotación debe ser exógena (por ejemplo, un shock a la sensibilidad al precio que no mueva los costos) y la forma funcional importa.' }));
        D.mate(out);
      }
      upd();
    }
  });


  // ---------- Groves / VCG ----------
  D.register({
    id: 'sim_groves', seccion: 'Simuladores', titulo: 'Mecanismo de Groves (VCG)',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Mecanismo de Groves: decir la verdad es estrategia dominante'),
        el('p', { class: 'lead', html: 'Un bien público cuesta $c$ y se construye si la suma de valoraciones reportadas alcanza $c$. Cada agente $j$ recibe la transferencia $t_j=\\sum_{i\\neq j}\\hat x_i-c$ si se construye. Mueve lo que reporta el agente 1 y mira su utilidad: nunca le conviene mentir.' }));
      D.mate(root);
      const S = {
        x1: D.slider({ label: 'Valoración verdadera del agente 1, <i>x₁</i>', min: 0, max: 100, step: 1, value: 30, onChange: upd }),
        x2: D.slider({ label: 'Reporte del agente 2, <i>x̂₂</i>', min: 0, max: 100, step: 1, value: 40, onChange: upd }),
        x3: D.slider({ label: 'Reporte del agente 3, <i>x̂₃</i>', min: 0, max: 100, step: 1, value: 45, onChange: upd }),
        c: D.slider({ label: 'Costo del bien público <i>c</i>', min: 0, max: 200, step: 1, value: 100, onChange: upd }),
        r: D.slider({ label: 'Reporte del agente 1, <i>x̂₁</i> (marcador)', min: 0, max: 100, step: 1, value: 30, onChange: upd })
      };
      const cv = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Utilidad del agente 1 según lo que reporta'), cv)), out);
      function upd() {
        const x1 = S.x1.get(), x2 = S.x2.get(), x3 = S.x3.get(), c = S.c.get(), r = S.r.get(), O = x2 + x3;
        const U = rep => (rep + O >= c ? x1 + O - c : 0);
        const thr = Math.max(c - O, 0), top = Math.max(Math.abs(x1 + O - c), 5) * 1.3, v = x1 + O - c;
        const ymin = Math.min(0, v), span = top;
        const pts = []; for (let i = 0; i <= 100; i++) pts.push([i, U(i)]);
        const noBuild = [[0, 0], [Math.min(thr, 100), 0], [Math.min(thr, 100), Math.max(v, 0)], [0, Math.max(v, 0)]];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 100, ymax: Math.max(v, 0) + span * 0.2 || 10, xlabel: 'reporte x̂₁ del agente 1', ylabel: 'utilidad del agente 1',
          areas: thr > 0 && v > 0 ? [{ pts: noBuild, color: '--c4', alpha: 0.35, label: 'No se construye (pierde el excedente)', tag: 'no se construye' }] : [],
          lines: [{ pts, color: '--c1', label: 'Utilidad según el reporte' }],
          points: [{ x: x1, y: U(x1), color: '--c3', label: 'Decir la verdad' }, { x: r, y: U(r), color: '--c4', label: 'Reporte elegido' }] }));
        const built = x1 + O >= c, pivotal = built && O < c, deficit = built ? 2 * (x1 + O - c) : 0;
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('¿Se construye diciendo la verdad?', built ? 'Sí' : 'No', 'suma = ' + D.fmt(x1 + O, 0) + ' vs c = ' + D.fmt(c, 0)),
          D.stat('Utilidad diciendo la verdad', D.fmt(U(x1), 1)), D.stat('Utilidad con el reporte elegido', D.fmt(U(r), 1), U(r) > U(x1) + 1e-9 ? 'mejora' : 'no mejora'),
          D.stat('¿Es pivotal el agente 1?', pivotal ? 'Sí' : 'No', pivotal ? 'sin él no se construye' : ''),
          D.stat('Déficit del planificador', D.fmt(deficit, 1), '(n−1)(Σx − c)')),
          el('div', { class: 'note', html: '<b>Lectura:</b> la utilidad es <i>plana</i> en todo reporte que logre construir: lo que recibe el agente no depende de lo que dice, solo de si el bien se construye. Decir la verdad hace que se construya exactamente cuando conviene a la sociedad ($\\sum x_i\\ge c$). Mentir al alza obliga a pagar por algo que no vale; mentir a la baja puede impedir que se construya algo que sí valía. A cambio, el mecanismo <b>no equilibra el presupuesto</b>: el planificador cubre un déficit (aquí con 3 agentes, $2(\\sum x-c)$).' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- Revisiones técnicas: corrupción ----------
  D.register({
    id: 'sim_smog', seccion: 'Simuladores', titulo: 'Revisiones técnicas y corrupción',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Dos estaciones de revisión: ¿se corrompen?'),
        el('p', { class: 'lead', html: 'Dos estaciones cobran el mismo precio $p$ (normalizado a 1). Una estación corrupta "asegura" la aprobación; corromperse cuesta $c$ (probabilidad de detección × sanción) y atender más conductores genera espera $\\gamma$ por cliente. La figura muestra qué equilibrios existen según el costo $c/p$ y la molestia de la espera $\\gamma$.' }));
      D.mate(root);
      const S = {
        g: D.slider({ label: 'Costo de espera <i>γ</i>', min: 0, max: 3, step: 0.1, value: 1, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo de corromperse <i>c/p</i>', min: 0, max: 1, step: 0.01, value: 0.4, dec: 2, onChange: upd })
      };
      const cv = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Equilibrios según c/p y γ'), cv)), out);
      function upd() {
        const g = S.g.get(), c = S.c.get(), f1 = x => 1 / (1 + 2 * x), f2 = x => 1 / (2 * (1 + x));
        const xs = []; for (let i = 0; i <= 60; i++) xs.push(3 * i / 60);
        const lo = xs.map(x => [x, f2(x)]), hi = xs.map(x => [x, f1(x)]);
        const A = [[0, 0], [3, 0], ...lo.slice().reverse()], B = [...lo, ...hi.slice().reverse()], C2 = [...hi, [3, 1], [0, 1]];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 3, ymax: 1, xlabel: 'costo de espera γ', ylabel: 'costo de corromperse c/p',
          areas: [{ pts: A, color: '--c4', alpha: 0.4, label: 'Solo (corrupta, corrupta)', tag: 'solo corrupción' }, { pts: B, color: '--c5', alpha: 0.5, label: 'Múltiples equilibrios', tag: 'múltiples' }, { pts: C2, color: '--c2', alpha: 0.4, label: 'Solo (honesta, honesta)', tag: 'solo honestidad' }],
          lines: [{ pts: hi, color: '--c1', label: 'c = p/(1+2γ)' }, { pts: lo, color: '--c3', label: 'c = p/(2(1+γ))' }],
          points: [{ x: g, y: c, color: '--c6', label: 'Parámetros elegidos' }] }));
        const cc = c <= f1(g), nn = c >= f2(g);
        const txt = cc && nn ? 'Dos equilibrios: ambas corruptas o ambas honestas' : cc ? 'Solo corrupción' : 'Solo honestidad';
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Resultado', txt), D.stat('Umbral para que (C,C) sea equilibrio', D.fmt(f1(g), 3), 'c ≤ p/(1+2γ)'),
          D.stat('Umbral para que (NC,NC) sea equilibrio', D.fmt(f2(g), 3), 'c ≥ p/(2(1+γ))'),
          D.stat('Beneficio por estación (C,C)', D.fmt((1 - c) / 2, 3)), D.stat('Beneficio por estación (NC,NC)', '0,500')),
          el('div', { class: 'note', html: '<b>Lectura:</b> no hay equilibrio con una estación corrupta y otra honesta. Si corromperse es barato ($c$ bajo) o la espera molesta mucho ($\\gamma$ alto), la competencia por clientes empuja a ambas a corromperse, aunque ganen menos que si ambas fueran honestas (dilema del prisionero). Entre las dos curvas hay <b>multiplicidad</b>: el resultado depende de la historia o de lo que se espere. Subir el costo esperado de la corrupción por sobre $p/(1+2\\gamma)$ la elimina.' }));
        D.mate(out);
      }
      upd();
    }
  });


  // ---------- Crítica de Chicago ----------
  D.register({
    id: 'sim_chicago', seccion: 'Simuladores', titulo: 'Crítica de Chicago a la exclusividad',
    render(root) {
      root.append(el('h2', { class: 't' }, '¿Le conviene al incumbente comprar la exclusividad?'),
        el('p', { class: 'lead', html: 'Demanda lineal $P=a-bQ$. Si entra un rival más eficiente, fija el precio límite $c_I$ y el comprador captura todo el excedente $A^2/2b$, con $A=a-c_I$. Para impedirlo, el incumbente debe compensar al comprador por lo que pierde ($T_{\\min}$), pero solo puede pagar hasta lo que gana con el monopolio ($T_{\\max}$).' }));
      D.mate(root);
      const S = {
        a: D.slider({ label: 'Intercepto de la demanda <i>a</i>', min: 60, max: 200, step: 1, value: 100, onChange: upd }),
        c: D.slider({ label: 'Costo del incumbente <i>c<sub>I</sub></i>', min: 0, max: 90, step: 1, value: 40, onChange: upd }),
        b: D.slider({ label: 'Pendiente de la demanda <i>b</i>', min: 0.5, max: 3, step: 0.1, value: 1, dec: 1, onChange: upd }),
        r: D.slider({ label: 'Fracción de compradores a compensar <i>ρ</i> (1 = todos)', min: 0.1, max: 1, step: 0.01, value: 1, dec: 2, onChange: upd })
      };
      const cv = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Compensación necesaria vs. máxima que puede pagar'), cv)), out);
      function upd() {
        const a = S.a.get(), b = S.b.get(), r = S.r.get(), c = Math.min(S.c.get(), a - 5), A = a - c;
        const need = x => r * 3 / 8 * x * x / b, aff = x => x * x / (4 * b), Xm = 120;
        const xs = []; for (let i = 0; i <= 60; i++) xs.push(Xm * i / 60);
        const ln = xs.map(x => [x, need(x)]), la = xs.map(x => [x, aff(x)]);
        const profitable = need(1) < aff(1);
        const poly = [...(profitable ? la : ln), ...(profitable ? ln : la).slice().reverse()];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: Xm, ymax: 0.4 * Xm * Xm / b, xlabel: 'brecha de eficiencia A = a − c_I', ylabel: 'monto de la compensación T',
          areas: [{ pts: poly, color: profitable ? '--c2' : '--c4', alpha: 0.35, label: profitable ? 'Excluir es rentable' : 'Excluir pierde dinero', tag: profitable ? 'rentable' : 'pierde' }],
          lines: [{ pts: ln, color: '--c1', label: 'T mínimo que acepta el comprador' }, { pts: la, color: '--c3', label: 'T máximo que puede pagar el incumbente' }],
          points: [{ x: A, y: need(A), color: '--c1', label: 'T mínimo' }, { x: A, y: aff(A), color: '--c3', label: 'T máximo' }] }));
        const Tn = need(A), Ta = aff(A);
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Excedente del comprador con entrada', D.fmt(A * A / (2 * b), 1), 'A²/2b'), D.stat('Excedente con monopolio', D.fmt(A * A / (8 * b), 1), 'A²/8b'),
          D.stat('T mínimo', D.fmt(Tn, 1), r === 1 ? '3A²/8b' : 'ρ · 3A²/8b'), D.stat('T máximo', D.fmt(Ta, 1), 'A²/4b'),
          D.stat('¿Se firma la exclusividad?', Tn <= Ta ? 'Sí' : 'No', Tn <= Ta ? 'ganancia neta ' + D.fmt(Ta - Tn, 1) : 'pérdida ' + D.fmt(Tn - Ta, 1))),
          el('div', { class: 'note', html: '<b>Lectura:</b> con $\\rho=1$ el comprador exige $\\tfrac38A^2/b$ y el incumbente solo gana $\\tfrac14A^2/b$ (la razón es $3/2$ para cualquier $A$): la exclusividad nunca conviene contra un rival más eficiente. Es la crítica de Chicago. Los modelos post-Chicago rompen el supuesto de que hay que compensar a <i>todos</i> los compradores: si el entrante necesita escala y basta bloquear a una fracción $\\rho$ de ellos, el costo cae a $\\rho\\cdot\\tfrac38A^2/b$ y la exclusión pasa a ser rentable cuando $\\rho<2/3$. Es una versión estilizada de la exclusión "naked" de Rasmusen–Ramseyer–Wiley y Segal–Whinston, sin modelar el problema de coordinación entre compradores.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- Margen y conducta con logit ----------
  D.register({
    id: 'sim_condif', seccion: 'Simuladores', titulo: 'Margen y costo implícito según la conducta',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Un mismo precio, distintos costos implícitos según la conducta'),
        el('p', { class: 'lead', html: 'Con demanda logit y $N$ productos simétricos, el margen que implica la condición de primer orden es $\\dfrac{1}{\\alpha(1-S_f)}$, donde $S_f$ es la cuota de todos los productos que controla la firma. Mientras más productos internaliza el decisor, mayor el margen y menor el costo marginal implícito $mc=p-\\text{margen}$. Compara con un costo observado para contrastar hipótesis (Nevo).' }));
      D.mate(root);
      const S = {
        al: D.slider({ label: 'Sensibilidad al precio <i>α</i>', min: 0.1, max: 1, step: 0.01, value: 0.3, dec: 2, onChange: upd }),
        n: D.slider({ label: 'Productos en el mercado <i>N</i>', min: 2, max: 12, step: 1, value: 4, onChange: upd }),
        s0: D.slider({ label: 'Cuota del bien externo <i>s₀</i>', min: 0.05, max: 0.7, step: 0.01, value: 0.4, dec: 2, onChange: upd }),
        k: D.slider({ label: 'Productos por firma (multiproducto) <i>k</i>', min: 1, max: 12, step: 1, value: 2, onChange: upd }),
        p: D.slider({ label: 'Precio observado <i>p</i>', min: 5, max: 20, step: 0.5, value: 10, dec: 1, onChange: upd }),
        mc: D.slider({ label: 'Costo marginal observado (independiente)', min: 0, max: 15, step: 0.1, value: 5.3, dec: 1, onChange: upd })
      };
      const cv = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Margen según cuántos productos internaliza el decisor'), cv)), out);
      function upd() {
        const al = S.al.get(), N = S.n.get(), s0 = S.s0.get(), p = S.p.get(), mco = S.mc.get(), k = Math.min(S.k.get(), N), s = (1 - s0) / N;
        const m = j => 1 / (al * (1 - j * s));
        const pts = []; for (let j = 1; j <= N; j++) pts.push([j, m(j)]);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: N + 0.5, ymax: m(N) * 1.15, xlabel: 'productos que internaliza el decisor', ylabel: 'margen p − mc',
          lines: [{ pts, color: '--c1', label: 'Margen implícito' }],
          points: [{ x: 1, y: m(1), color: '--c3', label: 'Bertrand, un producto' }, { x: k, y: m(k), color: '--c2', label: 'Multiproducto (k)' }, { x: N, y: m(N), color: '--c4', label: 'Colusión perfecta' }] }));
        const H = [['Bertrand, un producto', m(1)], ['Multiproducto (k = ' + k + ')', m(k)], ['Colusión perfecta', m(N)]];
        const best = H.map(h => Math.abs(p - h[1] - mco)).reduce((i, v, j, a) => v < a[i] ? j : i, 0);
        out.replaceChildren(el('div', { class: 'stats' }, ...H.map((h, i) => D.stat(h[0], 'mc = ' + D.fmt(p - h[1], 2), 'margen ' + D.fmt(h[1], 2) + (i === best ? ' · mejor ajuste' : ''))),
          D.stat('Costo observado', D.fmt(mco, 2), 'referencia independiente')),
          el('div', { class: 'note', html: '<b>Lectura:</b> la hipótesis que mejor calza es la que da un costo implícito más cercano al observado (aquí: <b>' + H[best][0] + '</b>). Sin una referencia independiente de costos no hay forma de elegir: tres conductas distintas rinden los mismos precios con costos distintos, que es el problema de identificación de Bresnahan. Y si $\\alpha$ está mal estimado (por ejemplo, por instrumentos débiles), todos los márgenes se desplazan y la conducta "elegida" se contamina. Los márgenes de este simulador son los implícitos al nivel de precios observado, no el precio de equilibrio tras un cambio de propiedad.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- Pass-through y conducta ----------
  D.register({
    id: 'sim_pass', seccion: 'Simuladores', titulo: 'Pass-through y conducta',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Pass-through: lo que un traspaso de costos revela sobre la conducta'),
        el('p', { class: 'lead', html: 'Con parámetro de conducta $\\theta$ ($\\theta=1/N$ en Cournot, $\\theta=1$ en colusión), el traspaso de costos a precios es $\\kappa=\\dfrac1{1+\\theta}$ con demanda lineal y $\\kappa=\\dfrac1{1-\\theta/\\eta}$ con demanda isoelástica. Con demanda lineal $\\kappa$ está entre $1/2$ y $1$; con isoelástica es mayor que $1$. Por eso el mismo $\\hat\\kappa$ se lee como una conducta distinta, o como imposible, según la curvatura.' }));
      D.mate(root);
      const S = {
        e: D.slider({ label: 'Elasticidad de la demanda isoelástica <i>η</i>', min: 1.5, max: 6, step: 0.1, value: 3, dec: 1, onChange: upd }),
        k: D.slider({ label: 'Pass-through estimado <i>κ̂</i>', min: 0.3, max: 3, step: 0.01, value: 1.25, dec: 2, onChange: upd })
      };
      const cv = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Pass-through según la conducta'), cv)), out);
      function upd() {
        const eta = S.e.get(), kh = S.k.get(), xs = []; for (let i = 0; i <= 50; i++) xs.push(i / 50);
        const lin = xs.map(t => [t, 1 / (1 + t)]), iso = xs.map(t => [t, 1 / (1 - t / eta)]);
        const tl = 1 / kh - 1, ti = eta * (1 - 1 / kh), okl = tl >= 0 && tl <= 1, oki = ti >= 0 && ti <= 1;
        const pts = []; if (okl) pts.push({ x: tl, y: kh, color: '--c1', label: 'θ implícito, lineal' }); if (oki) pts.push({ x: ti, y: kh, color: '--c3', label: 'θ implícito, isoelástica' });
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 1, ymax: Math.max(1.05, 1 / (1 - 1 / eta)) * 1.1, xlabel: 'parámetro de conducta θ', ylabel: 'pass-through κ',
          lines: [{ pts: lin, color: '--c1', label: 'Demanda lineal' }, { pts: iso, color: '--c3', label: 'Demanda isoelástica' }, { pts: [[0, kh], [1, kh]], color: '--c5', label: 'κ̂ estimado' }], points: pts }));
        const f = (ok, t) => ok ? 'θ = ' + D.fmt(t, 2) : 'fuera de [0,1]';
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('θ implícito con demanda lineal', f(okl, tl), 'θ = 1/κ̂ − 1'), D.stat('θ implícito con isoelástica', f(oki, ti), 'θ = η(1 − 1/κ̂)'),
          D.stat('Cournot con N = 3', D.fmt(3 / 4, 2), 'lineal: N/(N+1)'), D.stat('Cartel (θ = 1), lineal', '0,50', '1/2')),
          el('div', { class: 'note', html: '<b>Lectura:</b> con demanda lineal un traspaso de ' + D.fmt(kh * 100, 0) + ' % sugiere ' + (okl ? '$\\theta=' + D.fmt(tl, 2) + '$' : 'una conducta fuera del rango del modelo') + '; con la isoelástica, ' + (oki ? '$\\theta=' + D.fmt(ti, 2) + '$' : 'una conducta fuera del rango del modelo') + '. Un traspaso por debajo de 1 es compatible con demanda lineal (más bajo, más colusión) pero imposible con isoelástica; uno por sobre 1 exige una demanda más convexa que la lineal, y ahí la conducta que se infiere depende de $\\eta$. Por eso hay que estimar curvatura y conducta juntas (Igami y Sugaya; Bergquist y Dinerstein).' }));
        D.mate(out);
      }
      upd();
    }
  });


  // ---------- Función de producción: sesgo de MCO y proxies ----------
  D.register({
    id: 'sim_prod', seccion: 'Simuladores', titulo: 'Función de producción: sesgo de simultaneidad y proxies',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Estimar la función de producción: por qué MCO falla y qué arreglan los proxies'),
        el('p', { class: 'lead', html: 'Datos simulados de 1.500 firmas: $y=\\beta_l l+\\beta_k k+\\omega+\\varepsilon$, donde la productividad $\\omega$ la ve la firma pero no el econometrista. El trabajo responde a ella: $l=0{,}5k+\\gamma\\omega+\\nu$. MCO queda sesgado cuando $\\gamma>0$. El enfoque Olley–Pakes / Levinsohn–Petrin controla por un polinomio en $(k,m)$ con $m$ (materiales) como proxy de $\\omega$, pero solo identifica $\\beta_l$ si el trabajo tiene variación propia $\\nu$ (Ackerberg–Caves–Frazer).' }));
      D.mate(root);
      const S = {
        g: D.slider({ label: 'Respuesta del trabajo a la productividad <i>γ</i>', min: 0, max: 1.5, step: 0.05, value: 0.8, dec: 2, onChange: upd }),
        v: D.slider({ label: 'Variación propia del trabajo, desv. est. de <i>ν</i>', min: 0.02, max: 1, step: 0.01, value: 0.4, dec: 2, onChange: upd }),
        b: D.slider({ label: 'Elasticidad verdadera del trabajo <i>β<sub>l</sub></i>', min: 0.3, max: 0.8, step: 0.01, value: 0.6, dec: 2, onChange: upd })
      };
      const cv = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Estimación de β_l según cuánto responde el trabajo a ω'), cv)), out);
      // datos simulados con semilla fija (se generan una vez)
      let seed = 12345; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const nrm = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
      const N = 1500, Z = { k: [], w: [], n: [], e: [] };
      for (let i = 0; i < N; i++) { Z.k.push(nrm()); Z.w.push(0.6 * nrm()); Z.n.push(nrm()); Z.e.push(0.2 * nrm()); }
      function ols(X, y) {
        const p = X[0].length, A = Array.from({ length: p }, () => new Array(p + 1).fill(0));
        for (let i = 0; i < X.length; i++) for (let a = 0; a < p; a++) { for (let b = 0; b < p; b++) A[a][b] += X[i][a] * X[i][b]; A[a][p] += X[i][a] * y[i]; }
        for (let a = 0; a < p; a++) A[a][a] += 1e-9;
        for (let c = 0; c < p; c++) { let m = c; for (let r = c + 1; r < p; r++) if (Math.abs(A[r][c]) > Math.abs(A[m][c])) m = r; [A[c], A[m]] = [A[m], A[c]];
          for (let r = 0; r < p; r++) if (r !== c) { const q = A[r][c] / A[c][c]; for (let j = c; j <= p; j++) A[r][j] -= q * A[c][j]; } }
        return A.map((row, i) => row[p] / row[i]);
      }
      function est(g, v, bl) {
        const X1 = [], X2 = [], y = [];
        for (let i = 0; i < N; i++) {
          const k = Z.k[i], w = Z.w[i], l = 0.5 * k + g * w + v * Z.n[i], m = 0.7 * k + 0.8 * w;
          y.push(bl * l + 0.3 * k + w + Z.e[i]); X1.push([1, l, k]); X2.push([1, l, k, m, k * k, k * m, m * m]);
        }
        const o = ols(X1, y), q = ols(X2, y); return { bl: o[1], bk: o[2], pl: q[1] };
      }
      function upd() {
        const g = S.g.get(), v = S.v.get(), b = S.b.get(), xs = []; for (let i = 0; i <= 15; i++) xs.push(1.5 * i / 15);
        const cl = z => Math.max(0, Math.min(1.5, z)), r = xs.map(x => est(x, v, b));
        const here = est(g, v, b);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 1.5, ymax: 1.5, xlabel: 'respuesta del trabajo a la productividad γ', ylabel: 'estimación de β_l',
          lines: [{ pts: xs.map((x, i) => [x, cl(r[i].bl)]), color: '--c4', label: 'MCO' }, { pts: xs.map((x, i) => [x, cl(r[i].pl)]), color: '--c1', label: 'Proxy (polinomio en k, m)' }, { pts: [[0, b], [1.5, b]], color: '--c2', label: 'Verdadero β_l' }],
          points: [{ x: g, y: cl(here.bl), color: '--c4', label: 'MCO' }, { x: g, y: cl(here.pl), color: '--c1', label: 'Proxy' }] }));
        const se = 0.2 / (Math.sqrt(N) * v);
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('β_l verdadero', D.fmt(b, 2)), D.stat('β_l por MCO', D.fmt(here.bl, 3), 'sesgo ' + D.fmt(here.bl - b, 3)),
          D.stat('β_l por proxy', D.fmt(here.pl, 3), 'error ' + D.fmt(here.pl - b, 3)),
          D.stat('Error estándar aprox. del proxy', D.fmt(se, 3), 'σ_ε / (√N · σ_ν)'), D.stat('β_k por MCO (verdadero 0,30)', D.fmt(here.bk, 3))),
          el('div', { class: 'note', html: '<b>Lectura:</b> con $\\gamma=0$ el trabajo no responde a $\\omega$ y MCO funciona. A medida que $\\gamma$ sube, la firma contrata más cuando es más productiva y MCO atribuye al trabajo parte de lo que es productividad: el sesgo es hacia arriba. El proxy corrige el sesgo porque $m$ permite recuperar $\\omega$, pero cuando $\\nu$ casi no varía el trabajo es función (casi exacta) de $k$ y $\\omega$, o sea de $(k,m)$, y no queda variación para identificar $\\beta_l$ en la primera etapa: la estimación se vuelve ruidosa. Es la <b>colinealidad funcional</b> de Ackerberg, Caves y Frazer. Datos simulados con semilla fija: es una ilustración, no una réplica de OP, LP o ACF (no hay segunda etapa ni entrada y salida de firmas).' }));
        D.mate(out);
      }
      upd();
    }
  });


  // ---------- Estudios FNE: "cohete y pluma" (gas licuado) ----------
  D.register({
    id: 'sim_pluma', seccion: 'Simuladores', titulo: 'Sube como cohete, baja como pluma',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Precios que suben como cohete y bajan como pluma'),
        el('p', { class: 'lead', html: 'Es el patrón que el estudio de gas licuado de la FNE interpreta como baja intensidad competitiva. El precio competitivo es el costo más un margen fijo; el precio observado se ajusta hacia él con velocidad $\\lambda_{\\uparrow}$ cuando el costo sube y $\\lambda_{\\downarrow}$ cuando baja. Si $\\lambda_{\\downarrow}<\\lambda_{\\uparrow}$, los consumidores pagan de más mientras el costo cae.' }));
      D.mate(root);
      const S = {
        u: D.slider({ label: 'Velocidad de ajuste al alza <i>λ↑</i>', min: 0.1, max: 1, step: 0.05, value: 0.9, dec: 2, onChange: upd }),
        d: D.slider({ label: 'Velocidad de ajuste a la baja <i>λ↓</i>', min: 0.05, max: 1, step: 0.05, value: 0.15, dec: 2, onChange: upd }),
        m: D.slider({ label: 'Margen competitivo ($/kg)', min: 100, max: 500, step: 10, value: 350, onChange: upd })
      };
      const cv = el('canvas'), out = el('div');
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Costo, precio competitivo y precio observado'), cv)), out);
      function upd() {
        const lu = S.u.get(), ld = S.d.get(), m = S.m.get(), T = 50;
        const cost = t => t < 5 ? 600 : t < 15 ? 600 - 30 * (t - 5) : t < 30 ? 300 : t < 36 ? 300 + 50 * (t - 30) : 600;
        const C = [], Pc = [], Po = []; let p = 600 + m;
        for (let t = 0; t <= T; t++) { const c = cost(t), pc = c + m; p += (pc > p ? lu : ld) * (pc - p); C.push([t, c]); Pc.push([t, pc]); Po.push([t, p]); }
        const up = Po.map((q, i) => [q[0], Math.max(q[1], Pc[i][1])]);
        const poly = [...up, ...Pc.slice().reverse()];
        const over = Po.reduce((a, q, i) => a + Math.max(0, q[1] - Pc[i][1]), 0), maxm = Math.max(...Po.map((q, i) => q[1] - C[i][1]));
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: T, ymax: 1100, xlabel: 'período', ylabel: 'pesos por kg',
          areas: [{ pts: poly, color: '--c4', alpha: 0.4, label: 'Sobreprecio pagado por los consumidores', tag: 'sobreprecio' }],
          lines: [{ pts: C, color: '--c2', label: 'Costo' }, { pts: Pc, color: '--c3', label: 'Precio competitivo (costo + margen)' }, { pts: Po, color: '--c1', label: 'Precio observado' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Sobreprecio acumulado', D.fmt(over, 0), 'pesos/kg sumados en 50 períodos'), D.stat('Margen máximo observado', D.fmt(maxm, 0), 'competitivo: ' + D.fmt(m, 0)),
          D.stat('Asimetría', D.fmt(lu / ld, 1) + ' ×', 'λ↑ / λ↓'), D.stat('Precio al período 20', D.fmt(Po[20][1], 0), 'competitivo ' + D.fmt(Pc[20][1], 0))),
          el('div', { class: 'note', html: '<b>Lectura:</b> con $\\lambda_{\\uparrow}=\\lambda_{\\downarrow}$ el precio observado sigue al competitivo con rezago simétrico y el sobreprecio al bajar el costo es solo transitorio; con ajuste asimétrico el margen se ensancha justo cuando el costo cae, como en el estudio (costo de unos 600 a 300 pesos por kg y precio de 950 a 750). Esto es un test de comportamiento, no una prueba de colusión: Borenstein y Shepard (1996) lo usan como evidencia consistente con baja intensidad competitiva, y la asimetría también puede venir de inventarios, contratos o costos de ajuste. La curva es una ilustración con la trayectoria de costos estilizada del texto, no los datos de la FNE.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // vínculo con los capítulos
  const add = (id, nombre, modulo) => { const c = D.caps.find(x => x.id === id); if (c) { c.sims = c.sims || []; if (!c.sims.some(s => s.modulo === modulo)) c.sims.push({ nombre, modulo }); } };
  add('durables', 'Conjetura de Coase', 'sim_coase');
  add('innovacion', 'Incentivo a innovar (Arrow)', 'sim_arrow');
  add('empirica', 'NEIO: identificar la conducta', 'sim_neio');
  add('mecanismos', 'Mecanismo de Groves (VCG)', 'sim_groves');
  add('transporte', 'Revisiones técnicas y corrupción', 'sim_smog');
  add('chicago', 'Crítica de Chicago', 'sim_chicago');
  add('condif', 'Margen y conducta (logit)', 'sim_condif');
  add('aplicaciones', 'Pass-through y conducta', 'sim_pass');
  add('produccion', 'Sesgo de MCO y proxies', 'sim_prod');
  add('estudios', 'Cohete y pluma (gas licuado)', 'sim_pluma');
  add('comercio', 'Arancel a la importación', 'sim_arancel');
})();
