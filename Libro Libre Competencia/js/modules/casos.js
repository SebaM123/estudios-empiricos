// Pestaña "Casos": casos reales o de la literatura desarrollados paso a paso (hechos → pregunta → resolución → qué se aprende).
// Registro: DASH.addCasos('idCapitulo', [ () => ({ titulo, etiqueta, hechos, pregunta, pasos:[{t, h}], leccion, prueba }), ... ])
// Cada caso es una función para poder calcular los números al abrirlo.
(function () {
  const D = DASH, el = D.el;
  D.casosLib = {};
  D.addCasos = (id, arr) => { D.casosLib[id] = (D.casosLib[id] || []).concat(arr); };

  // Fuera de fórmulas, la coma decimal "{,}" (pensada para KaTeX) se escribe como ","
  const fx = h => String(h == null ? '' : h).split(/(\$\$[\s\S]*?\$\$|\$[^$\n]*\$)/).map((t, i) => (i % 2 ? t : t.replace(/\{,\}/g, ','))).join('');

  D.renderCasos = function (root, capId) {
    const lista = D.casosLib[capId] || [];
    const metas = lista.map(f => {
      const m = f();
      return Object.assign({}, m, { hechos: fx(m.hechos), pregunta: fx(m.pregunta), leccion: fx(m.leccion), prueba: fx(m.prueba), pasos: m.pasos.map(p => ({ t: fx(p.t), h: fx(p.h) })) });
    });
    let abierto = -1;
    const nav = el('div', { class: 'casos' }), body = el('div');
    root.append(el('p', { class: 'lead', html: 'Casos desarrollados: primero los <b>hechos</b>, luego la <b>pregunta</b>, y después la resolución <b>paso a paso</b> (revélala de a un paso para intentar antes). Los números de los modelos son ilustrativos: sirven para ver la lógica, no son los del trabajo original, salvo cuando se indica.' }), nav, body);

    function draw() {
      nav.replaceChildren(...metas.map((m, i) => el('button', { class: 'caso-btn' + (i === abierto ? ' on' : ''), onclick: () => { abierto = abierto === i ? -1 : i; draw(); } },
        el('span', { class: 'caso-n' }, String(i + 1)), el('span', { html: m.titulo + (m.etiqueta ? ' <small class="muted">· ' + m.etiqueta + '</small>' : '') }))));
      body.replaceChildren();
      if (abierto >= 0) { body.append(card(metas[abierto])); D.mate(body); }
    }

    function card(m) {
      let k = 0;
      const pasosEl = m.pasos.map((p, i) => el('div', { class: 'paso', style: 'display:none' },
        el('div', { class: 'paso-t', html: '<b>Paso ' + (i + 1) + '.</b> ' + p.t }), el('div', { class: 'paso-h', html: p.h })));
      const fin = el('div', { style: 'display:none' },
        m.leccion ? el('div', { class: 'intro resumen', html: '<h4>Qué se aprende</h4>' + m.leccion }) : null,
        m.prueba ? el('div', { class: 'note', html: '<b>Cómo cae en una prueba:</b> ' + m.prueba }) : null);
      const info = el('span', { class: 'muted' });
      const sig = el('button', { class: 'sec' }, 'Mostrar el primer paso');
      const todo = el('button', { class: 'sec' }, 'Mostrar todo');
      const reset = el('button', { class: 'sec' }, 'Ocultar pasos');
      const upd = () => {
        pasosEl.forEach((e, i) => { e.style.display = i < k ? '' : 'none'; });
        fin.style.display = k >= m.pasos.length ? '' : 'none';
        sig.textContent = k === 0 ? 'Mostrar el primer paso' : 'Mostrar el paso siguiente';
        sig.disabled = k >= m.pasos.length;
        info.textContent = k + ' de ' + m.pasos.length + ' pasos';
        D.mate(body);
      };
      sig.addEventListener('click', () => { if (k < m.pasos.length) k++; upd(); });
      todo.addEventListener('click', () => { k = m.pasos.length; upd(); });
      reset.addEventListener('click', () => { k = 0; upd(); });
      const c = el('section', { class: 'card caso' },
        el('div', { class: 'caso-h' }, el('h3', { html: m.titulo }), m.etiqueta ? el('span', { class: 'muted', html: m.etiqueta }) : null),
        el('div', { class: 'intro', html: '<h4>Los hechos</h4>' + m.hechos }),
        el('div', { class: 'enunciado', html: '<b>La pregunta.</b> ' + m.pregunta }),
        el('div', { class: 'btns' }, sig, todo, reset, info), ...pasosEl, fin);
      upd();
      return c;
    }
    draw();
  };
})();
