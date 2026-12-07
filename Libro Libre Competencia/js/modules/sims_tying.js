// Simuladores: restricción de participación del tying / must-have, y loss leading.
(function () {
  const D = DASH, el = D.el;

  D.register({
    id: 'sim_tying', seccion: 'Simuladores', titulo: 'Tying',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Tying con un bien esencial: la restricción de participación'),
        el('p', { class: 'lead' }, 'Con $u=a-p_A$ y $w=b-p_B$, el comprador acepta el paquete si $u^2+w^2\\ge K^2$, donde $K=b-c_B$. El incumbente maximiza $(\\alpha-u)u+(K-w)w$ sobre esa región. Mueve $\\alpha=a-c_A$ y $K$.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        al: D.slider({ label: 'Margen potencial de A: α = a − c_A', min: 20, max: 100, step: 5, value: 80, onChange: upd }),
        K: D.slider({ label: 'Margen potencial de B: K = b − c_B', min: 20, max: 80, step: 5, value: 50, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Espacio de excedentes (u, w)'), cv)), out);
      function upd() {
        const al = S.al.get(), K = S.K.get(), slack = al * al >= 3 * K * K, rt = Math.sqrt(al * al + K * K);
        const u = slack ? al / 2 : K * al / rt, w = slack ? K / 2 : K * K / rt;
        const PiT = (al - u) * u + (K - w) * w, PiNo = al * al / 4, CST = (u * u + w * w) / 2, CSno = al * al / 8 + K * K / 2;
        const circ = []; for (let i = 0; i <= 100; i++) { const t = (Math.PI / 2) * i / 100; circ.push([K * Math.cos(t), K * Math.sin(t)]); }
        const m = Math.max(al, K) * 1.05;
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: m, ymax: m, xlabel: 'u = a − p_A (excedente en A)', ylabel: 'w = b − p_B (excedente en B)',
          lines: [{ pts: circ, color: '--c2', label: 'u² + w² = K² (restricción)' }],
          points: [{ x: al / 2, y: K / 2, color: '--c6', label: 'Monopolio en A y B' }, { x: al / 2, y: K, color: '--c1', label: 'Sin tying' }, { x: u, y: w, color: '--c4', label: 'Con tying' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Régimen', slack ? 'Restricción holgada' : 'Restricción activa', slack ? 'monopoliza A y B' : 'precios tipo Ramsey'),
          D.stat('p_A − c_A (margen en A)', D.fmt(al - u)), D.stat('p_B − c_B (sobreprecio en B)', D.fmt(K - w)),
          D.stat('Beneficio con tying', D.fmt(PiT)), D.stat('Beneficio sin tying', D.fmt(PiNo)),
          D.stat('Excedente del comprador', D.fmt(CST), 'sin tying: ' + D.fmt(CSno)),
          D.stat('Beneficio con 2PT en A', D.fmt(al * al / 2), 'el tying ya no suma')),
          el('div', { class: 'note', html: slack ? '<b>Holgada:</b> como $\\alpha^2\\ge3K^2$, el excedente de $A$ alcanza para que $I$ cobre el precio de monopolio también en $B$.' : '<b>Activa:</b> $I$ reduce el margen en $A$ para poder cobrar sobre el costo en $B$; el comprador queda indiferente respecto de ir al borde. Con una tarifa en dos partes en $A$ ($\\alpha^2/2$) el tying no agrega nada.' }));
        D.mate(out);
      }
      upd();
    }
  });

  D.register({
    id: 'sim_loss', seccion: 'Simuladores', titulo: 'Loss leading',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Loss leading (Chen y Rey)'),
        el('p', { class: 'lead' }, 'Compara el beneficio del gran retailer solo, con el fringe sin loss leading, y vendiendo $B$ bajo costo. Mitad de los consumidores tiene costo de traslado alto $s$ y la otra mitad cero.'));
      D.mate(root);
      const out = el('div');
      const S = {
        uA: D.slider({ label: 'Valoración de A', min: 6, max: 14, step: 1, value: 10, onChange: upd }),
        uB: D.slider({ label: 'Valoración de B', min: 4, max: 10, step: 1, value: 6, onChange: upd }),
        s: D.slider({ label: 'Costo de traslado alto s', min: 1, max: 8, step: 1, value: 4, onChange: upd }),
        cL: D.slider({ label: 'Costo de B del retailer grande', min: 1, max: 6, step: 0.5, value: 4, dec: 1, onChange: upd }),
        cf: D.slider({ label: 'Costo de B del fringe', min: 0, max: 5, step: 0.5, value: 2, dec: 1, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)), el('div', {})), out);
      function upd() {
        const uA = S.uA.get(), uB = S.uB.get(), s = S.s.get(), cL = S.cL.get(), cf = S.cf.get();
        const pm = uA + uB - s, alone = Math.max(pm - cL, 0.5 * (uA + uB - cL));
        const ns = pm - cL, pAs = Math.min(uA, pm - cf), ll = pAs + 0.5 * (cf - cL);
        const ok = s >= uB - cf, csLowNs = (uA - (pm - cL)) + (uB - cf), csLowLl = (uA - pAs) + (uB - cf);
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Retailer solo', D.fmt(alone)), D.stat('Con fringe, sin loss leading', D.fmt(ns)),
          D.stat('Con loss leading', D.fmt(ll), ll > ns + 1e-9 ? '+' + D.fmt(ll - ns) : 'sin ganancia'),
          D.stat('Precio de A (con LL)', D.fmt(pAs)), D.stat('Precio de B (con LL)', D.fmt(cf), cf < cL ? 'bajo el costo' : 'sobre el costo'),
          D.stat('Excedente bajo-costo, sin LL', D.fmt(csLowNs)), D.stat('Excedente bajo-costo, con LL', D.fmt(csLowLl))),
          el('div', { class: 'note', html: !ok ? '<b>Atención:</b> con estos parámetros los consumidores de costo alto sí comprarían $B$ en el fringe ($u_B-c_f-s>0$): el esquema no es válido.' : (cf < cL ? '<b>Lectura:</b> vender $B$ bajo el costo y subir $A$ extrae más de los consumidores de bajo costo de traslado, que compran $B$ en el fringe. El beneficio sube gracias al fringe, sin recoupment: es explotación, no depredación.' : '<b>Sin pérdida en B</b> no hay loss leading: el fringe no es más barato que el retailer grande.') }));
        D.mate(out);
      }
      upd();
    }
  });
})();
