// Parte II: poder de mercado y su medición. Texto del libro.
(function () {
  const D = DASH, R = String.raw;
  const C = D.contextos || (D.contextos = {});
  const nota = '<p class="nota">Autores, fechas y obras según mi conocimiento y tus apuntes (ApunteOrg); verifica las citas antes de usarlas en un trabajo formal.</p>';

  C.poder = `
    <h5>Origen y autor</h5>
    <p>Abba Lerner (1934) propuso el índice que lleva su nombre. Joe Bain (1956) fundó el paradigma <i>estructura–conducta–desempeño</i> (ECD), que relacionaba concentración con márgenes. Cowling y Waterson (1976) demostraron que en Cournot el margen promedio es el HHI dividido por la elasticidad, lo que dio fundamento teórico a ese enfoque. Harold Demsetz (1973) objetó que la relación podía reflejar eficiencia y no poder de mercado.</p>
    <h5>Idea central</h5>
    <p>El poder de mercado es la capacidad de fijar un precio sobre el costo marginal de forma rentable. El índice de Lerner lo mide, y la elasticidad y la concentración lo explican.</p>
    <h5>Qué significa</h5>
    <p>La concentración es una señal, no una prueba: el margen depende de la elasticidad relevante, de la conducta de las firmas y de la entrada. Por eso la IO moderna estima el poder de mercado con modelos estructurales en vez de regresar márgenes contra el HHI.</p>
    <h5>Supuestos y límites</h5>
    <p>La relación $\\bar L=HHI/\\varepsilon$ supone Cournot y costos marginales constantes. Los márgenes contables no son márgenes económicos, porque ignoran costos fijos y el costo de capital.</p>
    <h5>Para leer más</h5><p>Lerner (1934); Cowling y Waterson (1976); Demsetz (1973); Tirole (1988), cap. 5.</p>${nota}`;

  C.empirica = `
    <h5>Origen y autor</h5>
    <p>La <i>nueva organización industrial empírica</i> (NEIO) surge de la crítica a las regresiones de corte transversal del enfoque ECD. Bresnahan (1982) propuso estimar un parámetro de conducta; Corts (1999) criticó su interpretación en contextos dinámicos. Para productos diferenciados, McFadden (1978, 1981) aportó los modelos de elección discreta; Berry (1994) la inversión que lleva su nombre; Berry, Levinsohn y Pakes (1995) el modelo de coeficientes aleatorios; y Nevo (2001) lo aplicó al mercado de cereales para contrastar hipótesis de conducta y simular fusiones. Haile (2022), citado en tus apuntes, discute el papel de los modelos en la economía empírica.</p>
    <h5>Idea central</h5>
    <p>Se estima la demanda con datos de precios y participaciones, y se <i>infiere</i> el costo marginal y el margen suponiendo una conducta (Bertrand, Cournot, colusión). Cambiar la hipótesis de conducta cambia el costo implícito, lo que permite contrastarla.</p>
    <h5>Qué significa</h5>
    <p>Es la herramienta con que las autoridades miden el poder de mercado, simulan fusiones y estiman el daño de un cartel cuando no se observan los costos.</p>
    <h5>Supuestos y límites</h5>
    <p>Todo depende de una buena estimación de la demanda: el precio es endógeno y exige instrumentos válidos. El logit impone la propiedad IIA; BLP la relaja, a costa de cómputo y de supuestos de identificación.</p>
    <h5>Para leer más</h5><p>Bresnahan (1982); Corts (1999); Berry, Levinsohn y Pakes (1995); Nevo (2001); Haile (2024).</p>${nota}`;

  const P2 = 'II. Poder de mercado y su medición', P3 = 'III. IO empírica';

  D.addCap({
    id: 'poder', parte: P2, titulo: 'Poder de mercado: Lerner, elasticidad y concentración', ctx: 'poder',
    fams: ['poder'],
    sims: [{ nombre: 'Concentración y Lerner', modulo: 'sim_hhi' }],
    contenido: R`
<h3>8.1 Qué es el poder de mercado</h3>
<p>Una firma tiene poder de mercado si puede fijar un precio por sobre su costo marginal de forma rentable. En competencia perfecta es cero; en monopolio es máximo. Las medidas más usadas son el <b>índice de Lerner</b> $L=\frac{P-CMg}{P}$ y el cociente precio–costo $P/CMg$.</p>

<h3>8.2 El índice de Lerner y la elasticidad</h3>
<p>De la condición de primer orden de cada estructura se obtiene el mismo resultado: el margen es inverso a una elasticidad.</p>
<table class="cmp"><thead><tr><th>Estructura</th><th>Índice de Lerner</th></tr></thead><tbody>
<tr><td>Competencia perfecta</td><td>$0$</td></tr>
<tr><td>Monopolio</td><td>$1/\varepsilon$</td></tr>
<tr><td>Cournot (firma $i$)</td><td>$s_i/\varepsilon$</td></tr>
<tr><td>Cournot, $n$ firmas iguales</td><td>$1/(n\varepsilon)$</td></tr>
<tr><td>Bertrand con diferenciación</td><td>$1/\varepsilon_{ii}$ (elasticidad propia de la firma)</td></tr>
<tr><td>Colusión perfecta</td><td>$1/\varepsilon$ (como monopolio)</td></tr></tbody></table>
<p>La elasticidad que importa no es la del mercado sino la que enfrenta la firma. Con productos diferenciados es mayor, porque hay sustitutos cercanos, y por eso el margen es menor que en un monopolio de todo el mercado.</p>

<h3>8.3 Concentración</h3>
<p>Los indicadores más usados son la razón de concentración $CR_k=\sum_{i\le k}s_i$ y el índice de Herfindahl–Hirschman:</p>
$$HHI=\sum_{i=1}^{n}s_i^2\cdot 10000,\qquad n_{eq}=\frac{10000}{HHI}$$
<p>Con $n$ firmas iguales $HHI=10000/n$; con una sola, $10000$. Una fusión entre las firmas $1$ y $2$ eleva el índice en $\Delta HHI=2s_1s_2\cdot10000$.</p>
<div class="res"><b>Resultado (Cowling y Waterson, 1976).</b> En Cournot, ponderando $L_i=s_i/\varepsilon$ por participaciones: $\ \bar L=\sum_is_iL_i=\dfrac{HHI}{\varepsilon}$. Este resultado justifica el uso del HHI como filtro de poder de mercado.</div>

<h3>8.4 El paradigma ECD y sus críticas</h3>
<p>El paradigma estructura–conducta–desempeño supone que la estructura (concentración, barreras) determina la conducta y esta el desempeño (precios, márgenes). La estimación típica es una regresión entre industrias:</p>
$$\ln PCM_n=\beta_0+\beta_1H_n+\beta_2\ln\varepsilon_n+x_n'\beta_3+u_n$$
<p>Críticas: (i) los márgenes no son observables y los contables no son márgenes económicos; (ii) la concentración es endógena, por ejemplo porque las firmas eficientes crecen (Demsetz, 1973); (iii) un cambio del HHI puede reflejar cambios en costos, demanda o conducta, sin que la regresión pueda separarlos; (iv) crítica de Lucas: al cambiar la estructura cambian los parámetros de conducta.</p>

<h3>8.5 Cómo se mide en la práctica</h3>
<p>Como el costo marginal no se observa, la IO empírica moderna lo <i>infiere</i> del comportamiento óptimo (por ejemplo, $c=P(1-1/\varepsilon)$ bajo monopolio) y estima la demanda con instrumentos. El capítulo siguiente desarrolla este enfoque.</p>`
  });

  D.addCap({
    id: 'empirica', parte: P3, titulo: 'NEIO: demanda, oferta y conducta con bienes homogéneos', ctx: 'empirica',
    fams: ['empirica'], casos: { empirica: [2] },
    sims: [],
    contenido: R`
<h3>9.1 De la forma reducida al modelo estructural</h3>
<p>La <b>nueva IO empírica</b> (NEIO) estima conjuntamente demanda y oferta, y trata la conducta de las firmas como un parámetro o una hipótesis a contrastar. El modelo base es</p>
$$\text{Demanda: } Q=x'\beta+\alpha p+\varepsilon,\qquad \text{Oferta: } mc=r'\gamma+\lambda Q+\omega$$
<p>con $\alpha<0$, desplazadores de demanda $x$ y de costos $r$. Bajo cada hipótesis de equilibrio (competencia, Cournot, colusión) la oferta toma una forma distinta.</p>

<h3>9.2 Simultaneidad e instrumentos</h3>
<p>Precio y cantidad se determinan a la vez: estimar la demanda por MCO da un $\alpha$ sesgado. Se usa <b>2SLS</b> con desplazadores de costos como instrumentos para la demanda y desplazadores de demanda y costos de rivales para la ecuación de oferta. El instrumento adicional separa los parámetros de demanda ($\beta$) de los de costos ($\lambda$).</p>

<h3>9.3 Mercados homogéneos y parámetro de conducta</h3>
<p>Para Cournot, la CPO es $p+\beta_qq_j=mc_j$. Bresnahan (1982) generaliza con un parámetro $\lambda\in[0,1]$ que indexa la conducta:</p>
$$P=c(Q)-\lambda\,h(Q),\qquad \lambda=0:\ \text{competencia},\quad \lambda=\tfrac1N:\ \text{Cournot},\quad \lambda=1:\ \text{colusión}$$
<p><b>Identificación.</b> Si los desplazadores solo mueven la demanda en paralelo, competencia con costos crecientes y colusión son observacionalmente equivalentes. Se necesitan variables que <i>roten</i> la demanda (cambien su elasticidad): precios de sustitutos, entrada de productos, impuestos, cambios regulatorios.</p>
<p><b>Crítica de Corts (1999).</b> $\hat\lambda$ mide cómo varía el equilibrio ante shocks, no el nivel del margen. Con colusión tácita (juegos repetidos), las firmas responden poco a los shocks y un mercado colusivo puede parecer competitivo. El método es más confiable en mercados spot y estáticos. Aplicaciones: azúcar (Genesove y Mullin, 1998), cemento, electricidad, gasolina.</p>

<h3>9.4 Productos diferenciados: los modelos de demanda</h3>
<p>Cuando los productos no son homogéneos, la elasticidad de mercado no basta: se necesita saber <i>quién sustituye a quién</i>. Eso se hace con modelos de <b>elección discreta</b>, que se desarrollan uno por uno en los capítulos siguientes, cada uno con su derivación, el caso en que tiene sentido y sus limitaciones: <b>logit</b>, <b>logit anidado</b> y <b>coeficientes aleatorios (BLP)</b>. El capítulo final de esta serie une la demanda con la oferta: conducta, costos implícitos y simulación de fusiones.</p>
<h3>9.5 Resumen: de qué dependen los resultados</h3>
<p>(i) El supuesto de conducta determina el costo marginal inferido; (ii) la forma de la demanda determina el patrón de sustitución; (iii) la validez de los instrumentos determina si la elasticidad es creíble; (iv) el contexto dinámico (Corts) determina si el parámetro de conducta mide poder de mercado.</p>`
  });
})();
