// Modelos de competencia (funciones puras, sin DOM). Demanda inversa lineal P = a - bQ.
(function (root) {
  const M = {};

  // Cournot con n firmas y costos marginales constantes distintos.
  // Maneja soluciones de esquina (firmas caras que no producen).
  M.cournot = function (a, b, cs) {
    const n = cs.length;
    const idx = cs.map((_, i) => i).sort((i, j) => cs[i] - cs[j]);
    for (let k = n; k >= 1; k--) {
      const act = idx.slice(0, k);
      const sc = act.reduce((s, i) => s + cs[i], 0);
      const Q = (k * a - sc) / ((k + 1) * b);
      const q = cs.map(() => 0);
      let ok = Q > 0;
      act.forEach(i => { q[i] = (a - cs[i]) / b - Q; if (q[i] < -1e-12) ok = false; });
      const P = a - b * Q;
      if (ok && idx.slice(k).every(j => P - cs[j] <= 1e-12)) return M._finish(a, b, cs, q);
    }
    return M._finish(a, b, cs, cs.map(() => 0));
  };

  M._finish = function (a, b, cs, q) {
    const Q = q.reduce((s, x) => s + x, 0);
    const P = Math.max(a - b * Q, 0);
    const pi = q.map((x, i) => (P - cs[i]) * x);
    const share = q.map(x => (Q > 0 ? x / Q : 0));
    const hhi = share.reduce((s, x) => s + x * x, 0);
    const lernerW = P > 0 ? share.reduce((s, x, i) => s + x * (P - cs[i]) / P, 0) : 0;
    const eps = Q > 0 ? P / (b * Q) : Infinity;
    const CS = 0.5 * b * Q * Q;
    const PS = pi.reduce((s, x) => s + x, 0);
    const cmin = Math.min.apply(null, cs);
    const Qc = Math.max((a - cmin) / b, 0);
    const Wc = 0.5 * b * Qc * Qc;
    return { q, Q, P, pi, share, hhi, lernerW, eps, CS, PS, W: CS + PS, Wc, DWL: Wc - (CS + PS) };
  };

  // Monopolio
  M.monopolio = function (a, b, c) {
    const q = Math.max((a - c) / (2 * b), 0);
    const P = a - b * q;
    return { q, P, pi: (P - c) * q };
  };

  // Bertrand homogéneo, 2 firmas
  M.bertrandHom = function (a, b, c1, c2) {
    const lo = Math.min(c1, c2), hi = Math.max(c1, c2);
    const pM = (a + lo) / 2;
    let p, tipo;
    if (hi === lo) { p = lo; tipo = 'iguales'; }
    else if (hi >= pM) { p = pM; tipo = 'monopolio'; }
    else { p = hi; tipo = 'limite'; }
    const q = Math.max((a - p) / b, 0);
    return { p, q, pi: (p - lo) * (tipo === 'iguales' ? q / 2 : q), tipo, pM };
  };

  // Bertrand diferenciado lineal simétrico: q_i = alpha - beta p_i + gamma p_j
  M.bertrandDif = function (alpha, beta, gamma, c) {
    const p = (alpha + beta * c) / (2 * beta - gamma);
    const q = alpha - (beta - gamma) * p;
    const pC = (alpha + (beta - gamma) * c) / (2 * (beta - gamma));
    const qC = alpha - (beta - gamma) * pC;
    return { p, q, pi: (p - c) * q, pC, qC, piC: (pC - c) * qC };
  };

  // Stackelberg duopolio: líder L, seguidor F
  M.stackelberg = function (a, b, cL, cF) {
    let qL = (a - 2 * cL + cF) / (2 * b);
    let qF = (a - 3 * cF + 2 * cL) / (4 * b);
    let excluido = false;
    if (qF < 0) { qL = Math.max((a - cL) / (2 * b), 0); qF = 0; excluido = true; }
    const P = a - b * (qL + qF);
    return { qL, qF, P, piL: (P - cL) * qL, piF: (P - cF) * qF, excluido };
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = M;
  else root.MODELS = M;
})(typeof window !== 'undefined' ? window : globalThis);
