// Simulador de fusión en Cournot con demanda lineal: m de n firmas idénticas se fusionan, con sinergia de costo opcional.
(function () {
  const D = DASH, el = D.el;
  const A0 = 60, c0 = 40, a0 = 100; // a-c = 60

  // Cournot lineal P=a-Q con costos c_i: q_i = (a + Σc - (N+1)c_i)/(N+1)
  function eqm(costs) {
    const N = costs.length, S = costs.reduce((s, x) => s + x, 0);
    const q = costs.map(ci => Math.max((a0 + S - (N + 1) * ci) / (N + 1), 0));
    const Q = q.reduce((s, x) => s + x, 0), P = a0 - Q;
    return { q, Q, P, pi: q.map((qi, i) => (P - costs[i]) * qi) };
  }

  D.register({
    id: 'sim_fusion', seccion: 'Simuladores', titulo: 'Fusión en Cournot',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Fusión en Cournot: ¿rentable? ¿sube el precio?'),
        el('p', { class: 'lead', html: 'Demanda $P=100-Q$, costo marginal $c=40$. De $n$ firmas idénticas, $m$ se fusionan en una. Opcionalmente, la fusionada baja su costo (sinergia). Compara el beneficio de las partes antes y después, el precio y el bienestar.' }));
      const cv = el('canvas'), out = el('div');
      const S = {
        n: D.slider({ label: 'Número de firmas $n$', min: 2, max: 10, step: 1, value: 4, onChange: upd }),
        m: D.slider({ label: 'Firmas que se fusionan $m$', min: 2, max: 10, step: 1, value: 2, onChange: upd }),
        e: D.slider({ label: 'Sinergia: baja de costo de la fusionada', min: 0, max: 30, step: 0.5, value: 0, dec: 1, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Precio después según la sinergia'), cv)), out);
      D.mate(root);
      function upd() {
        const n = S.n.get(); const m = Math.min(Math.max(S.m.get(), 2), n), e = S.e.get();
        const pre = eqm(new Array(n).fill(c0));
        const post = (en) => eqm([c0 - en, ...new Array(n - m).fill(c0)]);
        const po = post(e);
        const piParts = m * pre.pi[0], piMerged = po.pi[0];
        const csPre = pre.Q * pre.Q / 2, csPost = po.Q * po.Q / 2;
        const wPre = csPre + pre.pi.reduce((s, x) => s + x, 0), wPost = csPost + po.pi.reduce((s, x) => s + x, 0);
        // curva: precio después según sinergia
        const pts = []; for (let i = 0; i <= 60; i++) { const x = 30 * i / 60; pts.push([x, post(x).P]); }
        const xs = 30, ym = Math.max(...pts.map(q => q[1]), pre.P) * 1.15;
        // sinergia que neutraliza el alza (si existe en el rango)
        let be = null; for (const q of pts) { if (q[1] <= pre.P) { be = q[0]; break; } }
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: xs, ymax: ym, xlabel: 'baja de costo de la fusionada', ylabel: 'precio',
          lines: [{ pts, color: '--c1', label: 'Precio después' }, { pts: [[0, pre.P], [xs, pre.P]], color: '--c4', label: 'Precio antes', dash: true }],
          points: [{ x: e, y: po.P, color: '--c2', label: 'tu caso' }, ...(be != null ? [{ x: be, y: pre.P, color: '--c3', label: 'sinergia que neutraliza' }] : [])] }));
        const sh = (m / n) * 100;
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio antes · después', D.fmt(pre.P, 2) + ' · ' + D.fmt(po.P, 2), (po.P / pre.P - 1 >= 0 ? '+' : '') + D.fmt((po.P / pre.P - 1) * 100, 1) + ' %'),
          D.stat('Beneficio de las partes', D.fmt(piParts, 1) + ' → ' + D.fmt(piMerged, 1), piMerged > piParts ? 'la fusión es rentable' : 'NO es rentable (paradoja)'),
          D.stat('Cuota de las firmas fusionadas', D.fmt(sh, 0) + ' % de las firmas'),
          D.stat('Excedente del consumidor', D.fmt(csPre, 0) + ' → ' + D.fmt(csPost, 0)),
          D.stat('Bienestar total', D.fmt(wPre, 0) + ' → ' + D.fmt(wPost, 0), wPost >= wPre ? 'sube' : 'baja'),
          D.stat('Sinergia que neutraliza el alza', be == null ? 'sobre el rango' : D.fmt(be, 1), 'teórico $(a-c)/(n+1)$ = ' + D.fmt(A0 / (n + 1), 1))),
          el('div', { class: 'note', html: '<b>Lectura:</b> con sinergia cero y pocas firmas, la fusión <b>baja</b> el beneficio de las partes (los rivales aumentan su producción y capturan el alza); sube el precio y baja el bienestar. Solo se vuelve rentable si reúne una fracción muy grande de las firmas (prueba $n=5$ y $m=5$) o con sinergias. Sube la sinergia hasta que el precio vuelva al nivel inicial: es el ahorro necesario para neutralizar el alza.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();
