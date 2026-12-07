// Casos de oligopolio: entrada libre, disuasión de Stackelberg, elección Cournot/Bertrand y asimetría de costos.
(function () {
  const D = DASH, R = String.raw, L = (x, d = 2) => D.L(x, d);
  const eq = s => '<div class="eq">$$' + s + '$$</div>';
  const nota = '<p class="nota">Casos estilizados: la estructura sigue tus apuntes de Montero (Cournot, Stackelberg, Kreps–Scheinkman) y la teoría estándar; los números son <b>ilustrativos</b>.</p>';

  D.addCasos('oligopolio', [() => {
    const A = 80, F = 100, W = n => { const Q = n * A / (n + 1); return A * Q - Q * Q / 2 - n * F; };
    return {
      titulo: 'Un mercado con costo fijo: ¿entran demasiadas firmas?',
      etiqueta: 'Mankiw y Whinston (1986)',
      hechos: `<p>Un mercado de un servicio que exige una planta (costo fijo $F=${F}$ por firma) y donde las firmas compiten en cantidades. La demanda es $P=c+${A}-Q$. No hay barreras legales: entra quien pueda cubrir el costo fijo. Un regulador se pregunta si conviene facilitar aún más la entrada.</p>`,
      pregunta: '¿Cuántas firmas entran, cuántas serían las óptimas y qué implica para la política de entrada?',
      pasos: [
        { t: 'El beneficio de Cournot.', h: `<p>Con $n$ firmas, $\\pi(n)=\\dfrac{${A * A}}{(n+1)^2}$. Entra una firma más si $\\pi(n+1)\\ge F$.</p>` },
        { t: 'Entrada libre.', h: `<p>$\\dfrac{${A}^2}{(n+1)^2}=${F}$ da $n+1=\\dfrac{${A}}{\\sqrt{${F}}}=8$, es decir $n=7$. Con 7 firmas cada una gana $\\dfrac{6\\,400}{64}=100$ y cubre justo el costo fijo.</p>` },
        { t: 'El óptimo social.', h: `<p>El excedente total $W(n)=A\\,Q-\\tfrac12Q^2-nF$ con $Q=\\dfrac{nA}{n+1}$ vale: $W(1)=${L(W(1), 0)}$, $W(2)=${L(W(2), 0)}$, $W(3)=${L(W(3), 0)}$, $W(4)=${L(W(4), 0)}$, $W(7)=${L(W(7), 0)}$. El máximo está en <b>$n=3$</b>.</p>` },
        { t: 'Por qué se entra de más.', h: `<p>Un entrante toma en cuenta su beneficio privado, que incluye la <b>parte del mercado que le quita a los demás</b> (robo de negocio). Para la sociedad, esas ventas ya existían: solo cuenta el aumento de producción (la ganancia de bienestar por el menor precio). Entonces el beneficio privado supera al social y se entra hasta que el beneficio privado se agota ($n=7$), más allá del óptimo social ($n=3$).</p>` },
        { t: 'Implicancias.', h: `<ul><li>Bajar las barreras de entrada no siempre mejora el bienestar cuando hay <b>costos fijos grandes</b>.</li><li>Con escala, puede convenir una regulación de entrada (concesiones, licitación de derechos) para evitar duplicar costos.</li><li>El resultado cambia si los entrantes traen eficiencias, calidad o diversidad (otro motivo de bienestar).</li></ul>` }
      ],
      leccion: `<ul><li>Con Cournot y costo fijo, la entrada libre lleva a $n=\\frac{a-c}{\\sqrt{bF}}-1$ firmas.</li><li>El óptimo social es menor: hay <b>entrada excesiva</b>.</li><li>Cuidado con suponer que más entrada siempre es mejor.</li></ul>${nota}`,
      prueba: 'te dan $a-c$, $b$ y $F$ y piden el número de firmas con entrada libre, el óptimo y una recomendación de política.'
    };
  }, () => {
    const a = 100, c = 20, F = 100, qL = 40, qF = 20, qlim = 60;
    return {
      titulo: 'Mover primero: cómo una líder puede cerrar la puerta a un entrante',
      etiqueta: 'Stackelberg · Dixit (1980)',
      hechos: `<p>Una empresa instalada (la líder) enfrenta la amenaza de un entrante con demanda $P=${a}-Q$ y costo marginal $c=${c}$. Entrar cuesta $F=${F}$. La líder decide cuánta capacidad instalar antes de que el entrante decida, y no puede deshacerla.</p>`,
      pregunta: '¿Conviene a la líder acomodar la entrada o producir más para disuadirla?',
      pasos: [
        { t: 'Si acomoda.', h: `<p>Como en Stackelberg, la líder produce ${qL} y la seguidora ${qF}; $P=40$. La líder gana $(40-20)\\cdot40=800$ y la seguidora, $(40-20)\\cdot20-100=300\\gt0$: <b>entra</b>.</p>` },
        { t: 'La cantidad límite.', h: `<p>Si la líder produce $q^{lim}=\\dfrac{a-c}b-2\\sqrt{F/b}=80-20=${qlim}$, la seguidora que entrara respondería con $\\dfrac{80-${qlim}}{2}=10$, el precio sería $100-70=30$ y ganaría $(30-20)\\cdot10-100=0$. Indiferente: con una cantidad apenas mayor, no entra.</p>` },
        { t: 'Cuánto gana la líder disuadiendo.', h: `<p>Si no hay entrada, $Q=${qlim}$, $P=40$ y la líder gana $(40-20)\\cdot${qlim}=1\\,200$, frente a los $800$ de acomodar. <b>Conviene disuadir</b>, aunque produzca más de lo que produciría en Cournot.</p>` },
        { t: 'Por qué el compromiso importa.', h: `<p>La amenaza es creíble solo si la líder <b>no puede reducir</b> su producción después (capacidad instalada, costos hundidos). Si la pudiera ajustar tras la entrada, el entrante sabría que la líder reduciría y entraría. El valor del compromiso viene de que cambia lo que el entrante espera.</p>` },
        { t: 'Cuando no vale la pena disuadir.', h: `<p>Si $F$ es muy bajo, la cantidad límite se acerca al producto competitivo y disuadir exige un precio tan bajo que no compensa. Si $F$ es muy alto, la entrada se bloquea sola (la líder produce lo de monopolio).</p>` },
        { t: 'Para la autoridad.', h: `<p>Sobreinversión en capacidad con exceso persistente, sin demanda que la justifique, puede ser una estrategia de disuasión (capítulo {{cap:estrategia}}). Distinguir de una inversión legítima exige mirar si la capacidad se usa y qué ocurre ante la entrada.</p>` }
      ],
      leccion: `<ul><li>Con sustitutos estratégicos, comprometerse a ser más agresivo hace que la rival se repliegue.</li><li>La cantidad límite $q^{lim}=\\frac{a-c}b-2\\sqrt{F/b}$ deja al entrante sin beneficios.</li><li>El compromiso solo funciona si es irreversible.</li></ul>${nota}`,
      prueba: 'te piden la cantidad límite, el beneficio de disuadir y de acomodar, y por qué el compromiso debe ser irreversible.'
    };
  }, () => {
    const a = 10, c = 2, g = 0.9, pC = (a + (1 + g) * c) / (2 + g), pB = ((1 - g) * a + c) / (2 - g);
    return {
      titulo: 'Cemento frente a retail: ¿Cournot o Bertrand?',
      etiqueta: 'Kreps y Scheinkman (1983) · Singh y Vives (1984)',
      hechos: `<p>Dos industrias oligopólicas. En el <b>cemento</b> o la <b>electricidad</b>, la capacidad es cara y lenta de cambiar: se instala antes y luego se fijan precios. En un <b>supermercado</b> o una <b>farmacia</b>, los precios se cambian todos los días y la capacidad es flexible. Una autoridad debe elegir qué modelo usar para predecir precios.</p>`,
      pregunta: '¿Qué modelo corresponde a cada industria y cuánto cambia la predicción?',
      pasos: [
        { t: 'Capacidad comprometida: Cournot.', h: `<p>En Kreps y Scheinkman, las firmas eligen capacidad y luego precios; el resultado coincide con el de Cournot con costo marginal igual al costo de capacidad. Es la justificación de usar Cournot en cemento, electricidad o minería: la <b>capacidad limita</b> cuánto pueden vender.</p>` },
        { t: 'Precios y capacidad flexible: Bertrand.', h: `<p>Cuando la capacidad se ajusta al instante, la competencia es en precios. Con producto homogéneo sería $P=c$ (paradoja); con diferenciación, hay márgenes positivos por la diferenciación.</p>` },
        { t: 'Cuánto cambia.', h: `<p>Con productos sustitutos ($g=${g}$), $a=${a}$ y $c=${c}$: el precio de Cournot es $${L(pC, 2)}$ y el de Bertrand $${L(pB, 2)}$. Es decir, <b>Cournot predice un precio ${L((pC / pB - 1) * 100, 0)} % mayor</b>. Usar el modelo equivocado cambia mucho la predicción de una fusión o de una subida de costos.</p>` },
        { t: 'Un caso de cada uno.', h: `<ul><li><b>Electricidad:</b> las empresas ofrecen funciones de oferta (capítulo {{cap:capacidades}}); el modelo intermedio entre Cournot y Bertrand es el equilibrio en funciones de oferta (Klemperer y Meyer).</li><li><b>Cemento:</b> Cournot con costo marginal creciente y capacidad (Fowlie, Reguant y Ryan lo usan para la regulación ambiental).</li><li><b>Retail:</b> Bertrand con diferenciación (logit, BLP).</li></ul>` },
        { t: 'Cómo decidir en la práctica.', h: `<ul><li>¿Qué tan rápido puede cambiar la capacidad? ¿Qué parte de la capacidad está ociosa?</li><li>¿Se fijan precios o cantidades en los contratos?</li><li>¿La demanda residual de cada firma se observa mejor con precios o con cantidades?</li></ul>` }
      ],
      leccion: `<ul><li>La variable estratégica depende de qué se compromete primero.</li><li>Con sustitutos, Bertrand es más competitivo que Cournot.</li><li>Elegir mal el modelo cambia la predicción de precios y de fusiones.</li></ul>${nota}`,
      prueba: 'te piden justificar qué modelo usarías en una industria con capacidad costosa y calcular la diferencia de precios con el otro.'
    };
  }, () => {
    const a = 100, c1 = 20, c2 = 30, Q = (2 * a - c1 - c2) / 3, q1 = (a - c1) - Q, q2 = (a - c2) - Q, P = a - Q;
    return {
      titulo: 'Dos firmas de distinto costo: quién domina y cuánto',
      etiqueta: 'Cournot con asimetría',
      hechos: `<p>Dos firmas compiten a la Cournot con demanda $P=${a}-Q$. La firma 1 tiene un costo marginal de ${c1} y la firma 2, de ${c2}. Una autoridad quiere saber qué participaciones y márgenes esperar.</p>`,
      pregunta: '¿Cuánto produce cada una, qué participación y margen tiene, y qué muestra el HHI?',
      pasos: [
        { t: 'Cantidades y precio.', h: `<p>$Q^*=\\dfrac{na-\\sum c_i}{(n+1)b}=\\dfrac{200-50}3=${L(Q, 0)}$; $q_1=${a - c1}-${L(Q, 0)}=${L(q1, 0)}$ y $q_2=${a - c2}-${L(Q, 0)}=${L(q2, 0)}$; $P=${L(P, 0)}$.</p>` },
        { t: 'Beneficios y márgenes.', h: `<p>$\\pi_1=(${L(P, 0)}-${c1})\\cdot${L(q1, 0)}=${L((P - c1) * q1, 0)}$ y $\\pi_2=(${L(P, 0)}-${c2})\\cdot${L(q2, 0)}=${L((P - c2) * q2, 0)}$. Los Lerner son $\\frac{${L(P - c1, 0)}}{${L(P, 0)}}=${L((P - c1) / P, 2)}$ y $\\frac{${L(P - c2, 0)}}{${L(P, 0)}}=${L((P - c2) / P, 2)}$: el de menor costo tiene mayor margen.</p>` },
        { t: 'Participaciones y HHI.', h: `<p>$s_1=${L(q1 / Q, 1)}$ y $s_2=${L(q2 / Q, 1)}$; $HHI=${L((q1 / Q) ** 2 + (q2 / Q) ** 2, 2)}$ ($${L(((q1 / Q) ** 2 + (q2 / Q) ** 2) * 10000, 0)}$ en la escala usual). Con $\\varepsilon=\\dfrac{P}{bQ}=1$, el Lerner promedio es $HHI/\\varepsilon=${L((q1 / Q) ** 2 + (q2 / Q) ** 2, 2)}$, que coincide con el promedio ponderado de los márgenes.</p>` },
        { t: 'Qué muestra.', h: `<p>La asimetría de costos hace que la firma eficiente tenga mayor cuota y margen: un <b>mercado concentrado puede reflejar eficiencia</b>, no poder anticompetitivo. Para la autoridad es relevante en fusiones (la fusión de la firma eficiente con la ineficiente) y en la lectura del HHI.</p>` },
        { t: 'Cuando una firma sale.', h: `<p>Si el costo de la firma 2 sube lo suficiente (cuando $c_2\\ge\\dfrac{a+c_1}{2}=${L((a + c1) / 2, 0)}$), su cantidad de equilibrio deja de ser positiva: sale del mercado y la otra pasa a ser monopolista.</p>` }
      ],
      leccion: `<ul><li>En Cournot, la firma de menor costo produce más y gana más.</li><li>El margen de cada firma es $s_i/\\varepsilon$.</li><li>Concentración puede reflejar eficiencia: hay que mirar la fuente de las participaciones.</li></ul>${nota}`,
      prueba: 'te piden cantidades, precio, participaciones, HHI y la verificación de $\\bar L=HHI/\\varepsilon$.'
    };
  }]);
})();
