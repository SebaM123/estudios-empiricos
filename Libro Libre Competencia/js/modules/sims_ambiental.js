// Simuladores de la Parte VI: Weitzman, fuga de carbono y monopolio natural.
(function () {
  const D = DASH, el = D.el;

  D.register({
    id: 'sim_weitzman', seccion: 'Simuladores', titulo: 'Weitzman',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Impuesto o cuota: depende de las pendientes'),
        el('p', { class: 'lead' }, 'Beneficio marginal $B\'=a-bq$ y costo marginal $C\'=v+cq+\\theta$. El impuesto gana si $c>b$ (el costo marginal es más empinado). Mueve las pendientes y la varianza del shock.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        b: D.slider({ label: 'Pendiente del beneficio marginal <i>b</i>', min: 0.5, max: 6, step: 0.5, value: 2, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Pendiente del costo marginal <i>c</i>', min: 0.5, max: 6, step: 0.5, value: 4, dec: 1, onChange: upd }),
        s: D.slider({ label: 'Desviación del shock σ', min: 1, max: 12, step: 1, value: 5, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Beneficio y costo marginal'), cv)), out);
      function upd() {
        const a = 100, v = 20, b = S.b.get(), c = S.c.get(), s = S.s.get(), s2 = s * s;
        const qs = (a - v) / (b + c), ps = a - b * qs, qmax = a / b;
        const lq = s2 / (2 * (b + c)), lp = b * b * s2 / (2 * c * c * (b + c)), dW = (c - b) * s2 / (2 * c * c);
        const cmax = Math.min(a, (v + c * qmax + s));
        const lines = [{ pts: [[0, a], [qmax, 0]], color: '--c1', label: 'Beneficio marginal' },
          { pts: [[0, v], [qmax, v + c * qmax]], color: '--c2', label: 'Costo marginal (θ = 0)' },
          { pts: [[0, v + s], [qmax, v + c * qmax + s]], color: '--c2', dash: true, label: 'Costo con shock +σ' },
          { pts: [[0, v - s], [qmax, v + c * qmax - s]], color: '--c2', dash: true }];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: Math.min(qmax, (a - v) / c * 1.6), ymax: a * 1.05, xlabel: 'abatimiento q', ylabel: '$',
          lines, points: [{ x: qs, y: ps, color: '--c4', label: 'Óptimo sin shock' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Óptimo q*', D.fmt(qs)), D.stat('Precio óptimo p*', D.fmt(ps)),
          D.stat('Pérdida con cuota', D.fmt(lq, 3)), D.stat('Pérdida con impuesto', D.fmt(lp, 3)),
          D.stat('Ventaja del impuesto ΔW', D.fmt(dW, 3), (c > b ? 'conviene el impuesto' : c < b ? 'conviene la cuota' : 'indiferente'))),
          el('div', { class: 'note', html: c > b ? '<b>Costo más empinado:</b> con impuesto, el shock de costos mueve poco el abatimiento y el error es pequeño frente a una cuota rígida.' : c < b ? '<b>Beneficio más empinado:</b> errar en cantidad es muy costoso, así que conviene fijar la cantidad (cuota o permisos).' : 'Las pendientes coinciden: ambos instrumentos dan lo mismo.' }));
      }
      upd();
    }
  });

  D.register({
    id: 'sim_fuga', seccion: 'Simuladores', titulo: 'Fuga de carbono',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Fuga de carbono: bienestar según el precio del carbono'),
        el('p', { class: 'lead' }, 'Demanda $Q=300-Bp$, oferta nacional $S_d=4(p-te)$ y extranjera $S_f=d_fp$ (sin regulación). Con fuga, el impuesto óptimo $t^*=d\\,[1-(e_f/e)\\,d_f/(B+d_f)]$ es menor que el daño $d$.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        B: D.slider({ label: 'Pendiente de la demanda <i>B</i>', min: 1, max: 6, step: 0.5, value: 2, dec: 1, onChange: upd }),
        df: D.slider({ label: 'Oferta extranjera <i>d<sub>f</sub></i>', min: 0, max: 10, step: 0.5, value: 4, dec: 1, onChange: upd }),
        ef: D.slider({ label: 'Intensidad extranjera <i>e<sub>f</sub></i> (nacional = 1)', min: 0, max: 2, step: 0.1, value: 1, dec: 1, onChange: upd }),
        d: D.slider({ label: 'Daño por unidad de emisión <i>d</i>', min: 10, max: 60, step: 5, value: 30, onChange: upd }),
        t: D.slider({ label: 'Precio del carbono elegido <i>t</i>', min: 0, max: 60, step: 1, value: 30, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Bienestar mundial W(t)'), cv)), out);
      function upd() {
        const A = 300, dd = 4, e = 1, B = S.B.get(), df = S.df.get(), ef = S.ef.get(), d = S.d.get(), t = S.t.get(), Dn = B + dd + df;
        const m = x => { const pr = (A + dd * e * x) / Dn, Sd = dd * (pr - x * e), Sf = df * pr; return { pr, Sd, Sf, E: e * Sd + ef * Sf }; };
        const W = x => { const k = m(x); return (A - B * k.pr) ** 2 / (2 * B) + dd * (k.pr - x * e) ** 2 / 2 + df * k.pr ** 2 / 2 + x * e * k.Sd - d * k.E; };
        const tstar = d * (1 - ef / e * df / (B + df));
        const pts = []; for (let i = 0; i <= 120; i++) { const x = 60 * i / 120; pts.push([x, W(x)]); }
        const ys = pts.map(p => p[1]), lo = Math.min(...ys), hi = Math.max(...ys);
        const pad = (hi - lo) * 0.1 || 1;
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 60, ymax: hi + pad, xlabel: 'precio del carbono t', ylabel: 'bienestar',
          lines: [{ pts: pts.map(p => [p[0], Math.max(p[1], 0)]), color: '--c1', label: 'W(t)' }],
          points: [{ x: tstar, y: Math.max(W(tstar), 0), color: '--c3', label: 't*' }, { x: d, y: Math.max(W(d), 0), color: '--c2', label: 't = d' }, { x: t, y: Math.max(W(t), 0), color: '--c4', label: 'Elegido' }] }));
        const m0 = m(0), m1 = m(t), dE = m0.E - m1.E, leak = (m0.Sd - m1.Sd) > 0 ? ef * (m1.Sf - m0.Sf) / (e * (m0.Sd - m1.Sd)) : 0;
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Impuesto óptimo t*', D.fmt(tstar), 'daño d = ' + D.fmt(d)),
          D.stat('Reducción de emisiones', D.fmt(dE)), D.stat('Tasa de fuga', D.fmt(leak * 100, 0) + ' %'),
          D.stat('W(t elegido)', D.fmt(W(t))), D.stat('W(t = d)', D.fmt(W(d))), D.stat('W(t*)', D.fmt(W(tstar)))),
          el('div', { class: 'note', html: tstar < 0 ? '<b>Fuga extrema:</b> con estos parámetros $t^*<0$ (conviene subsidiar): la producción extranjera emite tanto más que cada unidad desplazada empeora el daño. Baja $e_f$ o $d_f$ para volver a $t^*>0$.' : '<b>Lectura:</b> cuanto más elástica es la oferta extranjera y más intensa su emisión, mayor es la fuga y más baja es la tasa óptima. Con $d_f=0$ no hay fuga y $t^*=d$ (Pigou).' }));
        D.mate(out);
      }
      upd();
    }
  });

  D.register({
    id: 'sim_natural', seccion: 'Simuladores', titulo: 'Monopolio natural',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Monopolio natural: precio, costo medio y bienestar'),
        el('p', { class: 'lead' }, 'Demanda $P=100-bQ$ y costo $C=F+cQ$. Compara el monopolio, el precio al costo medio y el precio al costo marginal (con subsidio).'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        b: D.slider({ label: 'Pendiente <i>b</i>', min: 0.5, max: 3, step: 0.5, value: 1, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo marginal <i>c</i>', min: 5, max: 50, step: 5, value: 20, onChange: upd }),
        F: D.slider({ label: 'Costo fijo <i>F</i>', min: 100, max: 1500, step: 50, value: 500, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Demanda, costo marginal y costo medio'), cv)), out);
      function upd() {
        const a = 100, b = S.b.get(), c = S.c.get(), F = S.F.get();
        const QM = (a - c) / (2 * b), PM = (a + c) / 2, piM = (PM - c) * QM - F, WM = 0.5 * b * QM ** 2 + piM;
        const Qc = (a - c) / b, WMC = 0.5 * b * Qc ** 2 - F, disc = (a - c) ** 2 - 4 * b * F;
        const QA = disc >= 0 ? (a - c + Math.sqrt(disc)) / (2 * b) : NaN, PA = a - b * QA, WA = 0.5 * b * QA ** 2;
        const ac = []; for (let i = 1; i <= 100; i++) { const q = (a / b) * i / 100; const v = F / q + c; if (v <= a * 1.1) ac.push([q, v]); }
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: a / b, ymax: a * 1.05, xlabel: 'cantidad', ylabel: 'precio',
          lines: [{ pts: [[0, a], [a / b, 0]], color: '--c1', label: 'Demanda' }, { pts: [[0, c], [a / b, c]], color: '--c2', label: 'Costo marginal' }, { pts: ac, color: '--c5', label: 'Costo medio' }],
          points: [{ x: QM, y: PM, color: '--c4', label: 'Monopolio' }, { x: Qc, y: c, color: '--c3', label: 'P = CMg' }, ...(Number.isFinite(QA) ? [{ x: QA, y: PA, color: '--c6', label: 'P = CMe' }] : [])] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Monopolio: Q, P', D.fmt(QM, 1) + ' · ' + D.fmt(PM, 1)), D.stat('Beneficio del monopolio', D.fmt(piM)), D.stat('Bienestar monopolio', D.fmt(WM)),
          D.stat('P = CMe: Q, P', Number.isFinite(QA) ? D.fmt(QA, 1) + ' · ' + D.fmt(PA, 1) : 'sin solución'), D.stat('Bienestar P = CMe', Number.isFinite(WA) ? D.fmt(WA) : '—'),
          D.stat('P = CMg: Q', D.fmt(Qc, 1)), D.stat('Subsidio necesario', D.fmt(F)), D.stat('Bienestar P = CMg (neto)', D.fmt(WMC))),
          el('div', { class: 'note', html: '<b>Lectura:</b> fijar $P=c$ es eficiente en el margen pero deja pérdidas iguales a $F$; el precio al costo medio no requiere subsidio pero distorsiona el margen; la tarifa en dos partes logra el óptimo si el consumidor acepta pagar el cargo fijo.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();

// ---------- Filtro de concentración de la FNE ----------
DASH.register({
  id: 'sim_filtro', seccion: 'Simuladores', titulo: 'Filtro FNE',
  render(root) {
    const D = DASH, el = D.el;
    root.append(el('h2', { class: 't' }, 'Filtro de concentración de la guía de fusiones'),
      el('p', { class: 'lead' }, 'Cinco empresas y una fusión entre dos de ellas. Umbrales (según tus apuntes, Guía FNE 2022; verifica los vigentes): HHI posterior < 1.500; entre 1.500 y 2.500 con ΔHHI < 200; sobre 2.500 con ΔHHI < 100.'));
    const out = el('div');
    const S = {
      w1: D.slider({ label: 'Tamaño firma 1', min: 1, max: 100, step: 1, value: 35, onChange: upd }),
      w2: D.slider({ label: 'Tamaño firma 2', min: 1, max: 100, step: 1, value: 25, onChange: upd }),
      w3: D.slider({ label: 'Tamaño firma 3', min: 1, max: 100, step: 1, value: 20, onChange: upd }),
      w4: D.slider({ label: 'Tamaño firma 4', min: 1, max: 100, step: 1, value: 10, onChange: upd }),
      w5: D.slider({ label: 'Tamaño firma 5', min: 1, max: 100, step: 1, value: 10, onChange: upd }),
      i: D.slider({ label: 'Primera firma que se fusiona', min: 1, max: 5, step: 1, value: 3, onChange: upd }),
      j: D.slider({ label: 'Segunda firma que se fusiona', min: 1, max: 5, step: 1, value: 4, onChange: upd })
    };
    root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)), el('div', { class: 'card' }, el('h3', {}, 'Participaciones'), el('div', { id: 'barras-filtro' }))), out);
    function upd() {
      const w = [S.w1, S.w2, S.w3, S.w4, S.w5].map(s => s.get()), tot = w.reduce((a, b) => a + b, 0), s = w.map(x => x / tot * 100);
      const i = S.i.get() - 1, j = S.j.get() - 1;
      const bar = document.getElementById('barras-filtro');
      bar.replaceChildren(...s.map((x, k) => el('div', { style: 'margin:6px 0' },
        el('div', { style: 'display:flex;justify-content:space-between;font-size:13px' }, el('span', {}, 'Firma ' + (k + 1) + (k === i || k === j ? ' (se fusiona)' : '')), el('span', {}, D.fmt(x, 1) + ' %')),
        el('div', { style: 'background:var(--grid);border-radius:6px;height:12px' }, el('div', { style: `width:${x}%;height:12px;border-radius:6px;background:${k === i || k === j ? 'var(--c4)' : 'var(--c1)'}` })))));
      if (i === j) { out.replaceChildren(el('div', { class: 'note' }, 'Elige dos firmas distintas.')); return; }
      const h0 = s.reduce((a, x) => a + x * x, 0), dH = 2 * s[i] * s[j], h1 = h0 + dH;
      let msg, cls;
      if (h1 < 1500) { msg = 'HHI posterior < 1.500: sin condiciones adicionales; por lo general no se profundiza.'; cls = 'ok'; }
      else if (h1 <= 2500) { cls = dH < 200 ? 'ok' : 'bad'; msg = dH < 200 ? 'Entre 1.500 y 2.500 con ΔHHI < 200: por lo general no se profundiza.' : 'Entre 1.500 y 2.500 con ΔHHI ≥ 200: supera el filtro; se analiza con mayor detención.'; }
      else { cls = dH < 100 ? 'ok' : 'bad'; msg = dH < 100 ? 'Sobre 2.500 con ΔHHI < 100: por lo general no se profundiza.' : 'Sobre 2.500 con ΔHHI ≥ 100: supera el filtro; se analiza con mayor detención.'; }
      out.replaceChildren(el('div', { class: 'stats' },
        D.stat('HHI antes', D.fmt(h0, 0)), D.stat('ΔHHI', D.fmt(dH, 0)), D.stat('HHI después', D.fmt(h1, 0)),
        D.stat('Resultado del filtro', cls === 'ok' ? 'No se profundiza' : 'Se profundiza')),
        el('div', { class: 'note', html: '<b>' + (cls === 'ok' ? 'Pasa el filtro:</b> ' : 'Supera el filtro:</b> ') + msg + ' Es un filtro, no una presunción de ilicitud: circunstancias especiales (un maverick, competidores cercanos, estructura propensa a la coordinación) pueden justificar un análisis más detallado.' }));
    }
    upd();
  }
});

// ---------- Clubes climáticos (Nordhaus) ----------
DASH.register({
  id: 'sim_clima', seccion: 'Simuladores', titulo: 'Clubes climáticos',
  render(root) {
    const D = DASH, el = D.el;
    root.append(el('h2', { class: 't' }, 'Clubes climáticos: abatimiento mundial según quiénes cooperan'),
      el('p', { class: 'lead' }, 'Cinco países con participaciones en el producto mundial. Sin cooperar, cada país abate $\\mu_i=\\kappa\\theta_i$; un club que coordina eleva la tasa de sus miembros a $\\kappa\\theta_S$. El abatimiento mundial no cooperativo es $\\kappa H$.'));
    D.mate(root);
    const out = el('div');
    const S = {
      k: D.slider({ label: 'κ = γσ/(2α) (tasa del primer mejor)', min: 0.3, max: 1, step: 0.05, value: 0.8, dec: 2, onChange: upd }),
      w1: D.slider({ label: 'Tamaño país 1', min: 1, max: 60, step: 1, value: 40, onChange: upd }),
      w2: D.slider({ label: 'Tamaño país 2', min: 1, max: 60, step: 1, value: 25, onChange: upd }),
      w3: D.slider({ label: 'Tamaño país 3', min: 1, max: 60, step: 1, value: 15, onChange: upd }),
      w4: D.slider({ label: 'Tamaño país 4', min: 1, max: 60, step: 1, value: 12, onChange: upd }),
      w5: D.slider({ label: 'Tamaño país 5', min: 1, max: 60, step: 1, value: 8, onChange: upd }),
      m: D.slider({ label: 'Tamaño del club (los m países mayores)', min: 1, max: 5, step: 1, value: 2, onChange: upd })
    };
    root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)), el('div', { class: 'card' }, el('h3', {}, 'Tasa de abatimiento por país'), el('div', { id: 'barras-clima' }))), out);
    function upd() {
      const k = S.k.get(), w = [S.w1, S.w2, S.w3, S.w4, S.w5].map(s => s.get()), tot = w.reduce((a, b) => a + b, 0), th = w.map(x => x / tot);
      const m = S.m.get(), ord = th.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]).map(a => a[1]), club = new Set(ord.slice(0, m));
      const thS = [...club].reduce((a, i) => a + th[i], 0);
      const muNC = th.map(x => k * x), muC = th.map((x, i) => club.has(i) ? k * thS : k * x);
      const H = th.reduce((a, x) => a + x * x, 0), abNC = th.reduce((a, x, i) => a + x * muNC[i], 0), abC = th.reduce((a, x, i) => a + x * muC[i], 0);
      document.getElementById('barras-clima').replaceChildren(...th.map((x, i) => el('div', { style: 'margin:6px 0' },
        el('div', { style: 'display:flex;justify-content:space-between;font-size:13px' }, el('span', {}, 'País ' + (i + 1) + ' (' + D.fmt(x * 100, 0) + ' %)' + (club.has(i) ? ' · club' : '')), el('span', {}, D.fmt(muNC[i] * 100, 0) + ' % → ' + D.fmt(muC[i] * 100, 0) + ' %')),
        el('div', { style: 'background:var(--grid);border-radius:6px;height:12px;position:relative' }, el('div', { style: `width:${muNC[i] * 100}%;height:12px;border-radius:6px;background:var(--c6);position:absolute` }), el('div', { style: `width:${muC[i] * 100}%;height:6px;border-radius:6px;background:${club.has(i) ? 'var(--c3)' : 'var(--c1)'};position:absolute;top:3px` })))));
      out.replaceChildren(el('div', { class: 'stats' },
        D.stat('Herfindahl H', D.fmt(H, 3)), D.stat('Abatimiento mundial sin cooperar', D.fmt(abNC * 100, 1) + ' %', '= κ·H'),
        D.stat('Con el club', D.fmt(abC * 100, 1) + ' %', 'ganancia ' + D.fmt((abC - abNC) * 100, 1) + ' pts'),
        D.stat('Primer mejor', D.fmt(k * 100, 0) + ' %'), D.stat('Participación del club', D.fmt(thS * 100, 0) + ' %')),
        el('div', { class: 'note', html: '<b>Lectura:</b> un club de países grandes internaliza una fracción mayor del daño y eleva su tasa a $\\kappa\\theta_S$. Cuantos más países se suman, más cerca se llega del primer mejor ($\\kappa$); sin sanciones a los no miembros, los demás siguen con $\\kappa\\theta_j$ (free-riding).' }));
      D.mate(out);
    }
    upd();
  }
});
