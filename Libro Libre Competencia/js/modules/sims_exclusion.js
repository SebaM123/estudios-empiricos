// Simuladores de exclusión: Aghion–Bolton y rebates retroactivos.
(function () {
  const D = DASH, el = D.el;

  D.register({
    id: 'sim_ab', seccion: 'Simuladores', titulo: 'Aghion–Bolton',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Aghion y Bolton: ¿hasta dónde excluye la penalidad?'),
        el('p', { class: 'lead' }, 'El incumbente elige el umbral $\\tilde c_E$: entran los entrantes con $c_E\\le\\tilde c_E$. Su ganancia adicional es $\\lambda\\,G(\\tilde c_E)(c_I-\\tilde c_E)$, con $G$ uniforme en $[0,c_I]$. Mueve el umbral y mira el costo social.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        v: D.slider({ label: 'Valor de reventa <i>v</i>', min: 80, max: 150, step: 5, value: 100, onChange: upd }),
        cI: D.slider({ label: 'Costo del incumbente <i>c<sub>I</sub></i>', min: 30, max: 80, step: 5, value: 60, onChange: upd }),
        lam: D.slider({ label: 'Fracción contestable λ', min: 0.1, max: 0.5, step: 0.05, value: 0.2, dec: 2, onChange: upd }),
        ct: D.slider({ label: 'Umbral elegido (fracción de <i>c<sub>I</sub></i>)', min: 0, max: 1, step: 0.05, value: 0.5, dec: 2, onChange: upd }),
        cap: D.slider({ label: 'Tope legal a la penalidad (0 = no, 1 = sí)', min: 0, max: 1, step: 1, value: 0, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Ganancia del incumbente según el umbral'), cv)), out);
      function upd() {
        const v = S.v.get(), cI = S.cI.get(), lam = S.lam.get(), cap = S.cap.get() === 1;
        const w = v - lam * (v - cI);
        let ct = S.ct.get() * cI; if (cap) ct = cI;
        const G = x => x / cI, gain = x => lam * G(x) * (cI - x), D0 = lam * (w - ct);
        const pts = []; for (let i = 0; i <= 100; i++) { const x = cI * i / 100; pts.push([x, gain(x)]); }
        const opt = cI / 2;
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: cI, ymax: gain(opt) * 1.2 || 1, xlabel: 'umbral de exclusión  c̃ₑ', ylabel: 'ganancia adicional de I',
          lines: [{ pts, color: '--c1', label: 'λ·G(c̃)(c_I − c̃)' }],
          points: [{ x: opt, y: gain(opt), color: '--c3', label: 'Óptimo' }, { x: ct, y: gain(ct), color: '--c4', label: cap ? 'Con tope' : 'Elegido' }] }));
        const loss = lam * (cI - ct) ** 2 / (2 * cI);
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio w*', D.fmt(w)), D.stat('Penalidad D', D.fmt(D0)),
          D.stat('Ganancia adicional de I', D.fmt(gain(ct))), D.stat('Óptimo (c̃ = c_I/2)', D.fmt(gain(opt))),
          D.stat('Prob. de excluir un entrante eficiente', D.fmt((1 - G(ct)) * 100, 0) + ' %'),
          D.stat('Pérdida social esperada', D.fmt(loss))),
          el('div', { class: 'note', html: cap ? '<b>Con tope legal</b> $D\\le\\lambda(w-c_I)$ el precio efectivo es $c_I$: ningún entrante eficiente es excluido y la ganancia adicional es cero.' : '<b>Lectura:</b> a mayor umbral entra más gente y menor es el beneficio por entrante; hay un óptimo privado en $c_I/2$. La exclusión es rentable aunque cada entrante excluido sea más eficiente que el incumbente.' }));
        D.mate(out);
      }
      upd();
    }
  });

  D.register({
    id: 'sim_rebate', seccion: 'Simuladores', titulo: 'Rebates',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Rebates retroactivos: el precio efectivo'),
        el('p', { class: 'lead' }, 'Un descuento $x$ sobre todas las unidades si el comprador es exclusivo implica un precio efectivo $p_{eff}=P_L(1-xN/n_c)$ para las unidades contestables. Si es menor que el costo del incumbente, excluye a un rival igualmente eficiente.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        x: D.slider({ label: 'Descuento <i>x</i> (%)', min: 0, max: 20, step: 0.5, value: 5, dec: 1, onChange: upd }),
        s: D.slider({ label: 'Demanda contestable (% del total)', min: 5, max: 50, step: 5, value: 10, onChange: upd }),
        cI: D.slider({ label: 'Costo del incumbente <i>c<sub>I</sub></i>', min: 30, max: 90, step: 5, value: 60, onChange: upd }),
        PL: D.slider({ label: 'Precio de lista <i>P<sub>L</sub></i>', min: 80, max: 150, step: 5, value: 100, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Precio efectivo según el descuento'), cv)), out);
      function upd() {
        const x = S.x.get() / 100, f = S.s.get() / 100, cI = S.cI.get(), PL = S.PL.get();
        const peff = PL * (1 - x / f), xs = Math.max((1 - cI / PL) * f, 0);
        const pts = []; for (let i = 0; i <= 100; i++) { const u = 0.2 * i / 100; pts.push([u * 100, Math.max(PL * (1 - u / f), 0)]); }
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: 20, ymax: PL * 1.05, xlabel: 'descuento x (%)', ylabel: 'precio efectivo',
          lines: [{ pts, color: '--c1', label: 'Precio efectivo' }, { pts: [[0, cI], [20, cI]], color: '--c4', dash: true, label: 'Costo del incumbente' }],
          points: [{ x: x * 100, y: Math.max(peff, 0), color: '--c3', label: 'Actual' }, ...(xs <= 0.2 ? [{ x: xs * 100, y: cI, color: '--c2', label: 'x*' }] : [])] }));
        const excl = peff < cI;
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio efectivo', D.fmt(peff)), D.stat('Costo del incumbente', D.fmt(cI)),
          D.stat('Descuento máximo que no excluye x*', D.fmt(xs * 100, 1) + ' %'),
          D.stat('¿Excluye un rival igual de eficiente?', excl ? 'Sí' : 'No')),
          el('div', { class: 'note', html: excl ? '<b>Excluyente:</b> el rival debe vender bajo el costo del incumbente para compensar el descuento perdido en todas las unidades. Mientras menor la fracción contestable, más fuerte el efecto.' : '<b>No excluye</b> a un rival igual de eficiente. Sube el descuento o baja la fracción contestable para ver cuándo cruza el costo.' }));
      }
      upd();
    }
  });
})();
