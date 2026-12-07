// Ejercicios resueltos: casos (botones) -> [escenarios (botones)] -> preguntas con resolución desplegable.
// Cada familia vive en js/problemas/*.js: DASH.addFamilia({ id, nombre, casos:[{nombre, sel}], gen(sel) }).
// gen devuelve { titulo, enunciado, partes:[{enun, resp, sol}] } o, con tabs:true, partes = escenarios { nombre, preguntas:[{enun, resp, sol}] }.
// Se usa dentro de cada capítulo: DASH.renderProblemas(contenedor, { fams:[ids], casos:{idFamilia:[índices]} }).
(function () {
  const D = DASH, el = D.el;
  D.familias = D.familias || [];
  D.addFamilia = f => D.familias.push(f);

  // Aleatoriedad con semilla: el libro es estable; "otros números" cambia la semilla del caso
  D.rnd = Math.random;
  D.pick = a => a[Math.floor(D.rnd() * a.length)];
  function mulberry32(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hash(str) { let h = 7; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); }

  // Helpers de redacción
  D.L = (x, d = 2) => { const k = Math.pow(10, d); return String(Math.round(x * k) / k).replace('.', '{,}'); };
  D.eq = s => '<div class="eq">$$' + s + '$$</div>';
  D.par = s => '<p>' + s + '</p>';
  D.R = String.raw;

  // Referencias robustas entre capítulos: {{cap:id}} se reemplaza por el número global vigente.
  D.refs = function (node) {
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), xs = [];
    while (w.nextNode()) if (w.currentNode.nodeValue.indexOf('{{cap:') >= 0) xs.push(w.currentNode);
    xs.forEach(n => { n.nodeValue = n.nodeValue.replace(/\{\{cap:(\w+)\}\}/g, (_, id) => D.numCap ? D.numCap(id) : id); });
  };
  D.mate = function (node) {
    D.refs(node);
    if (window.renderMathInElement) renderMathInElement(node, {
      delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
      throwOnError: false
    });
  };
  const mate = D.mate;

  // Fuera de fórmulas, la coma decimal "{,}" (pensada para KaTeX) se escribe ","
  const fxc = h => String(h == null ? '' : h).split(/(\$\$[\s\S]*?\$\$|\$[^$\n]*\$)/).map((t, i) => (i % 2 ? t : t.replace(/\{,\}/g, ','))).join('');

  // Una pregunta: enunciado + botón que despliega la resolución. Devuelve { nodo, set }
  function pregunta(pt, letra) {
    const sol = el('div');
    let abierta = false;
    const btn = el('button', { class: 'sec' }, 'Ver resolución');
    const set = v => {
      abierta = v; btn.textContent = v ? 'Ocultar resolución' : 'Ver resolución';
      if (v && !sol.firstChild) {
        const res = (pt.resp || []).map(([lab, val]) => `<span class="rv">${lab} = <b>${D.fmt(val, 2)}</b></span>`).join(' · ');
        sol.append(el('div', { class: 'sol', html: fxc(pt.sol) + (res ? '<div class="resultado">Resultado: ' + res + '</div>' : '') }));
        mate(sol);
      }
      sol.style.display = v ? '' : 'none';
    };
    btn.addEventListener('click', () => set(!abierta));
    set(false);
    const nodo = el('div', { class: 'part' },
      el('div', { class: 'pt-enun', html: '<b>(' + letra + ')</b> ' + fxc(pt.enun) }),
      el('div', { class: 'btns' }, btn), sol);
    return { nodo, set };
  }
  const LETRAS = 'abcdefghijkl';

  D.renderProblemas = function (root, opts) {
    opts = opts || {};
    const fams = (opts.fams || D.familias.map(f => f.id)).map(id => D.familias.find(f => f.id === id)).filter(Boolean);
    if (!fams.length) { root.append(el('p', { class: 'lead' }, 'Aún no hay ejercicios para este capítulo.')); return; }
    const saved = D.store.get('libro', {});
    const seeds = saved.seeds || {};
    const save = () => D.store.set('libro', { seeds });
    let fam = fams[0], abierto = -1;
    const idxs = f => (opts.casos && opts.casos[f.id]) || f.casos.map((_, i) => i);

    const chips = el('div', { class: 'chips' }), lista = el('div', { class: 'casos' }), body = el('div');
    root.append(el('p', { class: 'lead' }, 'Abre un caso y luego la resolución de cada pregunta. Intenta resolverla primero. "Otros números" regenera el caso con parámetros distintos.'));
    if (fams.length > 1) root.append(chips);
    root.append(lista, body);

    function draw() {
      if (fams.length > 1) chips.replaceChildren(...fams.map(f => el('button', { class: 'chip' + (f.id === fam.id ? ' on' : ''),
        onclick: () => { fam = f; abierto = -1; draw(); } }, f.nombre)));
      lista.replaceChildren(...idxs(fam).map((i, k) => el('button', { class: 'caso-btn' + (i === abierto ? ' on' : ''),
        onclick: () => { abierto = abierto === i ? -1 : i; draw(); } },
        el('span', { class: 'caso-n' }, String(k + 1)), el('span', {}, fam.casos[i].nombre))));
      body.replaceChildren();
      if (abierto >= 0) { body.append(caso(fam.casos[abierto], abierto)); mate(body); }
    }

    function generar(c) {
      const key = fam.id + ':' + c.nombre;
      const prev = D.rnd;
      D.rnd = mulberry32(hash(key) + (seeds[key] || 0) * 7919);
      try { return { key, prob: fam.gen(c.sel) }; } finally { D.rnd = prev; }
    }
    function cabecera(prob, key, extras) {
      return el('div', { class: 'caso-h' }, el('h3', { html: prob.titulo }),
        el('div', { class: 'btns', style: 'margin:0' }, ...extras,
          el('button', { class: 'sec', onclick: () => { seeds[key] = (seeds[key] || 0) + 1; save(); draw(); } }, 'Otros números')));
    }

    function caso(c, i) {
      const { key, prob } = generar(c);
      if (prob.tabs) return casoTabs(prob, key, i);
      const ps = prob.partes.map((pt, k) => pregunta(pt, LETRAS[k]));
      return el('section', { class: 'card caso', id: 'caso-' + i },
        cabecera(prob, key, [
          el('button', { class: 'sec', onclick: () => ps.forEach(q => q.set(true)) }, 'Abrir todas'),
          el('button', { class: 'sec', onclick: () => ps.forEach(q => q.set(false)) }, 'Cerrar todas')]),
        el('div', { class: 'enunciado', html: fxc(prob.enunciado) }), ...ps.map(q => q.nodo));
    }

    // Cada parte es un escenario (botón); al elegirlo se listan sus preguntas típicas, cada una con su resolución
    function casoTabs(prob, key, i) {
      let sel = -1, ctxEsc = false;
      const botones = el('div', { class: 'chips escen' }), det = el('div');
      const pintar = () => {
        botones.replaceChildren(...prob.partes.map((pt, k) => el('button', { class: 'chip' + (k === sel ? ' on' : ''),
          onclick: () => { sel = sel === k ? -1 : k; ctxEsc = false; pintar(); } }, pt.nombre)));
        det.replaceChildren();
        if (sel < 0) return;
        const esc = prob.partes[sel];
        const ck = fam.id + ':' + esc.nombre, ctx = (D.contextos || {})[ck];
        const qs = (esc.preguntas || [esc]).map((pt, k) => pregunta(pt, LETRAS[k]));
        det.append(el('div', { class: 'escenario' },
          el('div', { class: 'caso-h' }, el('h4', { html: esc.nombre }),
            el('div', { class: 'btns', style: 'margin:0' },
              ctx ? el('button', { class: 'sec', onclick: () => { ctxEsc = !ctxEsc; pintar(); } }, ctxEsc ? 'Ocultar contexto' : 'Contexto y autor') : null,
              el('button', { class: 'sec', onclick: () => qs.forEach(q => q.set(true)) }, 'Abrir todas'),
              el('button', { class: 'sec', onclick: () => qs.forEach(q => q.set(false)) }, 'Cerrar todas'))),
          ctxEsc && ctx ? el('div', { class: 'card ctx', html: ctx }) : null,
          esc.intro ? el('div', { class: 'pt-enun', html: esc.intro }) : null,
          ...qs.map(q => q.nodo)));
        mate(det);
      };
      pintar();
      return el('section', { class: 'card caso', id: 'caso-' + i },
        cabecera(prob, key, []),
        el('div', { class: 'enunciado', html: fxc(prob.enunciado) }),
        el('p', { class: 'lead', style: 'margin:8px 0' }, 'Elige el escenario:'), botones, det);
    }
    draw();
  };
})();
