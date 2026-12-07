// Estudios de mercado de la FNE: cada estudio se escribe una sola vez como datos y de ahí salen su capítulo (resumen), su presentación de clase,
// su "caso" paso a paso y su ficha de fuentes. D.addEstudio(datos) registra todo. Sin signos de peso en los textos (se confunden con fórmulas).
(function () {
  const D = DASH, PX = 'X. Estudios de mercado de la FNE';
  D.estudiosFNE = [];
  if (D.PARTES.indexOf(PX) < 0) D.PARTES.push(PX);
  D.PX_ESTUDIOS = PX;
  const li = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  const ol = a => '<ol>' + a.map(x => '<li>' + x + '</li>').join('') + '</ol>';
  const links = (f) => (f || []).map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);

  D.addEstudio = function (e) {
    D.estudiosFNE.push(e);
    const tit = e.codigo + ' · ' + e.nombre;
    const fechas = e.fechas || {};
    const filas = [['Código', e.codigo], ['Hipótesis de falta de competencia', e.hip], ['Minuta de lanzamiento / inicio', fechas.inicio || '—'], ['Informe preliminar', fechas.prelim || '—'], ['Informe final', fechas.final || '—'], ['Cierre y recomendaciones', fechas.cierre || '—'], ['Mercado y alcance', e.alcance || '—']]
      .map(([a, b]) => `<tr><td style="width:28%;font-weight:600">${a}</td><td>${b}</td></tr>`).join('');

    let h = `<h3>EM.1 Ficha del estudio</h3><table class="cmp"><tbody>${filas}</tbody></table>`;
    if (e.estado) h += `<p class="nota">${e.estado}</p>`;
    h += `<h3>EM.2 El mercado y por qué se estudió</h3>${e.mercado.map(p => '<p>' + p + '</p>').join('')}`;
    h += `<h3>EM.3 Datos y métodos</h3>${li(e.datos)}${e.metodos ? '<h4>Métodos de análisis</h4>' + li(e.metodos) : ''}`;
    h += `<h3>EM.4 Hallazgos</h3>${(e.hallazgos || []).map(b => (b.t ? '<h4>' + b.t + '</h4>' : '') + li(b.ul)).join('')}`;
    if (e.limitantes && e.limitantes.length) h += `<h3>EM.5 Limitantes a la competencia que identifica</h3>${ol(e.limitantes)}`;
    h += `<h3>EM.6 Recomendaciones</h3>${e.recomendaciones.length ? ol(e.recomendaciones) : '<p>El estudio no formula todavía recomendaciones: está en curso.</p>'}`;
    h += `<h3>EM.7 Seguimiento y resultado</h3>${li(e.seguimiento)}`;
    h += `<h3>EM.8 Análisis económico: qué conceptos del libro explican el caso</h3>${li((e.conceptos || []).map(([id, t]) => `<b>{{cap:${id}}}.</b> ${t}`))}`;
    h += `<h3>EM.9 Qué opinar del estudio (virtudes, límites y qué agregaría)</h3>`;
    h += `<p><b>Virtudes.</b></p>${li(e.opinion.v)}<p><b>Límites o cuidados al interpretar.</b></p>${li(e.opinion.l)}<p><b>Qué agregaría.</b></p>${li(e.opinion.a)}`;
    h += `<h3>EM.10 Preguntas para discutir</h3>${ol(e.preguntas)}`;
    h += `<h3>EM.11 Documentos oficiales</h3><p>${links(e.fuentes).join(' · ')}</p><p class="nota">Resumen elaborado a partir de los documentos de la División de Estudios de Mercado de la FNE (informe final o resumen ejecutivo, resolución de inicio y de cierre). Las cifras están tal como figuran en esos documentos; revisa el original antes de citarlas.</p>`;

    D.addCap({ id: e.id, parte: PX, titulo: tit, ctx: e.id, contenido: h });

    D.contextos = D.contextos || {};
    D.contextos[e.id] = `<h5>Quién y cuándo</h5><p>Estudio ${e.codigo} de la División de Estudios de Mercado de la Fiscalía Nacional Económica. ${e.cuando}</p>
      <h5>Qué es un estudio de mercado</h5><p>Es un análisis sectorial de oficio que parte de una hipótesis de falta de competencia, recoge información (oficios, encuestas, entrevistas, bases administrativas), analiza el diagnóstico y las limitantes, y termina en recomendaciones: normativas al Ejecutivo, recomendaciones a agentes de mercado o, si hay indicios, el inicio de una investigación. No sanciona.</p>
      <h5>Asesores y fuentes</h5><p>${e.asesores || 'Ver el informe final.'}</p>
      <h5>Documentos</h5><p>${links(e.fuentes).join(' · ')}</p>`;

    if (D.intros) D.intros[e.id] = { q: e.intro.q, p: e.intro.p, c: e.intro.c, r: (e.conceptos || []).slice(0, 4).map(([id, t]) => [id, t.split('.')[0].slice(0, 60)]) };
    if (D.resumenes) D.resumenes[e.id] = e.claves;

    // Presentación de clase generada desde los datos
    const trozos = (a, n) => { const r = []; for (let i = 0; i < a.length; i += n) r.push(a.slice(i, i + n)); return r; };
    const S = [];
    S.push({ sec: 'Contexto' });
    S.push({ t: 'El mercado y por qué se estudió', b: [{ ul: e.slide.contexto }] });
    S.push({ t: 'Hipótesis de falta de competencia', b: [{ p: e.hip }, { ul: e.slide.motivos || [] }] });
    S.push({ sec: 'Datos y métodos' });
    S.push({ t: 'Qué información se usó', b: [{ ul: e.slide.datos }] });
    S.push({ sec: 'Hallazgos' });
    const hall = e.slide.hallazgos;
    hall.forEach((b, i) => S.push({ t: b.t || ('Hallazgos' + (hall.length > 1 ? ' (' + (i + 1) + ')' : '')), b: [{ ul: b.ul }].concat(b.res ? [{ res: b.res }] : []) }));
    if (e.limitantes && e.limitantes.length) { S.push({ sec: 'Limitantes a la competencia' }); trozos(e.limitantes, 3).forEach((g, i) => S.push({ t: 'Limitantes' + (i ? ' (cont.)' : ''), b: [{ ol: g }] })); }
    if (e.recomendaciones.length) { S.push({ sec: 'Recomendaciones' }); trozos(e.recomendaciones, 4).forEach((g, i) => S.push({ t: 'Qué propone la FNE' + (i ? ' (cont.)' : ''), b: [{ ol: g }] })); }
    S.push({ sec: 'Seguimiento' }); S.push({ t: 'Qué pasó después', b: [{ ul: e.seguimiento }] });
    S.push({ sec: 'Análisis económico' });
    S.push({ t: 'Conceptos que explican el caso', b: [{ tab: { h: ['Capítulo', 'Idea'], r: (e.conceptos || []).map(([id, t]) => [(D.caps.find(c => c.id === id) || { titulo: id }).titulo, t]) } }] });
    S.push({ t: 'Qué opinar: virtudes y límites', b: [{ cols: [[{ p: '<b>Virtudes</b>' }, { ul: e.opinion.v }], [{ p: '<b>Límites</b>' }, { ul: e.opinion.l }]] }] });
    S.push({ t: 'Qué agregaría', b: [{ ul: e.opinion.a }] });
    S.push({ sec: 'Cierre' });
    S.push({ t: 'Lección económica', b: [{ res: e.leccion }] });
    S.push({ t: 'Preguntas para discutir en clase', b: [{ ol: e.preguntas }] });
    D.slides = D.slides || {};
    D.slides[e.id] = { titulo: tit, subtitulo: e.subtitulo, slides: S };

    // "Caso" paso a paso para repasar el razonamiento
    const nz = a => a.map(x => x.replace(/<[^>]+>/g, '') ? x : x);
    D.addCasos(e.id, [() => ({
      titulo: 'Cómo se razona este estudio, paso a paso',
      etiqueta: e.codigo,
      hechos: '<p>' + e.mercado[0] + '</p>',
      pregunta: 'Si te piden explicar este estudio en una entrevista o en una clase: ¿cuál era el problema, qué se hizo, qué se encontró, qué se recomendó y qué opinas?',
      pasos: [
        { t: 'El problema (hipótesis).', h: '<p>' + e.hip + '</p>' + li(e.slide.motivos || []) },
        { t: 'Qué datos y métodos.', h: li(e.slide.datos) },
        { t: 'El diagnóstico.', h: li((e.hallazgos || []).flatMap(b => b.ul).slice(0, 7)) },
        { t: 'Las limitantes.', h: e.limitantes && e.limitantes.length ? ol(e.limitantes) : '<p>No aplica todavía.</p>' },
        { t: 'Las recomendaciones.', h: e.recomendaciones.length ? ol(e.recomendaciones.slice(0, 6)) : '<p>En curso.</p>' },
        { t: 'Tu opinión.', h: '<p><b>Virtudes:</b></p>' + li(e.opinion.v) + '<p><b>Límites:</b></p>' + li(e.opinion.l) + '<p><b>Qué agregarías:</b></p>' + li(e.opinion.a) }
      ],
      leccion: '<p>' + e.leccion + '</p>',
      prueba: li(e.preguntas.slice(0, 3))
    })]);
  };
})();
