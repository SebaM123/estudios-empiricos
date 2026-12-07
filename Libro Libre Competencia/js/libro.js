// Estructura del libro: partes y capítulos. Cada capítulo tiene pestañas: Contenido | Contexto y autor | Ejercicios | Simulador.
// Un capítulo se registra con DASH.addCap({ id, parte, titulo, contenido, ctx, fams, casos, sims:[{nombre, modulo, opts}] }).
(function () {
  const D = DASH, el = D.el;
  D.PARTES = [
    'I. Estructuras de mercado', 'II. Poder de mercado y su medición', 'III. IO empírica', 'IV. Colusión', 'V. Fusiones',
    'VI. Estrategias de precios y conductas unilaterales', 'VII. Regulación y medio ambiente', 'VIII. Institucionalidad en Chile'
  ];
  // Capítulos aún no escritos (aparecen en el menú, sin enlace)
  D.PENDIENTES = {
  };
  D.caps = [];
  D.addCap = c => D.caps.push(c);
  // capítulos de una parte, ordenados por `orden` (por defecto 0) y luego por orden de registro
  // número global de capítulo (1..n) en el orden del libro
  D.numCap = id => { let n = 0; for (const p of D.PARTES) for (const c of D.capsDe(p)) { n++; if (c.id === id) return n; } return 0; };
  D.capsDe = parte => D.caps.map((c, i) => [c, i]).filter(x => x[0].parte === parte).sort((x, y) => ((x[0].orden || 0) - (y[0].orden || 0)) || (x[1] - y[1])).map(x => x[0]);

  const TABS = [['contenido', 'Contenido'], ['presentacion', 'Presentación'], ['casos', 'Casos'], ['contexto', 'Contexto y autor'], ['ejercicios', 'Ejercicios'], ['simulador', 'Simulador']];

  D.renderCap = function (root, id, tab) {
    const cap = D.caps.find(c => c.id === id);
    if (!cap) { root.append(el('p', {}, 'Capítulo no encontrado.')); return; }
    tab = tab || 'contenido';
    const idx = D.caps.filter(c => c.parte === cap.parte).indexOf(cap) + 1;
    const hay = {
      contenido: !!cap.contenido, contexto: !!(D.contextos && D.contextos[cap.ctx || cap.id]),
      ejercicios: !!(cap.fams && cap.fams.length), simulador: !!(cap.sims && cap.sims.length), presentacion: !!cap.contenido, casos: !!(D.casosLib && D.casosLib[cap.id] && D.casosLib[cap.id].length)
    };
    if (!hay[tab]) tab = 'contenido';
    root.append(el('div', { class: 'cap-sup' }, cap.parte),
      el('h2', { class: 't' }, cap.titulo));
    root.append(el('div', { class: 'tabs' }, ...TABS.filter(([k]) => hay[k]).map(([k, t]) =>
      el('a', { href: '#/cap/' + id + '/' + k, class: 'tab' + (k === tab ? ' on' : '') }, t))));
    const panel = el('div', { class: 'panel' });
    root.append(panel);

    if (tab === 'contenido') {
      // renumera los títulos de sección con el número global del capítulo: n.1, n.2, ...
      let html = cap.contenido || '<p class="lead">Contenido en redacción.</p>', j = 0; const nc = D.numCap(cap.id);
      html = html.replace(/<h3>\s*[0-9A-Z]+\.[0-9]+\s+/g, () => '<h3>' + nc + '.' + (++j) + ' ');
      const it = D.intros && D.intros[cap.id];
      if (it) {
        const lk = (it.r || []).map(([k, t]) => D.caps.find(c => c.id === k) ? `<a href="#/cap/${k}">${D.numCap(k)}. ${D.caps.find(c => c.id === k).titulo}</a> (${t})` : '').filter(Boolean);
        panel.append(el('div', { class: 'intro', html: `<h4>Antes de empezar</h4><dl><dt>Qué es</dt><dd>${it.q}</dd><dt>Por qué se estudia</dt><dd>${it.p}</dd><dt>Qué pregunta responde</dt><dd>${it.c}</dd>${lk.length ? '<dt>Conecta con</dt><dd>' + lk.join(' · ') + '</dd>' : ''}</dl>` }));
      }
      const nt = D.notacion && D.notacion[cap.id];
      if (nt) panel.append(el('details', { class: 'notacion', html: '<summary>Símbolos de este capítulo</summary><table class="cmp"><tbody>' + nt.map(([s, t]) => '<tr><td style="width:26%;font-weight:600">' + s + '</td><td>' + t + '</td></tr>').join('') + '</tbody></table>' }));
      panel.append(el('div', { class: 'libro', html }));
      const rs = D.resumenes && D.resumenes[cap.id];
      if (rs) panel.append(el('div', { class: 'intro resumen', html: '<h4>Ideas clave para repasar</h4><ul>' + rs.map(x => '<li>' + x + '</li>').join('') + '</ul>' }));
      D.mate(panel);
      const sig = TABS.filter(([k]) => hay[k] && k !== 'contenido')[0];
      if (sig) panel.append(el('div', { class: 'btns' }, el('a', { class: 'btn-link', href: '#/cap/' + id + '/' + (hay.ejercicios ? 'ejercicios' : sig[0]) }, 'Seguir a ' + (hay.ejercicios ? 'los ejercicios' : sig[1].toLowerCase()) + ' →')));
    } else if (tab === 'casos') {
      D.renderCasos(panel, id);
    } else if (tab === 'presentacion') {
      D.renderSlides(panel, id);
    } else if (tab === 'contexto') {
      panel.append(el('div', { class: 'card ctx', html: D.contextos[cap.ctx || cap.id] })); D.mate(panel);
    } else if (tab === 'ejercicios') {
      D.renderProblemas(panel, { fams: cap.fams, casos: cap.casos });
    } else if (tab === 'simulador') {
      panel.append(el('p', { class: 'lead' }, 'Mueve los parámetros y observa cómo cambia el equilibrio. Es la forma de ver lo que se derivó en el contenido.'));
      const sims = cap.sims; let cur = 0;
      const chips = el('div', { class: 'chips' }), box = el('div');
      const dibujar = () => {
        if (sims.length > 1) chips.replaceChildren(...sims.map((s, i) => el('button', { class: 'chip' + (i === cur ? ' on' : ''), onclick: () => { cur = i; D.plots.length = 0; dibujar(); } }, s.nombre)));
        box.replaceChildren();
        const m = D.modules.find(x => x.id === sims[cur].modulo);
        if (m) m.render(box, sims[cur].opts || {});
      };
      if (sims.length > 1) panel.append(chips);
      panel.append(box); dibujar();
    }
  };
})();
