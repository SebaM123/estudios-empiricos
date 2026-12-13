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

  // vínculo con los capítulos
  const add = (id, nombre, modulo) => { const c = D.caps.find(x => x.id === id); if (c) { c.sims = c.sims || []; if (!c.sims.some(s => s.modulo === modulo)) c.sims.push({ nombre, modulo }); } };
  add('durables', 'Conjetura de Coase', 'sim_coase');
  add('innovacion', 'Incentivo a innovar (Arrow)', 'sim_arrow');
  add('comercio', 'Arancel a la importación', 'sim_arancel');
})();
