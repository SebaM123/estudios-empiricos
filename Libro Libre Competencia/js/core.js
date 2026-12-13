// Núcleo: registro de módulos, helpers de DOM, sliders, gráficos canvas y almacenamiento.
(function () {
  const D = (window.DASH = { modules: [], plots: [] });

  // Un módulo = { id, seccion, titulo, render(contenedor) }
  D.register = m => D.modules.push(m);

  // Escapa < y > dentro de fórmulas $...$ para que el HTML no los tome por etiquetas (ej.: $c_1<c_2$).
  D.fixMath = h => String(h).replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g, m => /<\/?[a-zA-Z][^<>]*>/.test(m) ? m : m.replace(/</g, '\\lt ').replace(/>/g, '\\gt '));
  D.el = function (tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = D.fixMath(v);
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    kids.flat().forEach(c => { if (c != null) e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  };

  D.fmt = (x, d = 2) =>
    Number.isFinite(x) ? x.toLocaleString('es-CL', { minimumFractionDigits: d, maximumFractionDigits: d }) : '—';

  D.store = {
    get(k, def) { try { const v = localStorage.getItem('dlc:' + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
    set(k, v) { try { localStorage.setItem('dlc:' + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };

  // Slider con etiqueta y valor. Devuelve { el, get }
  D.slider = function ({ label, min, max, step = 1, value, onChange, dec = 0, hint }) {
    const out = D.el('output', {}, D.fmt(value, dec));
    const inp = D.el('input', { type: 'range', min, max, step, value });
    inp.addEventListener('input', () => { out.textContent = D.fmt(+inp.value, dec); onChange && onChange(+inp.value); });
    const el = D.el('label', { class: 'slider', title: hint || '' },
      D.el('span', { class: 'sl-top' }, D.el('span', { html: label }), out), inp);
    return { el, get: () => +inp.value };
  };

  // Tarjeta de métrica
  D.stat = (label, value, sub) =>
    D.el('div', { class: 'stat' }, D.el('div', { class: 'stat-l', html: label }),
      D.el('div', { class: 'stat-v' }, value), sub ? D.el('div', { class: 'stat-s', html: sub }) : null);

  // Gráfico de líneas/puntos en canvas.
  // o = { xmax, ymax, xlabel, ylabel, lines:[{pts,color,label,dash}], points:[{x,y,label,color}] }
  D.plot = function (canvas, o) {
    const dpr = window.devicePixelRatio || 1;
    const W = canvas.clientWidth, H = canvas.clientHeight;
    if (!W || !H) return;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const css = getComputedStyle(document.documentElement);
    const col = n => css.getPropertyValue(n).trim();
    const m = { l: 50, r: 16, t: 14, b: 40 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const X = x => m.l + (x / o.xmax) * pw, Y = y => m.t + ph - (y / o.ymax) * ph;
    g.clearRect(0, 0, W, H);
    g.font = '12px system-ui, sans-serif';
    g.lineWidth = 1;

    const ticks = max => {
      const raw = max / 5, p = Math.pow(10, Math.floor(Math.log10(raw)));
      const s = [1, 2, 2.5, 5, 10].map(k => k * p).find(v => v >= raw);
      const t = []; for (let v = 0; v <= max + 1e-9; v += s) t.push(v);
      return t;
    };
    g.fillStyle = col('--muted'); g.strokeStyle = col('--grid');
    g.textAlign = 'center'; g.textBaseline = 'top';
    ticks(o.xmax).forEach(v => {
      g.beginPath(); g.moveTo(X(v), m.t); g.lineTo(X(v), m.t + ph); g.stroke();
      g.fillText(D.fmt(v, v % 1 ? 1 : 0), X(v), m.t + ph + 5);
    });
    g.textAlign = 'right'; g.textBaseline = 'middle';
    ticks(o.ymax).forEach(v => {
      g.beginPath(); g.moveTo(m.l, Y(v)); g.lineTo(m.l + pw, Y(v)); g.stroke();
      g.fillText(D.fmt(v, v % 1 ? 1 : 0), m.l - 6, Y(v));
    });
    g.strokeStyle = col('--axis');
    g.beginPath(); g.moveTo(m.l, m.t); g.lineTo(m.l, m.t + ph); g.lineTo(m.l + pw, m.t + ph); g.stroke();
    g.fillStyle = col('--muted'); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (o.xlabel) g.fillText(o.xlabel, m.l + pw / 2, H - 6);
    if (o.ylabel) { g.save(); g.translate(13, m.t + ph / 2); g.rotate(-Math.PI / 2); g.fillText(o.ylabel, 0, 0); g.restore(); }

    g.save(); g.beginPath(); g.rect(m.l, m.t, pw, ph); g.clip();
    // áreas sombreadas (excedentes, pérdida de eficiencia, etc.): areas:[{pts,color,label,alpha}]
    (o.areas || []).forEach(a => {
      if (!a.pts || a.pts.length < 3) return;
      g.globalAlpha = a.alpha == null ? 0.35 : a.alpha; g.fillStyle = col(a.color);
      g.beginPath(); a.pts.forEach((p, i) => (i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])))); g.closePath(); g.fill();
      g.globalAlpha = 1;
    });
    (o.lines || []).forEach(l => {
      g.strokeStyle = col(l.color); g.lineWidth = 2; g.setLineDash(l.dash ? [6, 4] : []);
      g.beginPath(); l.pts.forEach((p, i) => (i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])))); g.stroke();
    });
    g.restore(); g.setLineDash([]);
    // etiquetas de las áreas en su centro de masa (si el área es suficientemente grande)
    (o.areas || []).forEach(a => {
      if (!a.pts || a.pts.length < 3 || !a.tag) return;
      let A = 0, cx = 0, cy = 0;
      for (let i = 0; i < a.pts.length; i++) {
        const [x0, y0] = a.pts[i], [x1, y1] = a.pts[(i + 1) % a.pts.length], k = x0 * y1 - x1 * y0;
        A += k; cx += (x0 + x1) * k; cy += (y0 + y1) * k;
      }
      if (Math.abs(A) < 1e-9) return;
      cx /= 3 * A; cy /= 3 * A;
      const area = Math.abs(A) / 2 / (o.xmax * o.ymax);
      if (area < 0.004) return;
      g.fillStyle = col('--text'); g.font = 'bold 12px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(a.tag, X(cx), Y(cy)); g.font = '12px system-ui, sans-serif';
    });
    (o.points || []).forEach(p => {
      g.fillStyle = col(p.color); g.beginPath(); g.arc(X(p.x), Y(p.y), 5, 0, 7); g.fill();
      if (p.label) { g.fillStyle = col('--text'); g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText(p.label, X(p.x) + 8, Y(p.y) - 6); }
    });
    // leyenda
    let lx = m.l + 10, ly = m.t + 14;
    g.textAlign = 'left'; g.textBaseline = 'middle';
    if (o.areas && o.areas.length) {   // con áreas, la leyenda va arriba a la derecha (la zona superior izquierda es la del excedente)
      const labs = [...(o.areas || []), ...(o.lines || [])].filter(x => x.label).map(x => g.measureText(x.label).width);
      lx = Math.max(m.l + 10, m.l + pw - (Math.max(0, ...labs) + 34));
    }
    (o.areas || []).filter(a => a.label).forEach(a => {
      g.globalAlpha = a.alpha == null ? 0.35 : a.alpha; g.fillStyle = col(a.color); g.fillRect(lx, ly - 6, 18, 12); g.globalAlpha = 1;
      g.fillStyle = col('--text'); g.fillText(a.label, lx + 24, ly); ly += 16;
    });
    (o.lines || []).filter(l => l.label).forEach(l => {
      g.strokeStyle = col(l.color); g.lineWidth = 2; g.setLineDash(l.dash ? [6, 4] : []);
      g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + 18, ly); g.stroke(); g.setLineDash([]);
      g.fillStyle = col('--text'); g.fillText(l.label, lx + 24, ly); ly += 16;
    });
  };

  // Registra un gráfico para redibujarlo al cambiar de tamaño
  D.bindPlot = (canvas, fn) => { const f = () => fn(); D.plots.push(f); f(); return f; };
  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => D.plots.forEach(f => f()), 80); });
})();
