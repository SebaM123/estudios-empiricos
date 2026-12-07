// Ejercicios con parámetros aleatorios y corrección automática.
(function () {
  const D = DASH, el = D.el, M = MODELS;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const r2 = x => Math.round(x * 100) / 100;
  const f = x => D.fmt(x, 2);
  const k1 = x => (x === 1 ? '' : x); // omite el coeficiente 1

  const TIPOS = [
    { id: 'cournot2', nombre: 'Cournot duopolio simétrico', gen() {
      const a = pick([60, 80, 100, 120]), b = pick([1, 2]), c = pick([10, 20, 30]);
      const r = M.cournot(a, b, [c, c]);
      return { enun: `Dos firmas idénticas compiten a la Cournot. Demanda inversa P = ${a} − ${k1(b)}Q, costo marginal c = ${c}. Calcula el equilibrio.`,
        resp: [['q* por firma', r.q[0]], ['Precio P*', r.P], ['Beneficio por firma', r.pi[0]]],
        sol: `q* = (a−c)/(3b) = (${a}−${c})/${3 * b} = ${f(r.q[0])}. Q* = 2q* = ${f(r.Q)}, P* = a − bQ* = ${f(r.P)}. π = (P*−c)·q* = ${f(r.pi[0])}.` }; } },
    { id: 'cournotn', nombre: 'Cournot con n firmas', gen() {
      const a = pick([80, 100, 120]), b = pick([1, 2]), c = pick([10, 20]), n = pick([3, 4, 5]);
      const r = M.cournot(a, b, Array(n).fill(c));
      return { enun: `${n} firmas idénticas compiten a la Cournot. P = ${a} − ${k1(b)}Q, c = ${c}. Calcula Q*, P* y el HHI (escala 0–10.000).`,
        resp: [['Cantidad total Q*', r.Q], ['Precio P*', r.P], ['HHI', r.hhi * 10000]],
        sol: `Q* = n(a−c)/((n+1)b) = ${n}·${a - c}/${(n + 1) * b} = ${f(r.Q)}. P* = a − bQ* = ${f(r.P)}. Cada firma tiene ${f(100 / n)}% → HHI = 10.000/n = ${f(r.hhi * 10000)}.` }; } },
    { id: 'cournotasim', nombre: 'Cournot con costos distintos', gen() {
      const a = pick([90, 100, 120]), b = pick([1, 2]), c1 = pick([10, 15, 20]), c2 = pick([25, 30, 35]);
      const r = M.cournot(a, b, [c1, c2]);
      return { enun: `Duopolio de Cournot con P = ${a} − ${k1(b)}Q, c₁ = ${c1} y c₂ = ${c2}. Calcula q₁*, q₂* y P*.`,
        resp: [['q₁*', r.q[0]], ['q₂*', r.q[1]], ['Precio P*', r.P]],
        sol: `q₁* = (a − 2c₁ + c₂)/(3b) = ${f(r.q[0])}; q₂* = (a − 2c₂ + c₁)/(3b) = ${f(r.q[1])}. P* = a − b(q₁*+q₂*) = ${f(r.P)}. La firma más eficiente tiene participación ${f(r.share[0] * 100)}%.` }; } },
    { id: 'stack', nombre: 'Stackelberg', gen() {
      const a = pick([80, 100, 120]), b = pick([1, 2]), c = pick([10, 20]);
      const s = M.stackelberg(a, b, c, c);
      return { enun: `Duopolio con líder y seguidor. P = ${a} − ${k1(b)}Q, c = ${c} para ambos. El líder elige primero. Calcula q_L, q_F y el beneficio del líder.`,
        resp: [['q líder', s.qL], ['q seguidor', s.qF], ['Beneficio líder', s.piL]],
        sol: `q_L = (a−c)/(2b) = ${f(s.qL)}; el seguidor responde q_F = (a−c−b·q_L)/(2b) = ${f(s.qF)}. P = ${f(s.P)}, π_L = (P−c)q_L = ${f(s.piL)}.` }; } },
    { id: 'bertdif', nombre: 'Bertrand diferenciado', gen() {
      const al = pick([20, 30, 40]), be = pick([3, 4]), ga = pick([1, 2]), c = pick([2, 4]);
      const r = M.bertrandDif(al, be, ga, c);
      return { enun: `Dos firmas fijan precios. Demanda q_i = ${al} − ${k1(be)}p_i + ${k1(ga)}p_j, costo marginal c = ${c}. Calcula p*, q* y el beneficio por firma.`,
        resp: [['Precio p*', r.p], ['Cantidad q*', r.q], ['Beneficio por firma', r.pi]],
        sol: `Simetría en CPO: p* = (α + βc)/(2β − γ) = (${al}+${be * c})/${2 * be - ga} = ${f(r.p)}. q* = α − (β−γ)p* = ${f(r.q)}. π = (p*−c)q* = ${f(r.pi)}.` }; } },
    { id: 'berthom', nombre: 'Bertrand homogéneo (precio límite)', gen() {
      const a = pick([100, 120]), b = pick([1, 2]), c1 = pick([10, 20]), c2 = pick([30, 35, 40]);
      const r = M.bertrandHom(a, b, c1, c2);
      return { enun: `Dos firmas fijan precios con bien homogéneo. P = ${a} − ${k1(b)}Q (Q = (${a}−p)/${b}), c₁ = ${c1}, c₂ = ${c2}. Calcula el precio de equilibrio (al céntimo), la cantidad total y el beneficio de la firma 1.`,
        resp: [['Precio', r.p], ['Cantidad Q', r.q], ['Beneficio firma 1', r.pi]],
        sol: `La firma 1 cobra apenas bajo c₂ (precio límite): p ≈ ${c2} (precio de monopolio sería ${f(r.pM)}, mayor que c₂). Q = (a−p)/b = ${f(r.q)}, π₁ = (c₂−c₁)·Q = ${f(r.pi)}.` }; } },
    { id: 'lerner', nombre: 'Lerner, HHI y elasticidad', gen() {
      const hhi = pick([1250, 1800, 2500, 3300, 5000]), eps = pick([1, 1.5, 2, 2.5, 4]);
      const L = hhi / 10000 / eps;
      return { enun: `En un mercado de Cournot, el HHI es ${hhi} y la elasticidad de demanda es ε = ${eps}. Calcula el índice de Lerner promedio ponderado y el precio si c = 50.`,
        resp: [['Lerner L̄', L], ['Precio P (c = 50)', 50 / (1 - L)]],
        sol: `L̄ = HHI/ε = ${hhi / 10000}/${eps} = ${f(L)}. Con margen uniforme (P−c)/P = L̄: P = c/(1−L̄) = ${f(50 / (1 - L))}.` }; } }
  ];

  DASH.register({
    id: 'ejercicios', seccion: 'Práctica', titulo: 'Ejercicios rápidos',
    render(root) {
      let tipo = D.store.get('ej_tipo', TIPOS[0].id);
      let stats = D.store.get('ej_stats', { ok: 0, tot: 0 });
      let ej, resp;
      root.append(el('h2', { class: 't' }, 'Ejercicios'),
        el('p', { class: 'lead' }, 'Cada ejercicio genera parámetros nuevos. Resuelve a mano, ingresa tus respuestas (tolerancia ≈ 0,5 %) y revisa la solución paso a paso.'));
      const chips = el('div', { class: 'chips' }), box = el('div', { class: 'card' }), score = el('p', { class: 'lead' });
      root.append(chips, box, score);

      function nuevo() {
        const t = TIPOS.find(x => x.id === tipo);
        ej = t.gen();
        chips.replaceChildren(...TIPOS.map(x => el('button', { class: 'chip' + (x.id === tipo ? ' on' : ''), onclick: () => { tipo = x.id; D.store.set('ej_tipo', tipo); nuevo(); } }, x.nombre)));
        const inputs = ej.resp.map(([lab]) => el('input', { type: 'number', step: 'any', inputmode: 'decimal' }));
        const res = ej.resp.map(() => el('span', { class: 'res' }));
        const sol = el('div');
        resp = { inputs, res, sol };
        box.replaceChildren(
          el('h3', {}, t.nombre),
          el('p', {}, ej.enun),
          ...ej.resp.map(([lab], i) => el('div', { class: 'ex-in' }, el('label', {}, lab), inputs[i], res[i])),
          el('div', { class: 'btns' },
            el('button', { onclick: revisar }, 'Revisar'),
            el('button', { class: 'sec', onclick: () => { sol.replaceChildren(el('div', { class: 'sol', html: '<b>Solución.</b> ' + ej.sol })); } }, 'Ver solución'),
            el('button', { class: 'sec', onclick: nuevo }, 'Nuevo ejercicio')),
          sol);
        marcador();
      }
      function revisar() {
        let todas = true;
        ej.resp.forEach(([, v], i) => {
          const x = parseFloat(String(resp.inputs[i].value).replace(',', '.'));
          const ok = Number.isFinite(x) && Math.abs(x - v) <= Math.max(0.011, 0.005 * Math.abs(v));
          todas = todas && ok;
          resp.res[i].className = 'res ' + (ok ? 'ok' : 'bad');
          resp.res[i].textContent = ok ? '✓ correcto' : '✗ revisa (esperado ≈ ' + f(v) + ')';
        });
        if (!ej.contado) { ej.contado = true; stats.tot++; if (todas) stats.ok++; D.store.set('ej_stats', stats); marcador(); }
      }
      function marcador() { score.textContent = stats.tot ? `Ejercicios resueltos al primer intento: ${stats.ok} de ${stats.tot}.` : ''; }
      nuevo();
    }
  });
})();
