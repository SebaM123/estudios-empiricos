// Simulador de colusión: factor de descuento crítico según número de firmas y rezago de detección (Bertrand homogéneo, gatillo).
(function () {
  const D = DASH, el = D.el;
  D.register({
    id: 'sim_colusion', seccion: 'Simuladores', titulo: 'Colusión',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Colusión: ¿se sostiene con esta paciencia?'),
        el('p', { class: 'lead', html: 'Bertrand homogéneo con $n$ firmas que se reparten el beneficio de monopolio (normalizado a 1). Una desviación se detecta con un rezago de $L$ períodos y luego se castiga volviendo al equilibrio de Nash. El acuerdo se sostiene si $\\delta\\ge(1-1/n)^{1/L}$.' }));
      const cv = el('canvas'), out = el('div');
      const S = {
        n: D.slider({ label: 'Número de firmas $n$', min: 2, max: 10, step: 1, value: 4, onChange: upd }),
        L: D.slider({ label: 'Rezago de detección $L$ (períodos)', min: 1, max: 8, step: 1, value: 1, onChange: upd }),
        d: D.slider({ label: 'Factor de descuento $\\delta$', min: 0.5, max: 0.99, step: 0.01, value: 0.8, dec: 2, onChange: upd }),
        s: D.slider({ label: 'Cuota de la firma pequeña (fracción de $1/n$)', min: 0.3, max: 1, step: 0.05, value: 1, dec: 2, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Umbral $\\delta^*$ según el número de firmas'), cv)), out);
      D.mate(root);
      // umbral con cuota s_i: cooperar da s_i; desviarse da 1 durante L períodos: s_i >= 1 - δ^L  => δ >= (1 - s_i)^(1/L)
      const thr = (si, L) => Math.pow(Math.max(1 - si, 0), 1 / L);
      function upd() {
        const n = S.n.get(), L = S.L.get(), d = S.d.get(), f = S.s.get();
        const si = f / n; // cuota de la firma pequeña; las demás se reparten el resto
        const ds = thr(1 / n, L), dsSmall = thr(si, L);
        const pts = [], pts1 = []; for (let k = 2; k <= 10; k += 0.1) { pts.push([k, thr(1 / k, L)]); pts1.push([k, thr(1 / k, 1)]); }
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 10, ymax: 1, xlabel: 'número de firmas n', ylabel: 'δ* requerido',
          lines: [{ pts, color: '--c1', label: 'con tu rezago L' }, { pts: pts1, color: '--c4', label: 'L = 1', dash: true }, { pts: [[0, d], [10, d]], color: '--c3', label: 'tu δ' }],
          points: [{ x: n, y: ds, color: '--c2', label: 'tu mercado' }] }));
        const ok = d >= ds, okS = d >= dsSmall;
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('$\\delta^*$ (firmas simétricas)', D.fmt(ds, 3), ok ? 'tu $\\delta$ lo supera: se sostiene' : 'tu $\\delta$ es menor: NO se sostiene'),
          D.stat('$\\delta^*$ de la firma pequeña', D.fmt(dsSmall, 3), 'cuota ' + D.fmt(si * 100, 1) + ' %'),
          D.stat('¿Se sostiene con cuotas desiguales?', okS ? 'Sí' : 'No', okS ? '' : 'la firma pequeña es el eslabón débil'),
          D.stat('Rezago máximo con tu $\\delta$', d > 0 && d < 1 ? D.fmt(Math.log(1 - 1 / n) / Math.log(d), 1) : '—', 'períodos')),
          el('div', { class: 'note', html: '<b>Lectura:</b> más firmas elevan el umbral (menos beneficio por firma al cooperar), y un rezago largo lo eleva todavía más: detectar tarde equivale a una ganancia mayor por desviarse. Por eso los carteles auditan y por eso la transparencia en tiempo real puede facilitar la colusión. Si la firma pequeña tiene una cuota menor, su umbral es mayor: es el eslabón débil del acuerdo.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();
