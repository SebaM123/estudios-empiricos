// Simuladores de discriminación: versioning (Mussa–Rosen con dos tipos) y tarifa en dos partes.
(function () {
  const D = DASH, el = D.el;

  D.register({
    id: 'sim_versioning', seccion: 'Simuladores', titulo: 'Versioning',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Versioning: menú de calidades para dos tipos'),
        el('p', { class: 'lead', html: 'Utilidad $U=\\theta q-p$; costo $\\tfrac12q^2$. El vendedor ofrece dos versiones. Observa cómo se <b>daña</b> la versión baja y se deja una <b>renta</b> al tipo alto (en el plano calidad–precio, la línea del tipo bajo pasa por el origen y la del alto queda desplazada hacia abajo).' }));
      const cv = el('canvas'), out = el('div');
      const S = {
        tl: D.slider({ label: 'Tipo bajo $\\theta_L$', min: 0.5, max: 2, step: 0.1, value: 1, dec: 1, onChange: upd }),
        th: D.slider({ label: 'Tipo alto $\\theta_H$', min: 1.5, max: 4, step: 0.1, value: 2, dec: 1, onChange: upd }),
        lam: D.slider({ label: 'Proporción de tipo bajo $\\lambda$', min: 0.1, max: 0.9, step: 0.05, value: 0.6, dec: 2, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Contratos en el plano (calidad, precio)'), cv)), out);
      D.mate(root);
      function upd() {
        let tl = S.tl.get(), th = S.th.get(), lam = S.lam.get();
        if (th <= tl) { th = tl + 0.1; }
        const qLraw = tl - (1 - lam) / lam * (th - tl), excl = qLraw <= 0, qL = Math.max(0, qLraw), qH = th;
        const pL = tl * qL, pH = th * qH - (th - tl) * qL, rent = (th - tl) * qL;
        const prof = excl ? (1 - lam) * th * th / 2 : lam * (pL - qL * qL / 2) + (1 - lam) * (pH - qH * qH / 2);
        const pfb = lam * tl * tl / 2 + (1 - lam) * th * th / 2;
        const xm = th * 1.15, ym = th * th * 1.1;
        const lnL = [[0, 0], [xm, tl * xm]], lnH = [[0, -rent], [xm, th * xm - rent]];
        const ptsL = excl ? [] : [{ x: qL, y: pL, color: '--c1', label: 'Versión baja' }];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: xm, ymax: ym, xlabel: 'calidad q', ylabel: 'precio p',
          lines: [{ pts: lnL, color: '--c1', label: 'Indiferencia tipo bajo (U=0)' }, { pts: lnH.map(([x, y]) => [x, Math.max(y, 0)]), color: '--c2', label: 'Indiferencia tipo alto (renta)', dash: true }],
          points: [...ptsL, { x: qH, y: excl ? th * th : pH, color: '--c2', label: 'Versión alta' }, { x: th, y: th * th, color: '--c4' }, ...(excl ? [] : [{ x: tl, y: tl * tl, color: '--c3' }])] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('$q_H$ (eficiente, sin distorsión)', D.fmt(qH, 2)),
          D.stat('$q_L$ (eficiente = ' + D.fmt(tl, 1) + ')', excl ? '0 (se excluye)' : D.fmt(qL, 3), excl ? 'el tipo bajo no se atiende' : 'dañada ' + D.fmt((1 - qL / tl) * 100, 0) + ' %'),
          D.stat('Precios $p_L$ · $p_H$', (excl ? '—' : D.fmt(pL, 3)) + ' · ' + D.fmt(excl ? th * th : pH, 3)),
          D.stat('Renta del tipo alto', D.fmt(excl ? 0 : rent, 3), 'lo que cuesta no conocer el tipo'),
          D.stat('Beneficio', D.fmt(prof, 3), 'con info. perfecta: ' + D.fmt(pfb, 3))),
          el('div', { class: 'note', html: '<b>Lectura:</b> ' + (excl ? 'con tan pocos clientes de tipo bajo, no conviene servirlos: se excluye al tipo bajo y el alto recibe la calidad eficiente.' : 'el tipo alto recibe la calidad eficiente (<i>no hay distorsión en el tope</i>) y la calidad del bajo se rebaja por debajo de $\\theta_L$ para que no sea atractiva para el alto. Prueba subir $\\lambda$: aumenta $q_L$; bájalo y se vuelve 0.' ) }));
        D.mate(out);
      }
      upd();
    }
  });

  D.register({
    id: 'sim_dospartes', seccion: 'Simuladores', titulo: 'Tarifa en dos partes',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Tarifa en dos partes con dos tipos de clientes'),
        el('p', { class: 'lead', html: 'Dos grupos de igual tamaño con demandas $q_L=a_L-p$ y $q_H=a_H-p$. El cargo fijo es el máximo que acepta el grupo bajo, $F=\\tfrac12(a_L-p)^2$. Mueve el precio por unidad y ve el beneficio: el óptimo queda <b>sobre</b> el costo marginal.' }));
      const cv = el('canvas'), cv2 = el('canvas'), out = el('div');
      const S = {
        al: D.slider({ label: 'Demanda grupo bajo $a_L$', min: 5, max: 12, step: 0.5, value: 8, dec: 1, onChange: upd }),
        ah: D.slider({ label: 'Demanda grupo alto $a_H$', min: 8, max: 16, step: 0.5, value: 10, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo marginal $c$', min: 0, max: 5, step: 0.5, value: 2, dec: 1, onChange: upd }),
        p: D.slider({ label: 'Precio por unidad $p$', min: 0, max: 12, step: 0.1, value: 2, dec: 1, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', {}, el('div', { class: 'card' }, el('h3', {}, 'Beneficio según el precio por unidad'), cv),
          el('div', { class: 'card', style: 'margin-top:16px' }, el('h3', {}, 'Quién se queda con qué: cargo fijo, renta y margen por unidad'), cv2))), out);
      D.mate(root);
      function upd() {
        let aL = S.al.get(), aH = Math.max(S.ah.get(), aL + 0.5), c = S.c.get(), pp = Math.min(S.p.get(), aL);
        const prof = x => (aL - x) * (aL - x) + (x - c) * (aL + aH - 2 * x);
        const pStar = c + (aH - aL) / 2, hOnly = (aH - c) * (aH - c) / 2;
        const pts = []; for (let i = 0; i <= 80; i++) { const x = aL * i / 80; pts.push([x, Math.max(prof(x), 0)]); }
        const ym = Math.max(...pts.map(q => q[1]), hOnly) * 1.1 || 1;
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: aL, ymax: ym, xlabel: 'precio por unidad p', ylabel: 'beneficio',
          lines: [{ pts, color: '--c1', label: 'Beneficio sirviendo a ambos' }, { pts: [[0, hOnly], [aL, hOnly]], color: '--c4', label: 'Solo grupo alto (p=c)', dash: true }],
          points: [{ x: pp, y: Math.max(prof(pp), 0), color: '--c2', label: 'tu precio' }, { x: Math.min(pStar, aL), y: Math.max(prof(Math.min(pStar, aL)), 0), color: '--c3', label: 'óptimo' }] }));
        const F = (aL - pp) * (aL - pp) / 2;
        {
          const qL = aL - pp, qH = aH - pp, areas = [
            { pts: [[0, aL], [qL, pp], [0, pp]], color: '--c1', label: 'Cargo fijo F (excedente del grupo bajo)', tag: 'F' },
            { pts: [[0, aH], [qH, pp], [qL, pp], [0, aL]], color: '--c4', alpha: 0.45, label: 'Renta que conserva el grupo alto', tag: 'Renta' }];
          if (pp > c) areas.push({ pts: [[0, pp], [qH, pp], [qH, c], [0, c]], color: '--c2', alpha: 0.3, label: 'Margen por unidad (grupo alto)', tag: '(p−c)q' });
          D.bindPlotOnce(cv2, () => D.plot(cv2, { xmax: aH * 1.02, ymax: aH * 1.05, xlabel: 'cantidad por cliente', ylabel: 'precio', areas,
            lines: [{ pts: [[0, aL], [aL, 0]], color: '--c1', label: 'Demanda grupo bajo' }, { pts: [[0, aH], [aH, 0]], color: '--c5', label: 'Demanda grupo alto' }, { pts: [[0, c], [aH * 1.02, c]], color: '--c2', dash: true, label: 'Costo marginal' }, { pts: [[0, pp], [aH * 1.02, pp]], color: '--c3', dash: true, label: 'Precio por unidad p' }] }));
        }
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Cargo fijo $F$', D.fmt(F, 2)), D.stat('Beneficio con tu $p$', D.fmt(prof(pp), 2)),
          D.stat('$p^*=c+(a_H-a_L)/2$', D.fmt(pStar, 2), pStar > c ? 'sobre el costo marginal' : ''),
          D.stat('Beneficio óptimo', D.fmt(prof(Math.min(pStar, aL)), 2)),
          D.stat('Solo grupo alto', D.fmt(hOnly, 2), hOnly > prof(Math.min(pStar, aL)) ? 'conviene excluir al bajo' : 'conviene servir a ambos')),
          el('div', { class: 'note', html: '<b>Lectura:</b> con $p=c$ el vendedor extrae todo el excedente del grupo bajo y deja renta al alto. Subir $p$ le saca renta al grupo alto (que consume más) a costa de un menor $F$. El óptimo está donde ambos efectos se igualan. Si la diferencia entre grupos es muy grande, deja de convenir servir al grupo bajo.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();
