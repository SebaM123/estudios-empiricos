// Casos de diferenciación: aglomeración de locales, calidad, fusión de marcas cercanas y vecinos relevantes en gasolineras.
(function () {
  const D = DASH, R = String.raw, L = (x, d = 2) => D.L(x, d);
  const eq = s => '<div class="eq">$$' + s + '$$</div>';
  const nota = '<p class="nota">Casos estilizados: la estructura sigue tus apuntes de Montero (Hotelling, d\'Aspremont–Gabszewicz–Thisse, Salop, Houde) y la teoría estándar; los números son <b>ilustrativos</b>.</p>';

  D.addCasos('diferenciacion', [() => {
    const c = 2, t = 3;
    return {
      titulo: 'Dos supermercados en una ciudad lineal: ¿se juntan en el centro o se alejan?',
      etiqueta: 'Hotelling (1929) · d\'Aspremont, Gabszewicz y Thisse (1979)',
      hechos: `<p>Dos cadenas deciden dónde abrir un local en una ciudad lineal de largo 1 con consumidores uniformes, y después fijan precios. Comprar a una distancia $d$ cuesta $t\\,d^2$ con $t=${t}$ y el costo marginal es $c=${c}$. Es el problema clásico de <i>diferenciación endógena</i>: el intuitivo es que ambos se junten en el centro para captar más gente.</p>`,
      pregunta: '¿Les conviene acercarse o alejarse? ¿Qué enseña sobre la competencia en precios?',
      pasos: [
        { t: 'Los extremos.', h: `<p>Con locales en los extremos ($a=b=0$, $L=1$): $p^*=c+t=${c + t}$ y beneficio $\\pi^*=t/2=${L(t / 2, 2)}$ por cadena.</p>` },
        { t: 'Acercarse al centro.', h: `<p>Con $a=b=\\frac14$ ($L=\\frac12$): $p^*=c+tL=${L(c + t / 2, 2)}$ y $\\pi^*=\\frac t4=${L(t / 4, 2)}$: <b>la mitad</b>. Estar cerca del rival hace a los locales sustitutos cercanos y los obliga a bajar el precio.</p>` },
        { t: 'Los dos efectos.', h: `<p>Mover un local hacia el centro tiene un <b>efecto directo</b> (más consumidores a precios dados) y un <b>efecto estratégico</b> (el rival baja su precio al ser un sustituto más cercano). La derivada total es $\\dfrac{d\\pi_1}{da}=-\\dfrac t{18}(3+a-b)(1+3a+b)\\lt0$: con transporte cuadrático domina el efecto estratégico.</p>` },
        { t: 'El resultado.', h: `<p>Los dos locales se ubican en los <b>extremos</b>: máxima diferenciación, para <b>relajar la competencia en precios</b>. Hotelling había concluido lo contrario (se juntan en el centro) con transporte lineal, pero ese resultado no sobrevive: con transporte lineal no existe equilibrio en precios cuando están cerca.</p>` },
        { t: 'Para la política.', h: `<ul><li>Que las tiendas se alejen no es colusión: es la respuesta óptima a la competencia en precios.</li><li>Si hubiera libre entrada, entrarían más locales (Salop) y compartirían espacio con vecinos; el exceso de variedad es un riesgo.</li><li>La concentración geográfica de ofertas (aglomeración) puede ser eficiente si los consumidores buscan comparar.</li></ul>` }
      ],
      leccion: `<ul><li>Con transporte cuadrático, las firmas <b>no se juntan</b>: se alejan para suavizar la competencia.</li><li>El efecto estratégico (reacción del rival en precios) domina al efecto de cuota.</li></ul>${nota}`,
      prueba: 'te piden el precio y el beneficio con distintas ubicaciones, el signo de $d\\pi/da$ y la intuición del efecto estratégico.'
    };
  }, () => {
    const s1 = 1, s2 = 2, Dl = 1, den = 7, p1 = 1 / 7, p2 = 4 / 7;
    return {
      titulo: 'Plan básico y plan premium: ¿por qué las firmas se diferencian en calidad?',
      etiqueta: 'Shaked y Sutton (1982) · Mussa y Rosen (1978)',
      hechos: `<p>Dos empresas ofrecen un servicio (por ejemplo, un plan de datos). Una elige calidad $s_1=${s1}$ y la otra $s_2=${s2}$. Los consumidores se diferencian en cuánto valoran la calidad: $U=\\theta s-p$ con $\\theta\\sim U[0,1]$. La tecnología les permitiría ofrecer la misma calidad.</p>`,
      pregunta: '¿Por qué conviene ofrecer calidades distintas y cuánto se gana con la diferenciación?',
      pasos: [
        { t: 'Con la misma calidad.', h: `<p>Si ambos ofrecieran la misma calidad, serían productos homogéneos y competirían a la Bertrand: precio igual al costo y beneficio cero (con costo cero, el precio sería cero).</p>` },
        { t: 'Con calidades distintas.', h: `<p>Con $s_1=${s1}$ y $s_2=${s2}$: $p_1=\\dfrac{s_1\\Delta}{4s_2-s_1}=\\dfrac17\\approx${L(p1, 3)}$ y $p_2=\\dfrac{2s_2\\Delta}{4s_2-s_1}=\\dfrac47\\approx${L(p2, 3)}$. Las demandas son $D_1=\\dfrac27$ y $D_2=\\dfrac47$ (el resto, $\\dfrac17$, no compra).</p>` },
        { t: 'Beneficios.', h: `<p>$\\pi_1=\\dfrac{2}{49}\\approx0{,}041$ y $\\pi_2=\\dfrac{16}{49}\\approx0{,}327$: ambos positivos. La diferenciación vertical <b>evita la competencia frontal en precios</b>: el consumidor que valora mucho la calidad elige la premium y el que valora poco, la básica.</p>` },
        { t: 'Más diferenciación, más beneficio.', h: `<p>Si la firma 2 sube su calidad a $s_2=3$: $\\pi_1\\approx0{,}050$ y $\\pi_2\\approx0{,}595$. Ambos suben. Cuanto más se separan en calidad, menos compiten. La firma que escoge calidad alta gana más, pero <b>la baja también gana</b>.</p>` },
        { t: 'Por qué en la práctica.', h: `<ul><li>Explica los planes básico y premium, las líneas "económica" y "de lujo", la segmentación por calidad.</li><li>Con costos de calidad crecientes, la elección es una competencia costosa y solo sobreviven pocas firmas (propiedad de finitud).</li><li>Para una autoridad: no es una conducta anticompetitiva; sí importa si la versión básica es de calidad tan baja que excluye a consumidores de bajo valor.</li></ul>` }
      ],
      leccion: `<ul><li>La diferenciación vertical suaviza la competencia en precios: ambas firmas ganan más.</li><li>Las firmas escogen calidades distintas aunque pudieran igualarlas.</li></ul>${nota}`,
      prueba: 'te piden calcular precios y beneficios con dos calidades y comparar con calidades iguales y con una mayor diferenciación.'
    };
  }, () => {
    const a = 10, c = 2;
    const pB = g => ((1 - g) * a + c) / (2 - g), pM = (a + c) / 2;
    return {
      titulo: 'Fusión de marcas: cercanas frente a lejanas',
      etiqueta: 'Efectos unilaterales con diferenciación',
      hechos: `<p>Una empresa compra a su rival en un mercado de dos marcas con demanda inversa $p_i=${a}-q_i-g\\,q_j$ y costo marginal $c=${c}$. Dos escenarios: marcas <b>muy parecidas</b> ($g=0{,}9$, por ejemplo dos bebidas cola) o <b>lejanas</b> ($g=0{,}3$, una cola y un jugo). Las participaciones de mercado y el HHI son los mismos en ambos casos.</p>`,
      pregunta: '¿En cuál escenario es más preocupante la fusión y por qué?',
      pasos: [
        { t: 'Antes de la fusión.', h: `<p>El precio de Bertrand es $p^B=\\dfrac{(1-g)a+c}{2-g}$: con $g=0{,}9$ es $${L(pB(0.9), 2)}$ (margen de $${L((pB(0.9) - c) / pB(0.9) * 100, 0)}$ %); con $g=0{,}3$, $${L(pB(0.3), 2)}$ (margen $${L((pB(0.3) - c) / pB(0.3) * 100, 0)}$ %).</p>` },
        { t: 'Después de la fusión.', h: `<p>La firma fusionada fija ambos precios para maximizar el beneficio conjunto: $p^M=\\dfrac{a+c}2=${pM}$ en los dos casos (el monopolio conjunto). El alza es $${L((pM / pB(0.9) - 1) * 100, 0)}$ % con $g=0{,}9$ y $${L((pM / pB(0.3) - 1) * 100, 0)}$ % con $g=0{,}3$.</p>` },
        { t: 'El indicador de cercanía.', h: `<p>La razón de desvío es $D_{12}=g$: con $g=0{,}9$ el 90 % de las ventas que una marca pierde al subir su precio pasa a la otra, así que tras la fusión esas ventas "se quedan en casa". El GUPPI es $g\\cdot\\dfrac{p-c}p$: $${L(0.9 * (pB(0.9) - c) / pB(0.9), 2)}$ frente a $${L(0.3 * (pB(0.3) - c) / pB(0.3), 2)}$.</p>` },
        { t: 'Conclusión.', h: `<p>La fusión de las marcas cercanas es mucho más preocupante, aunque las cuotas sean iguales. Un análisis que solo mira participaciones y HHI no distingue entre ambos casos: hay que medir la <b>sustitución</b> (elasticidades cruzadas, razón de desvío) con datos o con un modelo de demanda (capítulos {{cap:logit}}, {{cap:nested}}, {{cap:blp}}).</p>` },
        { t: 'Qué podría atenuar.', h: `<ul><li><b>Reposicionamiento:</b> rivales que cambian su oferta hacia el nicho.</li><li><b>Entrada</b> a tiempo y en escala suficiente.</li><li><b>Eficiencias</b> verificables que reduzcan el costo marginal (UPP).</li></ul>` }
      ],
      leccion: `<ul><li>Con diferenciación, lo que importa es la <b>cercanía</b> de las partes, no solo su cuota.</li><li>La razón de desvío y el GUPPI traducen la cercanía en presión alcista.</li></ul>${nota}`,
      prueba: 'te piden comparar el alza de precio por fusión en dos casos con distinta sustitución y señalar qué dato necesitarías.'
    };
  }, () => ({
    titulo: 'Estaciones de servicio: ¿quiénes son los vecinos relevantes?',
    etiqueta: 'Salop · Houde (2012)',
    hechos: `<p>En un mercado de combustibles urbano, una estación compite sobre todo con las estaciones cercanas, pero "cercanía" no es solo distancia en línea recta: depende de las <b>rutas</b> que usan los conductores para ir al trabajo. Según tus apuntes (Houde, 2012, AER), la métrica de distancia del modelo de Salop puede enriquecerse ponderando por <b>flujos y tiempos efectivos</b> de viaje.</p>`,
    pregunta: '¿Cómo cambia el análisis de competencia local si la distancia relevante es la de las rutas de los consumidores y no la geográfica?',
    pasos: [
      { t: 'El modelo de Salop.', h: `<p>Con $N$ estaciones equiespaciadas en un círculo, $p^*=c+t/N$: cada una compite directamente solo con sus dos vecinas, no con todas. El precio cae con $N$ pero la competencia es <b>local</b>.</p>` },
      { t: 'El problema en la práctica.', h: `<p>En una ciudad real, las estaciones no están equiespaciadas ni en un círculo. Dos estaciones a 1 km en línea recta pueden ser rivales débiles si están en calles de sentido contrario al flujo de los conductores, y dos a 5 km, rivales fuertes si están sobre la misma ruta.</p>` },
      { t: 'La solución: métricas efectivas.', h: `<p>Se reemplaza la distancia $d_{ij}$ por una <b>distancia efectiva</b> basada en flujos (cuántos conductores pasan por la estación $j$ viniendo de la zona de $i$) o tiempos de viaje. Los vecinos competitivos son los que están sobre las rutas, no los más próximos en el mapa.</p>` },
      { t: 'Consecuencias para la autoridad.', h: `<ul><li><b>Mercado relevante:</b> se define con datos de movilidad (tráfico, paneles de visitas), no con círculos alrededor de cada estación.</li><li><b>Fusiones:</b> el GUPPI y la razón de desvío se calculan con la sustitución real entre estaciones.</li><li><b>Entrada:</b> una estación nueva afecta a los vecinos de la ruta.</li></ul>` },
      { t: 'Cómo se contrasta.', h: `<p>Se compara el efecto de la entrada o el cambio de precio de una estación sobre las vecinas definidas por distintas métricas: si la efectiva predice mejor la respuesta de precios, es la relevante. Se debe distinguir entre un cambio en la <b>red de sustitución</b> y un efecto de <b>búsqueda</b> (usando datos de movilidad, tráfico o visitas).</p>` }
    ],
    leccion: `<ul><li>En competencia espacial, la distancia relevante la definen los consumidores, no el mapa.</li><li>Los vecinos más cercanos determinan el margen y el efecto de una fusión.</li></ul>${nota}`,
    prueba: 'te piden por qué la distancia geográfica puede no ser la distancia relevante y qué datos usarías para definir los vecinos.'
  })]);
})();
