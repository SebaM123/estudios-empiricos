DASH.register({
  id: 'cournot', seccion: 'Competencia estática', titulo: 'Cournot',
  render(root) {
    const D = DASH, el = D.el, M = MODELS;
    root.append(
      el('h2', { class: 't' }, 'Competencia a la Cournot'),
      el('p', { class: 'lead' }, 'Las firmas eligen cantidades simultáneamente. Demanda inversa lineal, costos marginales constantes. Mueve los parámetros y mira cómo cambian precio, concentración y bienestar.'),
      el('div', { class: 'card theory', html:
        `<p><b>Mejor respuesta:</b> <span class="f">q<sub>i</sub> = (a − c<sub>i</sub> − b·Q<sub>−i</sub>) / 2b</span></p>
         <p><b>Equilibrio (todas activas):</b> <span class="f">Q* = (n·a − Σc<sub>i</sub>) / ((n+1)·b)</span>, <span class="f">q<sub>i</sub>* = (a − c<sub>i</sub>)/b − Q*</span></p>
         <p><b>Conexión con libre competencia:</b> <span class="f">L̄ = Σ s<sub>i</sub>(P − c<sub>i</sub>)/P = HHI / ε</span>. El margen promedio ponderado es la concentración dividida por la elasticidad: es la base del análisis de fusiones.</p>` }));

    const out = el('div'), cv1 = el('canvas'), cv2 = el('canvas');
    const S = {
      a: D.slider({ label: 'Intercepto demanda <i>a</i>', min: 40, max: 200, step: 5, value: 100, onChange: upd }),
      b: D.slider({ label: 'Pendiente <i>b</i>', min: 0.5, max: 4, step: 0.5, value: 1, dec: 1, onChange: upd }),
      n: D.slider({ label: 'Número de firmas <i>n</i>', min: 1, max: 12, step: 1, value: 2, onChange: upd }),
      c1: D.slider({ label: 'Costo marginal firma 1', min: 0, max: 60, step: 1, value: 20, onChange: upd }),
      c2: D.slider({ label: 'Costo marginal de las demás', min: 0, max: 60, step: 1, value: 20, onChange: upd })
    };
    root.append(el('div', { class: 'grid' },
      el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
      el('div', {},
        el('div', { class: 'card' }, el('h3', {}, 'Mejores respuestas: firma 1 vs. el resto agregado'), cv1),
        el('div', { class: 'card', style: 'margin-top:16px' }, el('h3', {}, 'Precio de equilibrio según número de firmas'), cv2))),
      out);

    function costs(n) { return Array.from({ length: n }, (_, i) => (i === 0 ? S.c1.get() : S.c2.get())); }

    function upd() {
      const a = S.a.get(), b = S.b.get(), n = S.n.get(), c1 = S.c1.get(), c2 = S.c2.get();
      const r = M.cournot(a, b, costs(n)), mono = M.monopolio(a, b, c1);
      const cmin = Math.min(c1, n > 1 ? c2 : c1);
      out.replaceChildren(
        el('div', { class: 'stats' },
          D.stat('Cantidad total Q*', D.fmt(r.Q)),
          D.stat('Precio P*', D.fmt(r.P), 'monopolio: ' + D.fmt(mono.P)),
          D.stat('q firma 1', D.fmt(r.q[0]), 'participación ' + D.fmt(r.share[0] * 100, 1) + '%'),
          D.stat('Beneficio firma 1', D.fmt(r.pi[0])),
          D.stat('HHI', D.fmt(r.hhi * 10000, 0)),
          D.stat('Lerner ponderado', D.fmt(r.lernerW, 3), '= HHI/ε = ' + D.fmt(r.hhi / r.eps, 3)),
          D.stat('Excedente consumidor', D.fmt(r.CS)),
          D.stat('Pérdida de eficiencia', D.fmt(r.DWL), 'vs. competencia perfecta')),
        el('div', { class: 'note', html: r.q.some(x => x === 0) && n > 1
          ? '<b>Solución de esquina:</b> alguna firma de mayor costo no produce en equilibrio.'
          : '<b>Lectura:</b> con más firmas P* cae hacia el costo marginal y el HHI baja; con costos distintos, la firma eficiente gana participación aunque el número de firmas no cambie.' }));
      D.bindPlotOnce(cv1, () => D.plot(cv1, br(a, b, n, c1, c2, r)));
      D.bindPlotOnce(cv2, () => D.plot(cv2, byN(a, b, c1, c2, n)));
    }

    function br(a, b, n, c1, c2, r) {
      const m = n - 1, xmax = a / b, ymax = a / b;
      const L1 = [], L2 = [];
      for (let q = 0; q <= xmax; q += xmax / 60) {
        L1.push([q, Math.max((a - c1 - 2 * b * q) / b, 0)]);
        if (m > 0) L2.push([q, Math.max(m * (a - c2 - b * q) / ((m + 1) * b), 0)]);
      }
      const lines = [{ pts: L1, color: '--c1', label: 'Mejor resp. firma 1' }];
      if (m > 0) lines.push({ pts: L2, color: '--c2', label: n === 2 ? 'Mejor resp. firma 2' : `Resp. de las ${m} demás` });
      return { xmax, ymax, xlabel: 'q firma 1', ylabel: 'Q de las demás', lines,
        points: m > 0 ? [{ x: r.q[0], y: r.Q - r.q[0], label: 'Nash', color: '--c4' }] : [] };
    }

    function byN(a, b, c1, c2, nSel) {
      const pts = [], cm = [];
      for (let k = 1; k <= 12; k++) { const r = M.cournot(a, b, costs(k)); pts.push([k, r.P]); cm.push([k, c2]); }
      const rs = M.cournot(a, b, costs(nSel));
      return { xmax: 12, ymax: a, xlabel: 'número de firmas', ylabel: 'precio',
        lines: [{ pts, color: '--c1', label: 'P*(n)' }, { pts: cm, color: '--c6', dash: true, label: 'Costo de las demás' }],
        points: [{ x: nSel, y: rs.P, color: '--c4', label: 'n actual' }] };
    }
    upd();
  }
});

// Helper: registra el gráfico una sola vez por canvas y lo redibuja en cada llamada
DASH.bindPlotOnce = function (canvas, fn) {
  canvas._fn = fn;
  if (!canvas._bound) { canvas._bound = true; DASH.plots.push(() => canvas._fn()); }
  fn();
};
