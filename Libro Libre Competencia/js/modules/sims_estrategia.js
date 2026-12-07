// Simuladores: monopsonio, firma dominante con franja competitiva y precio límite.
(function () {
  const D = DASH, el = D.el, f = (x, d = 2) => D.fmt(x, d);

  D.register({
    id: 'sim_monopsonio', seccion: 'Simuladores', titulo: 'Monopsonio',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Monopsonio en el mercado laboral y salario mínimo'),
        el('p', { class: 'lead' }, 'Una firma que es el único empleador contrata donde el valor del producto marginal iguala al gasto marginal, que es mayor que el salario. Prueba un salario mínimo: entre el salario monopsónico y el competitivo, el empleo sube.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        A: D.slider({ label: 'Productividad (intercepto de VPM)', min: 60, max: 140, step: 5, value: 100, onChange: upd }),
        c: D.slider({ label: 'Pendiente de VPM (c)', min: 0.5, max: 3, step: 0.1, value: 1, dec: 1, onChange: upd }),
        al: D.slider({ label: 'Salario de reserva (α)', min: 0, max: 40, step: 5, value: 20, onChange: upd }),
        be: D.slider({ label: 'Pendiente de la oferta (β)', min: 0.2, max: 3, step: 0.1, value: 1, dec: 1, onChange: upd }),
        w: D.slider({ label: 'Salario mínimo (0 = sin mínimo)', min: 0, max: 100, step: 1, value: 0, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Empleo (eje x) y salario (eje y)'), cv)), out);
      function upd() {
        const A = S.A.get(), c = S.c.get(), al = S.al.get(), be = S.be.get(), wm = S.w.get();
        const Lm = (A - al) / (c + 2 * be), wmo = al + be * Lm, Lc = (A - al) / (c + be), wc = al + be * Lc;
        const dwl = 0.5 * be * Lm * (Lc - Lm), mk = (A - c * Lm - wmo) / wmo;
        let Lf = Lm, wf = wmo;
        if (wm > 0) { if (wm <= wmo) { Lf = Lm; wf = wmo; } else if (wm <= wc) { Lf = (wm - al) / be; wf = wm; } else { Lf = Math.max((A - wm) / c, 0); wf = wm; } }
        const xm = Math.max(Lc * 1.4, 10), ym = A * 1.05;
        const vpm = [[0, A], [xm, Math.max(A - c * xm, 0)]], of = [[0, al], [xm, al + be * xm]], me = [[0, al], [xm, al + 2 * be * xm]];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: xm, ymax: ym, xlabel: 'empleo L', ylabel: 'salario',
          lines: [{ pts: vpm, color: '--c1', label: 'VPM (demanda)' }, { pts: of, color: '--c2', label: 'Oferta' }, { pts: me, color: '--c4', dash: true, label: 'Gasto marginal' }].concat(wm > 0 ? [{ pts: [[0, wm], [xm, wm]], color: '--c6', dash: true, label: 'Mínimo' }] : []),
          points: [{ x: Lm, y: wmo, color: '--c4', label: 'Monopsonio' }, { x: Lc, y: wc, color: '--c3', label: 'Competencia' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Monopsonio', 'L=' + f(Lm, 1) + ' · w=' + f(wmo, 1)), D.stat('Competencia', 'L=' + f(Lc, 1) + ' · w=' + f(wc, 1)),
          D.stat('Mark-down (VPM−w)/w', f(mk, 3), '= 1/ε oferta'), D.stat('Pérdida de eficiencia', f(dwl, 1)),
          wm > 0 ? D.stat('Con mínimo', 'L=' + f(Lf, 1) + ' · w=' + f(wf, 1), Lf > Lm + 1e-9 ? 'sube el empleo' : (Lf < Lm - 1e-9 ? 'baja el empleo' : 'sin efecto')) : D.stat('Con mínimo', '—')),
          el('div', { class: 'note', html: '<b>Lectura:</b> un mínimo entre $w_m$ y $w_c$ aplana el gasto marginal y la firma contrata más (hasta $L_c$); sobre $w_c$ el empleo vuelve a caer porque la demanda domina.' }));
        D.mate(out);
      }
      upd();
    }
  });

  D.register({
    id: 'sim_dominante', seccion: 'Simuladores', titulo: 'Firma dominante',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Firma dominante con franja competitiva'),
        el('p', { class: 'lead' }, 'Demanda $D(p)=a-bp$; la franja ofrece $S(p)=s\\,(p-t)$ y la dominante maximiza sobre la demanda residual. Con $t>0$ la dominante encarece los costos de la franja (elevar costos a rivales); $d$ es el alza de su propio costo.'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        a: D.slider({ label: 'Intercepto a', min: 60, max: 200, step: 10, value: 100, onChange: upd }),
        b: D.slider({ label: 'Pendiente b', min: 0.5, max: 4, step: 0.1, value: 1, dec: 1, onChange: upd }),
        s: D.slider({ label: 'Respuesta de la franja s', min: 0, max: 6, step: 0.1, value: 1, dec: 1, onChange: upd }),
        c: D.slider({ label: 'Costo de la dominante c', min: 0, max: 40, step: 1, value: 10, onChange: upd }),
        t: D.slider({ label: 'Costo impuesto a la franja t', min: 0, max: 20, step: 1, value: 0, onChange: upd }),
        d: D.slider({ label: 'Alza del costo propio d', min: 0, max: 20, step: 1, value: 0, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Cantidad (eje x) y precio (eje y)'), cv)), out);
      const solve = (a, b, s, c, t, d) => {
        const k = b + s, cd = c + d, p = (a + s * t + k * cd) / (2 * k);
        const qd = Math.max(a + s * t - k * p, 0), qf = Math.max(s * (p - t), 0), Q = a - b * p;
        return { p, qd, qf, Q, sh: Q > 0 ? qd / Q : 0, pi: (p - cd) * qd, cd };
      };
      function upd() {
        const a = S.a.get(), b = S.b.get(), s = S.s.get(), c = S.c.get(), t = S.t.get(), d = S.d.get();
        const r = solve(a, b, s, c, t, d), r0 = solve(a, b, s, c, 0, 0), pm = (a + b * c) / (2 * b), pc = Math.max(c, a / (b + s || 1));
        const epsD = b * r.p / r.Q, epsS = s * (r.p - t) > 0 ? s * r.p / Math.max(r.qf, 1e-9) : 0;
        const lern = (r.p - r.cd) / r.p, lernF = r.sh / (epsD + epsS * (1 - r.sh));
        const xm = a * 1.05, ym = a / b * 1.05;
        const dem = [[0, a / b], [a, 0]], fr = [[0, t], [Math.max(s, 0.001) * (a / b - t), a / b]];
        const res = [[0, (a + s * t) / (b + s)], [a + s * t, 0]];
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: xm, ymax: ym, xlabel: 'cantidad', ylabel: 'precio',
          lines: [{ pts: dem, color: '--c1', label: 'Demanda' }, { pts: fr, color: '--c2', label: 'Oferta de la franja' }, { pts: res, color: '--c4', label: 'Demanda residual' }, { pts: [[0, r.cd], [xm, r.cd]], color: '--c6', dash: true, label: 'Costo dominante' }],
          points: [{ x: r.qd, y: r.p, color: '--c4', label: 'Dominante' }] }));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Precio', f(r.p), 'monopolio: ' + f(pm)), D.stat('Dominante', f(r.qd, 1), 'cuota ' + f(r.sh * 100, 1) + ' %'),
          D.stat('Franja', f(r.qf, 1)), D.stat('Lerner', f(lern, 3), 'fórmula: ' + f(lernF, 3)),
          D.stat('Beneficio dominante', f(r.pi, 1), 'sin t ni d: ' + f(r0.pi, 1))),
          el('div', { class: 'note', html: '<b>Lectura:</b> el Lerner coincide con $s_d/[\\varepsilon_D+\\varepsilon_S(1-s_d)]$ (Landes y Posner, 1981): depende de la cuota, de la elasticidad de la demanda y de la oferta de la franja. ' + (t > 0 || d > 0 ? (r.pi > r0.pi ? 'Con estos $t$ y $d$ la estrategia de elevar costos es <b>rentable</b> ($st>(b+s)d$).' : 'Con estos $t$ y $d$ elevar costos <b>no</b> es rentable.') : '') }));
        D.mate(out);
      }
      upd();
    }
  });

  D.register({
    id: 'sim_limite', seccion: 'Simuladores', titulo: 'Precio límite',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Precio límite: ¿disuadir o acomodar la entrada?'),
        el('p', { class: 'lead' }, 'Demanda $P=a-Q$, costo marginal $c$ para ambos y costo fijo de entrada $F$. El entrante ingresa si, dada la producción $q_I$ del incumbente, su beneficio es positivo. El incumbente compara disuadir (producir $q_L$) con acomodar.'));
      D.mate(root);
      const out = el('div');
      const S = {
        a: D.slider({ label: 'Intercepto a', min: 60, max: 200, step: 10, value: 100, onChange: upd }),
        c: D.slider({ label: 'Costo marginal c', min: 0, max: 50, step: 5, value: 20, onChange: upd }),
        F: D.slider({ label: 'Costo fijo de entrada F', min: 0, max: 1600, step: 25, value: 100, onChange: upd })
      };
      root.append(el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)), out);
      function upd() {
        const a = S.a.get(), c = S.c.get(), F = S.F.get(), m = a - c, qM = m / 2, qL = m - 2 * Math.sqrt(F);
        const piM = m * m / 4, piS = m * m / 8, piC = m * m / 9;
        let msg, piL = null;
        if (qL <= qM) msg = 'Entrada <b>bloqueada</b>: el monopolista ya disuade sin distorsionar ($q_L\\le q_M$).';
        else if (qL >= m) msg = 'Sin disuasión posible: producir $q_L\\ge a-c$ no es rentable. Se acomoda.';
        else { piL = (m - qL) * qL; msg = piL > piS ? 'Conviene <b>disuadir</b> con $q_L$: $\\pi_L>\\pi_{Stackelberg}$.' : 'Conviene <b>acomodar</b>: $\\pi_L<\\pi_{Stackelberg}$.'; }
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Producción de monopolio', f(qM, 1)), D.stat('Producción límite $q_L$', f(Math.max(qL, 0), 1)),
          D.stat('Beneficio monopolio', f(piM, 1)), D.stat('Beneficio disuadiendo', piL === null ? '—' : f(piL, 1)),
          D.stat('Beneficio acomodando (Stackelberg)', f(piS, 1)), D.stat('Cournot simultáneo', f(piC, 1))),
          el('div', { class: 'note', html: '<b>Lectura:</b> ' + msg + ' Recuerda que la amenaza de mantener $q_L$ después de la entrada solo es creíble si hay compromiso previo (capacidad, Dixit 1980).' }));
        D.mate(out);
      }
      upd();
    }
  });
})();
