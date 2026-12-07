DASH.register({
  id: 'bertrand', seccion: 'Competencia estática', titulo: 'Bertrand',
  render(root, opts) {
    const D = DASH, el = D.el, M = MODELS;
    const fijo = opts && opts.modo;
    let modo = fijo || D.store.get('bertrand_modo', 'dif');
    root.append(
      el('h2', { class: 't' }, 'Competencia a la Bertrand'),
      el('p', { class: 'lead' }, 'Las firmas eligen precios simultáneamente. Con bienes homogéneos el resultado es drástico (paradoja de Bertrand); con diferenciación aparece poder de mercado y la colusión se vuelve rentable.'));
    const chips = el('div', { class: 'chips' }), body = el('div');
    root.append(chips, body);

    function chip(id, txt) {
      return el('button', { class: 'chip' + (modo === id ? ' on' : ''), onclick: () => { modo = id; D.store.set('bertrand_modo', id); draw(); } }, txt);
    }
    function draw() {
      if (!fijo) chips.replaceChildren(chip('dif', 'Diferenciado'), chip('hom', 'Homogéneo'));
      D.plots.length = 0;
      body.replaceChildren();
      (modo === 'dif' ? dif : hom)(body);
    }

    function dif(box) {
      box.append(el('div', { class: 'card theory', html:
        `<p><b>Demandas:</b> <span class="f">q<sub>i</sub> = α − β·p<sub>i</sub> + γ·p<sub>j</sub></span>, con β &gt; γ ≥ 0 (sustitutos).</p>
         <p><b>Mejor respuesta:</b> <span class="f">p<sub>i</sub> = (α + β·c + γ·p<sub>j</sub>) / 2β</span> · <b>Nash:</b> <span class="f">p* = (α + β·c) / (2β − γ)</span></p>
         <p><b>Colusión (precio común):</b> <span class="f">p<sup>C</sup> = (α + (β−γ)·c) / (2(β−γ))</span>. Los precios son complementos estratégicos: cuanto más sustitutos (γ→β), más sube el precio colusivo respecto a Nash.</p>` }));
      const out = el('div'), cv = el('canvas');
      const S = {
        al: D.slider({ label: 'α (tamaño de mercado)', min: 10, max: 80, step: 1, value: 40, onChange: upd }),
        be: D.slider({ label: 'β (sensibilidad al propio precio)', min: 1, max: 8, step: 0.5, value: 4, dec: 1, onChange: upd }),
        ga: D.slider({ label: 'γ (sustitución con el rival)', min: 0, max: 7.5, step: 0.5, value: 2, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo marginal <i>c</i>', min: 0, max: 15, step: 1, value: 2, onChange: upd })
      };
      box.append(el('div', { class: 'grid' },
        el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Mejores respuestas en precios'), cv)), out);
      function upd() {
        const al = S.al.get(), be = S.be.get(), c = S.c.get();
        const ga = Math.min(S.ga.get(), be - 0.5);
        if (ga < 0) return;
        const r = M.bertrandDif(al, be, ga, c);
        const pmax = Math.max(r.pC, r.p) * 1.6;
        const L1 = [], L2 = [];
        for (let x = 0; x <= pmax; x += pmax / 50) {
          const y = (al + be * c + ga * x) / (2 * be);
          L1.push([x, y]); L2.push([y, x]);
        }
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: pmax, ymax: pmax, xlabel: 'p firma 1', ylabel: 'p firma 2',
          lines: [{ pts: L1, color: '--c1', label: 'MR firma 2 (p₂ dado p₁)' }, { pts: L2, color: '--c2', label: 'MR firma 1' },
                  { pts: [[0, 0], [pmax, pmax]], color: '--c6', dash: true }],
          points: [{ x: r.p, y: r.p, label: 'Nash', color: '--c4' }, { x: r.pC, y: r.pC, label: 'Colusión', color: '--c3' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio Nash p*', D.fmt(r.p)),
          D.stat('Cantidad por firma', D.fmt(r.q)),
          D.stat('Beneficio por firma', D.fmt(r.pi)),
          D.stat('Precio colusivo', D.fmt(r.pC), '+' + D.fmt((r.pC / r.p - 1) * 100, 1) + '% vs Nash'),
          D.stat('Beneficio colusivo', D.fmt(r.piC), 'por firma'),
          D.stat('Margen Nash', D.fmt((r.p - c) / r.p, 3), '(p−c)/p')),
          el('div', { class: 'note', html: '<b>Lectura:</b> el cruce de las dos rectas es el equilibrio. Sube γ y verás que Nash se aleja del costo (más poder de mercado por diferenciación menor) y que la ganancia de coludir crece.' }));
      }
      upd();
    }

    function hom(box) {
      box.append(el('div', { class: 'card theory', html:
        `<p><b>Iguales costos:</b> <span class="f">p* = c</span>, beneficios cero con solo dos firmas (paradoja de Bertrand).</p>
         <p><b>Costos distintos (c₁ &lt; c₂):</b> la firma eficiente fija precio ≈ c₂ (precio límite) y se queda con todo el mercado; si c₂ ≥ p<sup>M</sup> = (a + c₁)/2 fija el precio de monopolio.</p>` }));
      const out = el('div'), cv = el('canvas');
      const S = {
        a: D.slider({ label: 'Intercepto <i>a</i>', min: 40, max: 200, step: 5, value: 100, onChange: upd }),
        b: D.slider({ label: 'Pendiente <i>b</i>', min: 0.5, max: 4, step: 0.5, value: 1, dec: 1, onChange: upd }),
        c1: D.slider({ label: 'Costo firma 1', min: 0, max: 80, step: 1, value: 20, onChange: upd }),
        c2: D.slider({ label: 'Costo firma 2', min: 0, max: 80, step: 1, value: 30, onChange: upd })
      };
      box.append(el('div', { class: 'grid' },
        el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Demanda y precio de equilibrio'), cv)), out);
      function upd() {
        const a = S.a.get(), b = S.b.get(), c1 = S.c1.get(), c2 = S.c2.get();
        const r = M.bertrandHom(a, b, c1, c2), lo = Math.min(c1, c2);
        const dem = [[0, a], [a / b, 0]];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: a / b, ymax: a, xlabel: 'cantidad', ylabel: 'precio',
          lines: [{ pts: dem, color: '--c1', label: 'Demanda' },
                  { pts: [[0, lo], [a / b, lo]], color: '--c6', dash: true, label: 'Costo mínimo' },
                  { pts: [[0, r.pM], [a / b, r.pM]], color: '--c5', dash: true, label: 'Precio monopolio' }],
          points: [{ x: r.q, y: r.p, color: '--c4', label: 'Equilibrio' }] }));
        const txt = { iguales: 'Costos iguales: p = c y beneficio cero.', limite: 'Precio límite: la firma eficiente cobra apenas bajo c₂ y la otra no vende.', monopolio: 'La rival es tan ineficiente que no disciplina: precio de monopolio.' }[r.tipo];
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio p*', D.fmt(r.p)),
          D.stat('Cantidad Q', D.fmt(r.q)),
          D.stat('Beneficio ganador', D.fmt(r.pi)),
          D.stat('Margen (p−c)/p', D.fmt(r.p > 0 ? (r.p - lo) / r.p : 0, 3))),
          el('div', { class: 'note', html: '<b>Lectura:</b> ' + txt }));
      }
      upd();
    }
    draw();
  }
});
