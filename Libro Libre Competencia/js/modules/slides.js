// Presentaciones dentro de cada capítulo, con el diseño de la presentación de tesis (Beamer Warsaw, 4:3, azul FEN U. de Chile).
// Visor HTML, impresión a PDF y exportación a LaTeX Beamer (tema Warsaw, mismo preámbulo que la tesis).
// D.slides[id] = { titulo, subtitulo, slides: [ ... ] }. Bloques: {p}, {ul}, {ol}, {eq}, {res}, {def}, {ej}, {nota}, {tab:{h,r}}, {cols:[[..],[..]]}; {sec:'Sección'} marca una sección (no es diapositiva).
// Texto en línea: <b>, <i>, <a> (destacado en naranja) y fórmulas $...$.
(function () {
  const D = DASH, el = D.el;
  D.slides = D.slides || {};
  const AUTOR = 'Juan Sebastián Mejías Puga', INST1 = 'Facultad de Economía y Negocios', INST2 = 'Universidad de Chile';
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fecha = () => { const d = new Date(); return MESES[d.getMonth()].replace(/^./, c => c.toUpperCase()) + ' de ' + d.getFullYear(); };

  const fx = t => String(t).replace(/<a>/g, '<span class="s-al">').replace(/<\/a>/g, '</span>');
  function bloque(b) {
    if (b.p) return `<p>${fx(b.p)}</p>`;
    if (b.ul) return '<ul>' + b.ul.map(x => `<li>${fx(x)}</li>`).join('') + '</ul>';
    if (b.ol) return '<ol>' + b.ol.map(x => `<li>${fx(x)}</li>`).join('') + '</ol>';
    if (b.eq) return `<div class="s-eq">$$${b.eq}$$</div>`;
    if (b.res) return `<div class="s-box s-res"><b>Resultado</b><span class="s-bt">${fx(b.res)}</span></div>`;
    if (b.def) return `<div class="s-box s-def"><b>Definición</b><span class="s-bt">${fx(b.def)}</span></div>`;
    if (b.ej) return `<div class="s-box s-ej"><b>Ejemplo</b><span class="s-bt">${fx(b.ej)}</span></div>`;
    if (b.nota) return `<p class="s-nota">${fx(b.nota)}</p>`;
    if (b.tab) return '<table class="s-tab"><thead><tr>' + b.tab.h.map(x => `<th>${x}</th>`).join('') + '</tr></thead><tbody>' + b.tab.r.map(r => '<tr>' + r.map(x => `<td>${x}</td>`).join('') + '</tr>').join('') + '</tbody></table>';
    if (b.cols) return '<div class="s-cols">' + b.cols.map(c => '<div>' + c.map(bloque).join('') + '</div>').join('') + '</div>';
    return '';
  }
  // Lista de diapositivas reales (portada, agenda y contenido) con la sección de cada una
  function armar(deck) {
    const secs = deck.slides.filter(s => s.sec).map(s => s.sec), out = [{ tipo: 'portada', sec: -1 }];
    if (secs.length) out.push({ tipo: 'agenda', t: 'Agenda', sec: -1 });
    let cur = -1;
    deck.slides.forEach(s => { if (s.sec) { cur++; return; } out.push(Object.assign({ tipo: 'normal', sec: cur }, s)); });
    return { S: out, secs };
  }
  function slideHtml(s, i, N, deck, secs) {
    const lim = x => x.replace(/<[^>]+>/g, '').replace(/\$[^$]*\$/g, '').replace(/\s+/g, ' ').trim();
    const nav = secs.length > 6 ? (s.sec >= 0 ? `<span class="on">${s.sec + 1}/${secs.length} · ${lim(secs[s.sec])}</span>` : '') : secs.map((x, j) => `<span class="${j === s.sec ? 'on' : ''}">${lim(x)}</span>`).join('');
    const foot = `<div class="s-foot"><div class="a">${AUTOR}</div><div>${deck.titulo}</div><div class="n">${i + 1}/${N}</div></div>`;
    if (s.tipo === 'portada') return `<div class="s-cover"><div class="tit">${deck.titulo}${deck.subtitulo ? ': ' + deck.subtitulo : ''}</div><div class="au">${AUTOR}<small>Libre competencia e organización industrial</small></div><div class="in">${INST1}<br>${INST2}</div><div class="fe">${fecha()}</div></div>`;
    const top = `<div class="s-top">${nav}</div>`;
    if (s.tipo === 'agenda') return top + `<h3 class="s-h">Agenda</h3><div class="s-body"><ol class="s-agenda">${secs.map(x => `<li>${x}</li>`).join('')}</ol></div>` + foot;
    return top + `<h3 class="s-h">${s.t}</h3><div class="s-body">${(s.b || []).map(bloque).join('')}</div>` + foot;
  }

  D.renderSlides = function (root, id) {
    const deck = D.deckFor(id);
    if (!deck) { root.append(el('p', {}, 'Sin presentación para este capítulo todavía.')); return; }
    const { S, secs } = armar(deck); let k = 0;
    const stage = el('div', { class: 'slide' }), cont = el('span', { class: 'sl-cont' });
    const frame = el('div', { class: 'slide-frame' }, stage);
    function show(n) {
      k = Math.max(0, Math.min(S.length - 1, n));
      stage.innerHTML = D.fixMath(slideHtml(S[k], k, S.length, deck, secs)); D.mate(stage);
      cont.textContent = (k + 1) + ' / ' + S.length;
      grid.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === k));
    }
    const grid = el('div', { class: 'sl-grid' }, ...S.map((s, i) => el('button', { onclick: () => show(i) }, (i + 1) + '. ' + (s.tipo === 'portada' ? 'Portada' : s.t.replace(/\$[^$]*\$/g, '…')))));
    const barra = el('div', { class: 'sl-bar' },
      el('button', { onclick: () => show(k - 1) }, '◀ Anterior'), cont, el('button', { onclick: () => show(k + 1) }, 'Siguiente ▶'), el('span', { style: 'flex:1' }),
      el('button', { onclick: () => { if (frame.requestFullscreen) frame.requestFullscreen(); } }, 'Pantalla completa'),
      el('button', { onclick: () => imprimir(deck) }, 'Imprimir / PDF'),
      el('button', { onclick: () => descargarTex(id) }, 'Descargar LaTeX (.tex)'));
    root.append(el('p', { class: 'lead' }, 'Presentación del tema con las derivaciones, en el formato de tu presentación de tesis (Beamer, tema Warsaw). Avanza con las flechas del teclado. Puedes imprimirla a PDF o descargar el código LaTeX para editarla y compilarla.'), barra, frame, el('details', { class: 'notacion' }, el('summary', {}, 'Índice de diapositivas'), grid));
    frame.tabIndex = 0;
    const onKey = e => { if (!document.body.contains(frame)) { document.removeEventListener('keydown', onKey); return; } if (e.key === 'ArrowRight' || e.key === 'PageDown') { show(k + 1); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'PageUp') { show(k - 1); e.preventDefault(); } };
    document.addEventListener('keydown', onKey);
    show(0);
  };

  function imprimir(deck) {
    const { S, secs } = armar(deck), box = el('div', { class: 'print-deck' });
    S.forEach((s, i) => box.append(el('div', { class: 'slide print-slide', html: slideHtml(s, i, S.length, deck, secs) })));
    document.body.append(box); D.mate(box); document.body.classList.add('imprimiendo');
    setTimeout(() => { window.print(); setTimeout(() => { box.remove(); document.body.classList.remove('imprimiendo'); }, 500); }, 400);
  }


  // ---------- Presentación automática a partir del capítulo (si no hay una hecha a mano) ----------
  const limpia = h => String(h).replace(/<a\b[^>]*>([\s\S]*?)<\/a>/g, '$1').replace(/<\/?(span|div|p|small|sup|sub|u|code)\b[^>]*>/g, '').replace(/<(\/?)(strong)>/g, '<$1b>').replace(/<(\/?)(em)>/g, '<$1i>')
    .replace(/\$\$([\s\S]*?)\$\$/g, (_, m) => '$\\displaystyle ' + m + '$').replace(/<b>[^<]{1,40}\.<\/b>\s*/, '').replace(/\s+/g, ' ').trim();
  const peso = b => b.p ? 1 + (b.p.length / 95) : b.ul || b.ol ? (b.ul || b.ol).reduce((a, x) => a + 1 + x.length / 85, 0) : b.eq ? 3 : (b.res || b.def || b.ej) ? 2 + (b.res || b.def || b.ej).length / 85 : b.nota ? 1 + b.nota.length / 110 : b.tab ? 1.4 * (b.tab.r.length + 1) * (b.tab.r.some(r => r.some(x => x.length > 38)) ? 2 : 1) : 4;
  function convertir(html) {
    const tpl = document.createElement('template'); tpl.innerHTML = D.fixMath(html); const out = [];
    const texto = txt => { const re = /\$\$([\s\S]*?)\$\$/g; let ult = 0, m; while ((m = re.exec(txt))) { const antes = txt.slice(ult, m.index).trim(); if (antes) out.push({ p: limpia(antes) }); out.push({ eq: m[1].trim() }); ult = re.lastIndex; } const resto = txt.slice(ult).trim(); if (resto) out.push({ p: limpia(resto) }); };
    tpl.content.childNodes.forEach(n => {
      if (n.nodeType === 3) { if (n.nodeValue.trim()) texto(n.nodeValue); return; }
      if (n.nodeType !== 1) return;
      const tg = n.tagName.toLowerCase(), cl = n.className || '';
      if (tg === 'h3') return;
      if (tg === 'h4' || tg === 'h5') out.push({ p: '<b>' + limpia(n.innerHTML) + '</b>' });
      else if (tg === 'p') { if (/nota/.test(cl)) out.push({ nota: limpia(n.innerHTML) }); else texto(n.innerHTML); }
      else if (tg === 'ul' || tg === 'ol') out.push({ [tg]: [...n.children].map(li => limpia(li.innerHTML)) });
      else if (tg === 'div' && /\bres\b/.test(cl)) out.push({ res: limpia(n.innerHTML) });
      else if (tg === 'div' && /\bdef\b/.test(cl)) out.push(/Ejemplo/i.test(n.innerHTML.slice(0, 40)) ? { ej: limpia(n.innerHTML) } : { def: limpia(n.innerHTML) });
      else if (tg === 'table') { const h = [...n.querySelectorAll('thead th')].map(x => limpia(x.innerHTML)); const r = [...n.querySelectorAll('tbody tr')].map(tr => [...tr.children].map(x => limpia(x.innerHTML))); if (h.length) out.push({ tab: { h, r } }); else if (r.length) out.push({ tab: { h: r[0], r: r.slice(1) } }); }
      else if (tg === 'details') return;
      else { const t = limpia(n.innerHTML); if (t) out.push({ p: t }); }
    });
    return out;
  }
  function autoDeck(cap) {
    const sl = [], tpl = document.createElement('template'); tpl.innerHTML = D.fixMath(cap.contenido || '');
    const it = D.intros && D.intros[cap.id], nt = D.notacion && D.notacion[cap.id], rs = D.resumenes && D.resumenes[cap.id];
    if (it) sl.push({ t: 'Antes de empezar', b: [{ ul: ['<b>Qué es.</b> ' + limpia(it.q), '<b>Por qué se estudia.</b> ' + limpia(it.p), '<b>Qué pregunta responde.</b> ' + limpia(it.c)] }] });
    if (nt) sl.push({ t: 'Símbolos de este tema', b: [{ tab: { h: ['Símbolo', 'Significa'], r: nt.map(([a, b]) => [a, limpia(b)]) } }] });
    // dividir el HTML por <h3>
    const nodos = [...tpl.content.childNodes]; let cur = null; const secciones = [];
    nodos.forEach(n => { if (n.nodeType === 1 && n.tagName === 'H3') { cur = { t: limpia(n.innerHTML).replace(/^[0-9A-Z]+\.[0-9]+\s+/, ''), html: '' }; secciones.push(cur); } else if (cur) cur.html += n.nodeType === 1 ? n.outerHTML : (n.nodeValue || ''); });
    secciones.forEach(sc => {
      sl.push({ sec: sc.t });
      const bl = convertir(sc.html), grupos = []; let grupo = [], w = 0;
      bl.forEach(b => { const p = peso(b); if (grupo.length && w + p > 11.5) { grupos.push({ g: grupo, w }); grupo = []; w = 0; } grupo.push(b); w += p; });
      if (grupo.length) grupos.push({ g: grupo, w });
      for (let i = grupos.length - 1; i > 0; i--) if (grupos[i].w < 5 && grupos[i - 1].w + grupos[i].w <= 15.5) { grupos[i - 1].g = grupos[i - 1].g.concat(grupos[i].g); grupos[i - 1].w += grupos[i].w; grupos.splice(i, 1); }
      grupos.forEach((x, n) => sl.push({ t: sc.t + (n ? ' (cont.)' : ''), b: x.g }));
    });
    if (rs) sl.push({ sec: 'Ideas clave' }, { t: 'Ideas clave para repasar', b: [{ ol: rs.map(limpia) }] });
    return { titulo: cap.titulo, subtitulo: '', slides: sl, auto: true };
  }
  const cache = {};
  D.deckFor = id => {
    if (D.slides[id]) return D.slides[id];
    const cap = D.caps.find(c => c.id === id); if (!cap || !cap.contenido) return null;
    return cache[id] || (cache[id] = autoDeck(cap));
  };

  // ---------- LaTeX: mismo preámbulo que la presentación de tesis (Warsaw, 9pt) ----------
  const PRE = String.raw`\documentclass[9pt]{beamer}
\usetheme{Warsaw}
\usepackage[utf8]{inputenc}
\usepackage[spanish]{babel}
\usepackage{amsmath,amsfonts,amssymb,graphicx}
\usepackage{booktabs}
\usepackage{array}
\usepackage{hyperref}
\usepackage{tikz}
\usetikzlibrary{positioning}
\usetikzlibrary{arrows.meta}
\usepackage{xcolor}
\usepackage{appendixnumberbeamer}
\usepackage{lmodern}
\usepackage[T1]{fontenc}
\definecolor{azulpres}{RGB}{38,57,146}
\definecolor{naranja}{RGB}{200,75,20}
\definecolor{verde}{RGB}{0,125,55}
\providecommand{\lt}{<}
\providecommand{\gt}{>}
\newcommand{\fuente}[1]{{\tiny \textit{Fuente:} #1.}}
\setbeamercolor{subsection in toc}{fg=structure.fg}
\setbeamercolor{alerted text}{fg=naranja}
\newcommand{\res}[1]{\begin{block}{Resultado}#1\end{block}}
\newcommand{\defin}[1]{\begin{alertblock}{Definición}#1\end{alertblock}}
\newcommand{\ejem}[1]{\begin{exampleblock}{Ejemplo}#1\end{exampleblock}}
\newcommand{\nota}[1]{{\footnotesize\color{gray}#1}}
`;
  const dec = t => String(t).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  function tex(t) {
    if (t == null) return '';
    return dec(String(t).replace(/&nbsp;/g, '\u00a0').replace(/\{\{cap:(\w+)\}\}/g, (_, k) => D.numCap(k))).split(/(\$\$[^$]*\$\$|\$[^$]*\$)/).map((p, i) => {
      if (i % 2) return p.replace(/\\%/g, '\\mathrm{\\char37}');
      return p.replace(/\\/g, '\\textbackslash{}').replace(/([#%&_])/g, '\\$1').replace(/~/g, '\\textasciitilde{}')
        .replace(/<b>/g, '\\textbf{').replace(/<\/b>/g, '}').replace(/<i>/g, '\\emph{').replace(/<\/i>/g, '}').replace(/<a>/g, '\\alert{').replace(/<\/a>/g, '}')
        .replace(/<br>/g, '\\\\ ').replace(/\u00a0/g, '~').replace(/→/g, '$\\to$').replace(/⇒/g, '$\\Rightarrow$').replace(/≥/g, '$\\ge$').replace(/≤/g, '$\\le$').replace(/≈/g, '$\\approx$').replace(/×/g, '$\\times$')
        .replace(/—/g, '---').replace(/–/g, '--').replace(/…/g, '\\dots{}');
    }).join('');
  }
  function bt(b) {
    if (b.p) return tex(b.p) + '\n\n';
    if (b.ul) return '\\begin{itemize}\n\\setlength\\itemsep{0.4em}\n' + b.ul.map(x => '  \\item ' + tex(x)).join('\n') + '\n\\end{itemize}\n';
    if (b.ol) return '\\begin{enumerate}\n\\setlength\\itemsep{0.4em}\n' + b.ol.map(x => '  \\item ' + tex(x)).join('\n') + '\n\\end{enumerate}\n';
    if (b.eq) return '\\[\n' + b.eq + '\n\\]\n';
    if (b.res) return '\\res{' + tex(b.res) + '}\n';
    if (b.def) return '\\defin{' + tex(b.def) + '}\n';
    if (b.ej) return '\\ejem{' + tex(b.ej) + '}\n';
    if (b.nota) return '\\nota{' + tex(b.nota) + '}\n\n';
    if (b.tab) { const n = b.tab.h.length, largo = b.tab.r.some(r => r.some(x => String(x).length > 38)); const spec = largo ? ('>{\\raggedright\\arraybackslash}p{' + (0.9 / n).toFixed(2) + '\\textwidth}').repeat(n) : 'c'.repeat(n); return '\\begin{center}\\footnotesize\n\\begin{tabular}{' + spec + '}\n\\toprule\n' + b.tab.h.map(tex).join(' & ') + ' \\\\\\midrule\n' + b.tab.r.map(r => r.map(tex).join(' & ') + ' \\\\').join('\n') + '\n\\bottomrule\n\\end{tabular}\n\\end{center}\n'; }
    if (b.cols) { const w = (0.47).toFixed(2); return '\\begin{columns}[T]\n' + b.cols.map(c => '\\column{' + w + '\\textwidth}\n' + c.map(bt).join('')).join('') + '\\end{columns}\n'; }
    return '';
  }
  D.deckTex = function (id) {
    const d = D.deckFor(id), tit = d.titulo;
    let s = PRE + '\\title[' + tex(tit) + ']{' + tex(tit) + (d.subtitulo ? ': ' + tex(d.subtitulo) : '') + '}\n\\author[' + AUTOR + ']{\\textbf{' + AUTOR + '}}\n\\institute[FEN -- U. de Chile]{' + INST1 + ' \\\\ ' + INST2 + '}\n\\date{\\today}\n' + (d.slides.filter(x => x.sec).length > 5 ? '\\setbeamertemplate{headline}{\\leavevmode\\hbox{\\begin{beamercolorbox}[wd=\\paperwidth,ht=2.6ex,dp=1ex,right]{section in head/foot}\\usebeamerfont{section in head/foot}\\insertsectionhead\\hspace*{2ex}\\end{beamercolorbox}}}\n' : '') + '\\begin{document}\n\\maketitle\n';
    if (d.slides.some(x => x.sec)) s += '\\begin{frame}{Agenda}\n\\tableofcontents[sectionstyle=show/show,subsectionstyle=show/show/show]\n\\end{frame}\n';
    d.slides.forEach(x => {
      if (x.sec) s += '\\section{' + tex(x.sec) + '}\n';
      else s += '\\begin{frame}[allowframebreaks]{' + tex(x.t) + '}\n' + (x.b || []).map(bt).join('') + '\\end{frame}\n';
    });
    return s + '\\end{document}\n';
  };
  function descargarTex(id) {
    const blob = new Blob([D.deckTex(id)], { type: 'text/x-tex;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = id + '.tex'; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
})();
