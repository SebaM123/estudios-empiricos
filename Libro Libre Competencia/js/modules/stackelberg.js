DASH.register({
  id: 'stackelberg', seccion: 'Competencia estática', titulo: 'Stackelberg y comparación',
  render(root) {
    const D = DASH, el = D.el, M = MODELS;
    root.append(
      el('h2', { class: 't' }, 'Stackelberg y comparación de modelos'),
      el('p', { class: 'lead' }, 'El líder se compromete primero con su cantidad; el seguidor responde. Compara con Cournot, monopolio y competencia perfecta en un mismo mercado.'),
      el('div', { class: 'card theory', html:
        `<p><b>Seguidor:</b> <span class="f">q<sub>F</sub> = (a − c<sub>F</sub> − b·q<sub>L</sub>) / 2b</span></p>
         <p><b>Líder:</b> <span class="f">q<sub>L</sub> = (a − 2c<sub>L</sub> + c<sub>F</sub>) / 2b</span> · <span class="f">q<sub>F</sub> = (a − 3c<sub>F</sub> + 2c<sub>L</sub>) / 4b</span></p>
         <p>La ventaja de mover primero es valiosa solo por el compromiso: el líder produce más que en Cournot y el seguidor menos.</p>` }));
    const out = el('div'), cv = el('canvas');
    const S = {
      a: D.slider({ label: 'Intercepto <i>a</i>', min: 40, max: 200, step: 5, value: 100, onChange: upd }),
      b: D.slider({ label: 'Pendiente <i>b</i>', min: 0.5, max: 4, step: 0.5, value: 1, dec: 1, onChange: upd }),
      cL: D.slider({ label: 'Costo del líder', min: 0, max: 60, step: 1, value: 20, onChange: upd }),
      cF: D.slider({ label: 'Costo del seguidor', min: 0, max: 60, step: 1, value: 20, onChange: upd })
    };
    root.append(el('div', { class: 'grid' },
      el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
      el('div', { class: 'card' }, el('h3', {}, 'Equilibrios en el espacio de cantidades'), cv)), out);

    function upd() {
      const a = S.a.get(), b = S.b.get(), cL = S.cL.get(), cF = S.cF.get();
      const st = M.stackelberg(a, b, cL, cF), co = M.cournot(a, b, [cL, cF]), mo = M.monopolio(a, b, cL);
      const xmax = a / b;
      const bL = [], bF = [];
      for (let q = 0; q <= xmax; q += xmax / 60) {
        bL.push([Math.max((a - cL - b * q) / (2 * b), 0), q]);       // BR líder: x = qL, y = qF (ejes: x=qL)
        bF.push([q, Math.max((a - cF - b * q) / (2 * b), 0)]);       // BR seguidor
      }
      // ejes: x = q_L, y = q_F. BR seguidor: qF(qL). BR líder (como Cournot): qL(qF) -> par (qL, qF)
      D.bindPlotOnce(cv, () => D.plot(cv, { xmax, ymax: xmax, xlabel: 'q líder', ylabel: 'q seguidor',
        lines: [{ pts: bF, color: '--c2', label: 'Mejor resp. seguidor' }, { pts: bL, color: '--c1', label: 'Mejor resp. líder (Cournot)' }],
        points: [{ x: co.q[0], y: co.q[1], label: 'Cournot', color: '--c3' }, { x: st.qL, y: st.qF, label: 'Stackelberg', color: '--c4' }] }));
      const cmin = Math.min(cL, cF), Qc = (a - cmin) / b;
      const rows = [
        ['Competencia perfecta', Qc, cmin, 0, 0.5 * b * Qc * Qc, 0.5 * b * Qc * Qc],
        ['Stackelberg', st.qL + st.qF, st.P, st.piL + st.piF, 0.5 * b * (st.qL + st.qF) ** 2],
        ['Cournot', co.Q, co.P, co.PS, co.CS],
        ['Monopolio', mo.q, mo.P, mo.pi, 0.5 * b * mo.q * mo.q]
      ];
      const tr = rows.map(r => el('tr', {}, el('td', {}, r[0]), el('td', {}, D.fmt(r[1])), el('td', {}, D.fmt(r[2])), el('td', {}, D.fmt(r[3])), el('td', {}, D.fmt(r[4])), el('td', {}, D.fmt(r[3] + r[4]))));
      out.replaceChildren(
        el('div', { class: 'stats' },
          D.stat('q líder', D.fmt(st.qL), 'Cournot: ' + D.fmt(co.q[0])),
          D.stat('q seguidor', D.fmt(st.qF), 'Cournot: ' + D.fmt(co.q[1])),
          D.stat('Beneficio líder', D.fmt(st.piL), 'Cournot: ' + D.fmt(co.pi[0])),
          D.stat('Beneficio seguidor', D.fmt(st.piF), 'Cournot: ' + D.fmt(co.pi[1]))),
        el('div', { class: 'card', style: 'margin-top:16px' }, el('h3', {}, 'Comparación (mismo mercado; monopolio con el costo del líder)'),
          el('table', {}, el('thead', {}, el('tr', {}, ...['Modelo', 'Q', 'Precio', 'Benef. industria', 'Exc. consumidor', 'Bienestar'].map(h => el('th', {}, h)))), el('tbody', {}, tr))),
        el('div', { class: 'note', html: st.excluido
          ? '<b>Seguidor excluido:</b> con esta brecha de costos el líder se comporta como monopolista.'
          : '<b>Lectura:</b> Q y bienestar quedan ordenados: competencia perfecta &gt; Stackelberg &gt; Cournot &gt; monopolio. El compromiso del líder es una forma de poder de mercado.' }));
    }
    upd();
  }
});
