// Simuladores interactivos de la guía de estudios empíricos. Se cargan desde index.html y se insertan bajo el título de su diapositiva.
(function () {
  var C = { a: '#3b82f6', b: '#f59e0b', c: '#10b981', d: '#ef4444', e: '#a855f7' };
  var st = document.createElement('style');
  st.textContent = '.simbox{margin:1rem 0 1.4rem;border:1px solid var(--bd);border-radius:12px;background:var(--card)}' +
    '.simbox>summary{cursor:pointer;padding:.7rem 1rem;font-family:inherit;font-weight:650;color:var(--ac)}' +
    '.simbox .simin{padding:0 1rem 1rem;font-family:inherit}' +
    '.simbox .simgrid{display:grid;grid-template-columns:minmax(220px,300px) 1fr;gap:16px;align-items:start}' +
    '@media(max-width:760px){.simbox .simgrid{grid-template-columns:1fr}}' +
    '.simbox label{display:block;font-size:.85rem;margin:.55rem 0 .15rem;color:var(--mut)}' +
    '.simbox label b{float:right;color:var(--fg);font-variant-numeric:tabular-nums}' +
    '.simbox input[type=range]{width:100%}' +
    '.simbox canvas{width:100%;height:300px;display:block}' +
    '.simbox .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:12px}' +
    '.simbox .stat{border:1px solid var(--bd);border-radius:8px;padding:.5rem .7rem;background:var(--code)}' +
    '.simbox .stat small{display:block;color:var(--mut);font-size:.72rem}.simbox .stat b{font-size:1.1rem;font-variant-numeric:tabular-nums}' +
    '.simbox .note{margin-top:12px;font-size:.88rem;line-height:1.5;color:var(--fg);background:var(--code);border-radius:8px;padding:.6rem .8rem}';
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
    var text = css('--fg'), muted = css('--mut'), line = css('--bd');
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

  // Estudio de eventos: ventana, número de eventos y agrupamiento
  SIMS['event'] = function () {
    return build('estudio de eventos: ventana, número de eventos y agrupamiento', function (P) {
      var ar = slider(P, 'Retorno anormal el día del evento (%)', 0.5, 5, 0.1, 2, 1), sg = slider(P, 'Desviación diaria de los retornos (%)', 0.5, 4, 0.1, 1.5, 1), N = slider(P, 'Número de eventos N', 1, 200, 1, 30, 0), rho = slider(P, 'Correlación entre eventos de la misma fecha ρ', 0, 0.5, 0.01, 0, 2);
      P.render = function () {
        var a = ar(), s = sg(), n = N(), r = rho(), xs = [];
        var t = function (L, nn, rr) { return a / Math.sqrt(s * s * L * (1 + (nn - 1) * rr) / nn); };
        for (var L = 1; L <= 40; L++) xs.push([L, t(L, n, r)]);
        var t0 = t(1, n, r), tmax = Math.max(t(1, n, r), 2.5) * 1.15, Lmax = 0; for (var L2 = 1; L2 <= 40; L2++) if (t(L2, n, r) >= 1.96) Lmax = L2;
        plot(P.cv, { xmin: 1, xmax: 40, ymax: tmax, xlabel: 'largo de la ventana de eventos (días)', ylabel: 'estadístico t del CAR promedio', lines: [{ pts: xs, color: C.a, label: 'Tu configuración' }, { pts: [[1, 1.96], [40, 1.96]], color: C.d, dash: [6, 4], label: 't = 1,96' }, { pts: xs.map(function (p) { return [p[0], t(p[0], n, 0)]; }), color: C.c, dash: [2, 4], label: 'Sin correlación (ρ = 0)' }] });
        P.out.innerHTML = '<div class="stats">' + stat('t con ventana de 1 día', fmt(t0, 2), t0 >= 1.96 ? 'significativo al 5 %' : 'no significativo') + stat('Ventana más larga que aún da t ≥ 1,96', Lmax ? fmt(Lmax, 0) + ' días' : 'ninguna') + stat('Número efectivo de eventos', fmt(n / (1 + (n - 1) * r), 1), 'N / (1 + (N − 1) ρ)') + '</div>' +
          '<div class="note">El efecto ocurre un solo día, pero el CAR suma el ruido de todos los días de la ventana: alargarla agrega ruido sin agregar efecto, y el t cae con la raíz del largo. Más eventos ayudan, salvo que compartan fecha: la correlación entre eventos del mismo día reduce el número efectivo de eventos, y ignorarla infla el t. Por eso la guía recomienda ventanas cortas fijadas de antemano y portafolios por fecha. Retornos normales independientes con varianza diaria constante.</div>';
      };
    });
  };

  // 8. Escalonado: TWFE con efectos heterogéneos
  SIMS['did'] = function () {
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

  // 5. RD: ancho de banda
  SIMS['rd'] = function () {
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

  // Fusión con logit
  SIMS['merger'] = function () {
    return build('simulación de una fusión con logit', function (P) {
      var al = slider(P, 'Sensibilidad al precio α', 0.1, 1, 0.01, 0.3, 2), n = slider(P, 'Productos en el mercado N', 3, 12, 1, 5, 0), s0 = slider(P, 'Cuota del bien externo s₀', 0.1, 0.7, 0.01, 0.4, 2), p0 = slider(P, 'Precio pre-fusión', 5, 20, 0.5, 10, 1), ef = slider(P, 'Eficiencia de costos en los productos fusionados (%)', 0, 20, 1, 0, 0);
      P.render = function () {
        var a = al(), N = n(), o = s0(), p = p0(), e = ef() / 100, s = (1 - o) / N, m = 1 / (a * (1 - s)), mc = p - m;
        if (mc < 0) { P.out.innerHTML = '<div class="note">Con estos valores el costo marginal implícito sería negativo (margen ' + fmt(m, 2) + ' mayor que el precio). Sube α o el precio.</div>'; plot(P.cv, { xmax: 1, ymax: 1, cats: 1 }); return; }
        var d = []; for (var j = 0; j < N; j++) d.push(Math.log(s / o) + a * p);
        var pr = []; for (var j2 = 0; j2 < N; j2++) pr.push(p);
        var c = function (j) { return (j < 2 ? (1 - e) : 1) * mc; };
        for (var it = 0; it < 300; it++) {
          var ex = pr.map(function (x, j) { return Math.exp(d[j] - a * x); }), den = 1 + ex.reduce(function (u, v) { return u + v; }, 0), sh = ex.map(function (x) { return x / den; }), np = pr.slice();
          for (var j3 = 0; j3 < N; j3++) np[j3] = c(j3) + 1 / (a * (1 - (j3 < 2 ? sh[0] + sh[1] : sh[j3])));
          pr = pr.map(function (x, j) { return 0.5 * x + 0.5 * np[j]; });
        }
        var dm = (pr[0] / p - 1) * 100, dr = (pr[2] / p - 1) * 100, div = s / (1 - s), gup = div * m / p * 100;
        plot(P.cv, { cats: 1, xmax: 1, ymin: Math.min(0, dm, dr), ymax: Math.max(dm, dr, 1) * 1.3 + 0.2, ylabel: 'cambio del precio (%)', bars: [{ l: 'Productos fusionados', v: dm, color: C.d }, { l: 'Rivales', v: dr, color: C.a }] });
        P.out.innerHTML = '<div class="stats">' + stat('Margen pre-fusión', fmt(m / p * 100, 0) + ' %', 'costo implícito ' + fmt(mc, 2)) + stat('Razón de desvío entre los dos productos', fmt(div * 100, 1) + ' %') + stat('GUPPI (aprox.)', fmt(gup, 1) + ' %', 'desvío × margen') + stat('Cambio de precio, fusionados', fmt(dm, 1) + ' %') + stat('Cambio de precio, rivales', fmt(dr, 1) + ' %') + '</div>' +
          '<div class="note">Cuando se fusionan dos productos, la firma internaliza que parte de las ventas que pierde al subir un precio se van al otro producto, y sube ambos precios; los rivales responden subiendo algo. Una eficiencia de costos compensa parte del alza. El GUPPI (desvío × margen) da una señal rápida sin simular el equilibrio. Logit con productos simétricos y costos calibrados con la condición de primer orden; es una ilustración, no una estimación.</div>';
      };
    });
  };

  // Logit anidado: desvíos
  SIMS['nested'] = function () {
    return build('logit anidado: a quién se desvían las ventas', function (P) {
      var sg = slider(P, 'Parámetro de anidamiento σ', 0, 0.95, 0.01, 0.6, 2), G = slider(P, 'Número de nidos', 2, 6, 1, 3, 0), J = slider(P, 'Productos por nido', 2, 6, 1, 3, 0), s0 = slider(P, 'Cuota del bien externo s₀', 0.1, 0.7, 0.01, 0.3, 2);
      var calc = function (x, g, j, o) { var s = (1 - o) / (g * j), sjg = 1 / j, den = 1 / (1 - x) - x / (1 - x) * sjg - s, same = s * (x / (1 - x) * sjg + s) / (s * den), other = s / den, ds = (j - 1) * same, dd = (g - 1) * j * other; return { same: ds, other: dd, out: 1 - ds - dd, one: same }; };
      P.render = function () {
        var x = sg(), g = G(), j = J(), o = s0(), xs = [], r = calc(x, g, j, o);
        var L1 = [], L2 = [], L3 = []; for (var i = 0; i <= 95; i++) { var q = calc(i / 100, g, j, o); L1.push([i / 100, q.same * 100]); L2.push([i / 100, q.other * 100]); L3.push([i / 100, q.out * 100]); }
        plot(P.cv, { xmin: 0, xmax: 0.95, ymax: 100, xlabel: 'parámetro de anidamiento σ', ylabel: '% de las ventas que se desvían', lines: [{ pts: L1, color: C.a, label: 'A otros productos del mismo nido' }, { pts: L2, color: C.b, label: 'A otros nidos' }, { pts: L3, color: C.d, label: 'Al bien externo' }], points: [{ x: x, y: r.same * 100, color: C.a }] });
        P.out.innerHTML = '<div class="stats">' + stat('Desvío al mismo nido', fmt(r.same * 100, 0) + ' %', 'por competidor: ' + fmt(r.one * 100, 1) + ' %') + stat('Desvío a otros nidos', fmt(r.other * 100, 0) + ' %') + stat('Desvío al bien externo', fmt(r.out * 100, 0) + ' %') + '</div>' +
          '<div class="note">Con σ = 0 es el logit simple y las ventas se reparten en proporción a las cuotas (la propiedad IIA: un producto del mismo nido no es mejor sustituto que uno de otro). A medida que σ sube, los productos de un mismo nido se vuelven sustitutos más cercanos y el desvío se concentra ahí. Para fusiones esto importa: dos productos del mismo nido tienen mayor desvío entre sí y, por tanto, mayor presión alcista sobre el precio al fusionarse. Los desvíos no dependen de α ni del precio, solo de cuotas y σ.</div>';
      };
    });
  };


  // Control sintético: pesos de donantes y placebos
  SIMS['synth'] = function () {
    return build('control sintético: períodos pre, donantes y placebos', function (P) {
      var T0s = slider(P, 'Períodos pre-tratamiento T₀', 4, 40, 1, 20, 0), Js = slider(P, 'Donantes J', 5, 40, 1, 20, 0), sg = slider(P, 'Ruido idiosincrático σ', 0, 1.5, 0.05, 0.3, 2), ts = slider(P, 'Efecto verdadero final τ', 0, 5, 0.1, 3, 1);
      function proj(v) { var u = v.slice().sort(function (a, b) { return b - a; }), cs = 0, rho = 0, th = 0; for (var i = 0; i < u.length; i++) { cs += u[i]; if (u[i] - (cs - 1) / (i + 1) > 0) { rho = i + 1; th = (cs - 1) / (i + 1); } } return v.map(function (x) { return Math.max(0, x - th); }); }
      function weights(y, Y) { var J = Y.length, T = y.length, w = []; for (var j = 0; j < J; j++) w.push(1 / J);
        var v = []; for (var t = 0; t < T; t++) v.push(1); var lam = 1;
        for (var k = 0; k < 15; k++) { var z = Y.map(function (r) { var s = 0; for (var t2 = 0; t2 < T; t2++) s += r[t2] * v[t2]; return s; }), nv = []; for (var t3 = 0; t3 < T; t3++) { var s2 = 0; for (var j2 = 0; j2 < J; j2++) s2 += Y[j2][t3] * z[j2]; nv.push(s2); } var nr = Math.sqrt(nv.reduce(function (a, b) { return a + b * b; }, 0)) + 1e-12; lam = nr / Math.sqrt(v.reduce(function (a, b) { return a + b * b; }, 0)); v = nv.map(function (x) { return x / nr; }); }
        var st = 1 / (2 * lam + 1e-9);
        for (var it = 0; it < 400; it++) { var g = []; for (var j3 = 0; j3 < J; j3++) g.push(0); for (var t4 = 0; t4 < T; t4++) { var f = 0; for (var j4 = 0; j4 < J; j4++) f += w[j4] * Y[j4][t4]; var r = f - y[t4]; for (var j5 = 0; j5 < J; j5++) g[j5] += 2 * r * Y[j5][t4]; } w = proj(w.map(function (x, j) { return x - st * g[j]; })); }
        return w; }
      function rms(a) { return Math.sqrt(a.reduce(function (s, x) { return s + x * x; }, 0) / a.length); }
      P.render = function () {
        var T0 = T0s(), J = Js(), s = sg(), tau = ts(), K = 10, T = T0 + K, rd = seeded(7), nrm = function () { return Math.sqrt(-2 * Math.log(rd() + 1e-12)) * Math.cos(2 * Math.PI * rd()); };
        var f1 = [], f2 = [], a = 0, b = 0; for (var t = 0; t < T; t++) { a += nrm() * 0.5; b += nrm() * 0.5; f1.push(a); f2.push(b); }
        var units = []; for (var i = 0; i <= J; i++) { var l1 = i === 0 ? 0.5 : rd(), l2 = i === 0 ? 0.5 : rd(), tr = i === 0 ? 0.3 : rd() * 0.6, y = []; for (var t2 = 0; t2 < T; t2++) y.push(l1 * f1[t2] + l2 * f2[t2] + tr * t2 * 0.2 + s * nrm()); units.push(y); }
        var yt = units[0].slice(); for (var k = 0; k < K; k++) yt[T0 + k] += tau * (k + 1) / K;
        var Y = units.slice(1), w = weights(yt.slice(0, T0), Y.map(function (r) { return r.slice(0, T0); }));
        var syn = []; for (var t3 = 0; t3 < T; t3++) { var q = 0; for (var j = 0; j < J; j++) q += w[j] * Y[j][t3]; syn.push(q); }
        var gap = yt.map(function (v, t4) { return v - syn[t4]; }), pre = rms(gap.slice(0, T0)), post = rms(gap.slice(T0)), ratio = post / (pre + 1e-9), larger = 1;
        for (var d = 0; d < J; d++) { var yy = Y[d].slice(0, T0), others = Y.filter(function (_, m) { return m !== d; }).map(function (r) { return r.slice(0, T0); }), wd = weights(yy, others), gg = []; for (var t5 = 0; t5 < T; t5++) { var q2 = 0; for (var m = 0; m < J - 1; m++) q2 += wd[m] * (Y.filter(function (_, mm) { return mm !== d; })[m][t5]); gg.push(Y[d][t5] - q2); } if (rms(gg.slice(T0)) / (rms(gg.slice(0, T0)) + 1e-9) >= ratio) larger++; }
        var pval = larger / (J + 1), est = gap.slice(T0).reduce(function (x, y2) { return x + y2; }, 0) / K, tru = tau * (K + 1) / (2 * K), act = w.filter(function (x) { return x > 0.05; }).length;
        var pts = function (arr) { return arr.map(function (v, t6) { return [t6 + 1, v]; }); }, ymin = Math.min.apply(null, yt.concat(syn)), shift = ymin < 0 ? -ymin : 0;
        plot(P.cv, { xmin: 1, xmax: T, ymin: Math.min.apply(null, yt.concat(syn)) - 0.5, ymax: Math.max.apply(null, yt.concat(syn)) + 0.5, xlabel: 'período (el tratamiento empieza después de T₀)', ylabel: 'resultado', lines: [{ pts: pts(yt), color: C.b, label: 'Unidad tratada' }, { pts: pts(syn), color: C.a, label: 'Control sintético' }, { pts: [[T0 + 0.5, Math.min.apply(null, yt.concat(syn)) - 0.5], [T0 + 0.5, Math.max.apply(null, yt.concat(syn)) + 0.5]], color: C.d, dash: [4, 4], label: 'Inicio del tratamiento' }] });
        P.out.innerHTML = '<div class="stats">' + stat('RMSPE pre (calidad del ajuste)', fmt(pre, 2), 'donantes con peso > 5 %: ' + act) + stat('Efecto medio estimado', fmt(est, 2), 'verdadero: ' + fmt(tru, 2)) + stat('Razón RMSPE post/pre', fmt(ratio, 1)) + stat('p exacto por placebos', fmt(pval, 3), 'mínimo posible: ' + fmt(1 / (J + 1), 3)) + '</div>' +
          '<div class="note">Los donantes siguen dos factores comunes con cargas aleatorias y la unidad tratada está dentro de su casco convexo. Con pocos períodos pre o mucho ruido el ajuste empeora y el efecto estimado se aleja del verdadero; con pocos donantes el p exacto no puede bajar de 1/(J+1). Si el ajuste pre es malo, no interpretes la brecha. El efecto crece linealmente hasta τ en 10 períodos. Simulación con semilla fija; la guía usa 30 donantes y obtiene p = 0,032.</div>';
      };
    });
  };

  var slides = document.querySelectorAll('section.slide');
  var MAP = [['Estudio de eventos financiero: el orden', 'event'], ['Control sintético: el orden', 'synth'], ['DiD escalonado: código guía y resultado', 'did'], ['Regresión discontinua: código guía y resultado', 'rd'], ['Concentración, demanda y fusión: el orden', 'merger'], ['Nested logit y BLP con pyblp: el orden', 'nested']];
  [].forEach.call(slides, function (sl) {
    var h = sl.querySelector('h2'); if (!h) return;
    MAP.forEach(function (m) { if (h.textContent.indexOf(m[0]) === 0 && SIMS[m[1]]) h.after(SIMS[m[1]]()); });
  });
})();
