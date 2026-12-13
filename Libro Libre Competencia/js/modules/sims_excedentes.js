// Simulador comparativo: cómo se reparten los excedentes con competencia perfecta, monopolio con precio único y discriminación perfecta (o tarifa en dos partes con p = c).
(function () {
  const D = DASH, el = D.el;
  D.register({
    id: 'sim_excedentes', seccion: 'Simuladores', titulo: 'Reparto de excedentes',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Quién se queda con el excedente: competencia, monopolio y discriminación'),
        el('p', { class: 'lead', html: 'Misma demanda $P=a-bQ$ y mismo costo marginal $c$ en los tres paneles (misma escala). El <b>excedente total</b> es el área entre la demanda y el costo marginal hasta la cantidad producida; lo que cambia es <i>quién</i> se lo queda y cuánto se pierde.' }));
      D.mate(root);
      const S = {
        a: D.slider({ label: 'Intercepto de la demanda <i>a</i>', min: 50, max: 200, step: 5, value: 100, onChange: upd }),
        b: D.slider({ label: 'Pendiente <i>b</i>', min: 0.5, max: 4, step: 0.5, value: 1, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo marginal <i>c</i>', min: 0, max: 60, step: 1, value: 20, onChange: upd })
      };
      const cvs = [el('canvas'), el('canvas'), el('canvas')], out = el('div');
      root.append(el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { style: 'display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-top:16px' },
          ['Competencia perfecta', 'Monopolio con precio único', 'Discriminación perfecta (o tarifa en dos partes con p = c)'].map((t, i) =>
            el('div', { class: 'card' }, el('h3', {}, t), cvs[i]))), out);
      function upd() {
        const a = S.a.get(), b = S.b.get(), c = Math.min(S.c.get(), a - 1);
        const Qc = (a - c) / b, Qm = Qc / 2, Pm = (a + c) / 2, W = 0.5 * b * Qc * Qc;
        const CSm = 0.5 * b * Qm * Qm, PSm = (Pm - c) * Qm, DWL = W - CSm - PSm;
        const xmax = (a / b) * 1.02, ymax = a * 1.05;
        const base = { xmax, ymax, xlabel: 'cantidad', ylabel: 'precio' };
        const dem = { pts: [[0, a], [a / b, 0]], color: '--c1' }, mc = { pts: [[0, c], [xmax, c]], color: '--c2' };
        const tri = [[0, a], [Qc, c], [0, c]];
        D.bindPlotOnce(cvs[0], () => D.plot(cvs[0], { ...base, lines: [{ ...dem, label: 'Demanda' }, { ...mc, label: 'Costo marginal' }],
          areas: [{ pts: [[0, a], [Qc, c], [0, c]], color: '--c1', label: 'Excedente del consumidor', tag: 'EC' }],
          points: [{ x: Qc, y: c, color: '--c6', label: 'Q = ' + D.fmt(Qc, 0) }] }));
        D.bindPlotOnce(cvs[1], () => D.plot(cvs[1], { ...base, lines: [{ ...dem, label: 'Demanda' }, { ...mc, label: 'Costo marginal' }, { pts: [[0, a], [Qc, 0]], color: '--c5', dash: true, label: 'Ingreso marginal' }],
          areas: [{ pts: [[0, a], [Qm, a - b * Qm], [Qm, Pm], [0, Pm]], color: '--c1', label: 'Excedente del consumidor', tag: 'EC' },
            { pts: [[0, Pm], [Qm, Pm], [Qm, c], [0, c]], color: '--c2', label: 'Beneficio', tag: 'Beneficio' },
            { pts: [[Qm, a - b * Qm], [Qc, c], [Qm, c]], color: '--c4', alpha: 0.55, label: 'Pérdida de eficiencia', tag: 'PE' }],
          points: [{ x: Qm, y: Pm, color: '--c3', label: 'Monopolio' }] }));
        D.bindPlotOnce(cvs[2], () => D.plot(cvs[2], { ...base, lines: [{ ...dem, label: 'Demanda' }, { ...mc, label: 'Costo marginal' }],
          areas: [{ pts: tri, color: '--c2', label: 'Beneficio (todo el excedente)', tag: 'Beneficio' }],
          points: [{ x: Qc, y: c, color: '--c6', label: 'Q = ' + D.fmt(Qc, 0) }] }));
        const row = (n, ec, ep, pe) => el('tr', {}, el('td', { style: 'font-weight:600' }, n), el('td', {}, D.fmt(ec, 0)), el('td', {}, D.fmt(ep, 0)), el('td', {}, D.fmt(pe, 0)), el('td', {}, D.fmt(ec + ep, 0)));
        out.replaceChildren(
          el('table', { class: 'cmp', style: 'margin-top:16px' },
            el('thead', {}, el('tr', {}, ...['', 'Excedente del consumidor', 'Beneficio del productor', 'Pérdida de eficiencia', 'Excedente total'].map(h => el('th', {}, h)))),
            el('tbody', {}, row('Competencia perfecta', W, 0, 0), row('Monopolio con precio único', CSm, PSm, DWL), row('Discriminación perfecta', 0, W, 0))),
          el('div', { class: 'note', html: `<b>Lectura:</b> pasar de competencia a monopolio de precio único reduce la cantidad a la mitad (${D.fmt(Qc, 0)} → ${D.fmt(Qm, 0)}); el consumidor conserva ${D.fmt(CSm / W * 100, 0)} % del excedente total, el monopolista captura ${D.fmt(PSm / W * 100, 0)} % y se pierde ${D.fmt(DWL / W * 100, 0)} %. La discriminación perfecta (o una tarifa en dos partes con precio igual al costo marginal y cuota igual al excedente) produce la cantidad eficiente: <b>no hay pérdida de eficiencia, pero todo el excedente va al productor</b>. Por eso la eficiencia y la distribución son preguntas distintas.` }));
        D.mate(out);
      }
      upd();
    }
  });

})();
