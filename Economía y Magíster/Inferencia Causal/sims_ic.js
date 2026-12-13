// Simuladores interactivos de Inferencia Causal. build_html.py inserta este archivo al final de la página.
// Cada simulador se coloca bajo el título de su capítulo, en un cuadro plegable "Simulador interactivo".
(function () {
  var C = { a: '#3b82f6', b: '#f59e0b', c: '#10b981', d: '#ef4444', e: '#a855f7' };
  var st = document.createElement('style');
  st.textContent = '.simbox{margin:1rem 0 1.4rem;border:1px solid var(--line);border-radius:12px;background:var(--surface)}' +
    '.simbox>summary{cursor:pointer;padding:.7rem 1rem;font-family:var(--sans);font-weight:650;color:var(--accent)}' +
    '.simbox .simin{padding:0 1rem 1rem;font-family:var(--sans)}' +
    '.simbox .simgrid{display:grid;grid-template-columns:minmax(220px,300px) 1fr;gap:16px;align-items:start}' +
    '@media(max-width:760px){.simbox .simgrid{grid-template-columns:1fr}}' +
    '.simbox label{display:block;font-size:.85rem;margin:.55rem 0 .15rem;color:var(--muted)}' +
    '.simbox label b{float:right;color:var(--text);font-variant-numeric:tabular-nums}' +
    '.simbox input[type=range]{width:100%}' +
    '.simbox canvas{width:100%;height:300px;display:block}' +
    '.simbox .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:12px}' +
    '.simbox .stat{border:1px solid var(--line);border-radius:8px;padding:.5rem .7rem;background:var(--bg)}' +
    '.simbox .stat small{display:block;color:var(--muted);font-size:.72rem}.simbox .stat b{font-size:1.1rem;font-variant-numeric:tabular-nums}' +
    '.simbox .note{margin-top:12px;font-size:.88rem;line-height:1.5;color:var(--text);background:var(--accent-soft);border-radius:8px;padding:.6rem .8rem}';
  document.head.appendChild(st);

  var fmt = function (x, d) { return (isFinite(x) ? x : NaN).toFixed(d == null ? 2 : d).replace('.', ','); };
  function Phi(x) { var t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989423 * Math.exp(-x * x / 2), p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return x > 0 ? 1 - p : p; }
  function PhiInv(p) { // Acklam
    var a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239],
      b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572],
      c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783],
      d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416], q, r;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - 0.02425) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - 0.5; r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  function mk(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }

  // ---- gráfico: líneas, puntos, barras ----
  function plot(cv, o) {
    var dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
    cv.width = W * dpr; cv.height = H * dpr; var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var m = { l: 52, r: 14, t: 12, b: 42 }, pw = W - m.l - m.r, ph = H - m.t - m.b;
    var x0 = o.xmin == null ? 0 : o.xmin, x1 = o.xmax, y0 = o.ymin == null ? 0 : o.ymin, y1 = o.ymax;
    var X = function (x) { return m.l + (x - x0) / (x1 - x0) * pw; }, Y = function (y) { return m.t + ph - (y - y0) / (y1 - y0) * ph; };
    g.clearRect(0, 0, W, H); g.font = '12px system-ui,sans-serif';
    var text = css('--text'), muted = css('--muted'), line = css('--line');
    function ticks(a, b) { var raw = (b - a) / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), s = [1, 2, 2.5, 5, 10].map(function (k) { return k * p; }).find(function (v) { return v >= raw; }), t = [], v = Math.ceil(a / s - 1e-9) * s; for (; v <= b + 1e-9; v += s) t.push(v); return t; }
    g.strokeStyle = line; g.fillStyle = muted; g.lineWidth = 1;
    if (!o.cats) { g.textAlign = 'center'; g.textBaseline = 'top'; ticks(x0, x1).forEach(function (v) { g.beginPath(); g.moveTo(X(v), m.t); g.lineTo(X(v), m.t + ph); g.stroke(); g.fillText(fmt(v, Math.abs(v) < 10 && v % 1 ? 1 : 0), X(v), m.t + ph + 5); }); }
    g.textAlign = 'right'; g.textBaseline = 'middle';
    ticks(y0, y1).forEach(function (v) { g.beginPath(); g.moveTo(m.l, Y(v)); g.lineTo(m.l + pw, Y(v)); g.stroke(); g.fillText(fmt(v, Math.abs(v) < 10 && v % 1 ? 1 : 0), m.l - 6, Y(v)); });
    g.strokeStyle = muted; g.beginPath(); g.moveTo(m.l, m.t); g.lineTo(m.l, m.t + ph); g.lineTo(m.l + pw, m.t + ph); g.stroke();
    if (y0 < 0 && y1 > 0) { g.beginPath(); g.moveTo(m.l, Y(0)); g.lineTo(m.l + pw, Y(0)); g.stroke(); }
    g.fillStyle = muted; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (o.xlabel) g.fillText(o.xlabel, m.l + pw / 2, H - 6);
    if (o.ylabel) { g.save(); g.translate(12, m.t + ph / 2); g.rotate(-Math.PI / 2); g.fillText(o.ylabel, 0, 0); g.restore(); }
    (o.bars || []).forEach(function (b, i, a) { var w = pw / a.length, bx = m.l + w * i + w * 0.2, bw = w * 0.6; g.fillStyle = b.color; g.fillRect(bx, Y(Math.max(b.v, 0)), bw, Math.abs(Y(b.v) - Y(0))); g.fillStyle = text; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillText(fmt(b.v, 2), bx + bw / 2, (b.v >= 0 ? Y(b.v) : Y(0)) - 3); g.fillStyle = muted; g.textBaseline = 'top'; g.fillText(b.l, bx + bw / 2, m.t + ph + 6); });
    (o.areas || []).forEach(function (a) { g.beginPath(); a.pts.forEach(function (p, i) { i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); }); g.closePath(); g.globalAlpha = a.alpha || 0.3; g.fillStyle = a.color; g.fill(); g.globalAlpha = 1; });
    (o.lines || []).forEach(function (l) { g.strokeStyle = l.color; g.lineWidth = 2; g.setLineDash(l.dash || []); g.beginPath(); l.pts.forEach(function (p, i) { i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); }); g.stroke(); g.setLineDash([]); });
    (o.points || []).forEach(function (p) { g.fillStyle = p.color; g.beginPath(); g.arc(X(p.x), Y(p.y), 5, 0, 7); g.fill(); });
    var lg = (o.lines || []).concat(o.points || []).filter(function (l) { return l.label; });
    g.textAlign = 'left'; g.textBaseline = 'middle'; var ly = m.t + 10, lx = m.l + 8;
    lg.forEach(function (l, i) { var w = g.measureText(l.label).width + 26; g.fillStyle = l.color; g.fillRect(lx, ly - 4 + i * 16, 14, 4); g.fillStyle = text; g.fillText(l.label, lx + 20, ly - 2 + i * 16); });
  }
  function slider(P, label, min, max, step, val, dec) {
    var l = mk('label', null, label + '<b></b>'), inp = mk('input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
    var b = l.querySelector('b'); var show = function () { b.textContent = fmt(+inp.value, dec == null ? 2 : dec); }; show();
    inp.addEventListener('input', function () { show(); P.upd(); }); P.box.appendChild(l); P.box.appendChild(inp);
    return function () { return +inp.value; };
  }
  function stat(a, v, s) { return '<div class="stat"><small>' + a + '</small><b>' + v + '</b>' + (s ? '<small>' + s + '</small>' : '') + '</div>'; }
  function build(title, setup) {
    var d = mk('details', 'simbox'), sm = mk('summary', null, '🎛️ Simulador interactivo: ' + title), inner = mk('div', 'simin'), grid = mk('div', 'simgrid');
    var ctl = mk('div'), right = mk('div'), cv = mk('canvas'), out = mk('div');
    right.appendChild(cv); right.appendChild(out); grid.appendChild(ctl); grid.appendChild(right); inner.appendChild(grid); d.appendChild(sm); d.appendChild(inner);
    var P = { box: ctl, upd: function () { P.draw(); } };
    P.cv = cv; P.out = out; setup(P);
    P.draw = function () { P.render(); }; d.addEventListener('toggle', function () { if (d.open) P.render(); });
    window.addEventListener('resize', function () { if (d.open) P.render(); });
    new MutationObserver(function () { if (d.open) P.render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    P.upd = function () { P.render(); }; return d;
  }
  function seeded(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  var SIMS = {};

  // 1. Marco: sesgo de selección
  SIMS['cap:marco'] = function () {
    return build('sesgo de selección', function (P) {
      var tau = slider(P, 'Efecto verdadero τ', 0, 5, 0.1, 2, 1), del = slider(P, 'Diferencia entre tipos en el resultado sin tratamiento δ', 0, 6, 0.1, 3, 1), s = slider(P, 'Qué tanto se auto-selecciona el tipo alto al tratamiento', -1, 1, 0.05, 0.6, 2);
      P.render = function () {
        var t = tau(), d = del(), ss = s(), pi = 0.5, ph = 0.5 + 0.4 * ss, pl = 0.5 - 0.4 * ss;
        var ph1 = pi * ph / (pi * ph + (1 - pi) * pl), ph0 = pi * (1 - ph) / (pi * (1 - ph) + (1 - pi) * (1 - pl)), bias = d * (ph1 - ph0), naive = t + bias;
        plot(P.cv, { cats: 1, xmax: 1, ymin: Math.min(0, naive - 0.5), ymax: Math.max(t, naive, 1) * 1.2 + 0.3, ylabel: 'diferencia de medias', bars: [{ l: 'Efecto verdadero (ATE)', v: t, color: C.c }, { l: 'Diferencia ingenua', v: naive, color: C.d }, { l: 'Dentro de cada tipo', v: t, color: C.a }] });
        P.out.innerHTML = '<div class="stats">' + stat('% de tipo alto entre tratados', fmt(ph1 * 100, 0) + ' %') + stat('% de tipo alto entre controles', fmt(ph0 * 100, 0) + ' %') + stat('Sesgo de selección', fmt(bias, 2), 'δ · (diferencia de composición)') + stat('Diferencia ingenua', fmt(naive, 2), 'verdadero: ' + fmt(t, 2)) + '</div>' +
          '<div class="note">La mitad de la población es de tipo alto, que parte con δ más en el resultado. Si los tipos altos se tratan más (o menos), la comparación entre tratados y controles mezcla el efecto con la diferencia de tipos. Comparar dentro de cada tipo (condicionar en lo observable) recupera τ; el sesgo desaparece con auto-selección 0 o con δ = 0.</div>';
      };
    });
  };

  // 2. Experimentos: poder
  SIMS['cap:exp'] = function () {
    return build('poder estadístico', function (P) {
      var d = slider(P, 'Efecto estandarizado τ/σ', 0.05, 1, 0.01, 0.3, 2), n = slider(P, 'Observaciones por grupo n', 10, 1000, 10, 150, 0);
      var pw = function (dd, nn) { var z = 1.96, de = dd / Math.sqrt(2 / nn); return Phi(de - z) + Phi(-de - z); };
      P.render = function () {
        var dd = d(), nn = n(), xs = []; for (var i = 10; i <= 1000; i += 10) xs.push([i, pw(dd, i) * 100]);
        var need = 2 * Math.pow((1.96 + 0.8416) / dd, 2), mde = (1.96 + 0.8416) * Math.sqrt(2 / nn);
        plot(P.cv, { xmin: 0, xmax: 1000, ymax: 100, xlabel: 'observaciones por grupo', ylabel: 'poder (%)', lines: [{ pts: xs, color: C.a, label: 'Poder de la prueba (α = 5 %)' }, { pts: [[0, 80], [1000, 80]], color: C.c, dash: [6, 4], label: 'Poder de 80 %' }], points: [{ x: nn, y: pw(dd, nn) * 100, color: C.b }] });
        P.out.innerHTML = '<div class="stats">' + stat('Poder con este n', fmt(pw(dd, nn) * 100, 0) + ' %') + stat('n por grupo para 80 %', fmt(Math.ceil(need), 0)) + stat('Efecto mínimo detectable (80 %)', fmt(mde, 2) + ' σ', 'con n = ' + nn) + '</div>' +
          '<div class="note">Poder = probabilidad de detectar un efecto que existe. Efectos chicos exigen muestras grandes: el n necesario crece con el inverso del cuadrado del efecto (reducir el efecto a la mitad cuadruplica la muestra). Un experimento sin poder puede “no encontrar nada” aunque el efecto sea real. Prueba bilateral de dos medias, varianza conocida y muestras iguales.</div>';
      };
    });
  };

  // 3. DiD: tendencias paralelas
  SIMS['cap:did'] = function () {
    return build('tendencias paralelas', function (P) {
      var tau = slider(P, 'Efecto verdadero τ', 0, 4, 0.1, 2, 1), gam = slider(P, 'Diferencia de tendencia entre grupos γ (por período)', -1, 1, 0.05, 0.4, 2);
      P.render = function () {
        var t = tau(), g = gam(), T = []; for (var k = -4; k <= 3; k++) T.push(k);
        var ctl = function (k) { return 1 + 0.5 * k; }, tr = function (k) { return 3 + (0.5 + g) * k + (k >= 0 ? t : 0); }, cf = function (k) { return 3 + (0.5 + g) * k; }, par = function (k) { return 3 + 0.5 * k; };
        var did = (tr(0) - tr(-1)) - (ctl(0) - ctl(-1)), pre = g;
        var vals = T.map(tr).concat(T.map(ctl), T.map(par)), lo = Math.min.apply(null, vals) - 0.5, hi = Math.max.apply(null, vals) + 0.5;
        plot(P.cv, { xmin: -4, xmax: 3, ymin: lo, ymax: hi, xlabel: 'período relativo al tratamiento', ylabel: 'resultado',
          lines: [{ pts: T.map(function (k) { return [k, ctl(k)]; }), color: C.a, label: 'Control' }, { pts: T.map(function (k) { return [k, tr(k)]; }), color: C.b, label: 'Tratado' }, { pts: T.filter(function (k) { return k >= -1; }).map(function (k) { return [k, par(k)]; }), color: C.c, dash: [6, 4], label: 'Contrafactual si hubiera tendencia paralela' }] });
        P.out.innerHTML = '<div class="stats">' + stat('Efecto verdadero', fmt(t, 2)) + stat('DiD usual (t = −1 vs. 0)', fmt(did, 2), 'sesgo = γ = ' + fmt(did - t, 2)) + stat('DiD corregido por pre-tendencia', fmt(did - pre, 2), 'si la tendencia previa se proyecta') + '</div>' +
          '<div class="note">DiD supone que, sin tratamiento, tratados y controles habrían evolucionado igual. Si el grupo tratado ya venía con otra pendiente (γ), el DiD atribuye esa diferencia al tratamiento. Una pre-tendencia visible es la señal de alerta; proyectarla (o usar métodos que acotan su tamaño, como HonestDiD) permite corregir, pero asume que la tendencia previa seguiría igual después.</div>';
      };
    });
  };

  // 4. IV: instrumento débil (Monte Carlo)
  SIMS['cap:iv'] = function () {
    return build('instrumento débil (simulación)', function (P) {
      var pi = slider(P, 'Fuerza del instrumento (primera etapa) π', 0.02, 0.6, 0.01, 0.1, 2), rho = slider(P, 'Endogeneidad: correlación entre x y el error', 0, 0.9, 0.05, 0.6, 2), n = slider(P, 'Tamaño de muestra n', 50, 2000, 50, 300, 0), phi = slider(P, 'Violación de exclusión φ (z afecta directo a y)', 0, 0.3, 0.01, 0, 2);
      P.render = function () {
        var p = pi(), r = rho(), N = n(), f = phi(), R = 300, beta = 1, rd = seeded(7), nrm = function () { return Math.sqrt(-2 * Math.log(rd() + 1e-12)) * Math.cos(2 * Math.PI * rd()); };
        var iv = [], ols = [];
        for (var k = 0; k < R; k++) {
          var szx = 0, szy = 0, sxy = 0, sxx = 0;
          for (var i = 0; i < N; i++) { var z = nrm(), v = nrm(), e = nrm(), u = r * v + Math.sqrt(1 - r * r) * e, x = p * z + v, y = beta * x + u + f * z; szx += z * x; szy += z * y; sxy += x * y; sxx += x * x; }
          iv.push(szy / szx); ols.push(sxy / sxx);
        }
        var med = function (a) { var b = a.slice().sort(function (x, y) { return x - y; }); return b[Math.floor(b.length / 2)]; }, q = function (a, pr) { var b = a.slice().sort(function (x, y) { return x - y; }); return b[Math.floor(pr * (b.length - 1))]; };
        var lo = -1, hi = 3, nb = 40, hist = function (a) { var h = new Array(nb).fill(0); a.forEach(function (v) { var j = Math.floor((v - lo) / (hi - lo) * nb); if (j >= 0 && j < nb) h[j]++; }); return h.map(function (c, j) { return [lo + (j + 0.5) * (hi - lo) / nb, c / a.length * 100]; }); };
        var hi_ = hist(iv), ho = hist(ols), my = Math.max.apply(null, hi_.map(function (a) { return a[1]; }).concat(ho.map(function (a) { return a[1]; }))) * 1.15;
        var F = N * p * p;
        plot(P.cv, { xmin: lo, xmax: hi, ymax: Math.max(my, 5), xlabel: 'estimación de β (verdadero = 1)', ylabel: '% de las 300 simulaciones', lines: [{ pts: ho, color: C.d, label: 'MCO' }, { pts: hi_, color: C.a, label: 'IV (2SLS)' }, { pts: [[1, 0], [1, Math.max(my, 5)]], color: C.c, dash: [6, 4], label: 'Valor verdadero' }] });
        P.out.innerHTML = '<div class="stats">' + stat('F de la primera etapa (aprox.)', fmt(F, 1), F < 10 ? 'instrumento débil (< 10)' : '≥ 10') + stat('Mediana de MCO', fmt(med(ols), 2)) + stat('Mediana de IV', fmt(med(iv), 2)) + stat('Rango IV (percentil 5–95)', fmt(q(iv, 0.05), 1) + ' a ' + fmt(q(iv, 0.95), 1)) + '</div>' +
          '<div class="note">Con el instrumento fuerte, IV corrige el sesgo de MCO y se concentra en el valor verdadero. Con un instrumento débil (F bajo), IV se dispersa mucho y se sesga hacia MCO. Y si el instrumento viola la exclusión (φ &gt; 0), IV queda sesgado en φ/π: cuanto más débil el instrumento, más pesa una violación pequeña. Datos simulados con semilla fija: x = πz + v, y = βx + u + φz.</div>';
      };
    });
  };

  // 5. RD: ancho de banda
  SIMS['cap:rd'] = function () {
    return build('ancho de banda y cobertura', function (P) {
      var n = slider(P, 'Observaciones n', 200, 5000, 100, 1000, 0), sg = slider(P, 'Ruido σ', 0.5, 2, 0.1, 1, 1), dc = slider(P, 'Diferencia de curvatura entre los lados', 0, 4, 0.1, 2, 1), h = slider(P, 'Ancho de banda h', 0.05, 1, 0.01, 0.4, 2);
      P.render = function () {
        var N = n(), s = sg(), c = dc(), hh = h();
        var bias = function (x) { return c * x * x / 6; }, se = function (x) { return Math.sqrt(8 * s * s / (N * x / 2)); }, mse = function (x) { var b = bias(x), e = se(x); return b * b + e * e; };
        var xs = [], hs = []; for (var i = 5; i <= 100; i++) hs.push(i / 100);
        var best = hs.reduce(function (a, x) { return mse(x) < mse(a) ? x : a; }, hs[0]);
        var cov = function (x) { var b = bias(x) / se(x); return Phi(1.96 - b) - Phi(-1.96 - b); };
        var top = Math.max(mse(0.05), mse(1)) * 1.05;
        var cap = Math.min(top, mse(best) * 6);
        plot(P.cv, { xmin: 0, xmax: 1, ymax: cap, xlabel: 'ancho de banda h', ylabel: 'error cuadrático', lines: [{ pts: hs.map(function (x) { return [x, Math.min(bias(x) * bias(x), cap)]; }), color: C.d, label: 'Sesgo²' }, { pts: hs.map(function (x) { return [x, Math.min(se(x) * se(x), cap)]; }), color: C.a, label: 'Varianza' }, { pts: hs.map(function (x) { return [x, Math.min(mse(x), cap)]; }), color: C.c, label: 'Error cuadrático medio' }], points: [{ x: hh, y: Math.min(mse(hh), cap), color: C.b }] });
        P.out.innerHTML = '<div class="stats">' + stat('h óptimo (mínimo error)', fmt(best, 2)) + stat('Sesgo con h elegido', fmt(bias(hh), 3)) + stat('Error estándar con h elegido', fmt(se(hh), 3)) + stat('Cobertura del IC 95 % usual', fmt(cov(hh) * 100, 0) + ' %', 'con h óptimo: ' + fmt(cov(best) * 100, 0) + ' %') + '</div>' +
          '<div class="note">Un h chico reduce el sesgo pero sube la varianza; uno grande hace lo contrario. El h que minimiza el error cuadrático deja un sesgo del mismo orden que el error estándar, por lo que el intervalo de confianza usual cubre menos de 95 %. Por eso se usa el intervalo robusto con corrección de sesgo (Calonico, Cattaneo y Titiunik): corrige el sesgo y ajusta el error estándar. Aquí el sesgo viene de que la curvatura de la función es distinta a cada lado del corte; ajuste local lineal con kernel uniforme.</div>';
      };
    });
  };

  // 6. Testing múltiple
  SIMS['cap:test'] = function () {
    return build('pruebas múltiples', function (P) {
      var m = slider(P, 'Número de hipótesis probadas m', 1, 50, 1, 10, 0), a = slider(P, 'Nivel α por prueba', 0.01, 0.1, 0.01, 0.05, 2), d = slider(P, 'Efecto estandarizado verdadero (en todas)', 0, 5, 0.1, 3, 1);
      P.render = function () {
        var mm = m(), al = a(), dd = d(), xs = [], un = [], bo = [];
        for (var k = 1; k <= 50; k++) { un.push([k, (1 - Math.pow(1 - al, k)) * 100]); bo.push([k, (1 - Math.pow(1 - al / k, k)) * 100]); }
        var zu = PhiInv(1 - al / 2), zb = PhiInv(1 - al / (2 * mm)), pw = function (z) { return Phi(dd - z) + Phi(-dd - z); };
        plot(P.cv, { xmin: 1, xmax: 50, ymax: 100, xlabel: 'número de pruebas m (todas con hipótesis nula cierta)', ylabel: 'prob. de ≥ 1 falso positivo (%)', lines: [{ pts: un, color: C.d, label: 'Sin corregir' }, { pts: bo, color: C.c, label: 'Con Bonferroni (α/m)' }], points: [{ x: mm, y: (1 - Math.pow(1 - al, mm)) * 100, color: C.b }] });
        P.out.innerHTML = '<div class="stats">' + stat('Falsos positivos esperados (sin corregir)', fmt(mm * al, 2)) + stat('P(≥ 1 falso positivo) sin corregir', fmt((1 - Math.pow(1 - al, mm)) * 100, 0) + ' %') + stat('Con Bonferroni', fmt((1 - Math.pow(1 - al / mm, mm)) * 100, 1) + ' %') + stat('Poder por prueba: sin corregir', fmt(pw(zu) * 100, 0) + ' %') + stat('Poder por prueba: Bonferroni', fmt(pw(zb) * 100, 0) + ' %') + '</div>' +
          '<div class="note">Cada prueba con α = 5 % tiene 5 % de dar un falso positivo; al probar muchas hipótesis, la probabilidad de equivocarse al menos una vez crece rápido (con 14 pruebas ya pasa de 50 %). Bonferroni controla esa probabilidad, pero cada prueba pierde poder: el costo de la cautela. Métodos como Holm o el control de la tasa de falsos descubrimientos (Benjamini–Hochberg) pierden menos. Pruebas independientes y bilaterales con estadístico normal.</div>';
      };
    });
  };


  // 7. Observables: soporte común y ponderación
  SIMS['cap:obs'] = function () {
    return build('ponderación y soporte común', function (P) {
      var tau = slider(P, 'Efecto verdadero τ', 0, 5, 0.1, 2, 1), gap = slider(P, 'Diferencia de habilidad alta vs. baja en el resultado', 0, 10, 0.5, 6, 1), ph = slider(P, 'Prob. de tratarse con habilidad alta', 0.3, 0.99, 0.01, 0.8, 2), pl = slider(P, 'Prob. de tratarse con habilidad baja', 0.01, 0.7, 0.01, 0.2, 2);
      P.render = function () {
        var t = tau(), g = gap(), a = ph(), b = pl(), pi = 0.5;
        var m1 = pi * a + (1 - pi) * b, sh1 = pi * a / m1, sh0 = pi * (1 - a) / (1 - m1), naive = t + g * (sh1 - sh0);
        var ess = 1 / (pi / a + (1 - pi) / b) / m1, wmax = 1 / Math.min(a, b);
        plot(P.cv, { cats: 1, xmax: 1, ymin: Math.min(0, naive), ymax: Math.max(naive, t, 1) * 1.2 + 0.3, ylabel: 'efecto estimado', bars: [{ l: 'Efecto verdadero', v: t, color: C.c }, { l: 'Comparación ingenua', v: naive, color: C.d }, { l: 'Ajustado por habilidad', v: t, color: C.a }] });
        P.out.innerHTML = '<div class="stats">' + stat('Sesgo de selección', fmt(naive - t, 2)) + stat('Peso máximo en IPW', fmt(wmax, 1), '1 / min(prob. de tratarse)') + stat('Muestra efectiva de tratados con IPW', fmt(ess * 100, 0) + ' %', 'respecto del total de tratados') + '</div>' +
          '<div class="note">Con las probabilidades por defecto (0,8 y 0,2) y diferencia de habilidad 6, el sesgo de selección es 3,6, como en el ejemplo del capítulo. Comparar dentro de cada nivel de habilidad (o ponderar por 1/prob.) recupera τ. Pero si un tipo casi nunca se trata (prob. cercana a 0), faltan comparables: los pesos explotan y la muestra efectiva se achica, es decir, falla el soporte común. El ajuste sigue siendo insesgado en teoría, pero impreciso. Solo funciona si la habilidad es todo lo que confunde.</div>';
      };
    });
  };

  // 8. Escalonado: TWFE con efectos heterogéneos
  SIMS['cap:did2'] = function () {
    return build('TWFE en adopción escalonada', function (P) {
      var e2 = slider(P, 'Efecto en el grupo E en t = 2', 0, 8, 0.5, 1, 1), e3 = slider(P, 'Efecto en el grupo E en t = 3 (crece con el tiempo)', 0, 8, 0.5, 5, 1), l3 = slider(P, 'Efecto en el grupo L en t = 3', 0, 8, 0.5, 1, 1);
      P.render = function () {
        var a = e2(), b = e3(), c = l3();
        var D = [[0, 1, 1], [0, 0, 1]], EF = [[0, a, b], [0, 0, c]], mi = [2 / 3, 1 / 3], mt = [0, 0.5, 1], num = 0, den = 0;
        for (var i = 0; i < 2; i++) for (var t = 0; t < 3; t++) { var dt = D[i][t] - mi[i] - mt[t] + 0.5; num += dt * EF[i][t]; den += dt * dt; }
        var twfe = num / den, att = (a + b + c) / 3, clean = a;
        var YE = [11, 12 + a, 13 + b], YL = [15, 16, 17 + c], cfE = [11, 12, 13];
        plot(P.cv, { xmin: 1, xmax: 3, ymin: 9, ymax: Math.max(YE[2], YL[2]) + 2, xlabel: 'período', ylabel: 'resultado', lines: [{ pts: [[1, YE[0]], [2, YE[1]], [3, YE[2]]], color: C.b, label: 'Grupo E (se trata en t = 2)' }, { pts: [[1, YL[0]], [2, YL[1]], [3, YL[2]]], color: C.a, label: 'Grupo L (se trata en t = 3)' }, { pts: [[1, cfE[0]], [2, cfE[1]], [3, cfE[2]]], color: C.c, dash: [6, 4], label: 'E sin tratamiento' }] });
        P.out.innerHTML = '<div class="stats">' + stat('Efecto promedio verdadero (3 celdas tratadas)', fmt(att, 2)) + stat('Estimación TWFE', fmt(twfe, 2), twfe < 0 && att > 0 ? 'signo equivocado' : '') + stat('DiD limpio (E vs. L en t = 2)', fmt(clean, 2)) + '</div>' +
          '<div class="note">Con los valores por defecto (1, 5 y 1) todos los efectos son positivos y el TWFE da −1: en t = 3 usa al grupo E, ya tratado, como control de L, y como el efecto de E sigue creciendo, esa comparación sale negativa (la «comparación prohibida»). Si los efectos son constantes en el tiempo (efecto de E en t = 3 igual al de t = 2), el problema desaparece. Los estimadores robustos (Callaway–Sant’Anna, Sun–Abraham, Borusyak–Jaravel–Spiess, de Chaisemartin–D’Haultfœuille) usan solo comparaciones limpias. Panel de 2 grupos y 3 períodos, tendencia común de 1 por período.</div>';
      };
    });
  };

  // 9. TWFE: pesos negativos
  SIMS['cap:did3'] = function () {
    return build('pesos negativos del TWFE', function (P) {
      var ca = slider(P, 'Efecto en California (%)', -15, 5, 0.5, -5, 1), mi = slider(P, 'Efecto en Michigan (%)', -15, 5, 0.5, -10, 1), w = slider(P, 'Peso negativo que el TWFE da a Michigan', 0, 3, 0.1, 2, 1);
      P.render = function () {
        var a = ca(), b = mi(), ww = w(), est = function (x) { return (1 + x) * a - x * b; }, xs = []; for (var i = 0; i <= 30; i++) xs.push(i / 10);
        var vals = xs.map(est).concat([a, b]), lo = Math.min.apply(null, vals) - 1, hi = Math.max.apply(null, vals) + 1;
        plot(P.cv, { xmin: 0, xmax: 3, ymin: lo, ymax: hi, xlabel: 'peso negativo asignado a Michigan', ylabel: 'estimación (%)', lines: [{ pts: xs.map(function (x) { return [x, est(x)]; }), color: C.a, label: 'TWFE' }, { pts: [[0, a], [3, a]], color: C.c, dash: [6, 4], label: 'Efecto en California' }, { pts: [[0, b], [3, b]], color: C.d, dash: [6, 4], label: 'Efecto en Michigan' }], points: [{ x: ww, y: est(ww), color: C.b }] });
        var prom = (a + b) / 2;
        P.out.innerHTML = '<div class="stats">' + stat('Estimación TWFE', fmt(est(ww), 1) + ' %', 'pesos: ' + fmt(1 + ww, 1) + ' y ' + fmt(-ww, 1)) + stat('Promedio simple de efectos', fmt(prom, 1) + ' %') + stat('¿Signo distinto de todos los efectos?', (est(ww) > 0 && a < 0 && b < 0) || (est(ww) < 0 && a > 0 && b > 0) ? 'Sí' : 'No') + '</div>' +
          '<div class="note">Fuera del diseño clásico, el TWFE estima un promedio ponderado de efectos por celda cuyos pesos pueden ser negativos. Con los valores por defecto, el TWFE es insesgado para «3 veces el efecto de California menos 2 veces el de Michigan»: 3·(−5) − 2·(−10) = +5 %, aunque el empleo cae en ambos estados. Con peso 0 el TWFE es solo California. Los pesos reales dependen del diseño (cuándo se trata cada grupo y su tamaño); este es el ejemplo del texto, no un cálculo para datos reales.</div>';
      };
    });
  };

  // 10. Más allá del promedio: efectos cuantílicos
  SIMS['cap:mas'] = function () {
    return build('efectos cuantílicos', function (P) {
      var ate = slider(P, 'Efecto promedio', 0, 5, 0.1, 2.4, 1), k = slider(P, 'Cuánto crece el efecto con el cuantil', 0, 3, 0.1, 2.5, 1);
      P.render = function () {
        var m = ate(), kk = k(), q = function (p) { return m + kk * PhiInv(p); }, xs = []; for (var i = 5; i <= 95; i += 1) xs.push(i / 100);
        var lo = Math.min(-0.5, q(0.05) - 0.5), hi = Math.max(q(0.95), m) + 0.8;
        plot(P.cv, { xmin: 0, xmax: 1, ymin: lo, ymax: hi, xlabel: 'cuantil de la distribución del resultado', ylabel: 'efecto', lines: [{ pts: xs.map(function (p) { return [p, q(p)]; }), color: C.a, label: 'Efecto cuantílico (QTE)' }, { pts: [[0, m], [1, m]], color: C.b, dash: [6, 4], label: 'Efecto promedio' }], points: [{ x: 0.2, y: q(0.2), color: C.d }, { x: 0.8, y: q(0.8), color: C.c }] });
        P.out.innerHTML = '<div class="stats">' + stat('Efecto promedio', fmt(m, 2)) + stat('Efecto en el cuantil 0,2', fmt(q(0.2), 2), 'los peor ubicados') + stat('Efecto en el cuantil 0,5', fmt(q(0.5), 2)) + stat('Efecto en el cuantil 0,8', fmt(q(0.8), 2)) + '</div>' +
          '<div class="note">Con los valores por defecto el efecto promedio es 2,4 pero en el cuantil 0,2 es de solo 0,3 y en el 0,8 de 4,5, el patrón del ejemplo del capítulo (aquí el efecto es lineal en el cuantil normal). Con heterogeneidad 0 el promedio cuenta toda la historia. Un efecto cuantílico compara los mismos cuantiles de las dos distribuciones; interpretarlo como el efecto sobre una misma persona exige suponer que conserva su posición en la distribución (invarianza del rango).</div>';
      };
    });
  };

  // 11. ML: sobreajuste
  SIMS['cap:ml'] = function () {
    return build('sobreajuste', function (P) {
      var deg = slider(P, 'Grado del polinomio (flexibilidad)', 1, 14, 1, 5, 0), n = slider(P, 'Observaciones de entrenamiento', 20, 200, 10, 30, 0), sg = slider(P, 'Ruido σ', 0.1, 1, 0.05, 0.4, 2);
      var f = function (x) { return Math.sin(2.2 * x) + 0.4 * x; }, T = function (x, k) { return Math.cos(k * Math.acos(Math.max(-1, Math.min(1, x)))); };
      function fit(xs, ys, d) {
        var p = d + 1, A = []; for (var a = 0; a < p; a++) A.push(new Array(p + 1).fill(0));
        xs.forEach(function (x, i) { var r = []; for (var k = 0; k < p; k++) r.push(T(x, k)); for (var a = 0; a < p; a++) { for (var b = 0; b < p; b++) A[a][b] += r[a] * r[b]; A[a][p] += r[a] * ys[i]; } });
        for (var a = 0; a < p; a++) A[a][a] += 1e-9;
        for (var c = 0; c < p; c++) { var mx = c; for (var r = c + 1; r < p; r++) if (Math.abs(A[r][c]) > Math.abs(A[mx][c])) mx = r; var tmp = A[c]; A[c] = A[mx]; A[mx] = tmp; for (var r = 0; r < p; r++) if (r !== c) { var q = A[r][c] / A[c][c]; for (var j = c; j <= p; j++) A[r][j] -= q * A[c][j]; } }
        return A.map(function (row, i) { return row[p] / row[i]; });
      }
      var pred = function (co, x) { var s = 0; co.forEach(function (c, k) { s += c * T(x, k); }); return s; };
      P.render = function () {
        var d = deg(), N = n(), s = sg(), rd = seeded(11), nrm = function () { return Math.sqrt(-2 * Math.log(rd() + 1e-12)) * Math.cos(2 * Math.PI * rd()); };
        var xs = [], ys = []; for (var i = 0; i < N; i++) { var x = rd() * 2 - 1; xs.push(x); ys.push(f(x) + s * nrm()); }
        var grid = []; for (var j = 0; j <= 400; j++) grid.push(-1 + j / 200);
        var tin = [], tout = [];
        for (var dd = 1; dd <= 14; dd++) { var co = fit(xs, ys, dd), a = 0, b = 0; xs.forEach(function (x, i) { var e = pred(co, x) - ys[i]; a += e * e; }); grid.forEach(function (x) { var e = pred(co, x) - f(x); b += e * e; }); tin.push([dd, a / N]); tout.push([dd, b / grid.length + s * s]); }
        var best = tout.reduce(function (m, v) { return v[1] < m[1] ? v : m; }, tout[0]), top = Math.min(Math.max.apply(null, tout.map(function (v) { return v[1]; })), best[1] * 8);
        plot(P.cv, { xmin: 1, xmax: 14, ymax: top, xlabel: 'grado del polinomio', ylabel: 'error cuadrático medio', lines: [{ pts: tin, color: C.a, label: 'Error en la muestra' }, { pts: tout.map(function (v) { return [v[0], Math.min(v[1], top)]; }), color: C.d, label: 'Error en datos nuevos' }], points: [{ x: d, y: tin[d - 1][1], color: C.a }, { x: d, y: Math.min(tout[d - 1][1], top), color: C.d }] });
        P.out.innerHTML = '<div class="stats">' + stat('Error en la muestra', fmt(tin[d - 1][1], 3)) + stat('Error en datos nuevos', fmt(tout[d - 1][1], 3), 'incluye el ruido σ² = ' + fmt(s * s, 2)) + stat('Grado con menor error en datos nuevos', fmt(best[0], 0)) + '</div>' +
          '<div class="note">El error dentro de la muestra baja siempre al agregar flexibilidad, porque el modelo memoriza el ruido; el error en datos nuevos tiene un mínimo y luego explota. Más datos desplazan el mínimo hacia modelos más flexibles. Por eso en inferencia causal el ML se usa para las funciones auxiliares, con ortogonalización y cross-fitting, y no para decidir el efecto causal. Simulación propia (semilla fija, función suave más ruido), no la del gráfico del capítulo.</div>';
      };
    });
  };


  // 12. Síntesis: sesgo de cada método cuando falla su supuesto
  SIMS['cap:sintesis'] = function () {
    return build('qué tanto sesga cada método cuando falla su supuesto', function (P) {
      var cf = slider(P, 'Confusor no observado (selección sobre inobservables)', 0, 4, 0.1, 1, 1), tr = slider(P, 'Diferencia de tendencias entre tratados y controles (DiD)', 0, 4, 0.1, 0.5, 1), ex = slider(P, 'Violación de exclusión del instrumento (φ)', 0, 1, 0.02, 0.1, 2), pi = slider(P, 'Fuerza del instrumento (primera etapa π)', 0.05, 1, 0.01, 0.5, 2), mn = slider(P, 'Manipulación de la variable de asignación (RD)', 0, 4, 0.1, 0.3, 1);
      P.render = function () {
        var c = cf(), t = tr(), e = ex(), p = pi(), m = mn();
        var rows = [{ l: 'Experimento', v: 0, color: C.c }, { l: 'Regresión con controles', v: c, color: C.d }, { l: 'DiD', v: t, color: C.b }, { l: 'IV', v: e / p, color: C.e }, { l: 'RD', v: m * 0.5, color: C.a }];
        var mx = Math.max.apply(null, rows.map(function (r) { return r.v; })), best = rows.slice(1).reduce(function (a, r) { return r.v < a.v ? r : a; }, rows[1]);
        plot(P.cv, { cats: 1, xmax: 1, ymax: Math.max(mx, 0.5) * 1.25, ylabel: 'sesgo en el efecto estimado (unidades del resultado)', bars: rows });
        P.out.innerHTML = '<div class="stats">' + stat('Menor sesgo entre los métodos observacionales', best.l, 'sesgo ' + fmt(best.v, 2)) + stat('Sesgo del IV', fmt(e / p, 2), 'φ / π: se amplifica si el instrumento es débil') + stat('Sesgo del RD', fmt(m * 0.5, 2), 'proporcional a la manipulación') + '</div>' +
          '<div class="note">Cada barra es el sesgo cuando falla justo el supuesto que ese método necesita: selección sobre inobservables para la regresión, tendencias distintas para el DiD, exclusión para el IV y manipulación del umbral para el RD. No hay un método mejor en general: el correcto es el que tiene el supuesto más creíble en tu contexto. En el IV el sesgo es φ/π, así que una violación pequeña de exclusión se vuelve grande si el instrumento es débil. El experimento no tiene estos sesgos, pero puede tener otros (atrición, derrames). La relación entre manipulación y sesgo en el RD es un supuesto estilizado, no una fórmula general.</div>';
      };
    });
  };

  var chaps = document.querySelectorAll('section.chap');
  [].forEach.call(chaps, function (c) {
    var h = c.querySelector('h1'); if (!h || !SIMS[h.id]) return;
    var box = SIMS[h.id](), tools = c.querySelector('.chap-tools');
    (tools || h).after(box);
  });
})();
