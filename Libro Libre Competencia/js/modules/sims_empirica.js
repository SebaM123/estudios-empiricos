// Simuladores de IO empírica: contracción (Cournot) y logit.
(function () {
  const D = DASH, el = D.el;

  D.register({
    id: 'sim_contraccion', seccion: 'Simuladores', titulo: 'Contracción',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Mapeo contractivo: iterar mejores respuestas'),
        el('p', { class: 'lead' }, 'En Cournot, $T(q)=\\big(\\tfrac{a-c-bq_2}{2b},\\tfrac{a-c-bq_1}{2b}\\big)$ es una contracción con $\\kappa=1/2$. Cambia el punto de partida y las iteraciones: el error se reduce a la mitad en cada paso (misma lógica que la inversión de Berry en BLP).'));
      D.mate(root);
      const cv = el('canvas'), out = el('div');
      const S = {
        a: D.slider({ label: 'Intercepto <i>a</i>', min: 60, max: 150, step: 10, value: 100, onChange: upd }),
        c: D.slider({ label: 'Costo marginal <i>c</i>', min: 0, max: 40, step: 5, value: 20, onChange: upd }),
        q1: D.slider({ label: 'Punto inicial q₁', min: 0, max: 80, step: 1, value: 5, onChange: upd }),
        q2: D.slider({ label: 'Punto inicial q₂', min: 0, max: 80, step: 1, value: 70, onChange: upd }),
        k: D.slider({ label: 'Iteraciones', min: 0, max: 12, step: 1, value: 4, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)),
        el('div', { class: 'card' }, el('h3', {}, 'Trayectoria en el plano (q₁, q₂)'), cv)), out);
      function upd() {
        const a = S.a.get(), c = S.c.get(), b = 1, k = S.k.get();
        const qs = (a - c) / (3 * b), T = q => [(a - c - b * q[1]) / (2 * b), (a - c - b * q[0]) / (2 * b)];
        let q = [S.q1.get(), S.q2.get()]; const path = [q];
        for (let i = 0; i < k; i++) { q = T(q); path.push(q); }
        const xm = Math.max(a - c, 80) * 1.05, err = Math.max(Math.abs(q[0] - qs), Math.abs(q[1] - qs));
        const br1 = [], br2 = [];
        for (let i = 0; i <= 50; i++) { const x = xm * i / 50; br1.push([Math.max((a - c - b * x) / (2 * b), 0), x]); br2.push([x, Math.max((a - c - b * x) / (2 * b), 0)]); }
        D.bindPlotOnce(cv, () => D.plot(cv, { xmax: xm, ymax: xm, xlabel: 'q₁', ylabel: 'q₂',
          lines: [{ pts: br1, color: '--c1', label: 'Mejor respuesta 1' }, { pts: br2, color: '--c2', label: 'Mejor respuesta 2' }, { pts: path, color: '--c4', label: 'Iteraciones' }],
          points: [{ x: qs, y: qs, color: '--c3', label: 'Nash' }, { x: path[0][0], y: path[0][1], color: '--c6', label: 'Inicio' }, { x: q[0], y: q[1], color: '--c4' }] }));
        const e0 = Math.max(Math.abs(path[0][0] - qs), Math.abs(path[0][1] - qs));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Equilibrio q*', D.fmt(qs)), D.stat('Iteración actual', D.fmt(q[0], 3) + ' · ' + D.fmt(q[1], 3)),
          D.stat('Error máximo', D.fmt(err, 4)), D.stat('Error inicial × (1/2)^k', D.fmt(e0 * Math.pow(0.5, k), 4)),
          D.stat('Constante κ', '0,5')),
          el('div', { class: 'note', html: '<b>Lectura:</b> la distancia al equilibrio se reduce exactamente a la mitad en cada iteración (aquí el error coincide con la cota). Esa garantía de convergencia desde <i>cualquier</i> punto es lo que justifica el bucle interno de BLP.' }));
        D.mate(out);
      }
      upd();
    }
  });

  D.register({
    id: 'sim_logit', seccion: 'Simuladores', titulo: 'Logit',
    render(root) {
      root.append(el('h2', { class: 't' }, 'Logit: participaciones, elasticidades y márgenes'),
        el('p', { class: 'lead' }, 'Utilidad $u_j=d_j-\\alpha p_j+\\varepsilon_j$ con tres productos y un bien externo. Observa la propiedad IIA (la elasticidad cruzada no depende de $j$) y cómo cambian los márgenes de Bertrand si los productos 1 y 2 se fusionan.'));
      D.mate(root);
      const out = el('div'), bars = el('div', { class: 'card', style: 'margin-top:16px' });
      const S = {
        al: D.slider({ label: 'Sensibilidad al precio α', min: 0.05, max: 0.3, step: 0.01, value: 0.1, dec: 2, onChange: upd }),
        d1: D.slider({ label: 'Calidad producto 1', min: 0, max: 8, step: 0.1, value: 4, dec: 1, onChange: upd }),
        d2: D.slider({ label: 'Calidad producto 2', min: 0, max: 8, step: 0.1, value: 4.2, dec: 1, onChange: upd }),
        d3: D.slider({ label: 'Calidad producto 3', min: 0, max: 8, step: 0.1, value: 3.5, dec: 1, onChange: upd }),
        p1: D.slider({ label: 'Precio 1', min: 20, max: 60, step: 1, value: 30, onChange: upd }),
        p2: D.slider({ label: 'Precio 2', min: 20, max: 60, step: 1, value: 32, onChange: upd }),
        p3: D.slider({ label: 'Precio 3', min: 20, max: 60, step: 1, value: 30, onChange: upd })
      };
      root.append(el('div', { class: 'grid' }, el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)), el('div', {}, bars)), out);
      function upd() {
        const al = S.al.get(), d = [S.d1, S.d2, S.d3].map(s => s.get()), pr = [S.p1, S.p2, S.p3].map(s => s.get());
        const e = d.map((x, j) => Math.exp(x - al * pr[j])), den = 1 + e.reduce((a, b) => a + b, 0), s = e.map(x => x / den), s0 = 1 / den;
        const eii = s.map((x, j) => -al * pr[j] * (1 - x)), e12 = al * pr[1] * s[1];
        const mk = s.map(x => 1 / (al * (1 - x))), mc = pr.map((x, j) => x - mk[j]);
        const S12 = s[0] + s[1], mkF = 1 / (al * (1 - S12)), up = (mkF - mk[0]) / pr[0] * 100;
        const todos = [...s, s0], nom = ['Producto 1', 'Producto 2', 'Producto 3', 'Bien externo'];
        bars.replaceChildren(el('h3', {}, 'Participaciones'), ...todos.map((x, i) => el('div', { style: 'margin:6px 0' },
          el('div', { style: 'display:flex;justify-content:space-between;font-size:13px' }, el('span', {}, nom[i]), el('span', {}, D.fmt(x * 100, 1) + ' %')),
          el('div', { style: 'background:var(--grid);border-radius:6px;height:12px' }, el('div', { style: `width:${x * 100}%;height:12px;border-radius:6px;background:var(--c${i < 3 ? i + 1 : 6})` })))));
        out.replaceChildren(el('div', { class: 'stats' },
          D.stat('Elasticidad propia 1', D.fmt(eii[0], 2)), D.stat('Elasticidad propia 2', D.fmt(eii[1], 2)),
          D.stat('Cruzada ε₁₂ = ε₃₂ (IIA)', D.fmt(e12, 3)),
          D.stat('Margen Bertrand producto 1', D.fmt(mk[0], 2)), D.stat('Costo implícito c₁', D.fmt(mc[0], 2)),
          D.stat('Margen si 1 y 2 se fusionan', D.fmt(mkF, 2), '+' + D.fmt(up, 1) + ' % del precio')),
          el('div', { class: 'note', html: '<b>Lectura:</b> en el logit el margen es $1/[\\alpha(1-s_j)]$ y la fusión eleva el margen a $1/[\\alpha(1-S_f)]$. La elasticidad cruzada es la misma para todo $j$ (IIA): sustituir hacia el producto 3 o hacia el externo depende solo de sus participaciones, no de qué tan parecidos son. BLP corrige esto con heterogeneidad entre consumidores.' }));
        D.mate(out);
      }
      upd();
    }
  });
})();

// ---------- Selector de modelo de IO empírica ----------
DASH.register({
  id: 'sim_selector', seccion: 'Simuladores', titulo: 'Selector de modelo',
  render(root) {
    const D = DASH, el = D.el;
    root.append(el('h2', { class: 't' }, 'Selector de modelo de IO empírica'),
      el('p', { class: 'lead' }, 'Elige el tipo de producto, los datos disponibles, la variación exógena y la pregunta. El selector recomienda un modelo, lo que necesita y sus limitaciones.'));
    const out = el('div');
    const st = { prod: 'dif', dat: 'prod', var: 'costos', preg: 'dem' };
    const opciones = {
      prod: ['Producto', [['hom', 'Homogéneo'], ['dif', 'Diferenciado']]],
      dat: ['Datos', [['agr', 'Agregados de mercado'], ['prod', 'Por producto'], ['panel', 'Panel de firmas o plantas']]],
      var: ['Variación exógena', [['costos', 'Shocks de costos'], ['demanda', 'Shocks de demanda'], ['entrada', 'Entrada o experimento'], ['ninguna', 'Ninguna clara']]],
      preg: ['Pregunta', [['dem', 'Demanda y elasticidades'], ['cond', 'Conducta o colusión'], ['prod', 'Productividad y markups'], ['fus', 'Fusión o contrafactual'], ['dano', 'Daño de un cartel']]]
    };
    const filas = Object.keys(opciones).map(k => {
      const cont = el('div', { class: 'chips' }, el('span', { class: 'dim' }, opciones[k][0] + ':'));
      const pintar = () => { [...cont.querySelectorAll('.chip')].forEach(b => b.classList.toggle('on', b.dataset.v === st[k])); };
      opciones[k][1].forEach(([v, t]) => { const b = el('button', { class: 'chip', onclick: () => { st[k] = v; pintar(); res(); } }, t); b.dataset.v = v; cont.append(b); });
      pintar(); return cont;
    });
    root.append(el('div', { class: 'card' }, ...filas), out);

    function res() {
      const { prod, dat, var: v, preg } = st; let m, nec, lim, aviso = '';
      if (preg === 'prod') {
        m = 'Función de producción con función de control: Olley–Pakes (inversión), Levinsohn–Petrin (materiales) o Ackerberg–Caves–Frazer; markups con De Loecker–Warzynski.';
        nec = 'Panel de firmas con producción, insumos y un proxy monótono de la productividad.';
        lim = 'Monotonicidad y temporalidad; colinealidad funcional (LP); selección por salida; con ingresos en vez de cantidades los markups pueden mezclarse con diferencias de precios.';
        if (dat !== 'panel') aviso = 'Sin panel de firmas no se puede estimar una función de producción con estos métodos.';
      } else if (preg === 'dem') {
        if (prod === 'hom') { m = 'Oferta y demanda simultáneas por 2SLS (formas lineal, log-log o semilog; probar robustez).'; nec = 'Instrumentos de costos para la demanda y de demanda para la oferta; relevancia ($F>10$).'; lim = 'Solo elasticidad de mercado; sesgo si los instrumentos son débiles; sensibilidad a la forma funcional.'; if (v === 'ninguna') aviso = 'Sin variación exógena la demanda no está identificada: MCO queda sesgado hacia cero.'; }
        else if (dat === 'prod') { m = 'Logit como benchmark; logit anidado o coeficientes aleatorios (BLP) si la sustitución importa.'; nec = 'Cuotas por producto, precios, características; instrumentos (costos, rivales, Hausman).'; lim = 'Logit: IIA; anidado: elección de nidos; BLP: instrumentos débiles, óptimos locales y cómputo.'; if (v === 'ninguna') aviso = 'Sin instrumentos el precio endógeno sesga la elasticidad; considerar instrumentos tipo BLP con cautela.'; }
        else { m = 'Con datos agregados solo se identifica la elasticidad del mercado; no hay sustitución entre productos.'; nec = 'Cuotas por producto para estimar sustitución.'; lim = 'No se pueden hacer contrafactuales de fusión entre marcas sin información de sustitución.'; aviso = 'Consigue cuotas por producto o usa razones de desvío de encuestas.'; }
      } else if (preg === 'cond') {
        if (prod === 'hom') { m = 'Parámetro de conducta de Bresnahan (o Cournot); si hay shocks exógenos de costos o entrada, pass-through (Igami y Sugaya) o experimentos.'; nec = 'Rotaciones de la demanda; shocks de costos; datos por período.'; lim = 'Corts (1999): con colusión tácita mide variación, no nivel; depende de la curvatura de la demanda en pass-through.'; }
        else { m = 'Demanda estimada (logit anidado o BLP) y contraste de hipótesis de conducta con la matriz $\\Omega$ (Nevo).'; nec = 'Cuotas por producto y costos independientes o desplazadores de costos.'; lim = 'Un error en la demanda se confunde con conducta; exige información de costos para comparar.'; if (dat !== 'prod') aviso = 'Con datos agregados no se puede construir la matriz $\\Omega$ por producto.'; }
        if (v === 'ninguna') aviso += ' Sin variación exógena la conducta no está identificada: se depende de supuestos funcionales.';
      } else if (preg === 'fus') {
        if (prod === 'dif') { m = 'Cribado con razón de desvío y GUPPI/UPP; si hay riesgo, simulación con demanda estimada (logit anidado o BLP) y costos recuperados de la CPO.'; nec = 'Razones de desvío; demanda y costos; cuotas por producto.'; lim = 'Depende de la forma de la demanda y de la conducta; sin entrada ni reposicionamiento; el UPP es de primer orden.'; if (dat !== 'prod') aviso = 'Con datos agregados solo es posible el cribado con razones de desvío de otras fuentes.'; }
        else { m = 'Modelo de Cournot con HHI y estimación de oferta y demanda; efectos unilaterales por reducción del número de rivales.'; nec = 'Elasticidad de mercado, costos, participaciones.'; lim = 'Supone competencia a la Cournot; la fusión puede no ser rentable (paradoja) y las eficiencias deben modelarse.'; }
      } else {
        m = 'Pass-through y conducta (Igami y Sugaya); estimación de la restricción de incentivos; estudio de evento en torno a la entrada y al fin del cartel.';
        nec = 'Fechas del cartel, shocks de costos o entrada exógena, datos por período.';
        lim = 'Depende de la curvatura de la demanda; el contrafactual supone que el resto no cambia; pocos períodos dan estimaciones imprecisas.';
        if (v === 'ninguna') aviso = 'Sin shocks exógenos ni fechas conocidas, el sobreprecio no se identifica de forma creíble: usar comparaciones con mercados no afectados.';
      }
      out.replaceChildren(
        el('div', { class: 'card' }, el('h3', {}, 'Modelo recomendado'), el('p', { html: m })),
        el('div', { class: 'card', style: 'margin-top:12px' }, el('h3', {}, 'Qué necesita'), el('p', { html: nec })),
        el('div', { class: 'card', style: 'margin-top:12px' }, el('h3', {}, 'Limitaciones'), el('p', { html: lim })),
        aviso ? el('div', { class: 'note', html: '<b>Ojo:</b> ' + aviso }) : null);
      D.mate(out);
    }
    res();
  }
});

// ---------- Logit anidado: utilidades compartidas y simulador ----------
DASH.nlogit = function (d, sg, nest) {
  const J = d.length, G = [...new Set(nest)], Dg = {};
  G.forEach(g => { Dg[g] = d.reduce((s, x, j) => s + (nest[j] === g ? Math.exp(x / (1 - sg)) : 0), 0); });
  const den = 1 + G.reduce((s, g) => s + Math.pow(Dg[g], 1 - sg), 0);
  const s = d.map((x, j) => Math.exp(x / (1 - sg)) / Math.pow(Dg[nest[j]], sg) / den);
  const sgr = s.map((_, j) => s.reduce((a, y, k) => a + (nest[k] === nest[j] ? y : 0), 0));
  return { s, s0: 1 / den, sgr, sjg: s.map((x, j) => x / sgr[j]) };
};
// Derivadas ds_j/dp_k del logit anidado (sg = 0 da el logit)
DASH.nlDer = function (r, nest, al, sg) {
  const { s, sjg } = r, J = s.length;
  return s.map((sj, j) => s.map((sk, k) => j === k ? -al / (1 - sg) * sj * (1 - sg * sjg[j] - (1 - sg) * sj)
    : nest[j] === nest[k] ? al * sk * (sg / (1 - sg) * sjg[j] + sj) : al * sj * sk));
};

DASH.register({
  id: 'sim_nested', seccion: 'Simuladores', titulo: 'Logit anidado',
  render(root) {
    const D = DASH, el = D.el;
    root.append(el('h2', { class: 't' }, 'Logit vs. logit anidado: ¿a dónde se van los pasajeros?'),
      el('p', { class: 'lead' }, 'Modos de transporte: auto (nido privado) y bus y metro (nido público), más una opción externa (caminar). Ambos modelos parten de las mismas participaciones iniciales; sube el precio del bus y compara dónde van quienes lo abandonan.'));
    D.mate(root);
    const out = el('div');
    const S = {
      sg: D.slider({ label: 'Correlación dentro del nido $\\sigma$', min: 0, max: 0.9, step: 0.05, value: 0.6, dec: 2, onChange: upd }),
      al: D.slider({ label: 'Sensibilidad al precio α', min: 0.05, max: 0.4, step: 0.01, value: 0.2, dec: 2, onChange: upd }),
      pb: D.slider({ label: 'Alza del precio del bus (%)', min: 1, max: 50, step: 1, value: 20, dec: 0, onChange: upd })
    };
    root.append(el('div', { class: 'card' }, el('h3', {}, 'Parámetros'), ...Object.values(S).map(s => s.el)), out);
    function upd() {
      const sg = S.sg.get(), al = S.al.get(), up = S.pb.get() / 100;
      const nm = ['Auto', 'Bus', 'Metro'], nest = [0, 1, 1], d0 = [4.2, 3.6, 3.4], p0 = [14, 8, 9];
      const nest0 = nest; const res = m => { const p = p0.slice(); const a = D.nlogit(p.map((x, j) => d0[j] - al * x), m, nest);
        const p2 = p0.slice(); p2[1] *= 1 + up; const b = D.nlogit(p2.map((x, j) => d0[j] - al * x), m, nest); return { a, b }; };
      const nl = res(sg);
      // logit calibrado a las mismas participaciones iniciales que el anidado
      const dLg = nl.a.s.map(x => Math.log(x / nl.a.s0)), lg = (() => { const a = D.nlogit(dLg, 0, nest), dd = dLg.slice(); dd[1] -= al * p0[1] * up; return { a, b: D.nlogit(dd, 0, nest) }; })();
      const dv = r => r.b.s.map((x, j) => x - r.a.s[j]), dN = dv(nl), dL = dv(lg);
      const frac = (dd, j) => -dd[j] / dd[1];
      const fila = (t, r, dd) => el('tr', {}, el('td', {}, t), ...[0, 1, 2].map(j => el('td', {}, D.fmt(r.a.s[j] * 100, 1) + ' % → ' + D.fmt(r.b.s[j] * 100, 1) + ' %')),
        el('td', {}, D.fmt(r.a.s0 * 100, 1) + ' % → ' + D.fmt(r.b.s0 * 100, 1) + ' %'));
      out.replaceChildren(
        el('div', { class: 'card', style: 'margin-top:12px' }, el('h3', {}, 'Participaciones antes y después del alza del precio del bus'),
          el('table', { class: 'cmp' }, el('thead', {}, el('tr', {}, el('th', {}), ...nm.map(n => el('th', {}, n)), el('th', {}, 'Caminar'))),
            el('tbody', {}, fila('Logit (IIA)', lg, dL), fila('Anidado ($\\sigma=' + D.fmt(sg, 2) + '$)', nl, dN)))),
        el('div', { class: 'stats' },
          D.stat('Razón de desvío bus→metro, logit', D.fmt(frac(dL, 2) * 100, 1) + ' %'),
          D.stat('Razón de desvío bus→metro, anidado', D.fmt(frac(dN, 2) * 100, 1) + ' %'),
          D.stat('Razón de desvío bus→auto, anidado', D.fmt(frac(dN, 0) * 100, 1) + ' %')),
        el('div', { class: 'note', html: '<b>Lectura:</b> en el logit, los pasajeros que dejan el bus se reparten entre las demás opciones en proporción a sus participaciones (IIA). En el anidado, el metro, que es un sustituto cercano dentro del nido público, absorbe una fracción mayor. Con $\\sigma\\to1$ casi todos se van al metro.' }));
      D.mate(out);
    }
    upd();
  }
});
