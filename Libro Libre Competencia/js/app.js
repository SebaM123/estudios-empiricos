// Router por hash: #/cap/<id>[/<pestaña>] y #/ruta. Menú lateral por partes y capítulos.
(function () {
  const D = DASH, el = D.el;
  const nav = document.getElementById('nav'), main = document.getElementById('main');

  function buildNav(cur) {
    nav.replaceChildren(el('h1', {}, 'Libre Competencia e Organización Industrial', el('small', {}, 'Libro de estudio')));
    nav.append(el('h2', {}, 'Inicio'), el('a', { href: '#/arbol', class: cur === 'arbol' ? 'on' : '' }, 'Mapa de la competencia'), el('a', { href: '#/glosario', class: cur === 'glosario' ? 'on' : '' }, 'Notación y glosario'));
    D.PARTES.forEach(parte => {
      const caps = D.capsDe(parte), pend = (D.PENDIENTES[parte] || []);
      if (!caps.length && !pend.length) return;
      nav.append(el('h2', {}, parte));
      caps.forEach(c => nav.append(el('a', { href: '#/cap/' + c.id, class: c.id === cur ? 'on' : '' }, D.numCap(c.id) + '. ' + c.titulo)));
      pend.forEach(t => nav.append(el('span', { class: 'pend' }, t + ' · en redacción')));
    });
    nav.append(el('h2', {}, 'Proyecto'), el('a', { href: '#/ruta', class: cur === 'ruta' ? 'on' : '' }, 'Hoja de ruta'));
  }

  function route() {
    const h = location.hash.replace(/^#\/?/, '').split('/');
    D.plots.length = 0;
    main.replaceChildren();
    if (h[0] === 'glosario') {
      buildNav('glosario');
      D.modules.find(m => m.id === 'glosario').render(main);
    } else if (h[0] === 'arbol' || h[0] === '') {
      buildNav('arbol');
      D.modules.find(m => m.id === 'arbol').render(main);
    } else if (h[0] === 'ruta') {
      buildNav('ruta');
      D.modules.find(m => m.id === 'ruta').render(main);
    } else {
      const id = h[0] === 'cap' && h[1] ? h[1] : D.caps[0].id;
      const cap = D.caps.find(c => c.id === id) || D.caps[0];
      buildNav(cap.id);
      D.renderCap(main, cap.id, h[2]);
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
