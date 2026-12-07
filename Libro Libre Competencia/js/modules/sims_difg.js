// Simulador de diferenciación: precio de Bertrand, Cournot y de fusión según la cercanía de los productos.
(function () {
  const D = DASH, el = D.el;
  D.register({
    id: 'sim_difg', seccion: 'Simuladores', titulo: 'Cercanía y fusión',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Cercanía de los productos, tipo de competencia y fusión'),
        el('p', { class: 'lead', html: 'Dos firmas con demanda inversa $p_i=a-q_i-g\\,q_j$ y costo marginal $c$. El parámetro $g$ mide la <b>cercanía</b> (0 = independientes, 1 = homogéneos). Observa que el margen de Bertrand cae con la cercanía y que la fusión sube más el precio cuanto más cercanos son los productos.' }));
      const cv = el('canvas'), out = el('div');
      const S = {
        g: D.slider({ label: 'Cercanía $g$', min: 0, max: 0.98, step: 0.01, value: 0.5, dec: 2, onChange: upd }),
        a: D.slider({ label: 'Tamaño del mercado $a$', min: 6, max: 20, step: 0.5, value: 10, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo marginal $c$', min: 0, max: 5, step: 0.5, value: 2, dec: 1, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Precio según la cercanía'), cv)), out);
      D.mate(root);
      const pB = (g, a, c) => ((1 - g) * a + c) / (2 - g), pC = (g, a, c) => (a + (1 + g) * c) / (2 + g), pM = (a, c) => (a + c) / 2;
      function upd() {
        const g = S.g.get(), a = S.a.get(), c = Math.min(S.c.get(), a - 1);
        const ptsB = [], ptsC = [], ptsM = []; for (let i = 0; i <= 98; i++) { const x = i / 100; ptsB.push([x, pB(x, a, c)]); ptsC.push([x, pC(x, a, c)]); ptsM.push([x, pM(a, c)]); }
        const ym = pM(a, c) * 1.1;
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 1, ymax: ym, xlabel: 'cercanía g', ylabel: 'precio',
          lines: [{ pts: ptsM, color: '--c4', label: 'Fusión (monopolio conjunto)', dash: true }, { pts: ptsC, color: '--c2', label: 'Cournot' }, { pts: ptsB, color: '--c1', label: 'Bertrand' }],
          points: [{ x: g, y: pB(g, a, c), color: '--c1', label: 'tu g' }] }));
        const b = pB(g, a, c), cc = pC(g, a, c), m = pM(a, c), marg = (b - c) / b, gup = g * marg;
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio Bertrand', D.fmt(b, 2), 'margen ' + D.fmt(marg * 100, 0) + ' %'),
          D.stat('Precio Cournot', D.fmt(cc, 2), 'mayor que Bertrand'),
          D.stat('Precio tras fusión', D.fmt(m, 2), '+' + D.fmt((m / b - 1) * 100, 0) + ' % sobre Bertrand'),
          D.stat('Razón de desvío $D_{12}$', D.fmt(g, 2)),
          D.stat('GUPPI', D.fmt(gup * 100, 1) + ' %', gup > 0.05 ? 'sobre 5 %: preocupa' : 'bajo 5 %'),
          D.stat('Margen de la fusión', D.fmt((m - c) / m * 100, 0) + ' %')),
          el('div', { class: 'note', html: '<b>Lectura:</b> con productos independientes ($g=0$), cada firma ya es un monopolio y la fusión no cambia nada. A medida que los productos se parecen, el precio de Bertrand cae hacia el costo y la fusión (que elimina esa competencia) sube el precio cada vez más. Por eso importa la <b>cercanía</b> de las partes y no solo su participación.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();
