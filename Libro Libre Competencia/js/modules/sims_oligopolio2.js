// Simulador de oligopolio: Cournot con entrada libre. Excedente total según el número de firmas, entrada libre y número óptimo.
(function () {
  const D = DASH, el = D.el;
  D.register({
    id: 'sim_oligopolio2', seccion: 'Simuladores', titulo: 'Entrada libre en Cournot',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Entrada libre en Cournot: ¿cuántas firmas?'),
        el('p', { class: 'lead', html: 'Demanda $P=c+A-Q$, $n$ firmas idénticas, costo fijo $F$ para entrar. Con entrada libre entran firmas mientras $\\pi(n)\\ge F$; el óptimo social maximiza el excedente total. Mueve $F$ y compara.' }));
      const cv = el('canvas'), out = el('div');
      const S = {
        A: D.slider({ label: 'Tamaño del mercado $A=a-c$', min: 40, max: 160, step: 5, value: 80, onChange: upd }),
        F: D.slider({ label: 'Costo fijo de entrada $F$', min: 10, max: 800, step: 10, value: 100, onChange: upd }),
        n: D.slider({ label: 'Número de firmas $n$ (para ver el detalle)', min: 1, max: 15, step: 1, value: 3, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Excedente total según el número de firmas'), cv)), out);
      D.mate(root);
      function upd() {
        const A = S.A.get(), F = S.F.get(), n = S.n.get();
        const Qn = k => k * A / (k + 1), W = k => A * Qn(k) - Qn(k) * Qn(k) / 2 - k * F, pi = k => A * A / ((k + 1) * (k + 1));
        const pts = []; let best = 1, bw = -Infinity; for (let k = 1; k <= 15; k++) { pts.push([k, Math.max(W(k), 0)]); if (W(k) > bw) { bw = W(k); best = k; } }
        const nlib = Math.max(Math.floor(A / Math.sqrt(F) - 1 + 1e-9), 0), nlibx = Math.max(nlib, 1);
        const ym = Math.max(...pts.map(q => q[1])) * 1.15 || 1;
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 15, ymax: ym, xlabel: 'número de firmas n', ylabel: 'excedente total',
          lines: [{ pts, color: '--c1', label: 'W(n)' }],
          points: [{ x: best, y: Math.max(W(best), 0), color: '--c3', label: 'óptimo' }, { x: Math.min(nlibx, 15), y: Math.max(W(Math.min(nlibx, 15)), 0), color: '--c2', label: 'entrada libre' }, { x: n, y: Math.max(W(n), 0), color: '--c4' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Firmas con entrada libre', String(nlib), 'exacto: ' + D.fmt(A / Math.sqrt(F) - 1, 2)),
          D.stat('Número óptimo', String(best), 'W = ' + D.fmt(bw, 0)),
          D.stat('Entrada libre − óptimo', String(nlibx - best), nlibx > best ? 'entrada excesiva' : nlibx < best ? 'entrada insuficiente' : 'coinciden'),
          D.stat('Con tus $n$: precio − costo', D.fmt(A / (n + 1), 2), 'cantidad total ' + D.fmt(Qn(n), 1)),
          D.stat('Beneficio por firma con $n$', D.fmt(pi(n), 1), pi(n) >= F ? 'cubre el costo fijo' : 'no cubre $F$'),
          D.stat('Excedente total con $n$', D.fmt(W(n), 0))),
          el('div', { class: 'note', html: '<b>Lectura:</b> cada entrante ignora que le quita ventas a las demás (robo de negocio), así que la entrada libre tiende a traer <b>más</b> firmas de las que maximizan el bienestar (Mankiw y Whinston). Sube $F$ y verás que ambos números bajan, pero el exceso se mantiene mientras haya costos fijos.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();
