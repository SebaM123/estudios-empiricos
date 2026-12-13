// Simuladores adicionales: competencia perfecta (impuesto y precio máximo), monopolio, Hotelling.
(function () {
  const D = DASH, el = D.el;

  // ---------- Competencia perfecta ----------
  D.register({
    id: 'sim_cp', seccion: 'Simuladores', titulo: 'Competencia perfecta',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Oferta, demanda, impuesto y precio máximo'),
        el('p', { class: 'lead' }, 'Demanda $Q^D=a-bp$ y oferta $Q^S=c+dp$. Agrega un impuesto específico a los productores o un precio máximo y mira quién paga y cuánto se pierde.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        a: D.slider({ label: 'Demanda: <i>a</i>', min: 100, max: 400, step: 10, value: 300, onChange: upd }),
        b: D.slider({ label: 'Demanda: <i>b</i>', min: 1, max: 4, step: 0.5, value: 2, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Oferta: <i>c</i> (intercepto)', min: 0, max: 60, step: 5, value: 20, onChange: upd }),
        d: D.slider({ label: 'Oferta: <i>d</i> (pendiente)', min: 1, max: 4, step: 0.5, value: 2, dec: 1, onChange: upd }),
        t: D.slider({ label: 'Impuesto específico <i>t</i>', min: 0, max: 40, step: 1, value: 0, onChange: upd }),
        pm: D.slider({ label: 'Precio máximo (0 = sin control)', min: 0, max: 150, step: 1, value: 0, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Mercado'), cv)), out);
      function upd() {
        const a = S.a.get(), b = S.b.get(), c = S.c.get(), d = S.d.get(), t = S.t.get(), cap = S.pm.get();
        const p0 = (a - c) / (b + d), Q0 = a - b * p0;
        const cost = Q => Math.pow(Math.max(Q - c, 0), 2) / (2 * d);           // área bajo la oferta inversa
        const cs = (Q, pc) => (a / b) * Q - Q * Q / (2 * b) - pc * Q;
        let pc = (a - c + d * t) / (b + d), Q = a - b * pc, pp = pc - t, nota = '';
        if (cap > 0 && cap < pc) {
          pc = cap; pp = cap - t; const qs = Math.max(c + d * pp, 0), qd = a - b * cap; Q = Math.min(qs, qd);
          nota = `Escasez: demandan ${D.fmt(qd, 1)} y se ofrecen ${D.fmt(qs, 1)}.`;
        }
        const CS = cs(Q, pc), PS = pp * Q - cost(Q), T = (cap > 0 && cap < (a - c + d * t) / (b + d)) ? t * Q : t * Q;
        const W0 = cs(Q0, p0) + p0 * Q0 - cost(Q0), W = CS + PS + T;
        const lines = [
          { pts: [[0, a / b], [a, 0]], color: '--c1', label: 'Demanda' },
          { pts: [[0, 0], [c, 0], [a, (a - c) / d]], color: '--c2', label: 'Oferta' }];
        if (t > 0) lines.push({ pts: [[c, t], [a, (a - c) / d + t]], color: '--c5', dash: true, label: 'Oferta con impuesto' });
        if (cap > 0) lines.push({ pts: [[0, cap], [a, cap]], color: '--c4', dash: true, label: 'Precio máximo' });
        const PD = q => (a - q) / b, PSf = q => Math.max((q - c) / d, 0), seg = (f, q1, q2, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const q = q1 + (q2 - q1) * i / n; return [q, f(q)]; });
        const areas = [];
        if (Q > 0) {
          areas.push({ pts: [...seg(PD, 0, Q), [Q, pc], [0, pc]], color: '--c1', label: 'Excedente del consumidor', tag: 'EC' });
          areas.push({ pts: [[0, pp], [Q, pp], ...seg(PSf, Q, 0)], color: '--c2', label: 'Excedente del productor', tag: 'EP' });
          if (t > 0 && pc > pp) areas.push({ pts: [[0, pc], [Q, pc], [Q, pp], [0, pp]], color: '--c5', label: 'Recaudación', tag: 'Rec.' });
        }
        if (Q < Q0 - 1e-9) areas.push({ pts: [...seg(PD, Q, Q0), ...seg(PSf, Q0, Q)], color: '--c4', alpha: 0.5, label: 'Pérdida de eficiencia', tag: 'PE' });
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: a, ymax: a / b, xlabel: 'cantidad', ylabel: 'precio', lines, areas,
          points: [{ x: Q0, y: p0, color: '--c6', label: 'Sin intervención' }, { x: Q, y: pc, color: '--c4', label: 'Con intervención' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio sin intervención', D.fmt(p0)), D.stat('Cantidad sin intervención', D.fmt(Q0)),
          D.stat('Precio al consumidor', D.fmt(pc), t > 0 ? '+' + D.fmt(pc - p0) + ' vs. sin impuesto' : ''),
          D.stat('Precio que recibe el productor', D.fmt(pp)),
          D.stat('Cantidad transada', D.fmt(Q)),
          D.stat('Recaudación', D.fmt(T)),
          D.stat('Excedente del consumidor', D.fmt(CS)), D.stat('Excedente del productor', D.fmt(PS)),
          D.stat('Pérdida de eficiencia', D.fmt(Math.max(W0 - W, 0)))),
          el('div', { class: 'note', html: nota || (t > 0 ? `<b>Incidencia:</b> el consumidor paga ${D.fmt((pc - p0) / t * 100, 0)} % del impuesto; teóricamente $d/(b+d)=${D.fmt(d / (b + d) * 100, 0)}\\%$. Quien tiene la curva menos elástica paga más.` : '<b>Lectura:</b> sin intervención el equilibrio maximiza el excedente total. Prueba un impuesto o un precio máximo bajo el equilibrio.') }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- Monopolio ----------
  D.register({
    id: 'sim_mono', seccion: 'Simuladores', titulo: 'Monopolio',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Monopolio, ingreso marginal y regulación'),
        el('p', { class: 'lead' }, 'Demanda $P=a-bQ$ y costo marginal $c$. El monopolista produce donde $IMg=CMg$. Agrega un precio máximo regulatorio y mira la pérdida de eficiencia.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        a: D.slider({ label: 'Intercepto <i>a</i>', min: 50, max: 200, step: 5, value: 100, onChange: upd }),
        b: D.slider({ label: 'Pendiente <i>b</i>', min: 0.5, max: 4, step: 0.5, value: 1, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo marginal <i>c</i>', min: 0, max: 60, step: 1, value: 20, onChange: upd }),
        pm: D.slider({ label: 'Precio máximo (0 = sin regulación)', min: 0, max: 100, step: 1, value: 0, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Demanda, ingreso marginal y costo marginal'), cv)), out);
      function upd() {
        const a = S.a.get(), b = S.b.get(), c = S.c.get(), cap = S.pm.get();
        const QM = Math.max((a - c) / (2 * b), 0), PM = a - b * QM, Qc = Math.max((a - c) / b, 0), Wc = 0.5 * b * Qc * Qc;
        let Q = QM, P = PM, nota = '';
        if (cap > 0 && cap < PM) { if (cap >= c) { Q = (a - cap) / b; P = cap; nota = 'Con el precio máximo el monopolista produce todo lo que se demanda a ese precio.'; } else { Q = 0; P = cap; nota = 'El precio máximo está bajo el costo: no produce.'; } }
        const pi = (P - c) * Q, CS = 0.5 * b * Q * Q, W = CS + pi, eps = Q > 0 ? P / (b * Q) : Infinity;
        const lines = [{ pts: [[0, a], [a / b, 0]], color: '--c1', label: 'Demanda' }, { pts: [[0, a], [a / (2 * b), 0]], color: '--c5', label: 'Ingreso marginal' }, { pts: [[0, c], [a / b, c]], color: '--c2', label: 'Costo marginal' }];
        if (cap > 0) lines.push({ pts: [[0, cap], [a / b, cap]], color: '--c4', dash: true, label: 'Precio máximo' });
        const areas = [];
        if (Q > 0) {
          areas.push({ pts: [[0, a], [Q, a - b * Q], [Q, P], [0, P]], color: '--c1', label: 'Excedente del consumidor', tag: 'EC' });
          if (P > c) areas.push({ pts: [[0, P], [Q, P], [Q, c], [0, c]], color: '--c2', label: 'Beneficio (excedente del productor)', tag: 'Beneficio' });
          if (Q < Qc - 1e-9) areas.push({ pts: [[Q, a - b * Q], [Qc, c], [Q, c]], color: '--c4', alpha: 0.5, label: 'Pérdida de eficiencia', tag: 'PE' });
        }
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: a / b, ymax: a, xlabel: 'cantidad', ylabel: 'precio', lines, areas,
          points: [{ x: QM, y: PM, color: '--c3', label: 'Monopolio' }, { x: Qc, y: c, color: '--c6', label: 'Competencia' }, ...(cap > 0 && Q > 0 ? [{ x: Q, y: P, color: '--c4', label: 'Regulado' }] : [])] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Cantidad', D.fmt(Q), 'competitiva: ' + D.fmt(Qc)), D.stat('Precio', D.fmt(P)),
          D.stat('Beneficio', D.fmt(pi)), D.stat('Excedente del consumidor', D.fmt(CS)),
          D.stat('Lerner (P−c)/P', D.fmt(P > 0 ? (P - c) / P : 0, 3), Number.isFinite(eps) ? '1/ε = ' + D.fmt(1 / eps, 3) : ''),
          D.stat('Elasticidad ε', Number.isFinite(eps) ? D.fmt(eps, 2) : '—'),
          D.stat('Pérdida de eficiencia', D.fmt(Math.max(Wc - W, 0)))),
          el('div', { class: 'note', html: nota || '<b>Lectura:</b> el monopolista iguala el ingreso marginal al costo marginal y fija el precio sobre la demanda. Con elasticidad baja, el margen sube: $L=1/\\varepsilon$.' }));
        D.mate(out);
      }
      upd();
    }
  });

  // ---------- Hotelling ----------
  D.register({
    id: 'sim_hot', seccion: 'Simuladores', titulo: 'Hotelling',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Hotelling: la ciudad lineal'),
        el('p', { class: 'lead' }, 'Consumidores uniformes en $[0,1]$, firmas en $a$ y $1-b$, costo de transporte $t\\,d^2$. Cambia el precio de la firma 1 y mira cómo se mueve el consumidor indiferente y su beneficio.'));
      D.mate(root);
      const cv1 = el('canvas'), cv2 = el('canvas'), out = el('div');
      const S = {
        t: D.slider({ label: 'Costo de transporte <i>t</i>', min: 1, max: 10, step: 0.5, value: 4, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo marginal <i>c</i>', min: 0, max: 8, step: 0.5, value: 2, dec: 1, onChange: upd }),
        a: D.slider({ label: 'Ubicación firma 1: <i>a</i>', min: 0, max: 0.3, step: 0.05, value: 0, dec: 2, onChange: upd }),
        b: D.slider({ label: 'Firma 2 en 1 − <i>b</i>: <i>b</i>', min: 0, max: 0.3, step: 0.05, value: 0, dec: 2, onChange: upd }),
        dp: D.slider({ label: 'Desvío del precio de la firma 1 respecto del equilibrio', min: -4, max: 6, step: 0.25, value: 0, dec: 2, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', {}, el('div', { class: 'card' }, el('h3', {}, 'Costo total para el consumidor en cada punto'), cv1),
          el('div', { class: 'card', style: 'margin-top:16px' }, el('h3', {}, 'Beneficio de la firma 1 según su precio'), cv2))), out);
      function upd() {
        const t = S.t.get(), c = S.c.get(), a = S.a.get(), b = S.b.get(), L = 1 - a - b, d = a - b;
        const p1s = c + t * L * (1 + d / 3), p2s = c + t * L * (1 - d / 3);
        const p1 = p1s + S.dp.get(), p2 = p2s;
        const xh = q => Math.min(Math.max((1 + a - b) / 2 + (p2 - q) / (2 * t * L), 0), 1);
        const pi = q => (q - c) * xh(q), x = xh(p1), x1 = (1 + d / 3) / 2;
        const f1 = [], f2 = [], g = [];
        for (let i = 0; i <= 100; i++) { const u = i / 100; f1.push([u, p1 + t * (u - a) ** 2]); f2.push([u, p2 + t * (u - (1 - b)) ** 2]); }
        const pmax = p1s + 8; let pimax = 0;
        for (let i = 0; i <= 100; i++) { const q = c + (pmax - c) * i / 100; g.push([q, pi(q)]); pimax = Math.max(pimax, pi(q)); }
        const ymax = Math.max(...f1.map(v => v[1]), ...f2.map(v => v[1])) * 1.05;
        const N1 = Math.max(2, Math.round(x * 60)), N2 = Math.max(2, Math.round((1 - x) * 60)), u1 = i => x * i / N1, u2 = i => x + (1 - x) * i / N2;
        const A1 = [], A2 = [];
        for (let i = 0; i <= N1; i++) A1.push([u1(i), p1 + t * (u1(i) - a) ** 2]); A1.push([x, p1], [0, p1]);
        A2.push([x, p2]); for (let i = 0; i <= N2; i++) A2.push([u2(i), p2 + t * (u2(i) - (1 - b)) ** 2]); A2.push([1, p2]);
        const transp = t * (((x - a) ** 3 + a ** 3) / 3 + (b ** 3 + (1 - b - x) ** 3) / 3);
        D.bindPlotOnce(cv1, () => D.plot(cv1, { xmax: 1, ymax, xlabel: 'ubicación del consumidor', ylabel: 'precio + transporte',
          areas: [{ pts: A1, color: '--c1', label: 'Transporte de clientes de 1', tag: 'Transp. 1' }, { pts: A2, color: '--c2', label: 'Transporte de clientes de 2', tag: 'Transp. 2' }],
          lines: [{ pts: f1, color: '--c1', label: 'Comprar a la firma 1' }, { pts: f2, color: '--c2', label: 'Comprar a la firma 2' }],
          points: [{ x, y: p1 + t * (x - a) ** 2, color: '--c4', label: 'Indiferente' }] }));
        D.bindPlotOnce(cv2, () => D.plot(cv2, { xmax: pmax, ymax: pimax * 1.15 || 1, xlabel: 'precio de la firma 1', ylabel: 'beneficio',
          lines: [{ pts: g, color: '--c1', label: 'π₁(p₁) con p₂ en equilibrio' }],
          points: [{ x: p1s, y: pi(p1s), color: '--c3', label: 'Óptimo' }, { x: Math.max(p1, c), y: pi(Math.max(p1, c)), color: '--c4', label: 'Elegido' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio de equilibrio firma 1', D.fmt(p1s)), D.stat('Precio de equilibrio firma 2', D.fmt(p2s)),
          D.stat('Indiferente x̂ (con el precio elegido)', D.fmt(x, 3)), D.stat('Demanda firma 1 en equilibrio', D.fmt(x1, 3)),
          D.stat('Beneficio firma 1 en equilibrio', D.fmt(pi(p1s))), D.stat('Costo total de transporte (área sombreada)', D.fmt(transp), 'lo paga el consumidor'), D.stat('Beneficio con el precio elegido', D.fmt(pi(Math.max(p1, c))), pi(Math.max(p1, c)) <= pi(p1s) + 1e-9 ? 'no supera al equilibrio' : '')),
          el('div', { class: 'note', html: '<b>Lectura:</b> subir el precio hace perder consumidores del lado de la firma 1 (el indiferente se corre a la izquierda); bajarlo gana demanda pero resta margen. El óptimo equilibra ambos efectos: $p_1^*=c+tL(1+d/3)$. Con $t\\to0$ el margen desaparece (Bertrand). <b>Áreas:</b> lo sombreado entre cada curva y su precio es el costo de transporte de los clientes de cada firma; cuanto más lejos están las firmas de los clientes, mayor el área.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();

// ---------- Concentración y Lerner ----------
DASH.register({
  id: 'sim_hhi', seccion: 'Simuladores', titulo: 'Concentración y Lerner',
  render(root) {
    const D = DASH, el = D.el;
    root.append(el('h2', { class: 't' }, 'Concentración, índice de Lerner y fusiones'),
      el('p', { class: 'lead' }, 'Ajusta el tamaño relativo de cuatro firmas y la elasticidad de la demanda. En Cournot, $\\bar L=HHI/\\varepsilon$. Mira qué pasa si se fusionan las dos primeras.'));
    D.mate(root);
    const out = el('div'), bars = el('div', { class: 'card', style: 'margin-top:16px' });
    const S = {
      w1: D.slider({ label: 'Tamaño firma 1', min: 1, max: 100, step: 1, value: 40, onChange: upd }),
      w2: D.slider({ label: 'Tamaño firma 2', min: 1, max: 100, step: 1, value: 30, onChange: upd }),
      w3: D.slider({ label: 'Tamaño firma 3', min: 1, max: 100, step: 1, value: 20, onChange: upd }),
      w4: D.slider({ label: 'Tamaño firma 4', min: 1, max: 100, step: 1, value: 10, onChange: upd }),
      e: D.slider({ label: 'Elasticidad de la demanda ε', min: 0.5, max: 5, step: 0.1, value: 2, dec: 1, onChange: upd })
    };
    root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)), el('div', {}, bars)), out);
    function upd() {
      const w = [S.w1.get(), S.w2.get(), S.w3.get(), S.w4.get()], tot = w.reduce((a, b) => a + b, 0), s = w.map(x => x / tot), eps = S.e.get();
      const hhi = s.reduce((a, x) => a + x * x, 0) * 10000, dH = 2 * s[0] * s[1] * 10000, hhi2 = hhi + dH;
      const Lw = hhi / 10000 / eps, Lw2 = hhi2 / 10000 / eps, cr2 = (s[0] + s[1]) * 100;
      bars.replaceChildren(el('h3', {}, 'Participaciones'), ...s.map((x, i) => el('div', { style: 'margin:6px 0' },
        el('div', { style: 'display:flex;justify-content:space-between;font-size:13px' }, el('span', {}, 'Firma ' + (i + 1)), el('span', {}, D.fmt(x * 100, 1) + ' % · Lerner ' + D.fmt(Math.min(x / eps, 1), 3))),
        el('div', { style: 'background:var(--grid);border-radius:6px;height:12px' }, el('div', { style: `width:${x * 100}%;height:12px;border-radius:6px;background:var(--c${i + 1})` })))));
      out.replaceChildren(el('div', { class: 'stats' },
        D.stat('HHI', D.fmt(hhi, 0)), D.stat('CR2', D.fmt(cr2, 1) + ' %'), D.stat('Nº equivalente de firmas', D.fmt(10000 / hhi, 2)),
        D.stat('Lerner ponderado', D.fmt(Lw, 3), '= HHI/ε'),
        D.stat('ΔHHI si se fusionan 1 y 2', D.fmt(dH, 0)), D.stat('HHI después', D.fmt(hhi2, 0)), D.stat('Lerner después', D.fmt(Lw2, 3))),
        el('div', { class: 'note', html: '<b>Lectura:</b> con la misma elasticidad, mayor concentración implica más poder de mercado. Una fusión entre firmas grandes (dos mayores participaciones) sube más el HHI. El supuesto: Cournot y participaciones constantes tras la fusión.' }));
    }
    upd();
  }
});
