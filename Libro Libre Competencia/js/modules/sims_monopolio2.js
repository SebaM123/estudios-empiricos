// Simulador de monopolio con impuesto específico: demanda, ingreso marginal, costo marginal con y sin impuesto.
(function () {
  const D = DASH, el = D.el;
  D.register({
    id: 'sim_monopolio2', seccion: 'Simuladores', titulo: 'Monopolio e impuesto',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Monopolio con impuesto específico'),
        el('p', { class: 'lead', html: 'Demanda $P=a-bQ$, ingreso marginal $a-2bQ$ y costo marginal $c$ (más el impuesto $t$). El monopolista produce donde $IMg=c+t$. Observa que con demanda lineal traspasa <b>la mitad</b> del impuesto, y cuánto del bienestar se pierde.' }));
      const cv = el('canvas'), out = el('div');
      const S = {
        a: D.slider({ label: 'Intercepto de la demanda $a$', min: 60, max: 150, step: 5, value: 100, onChange: upd }),
        b: D.slider({ label: 'Pendiente $b$', min: 0.5, max: 2, step: 0.1, value: 1, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo marginal $c$', min: 0, max: 50, step: 1, value: 20, onChange: upd }),
        t: D.slider({ label: 'Impuesto específico $t$', min: 0, max: 40, step: 1, value: 10, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Demanda, ingreso marginal y costos'), cv)), out);
      D.mate(root);
      function upd() {
        const a = S.a.get(), b = S.b.get(), c = Math.min(S.c.get(), a - 1), t = Math.min(S.t.get(), a - c - 1);
        const q0 = (a - c) / (2 * b), p0 = a - b * q0, q1 = Math.max((a - c - t) / (2 * b), 0), p1 = a - b * q1, qc = (a - c) / b;
        const pi0 = (p0 - c) * q0, pi1 = (p1 - c - t) * q1, cs0 = b * q0 * q0 / 2, cs1 = b * q1 * q1 / 2, T = t * q1;
        const W0 = pi0 + cs0, W1 = pi1 + cs1 + T;
        const xm = (a / b) * 1.02, ym = a * 1.05;
        const dem = [[0, a], [a / b, 0]], img = [[0, a], [a / (2 * b), 0]];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: xm, ymax: ym, xlabel: 'cantidad Q', ylabel: 'precio',
          lines: [{ pts: dem, color: '--c1', label: 'Demanda' }, { pts: img, color: '--c2', label: 'Ingreso marginal' }, { pts: [[0, c], [xm, c]], color: '--c4', label: 'CMg', dash: true }, { pts: [[0, c + t], [xm, c + t]], color: '--c3', label: 'CMg + t', dash: true }],
          points: [{ x: q0, y: p0, color: '--c4', label: 'sin impuesto' }, { x: q1, y: p1, color: '--c3', label: 'con impuesto' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio antes · después', D.fmt(p0, 2) + ' · ' + D.fmt(p1, 2), 'traspaso ' + (t > 0 ? D.fmt((p1 - p0) / t * 100, 0) : '—') + ' %'),
          D.stat('Cantidad antes · después', D.fmt(q0, 2) + ' · ' + D.fmt(q1, 2), 'competitiva: ' + D.fmt(qc, 1)),
          D.stat('Recaudación', D.fmt(T, 1)),
          D.stat('Beneficio antes · después', D.fmt(pi0, 1) + ' · ' + D.fmt(pi1, 1)),
          D.stat('Excedente del consumidor', D.fmt(cs0, 1) + ' → ' + D.fmt(cs1, 1)),
          D.stat('Excedente total (con recaudación)', D.fmt(W0, 1) + ' → ' + D.fmt(W1, 1), 'pérdida ' + D.fmt(W0 - W1, 1))),
          el('div', { class: 'note', html: '<b>Lectura:</b> el precio sube $t/2$ (traspaso de 50 %), porque con demanda lineal la mitad del aumento de costo se absorbe en el margen. Con una demanda de <b>elasticidad constante</b> el traspaso sería $\\varepsilon/(\\varepsilon-1)\\gt1$: el consumidor pagaría más que el impuesto. El impuesto agrava la distorsión: el monopolista ya producía menos que la cantidad competitiva ' + D.fmt(qc, 1) + '.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();
