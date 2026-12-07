// Parte VII (complemento): educación superior (VPN), mercado fúnebre y comercio electrónico. Cifras del libro de estudio FNE.
(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;
  const Q = (enun, resp, sol) => ({ enun, resp, sol });
  const A = (n, r) => (1 - Math.pow(1 + r, -n)) / r;

  DASH.addFamilia({
    id: 'estudios2', nombre: 'Estudios de mercado (más casos)',
    casos: [
      { nombre: 'Educación superior: valor presente neto de un programa', sel: { t: 'vpn' } },
      { nombre: 'Mercado fúnebre: markups, dispersión y cotización', sel: { t: 'fun' } },
      { nombre: 'Comercio electrónico: plataformas y multihoming', sel: { t: 'ec' } }
    ],
    gen(sel) { return { vpn, fun, ec }[sel.t](); }
  });

  function vpn() {
    const ar = pick([3, 3.5]), oc = pick([4, 5]), prima = pick([1.0, 1.2, 1.5]), r = 0.02, n = 5, T = 35;
    const costo = (ar + oc) * A(n, r), ben = prima * A(T, r) / Math.pow(1 + r, n), V = ben - costo;
    const pe = costo / (A(T, r) / Math.pow(1 + r, n));
    const enunciado = p(`Siguiendo la lógica del estudio de educación superior de la FNE (según tus apuntes): un programa dura $${n}$ años; cada año cuesta $${ar}$ millones de arancel y el estudiante deja de ganar $${oc}$ millones (costo de oportunidad). El titulado gana $${prima}$ millones al año más que quien no estudió (prima salarial) durante $${T}$ años. Tasa de descuento: $2\\%$ real.`);
    return { titulo: 'Valor presente neto de un programa de estudio', enunciado, partes: [
      Q('Calcule el valor presente de los costos (arancel más ingreso no percibido) durante los años de estudio.', [['Costos (millones)', costo]],
        eq(R`PV_{costos}=(a+oc)\cdot\frac{1-(1+r)^{-n}}{r}=${ar + oc}\cdot${L(A(n, r), 3)}=${L(costo, 2)}`)),
      Q('Calcule el valor presente de los beneficios (prima salarial durante la vida laboral) y el VPN.', [['Beneficios (millones)', ben], ['VPN (millones)', V]],
        eq(R`PV_{beneficios}=\frac{\text{prima}\cdot\frac{1-(1+r)^{-T}}{r}}{(1+r)^{n}}=\frac{${prima}\cdot${L(A(T, r), 3)}}{${L(Math.pow(1 + r, n), 4)}}=${L(ben, 2)}`) +
        eq(R`VPN=${L(ben, 2)}-${L(costo, 2)}=${L(V, 2)}`) +
        p(V < 0 ? 'El VPN es <b>negativo</b>: la prima salarial no compensa aranceles e ingreso no percibido. Es lo que encuentra la FNE para varios programas: hay muchas personas entrando a carreras con VPN negativo.' : 'El VPN es positivo: la prima salarial compensa los costos.')),
      Q('¿Cuál es la prima salarial de equilibrio (VPN = 0)?', [['Prima de equilibrio (millones/año)', pe]],
        eq(R`\text{prima}^*=\frac{PV_{costos}}{\frac{1-(1+r)^{-T}}{r}(1+r)^{-n}}=${L(pe, 3)}`) +
        p('No basta que el titulado gane más: la prima debe compensar los aranceles <b>y</b> el ingreso no percibido. Un estudio real estima la prima controlando por características de las personas (selección); de ahí el "individuo medio ficticio".')),
      Q('Un IHH de 3.500 y markups altos, ¿bastan para concluir que no hay competencia en educación superior? ¿Qué recomienda el estudio?', [],
        p('No: tienen explicaciones alternativas (financiamiento, que para instituciones privadas no CRUCH, CFT e IP son más del 90 % de los ingresos; costos fijos por regulación de calidad; diferencias de calidad). La FNE estudió además la calidad (empleabilidad, prima salarial, exceso de duración, VPN) y concluyó que el problema central es de <b>información y decisión del estudiante</b>.') +
        p('Recomendaciones (según tus apuntes): reforzar la orientación vocacional, mayor transparencia con un hito informativo obligatorio en la admisión y un régimen diferenciado para universidades estatales, reemplazando gradualmente el aporte fiscal directo histórico por uno basado en indicadores.'))
    ] };
  }

  function fun() {
    const med = 782428, sav1 = 0.17, sav2 = 0.29, serv = 137000, mk = 1.77;
    const enunciado = p('El estudio del mercado fúnebre (según tus apuntes) halló un precio mediano de $\\$782.428$ por servicio (sin sepultación ni cremación) y unos $137.000$ servicios al año. Las personas pagaron en promedio $1{,}77$ veces el costo marginal. Si el $75\\%$ de quienes cotizan una sola vez cotizara al menos dos veces, los precios podrían caer hasta $17\\%$; si lo hiciera el $90\\%$, hasta $29\\%$.');
    return { titulo: 'Mercado fúnebre: sesgos y baja cotización', enunciado, partes: [
      Q('Calcule el índice de Lerner implícito y el costo marginal asociado al precio mediano.', [['Lerner $1-1/\\mu$', 1 - 1 / mk], ['Costo marginal implícito (\\$)', med / mk]],
        eq(R`L=1-\frac1\mu=1-\frac1{1{,}77}=${L(1 - 1 / mk, 3)},\qquad c=\frac{P}{\mu}=\frac{782.428}{1{,}77}=${L(med / mk, 0)}`) +
        p('Un markup de 1,77 está en la cola alta de la distribución mundial de markups (De Loecker y Eeckhout, 2018): señal de poder de mercado, con demanda sesgada y poca cotización.')),
      Q('Calcule el ahorro por servicio y el ahorro anual agregado en los dos escenarios de cotización.', [['Ahorro por servicio con 17 % (\\$)', med * sav1], ['Ahorro por servicio con 29 % (\\$)', med * sav2], ['Ahorro anual con 17 % (\\$ millones)', med * sav1 * serv / 1e6]],
        eq(R`0{,}17\times782.428=${L(med * sav1, 0)},\qquad 0{,}29\times782.428=${L(med * sav2, 0)}`) +
        eq(R`\text{ahorro anual}_{17\%}=${L(med * sav1, 0)}\times137.000=${L(med * sav1 * serv / 1e6, 0)}\ \text{millones}`) +
        p('El resultado (unos \\$18.000 millones al año) cuantifica el valor de que los consumidores cotizaran más: es la política central del estudio.')),
      Q('¿Por qué la competencia no funciona bien aquí aunque haya más de 850 funerarias? Relacione con los capítulos de poder de mercado y diferenciación.', [],
        p('Quien contrata un funeral lo hace <b>una vez, de urgencia y bajo estrés</b>, casi sin cotizar, y las funerarias fijan un <b>piso de precios anclado a los beneficios mortuorios</b> (cuota mortuoria y asignación por muerte) que el cliente no ve. Los precios son muy dispersos (diferencia promedio de \\$467.000 para funerales similares) y los consumidores se informan por recomendación. El HHI no basta (productos diferenciados): se usan markups. Es un caso de <b>demanda sesgada con costos de búsqueda</b>, no de baja concentración.'))
    ] };
  }

  function ec() {
    const m = pick([0.78]), n = 100;
    const enunciado = p('El estudio de comercio electrónico (según tus apuntes) halló que el $78\\%$ de los consumidores cotiza en más de una plataforma (multihoming), mientras que los vendedores tienden a usar una sola (singlehoming). En venta directa (1P) Falabella tiene $40$–$50\\%$, y en intermediación de terceros (3P) Mercado Libre tuvo $70$–$80\\%$ en 2019 y $60$–$70\\%$ en 2024.');
    return { titulo: 'Plataformas: consumidores móviles y vendedores dependientes', enunciado, partes: [
      Q('Calcule la fracción de consumidores que no hace multihoming y explique por qué la plataforma compite por los consumidores.', [['Singlehoming consumidores (%)', (1 - m) * 100]],
        eq(R`1-0{,}78=${L((1 - m) * 100, 0)}\%`) +
        p('Con tantos consumidores que comparan entre plataformas, la plataforma compite por ellos (baja el poder de la plataforma sobre el consumidor); los vendedores, que dependen de una sola, quedan más expuestos a su influencia.')),
      Q('Relacione la estructura con los riesgos analizados: Buy Box, paridad de precios y self-preferencing.', [],
        '<ul><li><b>Conducta comercial de los sellers</b> (KAM, algoritmos de precios, <i>Buy Box</i>): influencia sobre precios y sobre cuál vendedor se destaca.</li><li><b>Paridad de precios:</b> el riesgo no está en cláusulas explícitas y generalizadas, sino en mecanismos funcionalmente equivalentes (monitoreo, comparación con otros canales, afectación de visibilidad); se vincula con las cláusulas de nación más favorecida en plataformas.</li><li><b>Self-preferencing:</b> favorecer productos propios en las búsquedas; el estudio no encontró evidencia robusta de un sesgo sistemático.</li></ul>' +
        p('Son los riesgos de una plataforma de dos lados con externalidades de red: no hay cierre del mercado, pero sí posibilidad de influir en la conducta de los vendedores.'))
    ] };
  }
})();
