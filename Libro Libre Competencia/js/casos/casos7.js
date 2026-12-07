// Casos de monopolio: notarios (FNE), monopolio local de Hotelling con entrada, e impuesto a un monopolista.
(function () {
  const D = DASH, R = String.raw, L = (x, d = 2) => D.L(x, d);
  const eq = s => '<div class="eq">$$' + s + '$$</div>';
  const nota = '<p class="nota">Los hechos vienen de tus apuntes y de lo que construimos antes (estudio de mercado de la FNE sobre notarios; monopolio local de Hotelling en ApunteFalla). Los números marcados como ilustrativos son míos.</p>';

  D.addCasos('monopolio', [() => ({
    titulo: 'Notarios: un monopolio legal con precios regulados',
    etiqueta: 'Estudio de mercado de la FNE (EM02-2017)',
    hechos: `<p>El estudio de la FNE sobre notarios describe un mercado con <b>derechos exclusivos</b>, <b>número fijo de notarías</b>, <b>precios fijados por decreto</b> desde 1998 que no siempre se respetan, y una regulación detallada que impide usar tecnologías digitales. Según tus apuntes, el margen operacional de las notarías es de <b>39 %</b> frente a <b>23 %</b> de un benchmark, y el costo total estimado para el país es de <b>USD 138 a 149 millones al año</b> (entre 88 % y 95 % de los ingresos del sector). Las recomendaciones: libre entrada, flexibilidad comercial, regulación tecnológica actualizable y un fiscalizador técnico nacional.</p>`,
    pregunta: '¿Por qué es un monopolio, qué muestran los márgenes y por qué la regulación de precios no basta?',
    pasos: [
      { t: 'La fuente del poder: la ley.', h: `<p>Es un <b>monopolio legal</b>: el número de notarías es fijo y el acceso lo restringe la ley. No hay entrada posible aunque el negocio sea rentable. Es el caso más puro de barreras (no son costos hundidos sino prohibición).</p>` },
      { t: 'Qué dice el margen.', h: `<p>Un margen operacional de 39 % frente a 23 % del benchmark sugiere <b>rentas</b>: unos 16 puntos porcentuales de los ingresos por sobre lo que gana un negocio comparable. Cautela: el margen contable no es el índice de Lerner (no incluye el costo de capital ni distingue costos fijos de variables), pero es una señal consistente con poder de mercado.</p>` },
      { t: 'Un ejemplo ilustrativo.', h: `<p>Por cada $100$ de ingresos, un negocio comparable gana $23$ y las notarías ganan $39$: un <b>sobremargen de $16$</b> por cada $100$. Con un precio regulado $\\bar p$ por decreto el monopolista legal tiene un <b>tope</b>, pero sin presión competitiva no tiene incentivo a bajar costos: puede quedarse con el exceso (ineficiencia X) y no adoptar tecnología que los reduciría.</p>` },
      { t: 'Por qué la regulación de precios no basta.', h: `<ul><li><b>Información:</b> el regulador no conoce los costos eficientes; un tope alto deja rentas y uno bajo genera escasez o menor calidad.</li><li><b>Incumplimiento:</b> los precios regulados no siempre se respetan, y hay poca fiscalización.</li><li><b>Innovación:</b> la regulación detallada de procesos impide tecnologías digitales que bajarían costos.</li><li><b>Rent-seeking:</b> mantener la exclusividad vale rentas, y se gasta en protegerla (Posner).</li></ul>` },
      { t: 'La alternativa: abrir la entrada.', h: `<p>Con libre entrada, las rentas atraen competidores y el precio tiende al costo. Si la actividad exige fe pública, se regula la <b>calidad</b> (requisitos) y no el número. Es el criterio de mercado contestable: lo que importa es qué tan fácil es entrar.</p>` },
      { t: 'Qué recomienda la FNE.', h: `<p>Libre entrada, flexibilidad comercial (para que puedan competir en precio y servicio), regulación tecnológica actualizable y un fiscalizador técnico nacional. Es una combinación de <b>reforma de entrada</b> y de <b>regulación de calidad</b>, no de precios.</p>` }
    ],
    leccion: `<ul><li>Un monopolio legal es el caso en que la barrera es la ley; el remedio natural es la reforma.</li><li>Un margen alto sobre un benchmark es <b>señal</b> de poder, no prueba.</li><li>Regular precios sin abrir la entrada deja rentas, ineficiencia X y menor innovación.</li></ul>${nota}`,
    prueba: 'te piden calcular el sobremargen y su costo, explicar por qué un precio máximo no basta y proponer una reforma.'
  }), () => {
    const v = 10, c = 2, t = 5, pm = (v + c) / 2, x = (v - c) / (2 * t), pd = c + t;
    return {
      titulo: 'Monopolio local: por qué la entrada de un competidor puede subir el precio',
      etiqueta: 'Hotelling · Chen y Riordan (2008)',
      hechos: `<p>Una única farmacia en un extremo de una ciudad lineal $[0,1]$ con consumidores repartidos de manera uniforme. El consumidor ubicado en $x$ obtiene $v-p-tx$ si compra. Con $v=${v}$, $t=${t}$ y costo marginal $c=${c}$, la farmacia no cubre todo el mercado. Según tus apuntes, hay evidencia de episodios en que la entrada <i>sube</i> los precios, entre ellos el de las farmacias populares en Chile (Atal et al., 2024).</p>`,
      pregunta: '¿Cómo cambia el precio cuando entra un segundo local, y por qué puede subir?',
      pasos: [
        { t: 'El monopolio con cobertura parcial.', h: `<p>El consumidor marginal cumple $v-p-tx=0$, de donde $x=\\dfrac{v-p}t$. La demanda es la fracción $x$ de los consumidores: $\\max_p(p-c)\\dfrac{v-p}t$ da</p>${eq(R`p^M=\frac{v+c}2=${L(pm, 1)},\qquad x^*=\frac{v-c}{2t}=${L(x, 2)},\qquad \pi^M=\frac{(v-c)^2}{4t}=${L((v - c) * (v - c) / (4 * t), 2)}`)}<p>Atiende solo al ${L(x * 100, 0)} % de los consumidores: los lejanos, con costo de transporte alto, no compran. El monopolista <b>no cubre el mercado</b> porque para atraerlos tendría que bajar mucho el precio a todos.</p>` },
        { t: 'El duopolio con cobertura total.', h: `<p>Con un local en cada extremo y todos comprando, el equilibrio simétrico es $p^D=c+t=${L(pd, 1)}$.</p>` },
        { t: 'La comparación.', h: `<p>Como $v-c=${v - c}\\lt2t=${2 * t}$, resulta $p^M=${L(pm, 1)}\\lt p^D=${L(pd, 1)}$: <b>el precio sube con la entrada</b>.</p>` },
        { t: 'Por qué.', h: `<p>El monopolista fijaba un precio relativamente bajo porque quería atraer a consumidores lejanos, <b>elásticos</b>. Con el segundo local, esos consumidores pasan a ser atendidos por el más cercano y cada firma queda con una clientela cercana, <b>menos sensible al precio</b>. Cada firma enfrenta una demanda más inelástica y puede cobrar más. En términos de Chen y Riordan, las mejores respuestas son crecientes (complementariedad estratégica) y la entrada cambia la red de sustitución.</p>` },
        { t: 'Cuándo no ocurre.', h: `<p>Si $v-c\\ge2t$, el monopolista ya cubre todo el mercado y la entrada baja el precio, como en la intuición habitual. La condición clave es que el monopolio fuera de <b>cobertura parcial</b>.</p>` },
        { t: 'Para la política.', h: `<p>Cuidado con suponer que más competidores siempre bajan el precio: depende de si el mercado estaba cubierto y de cómo cambia la red de sustitución. Es lo que debe testearse en un estudio de entrada (por ejemplo, farmacias populares: mirar el precio del mismo producto y la composición de clientes).</p>` }
      ],
      leccion: `<ul><li>Un monopolista con cobertura parcial fija un precio relativamente bajo para atraer a los consumidores más elásticos.</li><li>La entrada puede subir el precio si deja a cada firma con una clientela menos sensible.</li><li>No hay que suponer que la competencia siempre baja los precios.</li></ul>${nota}`,
      prueba: 'te piden el precio y la cobertura del monopolio local, el precio del duopolio y la condición bajo la cual la entrada sube el precio.'
    };
  }, () => {
    const a = 100, c = 20, t = 10, P0 = 60, P1 = 65, e = 3, ce = 20, te = 3, Pe0 = e * ce / (e - 1), Pe1 = e * (ce + te) / (e - 1);
    return {
      titulo: '¿Quién paga un impuesto cuando el vendedor es un monopolio?',
      etiqueta: 'Traspaso e incidencia',
      hechos: `<p>Un impuesto específico (por unidad) se aplica a un bien vendido por un monopolista. En competencia, quién lo soporta depende de las elasticidades de oferta y demanda. En monopolio hay una respuesta distinta: depende de la <b>curvatura</b> de la demanda.</p>`,
      pregunta: '¿Cuánto del impuesto llega al precio, quién lo paga y qué otras consecuencias tiene?',
      pasos: [
        { t: 'Demanda lineal: la mitad.', h: `<p>Con $P=${a}-Q$ y $c=${c}$: sin impuesto, $P=${P0}$ y $Q=40$. Con $t=${t}$ el costo efectivo es ${c + t}, $P=\\dfrac{a+c+t}2=${P1}$ y $Q=35$. El precio sube ${P1 - P0} de un impuesto de ${t}: <b>traspaso de 50 %</b>. La otra mitad la absorbe el monopolista en el margen.</p>` },
        { t: 'Incidencia.', h: `<p>Recaudación: $10\\cdot35=350$. Los consumidores pagan $5\\cdot35=175$ más por lo que siguen comprando (y pierden además las unidades que dejan de comprar); el monopolista absorbe $5\\cdot35=175$. Su beneficio cae de $1\\,600$ a $1\\,225$.</p>` },
        { t: 'Elasticidad constante: más del 100 %.', h: `<p>Con $\\varepsilon=${e}$ y $c=${ce}$: $P=\\dfrac{\\varepsilon}{\\varepsilon-1}c=${L(Pe0, 1)}$. Con un impuesto $t=${te}$: $P=\\dfrac{3\\cdot${ce + te}}{2}=${L(Pe1, 1)}$: el precio sube $${L(Pe1 - Pe0, 1)}$, es decir <b>150 %</b> del impuesto. El consumidor paga <i>más</i> que el impuesto.</p>` },
        { t: 'Por qué difiere.', h: `<p>El traspaso depende de cuán rápido se vuelve elástica la demanda al subir el precio (curvatura). Con demanda lineal, subir el precio no vuelve más elástica la demanda tan rápido; con elasticidad constante, el margen es proporcional al costo y todo el costo adicional se amplifica por el factor $\\varepsilon/(\\varepsilon-1)$.</p>` },
        { t: 'Bienestar.', h: `<p>El excedente total (incluyendo la recaudación) cae de $2\\,400$ a $2\\,187{,}5$: el impuesto agrava la distorsión de un monopolio que ya producía menos que lo eficiente. Un impuesto sobre un monopolio es más costoso, por peso muerto, que sobre un mercado competitivo; por eso un subsidio puede ser óptimo (por ejemplo, para llevar la cantidad al nivel competitivo).</p>` },
        { t: 'Para la autoridad.', h: `<p>Evaluar el efecto de costos, aranceles o impuestos sobre precios exige conocer la forma de la demanda. Lo mismo vale para los <b>pass-through</b> en la evaluación de fusiones o en la estimación de daños de un cartel (capítulo de colusión).</p>` }
      ],
      leccion: `<ul><li>En monopolio el traspaso no es 0 % ni 100 %: depende de la curvatura de la demanda ($\\frac12$ en lineal, $\\frac\\varepsilon{\\varepsilon-1}$ en elasticidad constante).</li><li>La incidencia puede superar el 100 %.</li><li>El impuesto agrava la distorsión del monopolio.</li></ul>${nota}`,
      prueba: 'te piden calcular el traspaso con demanda lineal y con elasticidad constante, la incidencia y la pérdida de bienestar.'
    };
  }]);
})();
