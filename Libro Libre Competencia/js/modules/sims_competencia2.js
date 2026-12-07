// Simuladores: relaciones verticales y bundling.
(function () {
  const D = DASH, el = D.el;

  D.register({
    id: 'sim_vertical', seccion: 'Simuladores', titulo: 'Verticales',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Doble marginalización: precio lineal, negociación y tarifa en dos partes'),
        el('p', { class: 'lead' }, 'Demanda $Q=a-p$, costo del proveedor $c$. Con precio mayorista lineal se agregan dos márgenes; con tarifa en dos partes $w=c$ se elimina la doble marginalización y el poder de negociación solo reparte.'));
      D.mate(root);
      const out = el('div');
      const S = {
        a: D.slider({ label: 'Intercepto de la demanda <i>a</i>', min: 60, max: 150, step: 10, value: 100, onChange: upd }),
        c: D.slider({ label: 'Costo del proveedor <i>c</i>', min: 0, max: 50, step: 5, value: 20, onChange: upd }),
        b: D.slider({ label: 'Poder del proveedor β', min: 0, max: 1, step: 0.05, value: 1, dec: 2, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)), el('div', { class: 'card' }, el('h3', {}, 'Resultado'), el('div', { id: 'tabla-vert' }))), out);
      function upd() {
        const a = S.a.get(), c = S.c.get(), be = S.b.get();
        const w = (be * a + (2 - be) * c) / 2, p = (a + w) / 2, q = (a - w) / 2, piU = (w - c) * q, piD = (p - w) * q;
        const pM = (a + c) / 2, qM = (a - c) / 2, piM = (a - c) ** 2 / 4, F = be * piM;
        const fila = (n, w, p, q, u, d, cs) => `<tr><td>${n}</td><td>${D.fmt(w)}</td><td>${D.fmt(p)}</td><td>${D.fmt(q)}</td><td>${D.fmt(u)}</td><td>${D.fmt(d)}</td><td>${D.fmt(cs)}</td></tr>`;
        document.getElementById('tabla-vert').innerHTML = `<table class="cmp"><thead><tr><th>Esquema</th><th>w</th><th>p</th><th>q</th><th>π<sub>U</sub></th><th>π<sub>D</sub></th><th>EC</th></tr></thead><tbody>`
          + fila('Precio lineal (negociado, β)', w, p, q, piU, piD, 0.5 * q * q)
          + fila('Dos partes (w = c, F reparte)', c, pM, qM, F, piM - F, 0.5 * qM * qM)
          + fila('Integrado', c, pM, qM, piM, 0, 0.5 * qM * qM) + '</tbody></table>';
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio con precio lineal', D.fmt(p), 'integrado: ' + D.fmt(pM)),
          D.stat('Cantidad con precio lineal', D.fmt(q), 'integrada: ' + D.fmt(qM)),
          D.stat('Beneficio de la cadena', D.fmt(piU + piD), 'integrado: ' + D.fmt(piM)),
          D.stat('Pérdida por doble marginalización', D.fmt(piM - piU - piD))),
          el('div', { class: 'note', html: '<b>Lectura:</b> con β = 1 (todo el poder en el proveedor) la doble marginalización es máxima; con β = 0 el distribuidor fija $w=c$ y desaparece. La tarifa en dos partes logra el resultado integrado sin integrar; el poder de negociación solo cambia el cargo fijo.' }));
      }
      upd();
    }
  });

  D.register({
    id: 'sim_bundling', seccion: 'Simuladores', titulo: 'Bundling',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Bundling de un monopolista según la correlación de valoraciones'),
        el('p', { class: 'lead' }, 'Valoraciones $v_A\\sim U[0,1]$ y $v_B$ con correlación positiva perfecta, nula o negativa perfecta. El bundling ayuda cuando reduce la dispersión de la valoración del paquete.'));
      D.mate(root);
      const out = el('div');
      const S = { r: D.slider({ label: 'Correlación (−1, 0, +1)', min: -1, max: 1, step: 1, value: 0, onChange: upd }) };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetro'), S.r.el), el('div', { class: 'card' }, el('h3', {}, 'Valoración del paquete'), el('div', { id: 'barras-bund' }))), out);
      function upd() {
        const r = S.r.get();
        const sep = 0.5, pb = r === 0 ? Math.sqrt(2 / 3) : 1, pib = r === 0 ? pb * (1 - pb * pb / 2) : (r > 0 ? 0.5 : 1);
        const mix = r === 0 ? 0.549 : Math.max(sep, pib);
        const desc = r === 0 ? 'triangular en [0, 2]' : r > 0 ? 'uniforme en [0, 2] (igual dispersión relativa)' : 'constante e igual a 1 (sin dispersión)';
        document.getElementById('barras-bund').innerHTML = `<p>La valoración del paquete $v_A+v_B$ es <b>${desc}</b>.</p>`;
        D.mate(document.getElementById('barras-bund'));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Venta separada', D.fmt(sep, 3)), D.stat('Bundling puro', D.fmt(pib, 3), 'precio del paquete ' + D.fmt(pb, 3)),
          D.stat('Bundling mixto', r === 0 ? '≈ ' + D.fmt(mix, 3) : D.fmt(mix, 3)),
          D.stat('Excedente del consumidor con bundling puro', r === 0 ? D.fmt((1 - pb ** 3) / 3 - pb * (1 - pb * pb) / 2 + (0.5 - 1 / 3 + (1 - pb) / 2), 3) : r > 0 ? '0,250' : '0,000')),
          el('div', { class: 'note', html: r < 0 ? '<b>Correlación negativa:</b> el paquete vale lo mismo para todos; el monopolista lo vende a ese precio y extrae todo el excedente.' : r === 0 ? '<b>Sin correlación:</b> el paquete concentra las valoraciones y sube el beneficio de 0,5 a 0,544; el mixto lo mejora un poco más.' : '<b>Correlación positiva:</b> el paquete no reduce la dispersión; el bundling no agrega nada.' }));
      }
      upd();
    }
  });
})();
