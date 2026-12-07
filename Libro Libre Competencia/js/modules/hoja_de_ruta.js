// Hoja de ruta del libro: estado por capítulo. Edita este archivo para marcar avances.
// Estado: contenido (texto), ejercicios (resueltos), simulador (al final del capítulo).
DASH.register({
  id: 'ruta', seccion: 'Proyecto', titulo: 'Hoja de ruta',
  render(root) {
    const D = DASH, el = D.el;
    const SI = '✓', NO = '·';
    const SEC = [
      ['I. Estructuras de mercado', [
        ['Competencia perfecta', SI, SI, SI],
        ['Monopolio y discriminación de precios', SI, SI, SI],
        ['La firma, los costos y las fusiones', SI, SI, SI],
        ['Monopsonio y firma dominante', SI, SI, SI],
        ['Oligopolio: Cournot, Bertrand y Stackelberg', SI, SI, SI],
        ['Diferenciación de productos', SI, SI, SI],
        ['Capacidades y funciones de oferta (Kreps–Scheinkman)', SI, SI, SI],
        ['Un mismo mercado, distintas estructuras', SI, SI, SI]]],
      ['II. Poder de mercado y su medición', [
        ['Lerner, elasticidad y concentración', SI, SI, SI]]],
      ['III. IO empírica (ApunteOrg)', [
        ['Mapa de la IO empírica: evolución, qué modelo usar y limitaciones', SI, SI, SI],
        ['NEIO: demanda, oferta y conducta con bienes homogéneos', SI, SI, SI],
        ['Modelo logit', SI, SI, SI],
        ['Logit anidado', SI, SI, SI],
        ['Coeficientes aleatorios (BLP)', SI, SI, SI],
        ['Oferta, conducta y fusiones con diferenciación', SI, SI, SI],
        ['Herramientas econométricas y numéricas', SI, SI, SI], ['Funciones de producción y productividad', SI, SI, NO], ['Aplicaciones: conducta, pass-through y colusión', SI, SI, NO]]],
      ['IV. Colusión', [['Juegos repetidos, castigos y multas', SI, SI, NO]]],
      ['V. Fusiones', [['Control de fusiones: HHI, unilaterales, eficiencias, mercado relevante', SI, SI, NO]]],
      ['VI. Estrategias de precios y conductas unilaterales (ApunteFalla, Montero)', [
        ['Relaciones verticales: doble marginalización y negociación', SI, SI, SI],
        ['Restricciones verticales y crítica de Chicago', SI, SI, NO], ['Exclusividad y rebates', SI, SI, SI],
        ['Depredación, precio límite y costos de los rivales', SI, SI, SI], ['Bundling y discriminación de precios avanzada', SI, SI, SI], ['Tying y bundling', SI, SI, SI], ['Must-have y loss leading', SI, SI, SI]]],
      ['VII. Regulación y medio ambiente', [
        ['Externalidades: impuesto o cuota', SI, SI, SI], ['Permisos, poder de mercado y fugas', SI, SI, SI], ['Transporte y revisiones técnicas', SI, SI, NO], ['Monopolio natural y regulación', SI, SI, SI],
        ['Mecanismos bajo información privada y fondos públicos', SI, SI, NO], ['Cooperación climática: clubes y bien público global', SI, SI, SI]]],
      ['VIII. Institucionalidad en Chile', [['El sistema de libre competencia en Chile', SI, SI, SI], ['Estudios de mercado de la FNE (los once)', SI, SI, NO]]],
      ['IX. Información, dinámica e innovación (Carlton y Perloff)', [['Información, calidad y publicidad', SI, SI, SI], ['Bienes durables y decisiones en el tiempo', SI, SI, NO], ['Patentes, innovación y competencia', SI, SI, NO], ['Comercio internacional, dumping y política estratégica', SI, SI, NO]]]
    ];
    root.append(el('h2', { class: 't' }, 'Hoja de ruta'),
      el('p', { class: 'lead' }, 'Estado de cada capítulo del libro. Cada uno tiene contenido, ejercicios resueltos y, al final, un simulador.'));
    SEC.forEach(([parte, caps]) => {
      root.append(el('div', { class: 'card', style: 'margin-bottom:14px' }, el('h3', {}, parte),
        el('table', {}, el('thead', {}, el('tr', {}, el('th', {}, 'Capítulo'), el('th', {}, 'Contenido'), el('th', {}, 'Ejercicios'), el('th', {}, 'Simulador'))),
          el('tbody', {}, ...caps.map(([t, a, b, c]) => el('tr', {}, el('td', {}, t), el('td', {}, a), el('td', {}, b), el('td', {}, c)))))));
    });
  }
});
