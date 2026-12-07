// Simuladores: costos y escala; mercado de limones.
(function () {
  const D = DASH, el = D.el, f = (x, d = 2) => D.fmt(x, d);

  D.register({
    id: 'sim_costos', seccion: 'Simuladores', titulo: 'Costos y escala',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Costos, escala mínima eficiente y número de plantas'),
        el('p', { class: 'lead' }, 'Costo total $C(q)=F+cq+dq^2$. Costo medio $AC=F/q+c+dq$, marginal $MC=c+2dq$ y medida de escala $S=AC/MC$ (mayor que 1: economías de escala). Con costo de transporte se ve por qué conviene más de una planta.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        F: D.slider({ label: 'Costo fijo F', min: 50, max: 2000, step: 50, value: 800, onChange: upd }),
        c: D.slider({ label: 'Costo marginal base c', min: 1, max: 30, step: 1, value: 10, onChange: upd }),
        d: D.slider({ label: 'Rendimientos decrecientes d', min: 0.01, max: 0.5, step: 0.01, value: 0.08, dec: 2, onChange: upd }),
        Q: D.slider({ label: 'Tamaño del mercado Q', min: 100, max: 3000, step: 50, value: 1200, onChange: upd }),
        t: D.slider({ label: 'Costo de transporte t (por unidad, con una sola planta)', min: 0, max: 20, step: 1, value: 0, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Cantidad por planta (eje x) y costo (eje y)'), cv)), out);
      function upd() {
        const F = S.F.get(), c = S.c.get(), d = S.d.get(), Q = S.Q.get(), t = S.t.get();
        const mes = Math.sqrt(F / d), acmin = 2 * Math.sqrt(F * d) + c;
        const xm = Math.max(mes * 2.2, 50), ac = [], mc = [];
        for (let i = 1; i <= 80; i++) { const q = xm * i / 80; ac.push([q, F / q + c + d * q]); mc.push([q, c + 2 * d * q]); }
        const ym = Math.min(ac[0][1], c + 2 * d * xm) * 0.9 + 0, ymax = Math.max(acmin * 2.2, 10);
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: xm, ymax, xlabel: 'q por planta', ylabel: 'costo',
          lines: [{ pts: ac.filter(p => p[1] <= ymax), color: '--c1', label: 'Costo medio' }, { pts: mc.filter(p => p[1] <= ymax), color: '--c2', label: 'Costo marginal' }],
          points: [{ x: mes, y: acmin, color: '--c4', label: 'MES' }] }));
        // número de plantas n: costo medio total = F/q+c+dq con q=Q/n más transporte t*(n-1)/Q*... (simple: t*n/ Q * q)
        let best = 1, bc = Infinity;
        for (let n = 1; n <= 50; n++) { const q = Q / n, cm = F / q + c + d * q + t / Math.sqrt(n); if (cm < bc) { bc = cm; best = n; } }
        const q1 = Q / best, s1 = (F / q1 + c + d * q1) / (c + 2 * d * q1);
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Escala mínima eficiente', f(mes, 1)), D.stat('Costo medio mínimo', f(acmin, 2)),
          D.stat('Plantas óptimas', String(best), 'q por planta ' + f(q1, 1)), D.stat('Medida de escala S en esa planta', f(s1, 3), s1 > 1 ? 'economías de escala' : 'deseconomías')),
          el('div', { class: 'note', html: '<b>Lectura:</b> el costo medio mínimo ocurre en $q^*=\\sqrt{F/d}$, donde $AC=MC$ ($S=1$). Si el mercado es mucho mayor que $q^*$ caben varias plantas eficientes; si es menor, un solo productor tiene menor costo (monopolio natural). El costo de transporte baja con más plantas (menor distancia media, $\\propto 1/\\sqrt n$) y empuja a tener varias plantas aunque cada una pierda algo de escala.' }));
        D.mate(out);
      }
      upd();
    }
  });

  D.register({
    id: 'sim_limones', seccion: 'Simuladores', titulo: 'Mercado de limones',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Mercado de limones (Akerlof)'),
        el('p', { class: 'lead' }, 'La calidad $q$ de cada auto se distribuye uniforme en $[0,1]$; el vendedor lo valora en $q$ y el comprador en $m\\,q$. El comprador no observa $q$ y paga el valor esperado de los autos que se venden al precio $p$.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        m: D.slider({ label: 'Valoración relativa del comprador m', min: 1, max: 3, step: 0.05, value: 1.5, dec: 2, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Precio (eje x) y valoración esperada del comprador (eje y)'), cv)), out);
      function upd() {
        const m = S.m.get();
        // Con precio p, se venden los autos con q<=p: calidad media p/2; comprador paga m*p/2. Equilibrio: m*p/2 = p.
        const pts = [], dg = [];
        for (let i = 0; i <= 50; i++) { const p = i / 50; pts.push([p, m * p / 2]); dg.push([p, p]); }
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 1, ymax: Math.max(m / 2, 1) * 1.05, xlabel: 'precio p', ylabel: 'valoración del comprador',
          lines: [{ pts: dg, color: '--c6', dash: true, label: '45°' }, { pts: pts, color: '--c1', label: 'm·p/2' }], points: [] }));
        const sobrev = m >= 2;
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Valoración esperada con precio p', 'm·p/2 = ' + f(m / 2, 2) + 'p'),
          D.stat('¿Existe mercado?', sobrev ? 'Sí (m ≥ 2)' : 'No: se desarma'),
          D.stat('Autos vendidos en equilibrio', sobrev ? 'todos' : 'ninguno'),
          D.stat('Pérdida de eficiencia', sobrev ? '0' : f((m - 1) / 2, 2) + ' por auto potencial (ganancias de intercambio perdidas)')),
          el('div', { class: 'note', html: '<b>Lectura:</b> si $m<2$, a cualquier precio los autos que se ofrecen son los de menor calidad ($q\\le p$), de calidad media $p/2$, que el comprador valora en $mp/2<p$: nadie compra. Hay intercambios que beneficiarían a ambos ($m>1$) y no ocurren. Con $m\\ge2$ el mercado existe. Garantías, certificación o reputación pueden restablecer los intercambios al hacer observable la calidad.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();
