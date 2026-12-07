// Simulador de GMM: MCO frente a 2SLS y GMM en dos etapas, test J y distribución del estimador (Monte Carlo).
(function () {
  const D = DASH, el = D.el;
  const B0 = 1; // parámetro verdadero

  function rng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function normal(u) { const a = Math.max(u(), 1e-12), b = u(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); }
  function inv(M) { // Gauss-Jordan para matrices pequeñas
    const n = M.length, A = M.map((r, i) => r.concat(Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))));
    for (let i = 0; i < n; i++) {
      let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
      [A[i], A[p]] = [A[p], A[i]];
      const d = A[i][i] || 1e-12; for (let j = 0; j < 2 * n; j++) A[i][j] /= d;
      for (let r = 0; r < n; r++) if (r !== i) { const f = A[r][i]; for (let j = 0; j < 2 * n; j++) A[r][j] -= f * A[i][j]; }
    }
    return A.map(r => r.slice(n));
  }
  const quad = (a, W, b) => { let s = 0; for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) s += a[i] * W[i][j] * b[j]; return s; };
  function erfc(x) { const t = 1 / (1 + 0.3275911 * x), y = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))); return y * Math.exp(-x * x); }
  const pchi = (J, df) => df === 1 ? erfc(Math.sqrt(J / 2)) : df === 2 ? Math.exp(-J / 2) : NaN;

  // Una muestra y todos los estimadores
  function muestra(P, seed) {
    const u = rng(seed), n = P.n, m = P.m;
    const X = new Array(n), Y = new Array(n), Z = new Array(n);
    for (let i = 0; i < n; i++) {
      const z = [normal(u), normal(u), normal(u)], v = normal(u), e = normal(u);
      const sc = Math.sqrt(1 + P.h * z[0] * z[0]);
      const err = (P.rho * v + Math.sqrt(1 - P.rho * P.rho) * e) * sc + P.phi * z[2];
      const x = P.pi * (z[0] + 0.7 * z[1] + 0.5 * z[2]) + v;
      X[i] = x; Y[i] = B0 * x + err; Z[i] = z.slice(0, m);
    }
    let sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sxx += X[i] * X[i]; sxy += X[i] * Y[i]; }
    const ols = sxy / sxx;
    const a = new Array(m).fill(0), b = new Array(m).fill(0), S = Array.from({ length: m }, () => new Array(m).fill(0));
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      a[j] += Z[i][j] * X[i] / n; b[j] += Z[i][j] * Y[i] / n;
      for (let k = 0; k < m; k++) S[j][k] += Z[i][j] * Z[i][k] / n;
    }
    const W1 = inv(S), b1 = quad(a, W1, b) / quad(a, W1, a);
    // Omega robusta con residuos de la primera etapa
    const Om = Array.from({ length: m }, () => new Array(m).fill(0));
    for (let i = 0; i < n; i++) { const r = Y[i] - X[i] * b1, r2 = r * r; for (let j = 0; j < m; j++) for (let k = 0; k < m; k++) Om[j][k] += r2 * Z[i][j] * Z[i][k] / n; }
    const W2 = inv(Om), b2 = quad(a, W2, b) / quad(a, W2, a);
    const g = b.map((bj, j) => bj - a[j] * b2), J = n * quad(g, W2, g);
    const se = Math.sqrt(1 / (n * quad(a, W2, a)));
    const df = m - 1, p = df > 0 ? pchi(J, df) : NaN;
    // primera etapa: R2 y F de x sobre Z
    const R2 = quad(a, W1, a) / (sxx / n), F = (R2 / m) / ((1 - R2) / (n - m));
    return { ols, b1, b2, J, p, df, se, F, R2, a, b, W1, W2 };
  }

  D.register({
    id: 'sim_gmm', seccion: 'Simuladores', titulo: 'GMM',
    render(root) {
      root.append(el('h2', { class: 't' }, 'GMM: MCO, 2SLS y GMM en dos etapas'),
        el('p', { class: 'lead', html: 'Modelo $y=\\beta x+u$ con $\\beta=1$ y $x$ endógeno ($\\mathrm{Cov}(x,u)\\neq0$). Los instrumentos $z_1,z_2,z_3$ mueven a $x$. Elige cuántos usar, qué tan fuertes son, si el tercero es inválido y si hay heterocedasticidad. Observa cómo cambian los estimadores, el test $J$ y, con 300 repeticiones, la <i>distribución</i> de cada uno.' }));
      let seed = 7;
      const cv1 = el('canvas'), cv2 = el('canvas'), out = el('div'), mc = el('div');
      const S = {
        n: D.slider({ label: 'Tamaño de muestra <i>n</i>', min: 50, max: 1000, step: 50, value: 300, onChange: upd }),
        m: D.slider({ label: 'Número de instrumentos ($z_1,\\dots$)', min: 1, max: 3, step: 1, value: 2, onChange: upd }),
        rho: D.slider({ label: 'Endogeneidad $\\mathrm{Corr}(x,u)$', min: 0, max: 0.9, step: 0.1, value: 0.6, dec: 1, onChange: upd }),
        pi: D.slider({ label: 'Fuerza de los instrumentos $\\pi$', min: 0.05, max: 1.5, step: 0.05, value: 0.6, dec: 2, onChange: upd }),
        phi: D.slider({ label: 'Invalidez de $z_3$: $\\mathrm{Cov}(z_3,u)$', min: 0, max: 0.6, step: 0.05, value: 0, dec: 2, onChange: upd }),
        h: D.slider({ label: 'Heterocedasticidad', min: 0, max: 3, step: 0.5, value: 1, dec: 1, onChange: upd })
      };
      const nuevo = el('button', { class: 'sec', onclick: () => { seed += 1; upd(); } }, 'Otra muestra');
      root.append(el('div', { class: 'grid' },
        el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el), el('div', { class: 'btns' }, nuevo)),
        el('div', { class: 'card' }, el('h3', {}, 'Objetivo $Q(\\beta)$ de esta muestra'), cv1)), out,
        el('div', { class: 'card', style: 'margin-top:16px' }, el('h3', {}, 'Distribución de los estimadores (300 muestras)'), cv2), mc);
      D.mate(root);

      function P() { return { n: S.n.get(), m: S.m.get(), rho: S.rho.get(), pi: S.pi.get(), phi: S.phi.get(), h: S.h.get() }; }
      const f = (x, d = 3) => D.fmt(x, d);

      function upd() {
        const p = P(), r = muestra(p, seed);
        // objetivos normalizados sobre [0,2]
        const grid = []; for (let i = 0; i <= 80; i++) grid.push(2 * i / 80);
        const Q = W => grid.map(be => quad(r.b.map((bj, j) => bj - r.a[j] * be), W, r.b.map((bj, j) => bj - r.a[j] * be)));
        const q1 = Q(r.W1), q2 = Q(r.W2), mx1 = Math.max(...q1), mx2 = Math.max(...q2);
        const L1 = grid.map((x, i) => [x, q1[i] / mx1]), L2 = grid.map((x, i) => [x, q2[i] / mx2]);
        D.bindPlotOnce(cv1, () => D.plot(cv1, { xmax: 2, ymax: 1, xlabel: 'β', ylabel: 'Q normalizado',
          lines: [{ pts: L1, color: '--c1', label: 'Primera etapa (2SLS)' }, { pts: L2, color: '--c2', label: 'Segunda etapa (GMM)' }],
          points: [{ x: r.b1, y: 0, color: '--c1' }, { x: r.b2, y: 0, color: '--c2' }, { x: B0, y: 0, color: '--c3', label: 'β verdadero' }] }));
        const ok = p.m >= 2;
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('MCO', f(r.ols), 'sesgo ' + f(r.ols - B0, 2)),
          D.stat('2SLS ($W=(Z\'Z/n)^{-1}$)', f(r.b1), 'sesgo ' + f(r.b1 - B0, 2)),
          D.stat('GMM dos etapas', f(r.b2), 'e.e. ' + f(r.se) + ' · sesgo ' + f(r.b2 - B0, 2)),
          D.stat('$F$ primera etapa', f(r.F, 1), r.F > 10 ? 'instrumentos fuertes' : 'débiles (menor que 10)'),
          D.stat('Test $J$', ok ? f(r.J, 2) : '—', ok ? 'gl = ' + r.df + ' · p = ' + f(r.p, 3) + (r.p < 0.05 ? ' · rechaza' : ' · no rechaza') : 'exacto: no hay test')),
          el('div', { class: 'note', html: lectura(p, r) }));
        D.mate(out);
        // Monte Carlo
        const R = 300, est = { ols: [], b1: [], b2: [] }; let rej = 0, nj = 0;
        for (let i = 0; i < R; i++) {
          const q = muestra(p, seed * 1000 + 17 + i);
          est.ols.push(q.ols); est.b1.push(q.b1); est.b2.push(q.b2);
          if (p.m >= 2) { nj++; if (q.p < 0.05) rej++; }
        }
        const mean = a => a.reduce((s, x) => s + x, 0) / a.length, sd = a => { const m = mean(a); return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / a.length); };
        const bins = 40, hist = a => { const h = new Array(bins).fill(0); a.forEach(x => { const k = Math.floor(x / 2 * bins); if (k >= 0 && k < bins) h[k]++; }); return h.map((c, k) => [(k + 0.5) * 2 / bins, c / a.length]); };
        const h1 = hist(est.ols), h2 = hist(est.b1), h3 = hist(est.b2);
        const ym = Math.max(...h1.map(x => x[1]), ...h2.map(x => x[1]), ...h3.map(x => x[1])) * 1.15 || 0.1;
        D.bindPlotOnce(cv2, () => D.plot(cv2, { xmax: 2, ymax: ym, xlabel: 'estimación de β (el valor verdadero es 1)', ylabel: 'fracción de muestras',
          lines: [{ pts: h1, color: '--c4', label: 'MCO' }, { pts: h2, color: '--c1', label: '2SLS' }, { pts: h3, color: '--c2', label: 'GMM dos etapas' }],
          points: [{ x: B0, y: 0, color: '--c3', label: 'β = 1' }] }));
        mc.replaceChildren(el('div', { class: 'stats' },
          D.stat('MCO: media · desv.', f(mean(est.ols), 2) + ' · ' + f(sd(est.ols), 2)),
          D.stat('2SLS: media · desv.', f(mean(est.b1), 2) + ' · ' + f(sd(est.b1), 2)),
          D.stat('GMM: media · desv.', f(mean(est.b2), 2) + ' · ' + f(sd(est.b2), 2)),
          D.stat('$J$ rechaza al 5 %', nj ? f(100 * rej / nj, 1) + ' %' : '—', nj ? (p.phi > 0 && p.m === 3 ? 'z₃ inválido: debería rechazar a menudo' : 'si todo es válido, ≈ 5 %') : 'requiere ≥ 2 instrumentos')),
          el('div', { class: 'note', html: lecturaMC(p, mean(est.ols), mean(est.b1), mean(est.b2), sd(est.b1), sd(est.b2), nj ? rej / nj : NaN) }));
        D.mate(mc);
      }

      function lectura(p, r) {
        let t = '<b>Lectura:</b> ';
        if (p.m === 1) return t + 'con un instrumento y un parámetro el modelo está <b>exactamente identificado</b>: 2SLS y GMM coinciden con el estimador IV, el objetivo toca cero en el mínimo y no hay test $J$. ' + (r.F < 10 ? 'Ojo: $F\\lt10$, el instrumento es débil.' : '');
        t += 'MCO queda lejos de $\\beta=1$ por la endogeneidad; 2SLS y GMM se acercan. ';
        if (p.m === 3 && p.phi > 0) t += '<b>$z_3$ es inválido</b>: contamina a ambos estimadores y el test $J$ debería empezar a rechazar. ';
        if (p.h > 0) t += 'Con heterocedasticidad, la segunda etapa pondera mejor los momentos y su error estándar es más fiel. ';
        if (r.F < 10) t += 'Instrumentos débiles ($F\\lt10$): los estimadores se alejan de la verdad y se parecen más a MCO.';
        return t;
      }
      function lecturaMC(p, mo, m1, m2, s1, s2, rr) {
        let t = '<b>Lectura:</b> el sesgo de MCO es persistente (su media está lejos de 1) mientras que 2SLS y GMM se centran cerca de 1 si los instrumentos son válidos. ';
        if (s2 < s1 * 0.98) t += 'GMM tiene menos dispersión que 2SLS ('+ D.fmt(s2, 2) + ' frente a ' + D.fmt(s1, 2) + '): es la ganancia de eficiencia al ponderar por la varianza de los momentos. ';
        else t += 'Aquí GMM y 2SLS tienen dispersión casi igual (sin heterocedasticidad 2SLS ya es eficiente). ';
        if (p.pi < 0.25) t += 'Con instrumentos tan débiles las distribuciones son anchas y asimétricas. ';
        return t;
      }
      upd();
    }
  });
})();
