// Casos de organización industrial (curso de Fallas de Mercado y de IO empírica): exclusión, tying, colusión y conducta.
(function () {
  const D = DASH, R = String.raw, L = (x, d = 2) => D.L(x, d);
  const eq = s => '<div class="eq">$$' + s + '$$</div>';
  const nota = '<p class="nota">Los números son <b>ilustrativos</b> (para ver la lógica). Los hechos de cada caso y los resultados cualitativos están tomados de tus apuntes.</p>';

  // ============ AMD v. Intel: exclusión por rent-shifting ============
  D.addCasos('exclusion', [() => {
    const cI = 0.5, pr = cI, P = pr / 2, thr = pr - P;
    const prof = P * (pr - P);
    const exp = ((cI - thr) * (cI - thr)) / 2;
    return {
      titulo: 'AMD v. Intel: cómo un incumbente cobra al entrante a través del comprador',
      etiqueta: 'Aghion y Bolton (1987) · Ide, Montero y Figueroa (2016)',
      hechos: `<p>Intel ofrecía <b>descuentos de suma alzada</b> (<i>lump-sum rebates</i>) a fabricantes de computadores a cambio de exclusividad o casi exclusividad. Como los fabricantes compiten intensamente entre sí, <b>traspasan poco</b> a precios finales: el descuento se queda con ellos y hace costoso aceptar la oferta de AMD. Este tipo de rebate está modelado en Ide–Montero–Figueroa (AER 2016) y en Asker y Bar-Isaac (AER 2014). Casos parecidos: Michelin, British Airways, Tyco, ZF Meritor, FNE contra Unilever y contra CCU.</p>`,
      pregunta: 'Si el comprador acepta un contrato de exclusividad que no le empeora su situación, ¿cómo puede el incumbente ganar y a la vez excluir a un entrante más eficiente?',
      pasos: [
        { t: 'El modelo mínimo (rent-shifting).', h: `<p>Un comprador con valor 1 por una unidad. El incumbente tiene costo $c_I=${cI}$. El entrante tiene costo $c_E\\sim U[0,1]$ que se conoce <i>después</i> de firmar. El incumbente ofrece un contrato $(p,P)$: precio $p$ si compra a él y <b>cargo de salida</b> $P$ si compra al entrante.</p>` },
        { t: '¿Cuándo entra el entrante?', h: `<p>Para vender, el entrante debe ofrecer un precio $p_E$ tal que el comprador no pierda al pagar la penalidad: $1-p_E-P\\ge1-p$, es decir $p_E\\le p-P$. Entra solo si $c_E\\le p-P$. La penalidad <b>levanta el costo del entrante</b>: es el cargo de salida.</p>` },
        { t: '¿Qué precio acepta el comprador?', h: `<p>Con o sin entrada, el comprador obtiene $1-p$. Sin contrato obtendría al menos $1-c_I$ (la amenaza de entrada limita el precio). Acepta si $1-p\\ge1-c_I$, o sea $p\\le c_I$. El incumbente fija $p=c_I=${cI}$ y no gana nada al vender. Su beneficio viene de otro lado.</p>` },
        { t: 'La renta viene del entrante.', h: `<p>Cuando hay entrada, el incumbente cobra la penalidad $P$. Su beneficio esperado es</p>${eq(R`\Pi(P)=P\cdot\Pr(\text{entra})=P\,(p-P)`)}<p>que se maximiza en $P^*=p/2=${P}$ y vale $\\Pi^*=p^2/4=${L(prof, 4)}$. El comprador queda igual (indiferente). El incumbente gana a costa del entrante, <b>sin pagarle nada al comprador</b>.</p>` },
        { t: 'Exclusión de entrantes eficientes.', h: `<p>Entra si $c_E\\le p-P^*=${thr}$, aunque sería eficiente que entrara si $c_E\\lt c_I=${cI}$. Entrantes con $c_E\\in(${thr},${cI})$, <b>más eficientes que el incumbente</b>, quedan fuera. Esa zona tiene probabilidad ${L((cI - thr) * 100, 0)} %. La pérdida esperada de eficiencia es $\\int_{${thr}}^{${cI}}(c_I-c_E)\\,dc_E=${L(exp, 4)}$.</p>` },
        { t: 'Por qué un rebate por unidad no lo replica.', h: `<p>Con un descuento <b>por unidad</b> el entrante puede compensar al comprador con un precio menor por cada unidad (el incumbente no puede extraer tanta renta). Con <b>suma alzada</b> y competencia intensa entre compradores el descuento no se traspasa a precios, y el costo de cambiar de proveedor queda concentrado en el comprador. Por eso se cuida tanto la forma del descuento en una investigación.</p>` }
      ],
      leccion: `<ul><li>La exclusión puede ser <b>rentable sin dañar al comprador firmante</b>: el daño recae sobre el entrante y sobre quienes habrían tenido más competencia.</li><li>Se excluye a entrantes <b>más eficientes</b>: ese es el criterio central del análisis (rivales eficientes).</li><li>Preguntas del caso: ¿hay condicionalidad (exclusividad o cuota)? ¿cuánto se traspasa a precios finales? ¿la renta transferida es mayor que lo que costaría un entrante igual de eficiente?</li></ul><p class="nota">Versión simplificada: el modelo completo de Aghion–Bolton (y sus extensiones con competencia aguas abajo) está en el capítulo de exclusividad y rebates.</p>${nota}`,
      prueba: 'te piden el beneficio del incumbente con un contrato $(p,P)$, el $P$ óptimo, y qué entrantes quedan excluidos. Luego, si un descuento por unidad basta para replicar el resultado.'
    };
  }]);

  // ============ Google / Android: tying con externalidades de red ============
  D.addCasos('tying', [() => {
    const uL = 4, s = 3, uH = uL + s;
    return {
      titulo: 'Google/Android y Microsoft/Windows Media Player: amarrar para ganar escala',
      etiqueta: 'Choi, Seon y Whinston (2024) · UE 2004 y 2018 · EE.UU. 2024',
      hechos: `<p><b>Google/Android:</b> el producto que ata (<i>tying product</i>) es la <i>Play Store</i>, que los fabricantes de teléfonos necesitan (<i>must-have</i>). Para obtenerla, debían preinstalar Google Search. En búsquedas hay externalidades de red (más consultas, mejor ranking). <b>Microsoft/WMP:</b> Windows es el <i>must-have</i> y el Windows Media Player compite con otros reproductores; preinstalarlo difundía el formato y el ecosistema. La crítica de Chicago decía que un monopolista no puede obtener más ganancias amarrando, porque ya extrae todo en el mercado donde es monopolista.</p>`,
      pregunta: '¿Cómo puede el amarre ser rentable y excluyente si el monopolista ya extrae toda la renta del bien donde es único?',
      pasos: [
        { t: 'El hueco de la crítica de Chicago.', h: `<p>El monopolista en $A$ <b>no extrae toda la renta</b>. Con dos tipos de consumidor, $u_H=${uH}$ y $u_L=${uL}$ ($s=u_H-u_L=${s}$), el precio óptimo es $p_A=u_L=${uL}$, porque vender a ambos da $2u_L=${2 * uL}$ y solo al tipo $H$ daría $${uH}\\lt${2 * uL}$. El tipo $H$ se queda con una renta $s=${s}$ que <b>no se puede cobrar</b>.</p>` },
        { t: 'Usar esa renta para empujar $B$.', h: `<p>El mercado $B$ lo atienden la firma 1 y un entrante 2. El monopolista puede <b>usar la renta que queda en $A$</b> para inducir a los consumidores a adoptar su producto en $B$: ofreciendo $A+B$ juntos, el tipo $H$ está dispuesto a aceptar $B$ aunque sea un poco peor, porque no pierde su renta en $A$.</p>` },
        { t: 'La externalidad de red hace el resto.', h: `<p>Si $B$ tiene externalidades de red, la adopción de la firma 1 sube su calidad (y baja la del rival). El entrante, aunque fuera igual de bueno, <b>llega con menos usuarios</b> y menos calidad percibida. El amarre crea una ventaja de escala que persiste aunque el amarre se levante.</p>` },
        { t: 'Sin compromiso ni subsidio.', h: `<p>Esto no requiere que el incumbente se comprometa irreversiblemente (como en Whinston, 1990), ni que subsidie explícitamente $B$: aprovecha la renta no extraída y la demanda inducida. El resultado contradice la versión fuerte del <i>one-monopoly-profit theorem</i>.</p>` },
        { t: 'Aplicar a los casos.', h: `<ul><li><b>Android:</b> Play Store ($A$, must-have) amarrada a Google Search ($B$, con externalidades de red). Ventaja de escala en consultas → mejor ranking → menor calidad relativa de rivales.</li><li><b>Windows Media Player:</b> Windows ($A$) y reproductor ($B$). La instalación automática difundió WMP y sus formatos, debilitando a los rivales.</li></ul>` },
        { t: 'Qué mirar en una investigación.', h: `<ul><li>¿El bien que ata es realmente <i>must-have</i>?</li><li>¿El mercado atado tiene externalidades de red o economías de escala?</li><li>¿Había alternativas que el comprador podría haber usado (¿multihoming?)?</li><li>¿Existen justificaciones de eficiencia (compatibilidad, un solo precio)?</li></ul>` }
      ],
      leccion: `<ul><li>El amarre puede ser excluyente si hay <b>renta no extraída</b> en el mercado dominante y <b>externalidades de red</b> en el mercado atado.</li><li>La clave analítica es identificar el producto <i>must-have</i> y la fuente de la escala.</li></ul>${nota}`,
      prueba: 'explicar por qué falla la crítica de Chicago en este caso con el ejemplo de dos tipos y señalar el mecanismo de la externalidad de red.'
    };
  }]);

  // ============ Colusión: cartel del ácido cítrico, algoritmos y Fuelwatch ============
  D.addCasos('colusion', [() => {
    const pC = 25, pD = 70, pN = 10, bb = 50;
    const d0 = (pD - pC) / (pD - pN), d1 = (bb - pC) / (bb - pN);
    return {
      titulo: 'Cartel del ácido cítrico (1991–1995): cuotas, monitoreo y castigo',
      etiqueta: 'Harrington (2006) · Harrington y Skrzypacz (2007, 2011)',
      hechos: `<p><b>Precios:</b> se acordaron precios piso y objetivo; a los cinco principales clientes industriales se les podía dar un descuento máximo de 3 % sobre la lista y a los demás ninguno. <b>Cuotas:</b> cada empresa recibió una cuota mundial según su venta promedio de 1988–1990. <b>Monitoreo:</b> cada mes las ventas de cada firma se reportaban a un ejecutivo de Hoffmann–La Roche, que las consolidaba y las comunicaba por teléfono; una firma suiza independiente <b>auditaba</b> las cifras. <b>Castigo:</b> quien superaba su cuota <b>compraba producto</b> a quienes habían vendido menos (sistema de recompra): por ejemplo, el 14 de noviembre de 1991 en Bruselas se decidió que Haarmann &amp; Reimer comprara 7.000 toneladas a ADM. <b>Mercado:</b> compradores industriales grandes, con precios negociados bilateralmente y <b>no públicos</b>.</p>`,
      pregunta: '¿Por qué un cartel con precios privados monitorea <b>cantidades</b> y por qué el sistema de recompra sostiene el acuerdo?',
      pasos: [
        { t: 'El problema: el precio no se observa.', h: `<p>Como los precios son bilaterales y secretos, un rival no puede saber si otro bajó el precio. En cambio, <b>las ventas por firma</b> sí se pueden reportar y auditar. Por eso el cartel monitorea volúmenes y no precios: es la forma de detectar quién se está llevando más cuota.</p>` },
        { t: 'Condición de sostenibilidad básica.', h: `<p>Con estrategia gatillo, colusión mientras $\\delta\\ge\\delta^*=\\dfrac{\\pi^D-\\pi^C}{\\pi^D-\\pi^N}$, donde $\\pi^C$ es el beneficio colusivo, $\\pi^D$ el de desviarse y $\\pi^N$ el de competir. Con $\\pi^C=${pC}$, $\\pi^D=${pD}$ y $\\pi^N=${pN}$ por período:</p>${eq(R`\delta^*=\frac{${pD}-${pC}}{${pD}-${pN}}=${L(d0, 3)}`)}<p>Hace falta que el factor de descuento sea al menos ${L(d0, 2)}.</p>` },
        { t: 'Qué hace la recompra.', h: `<p>Quien se excede en cuota debe <b>comprar producto a los demás</b> y por tanto devuelve parte de lo que ganó al desviarse. Es un castigo <b>automático y proporcional</b>, que baja la ganancia de desviarse. Si reduce $\\pi^D$ de ${pD} a ${bb}:</p>${eq(R`\delta^*=\frac{${bb}-${pC}}{${bb}-${pN}}=${L(d1, 3)}`)}<p>El umbral baja de ${L(d0, 2)} a ${L(d1, 2)}: el acuerdo es sostenible con firmas más impacientes. Además, <b>no hace falta una guerra de precios</b> para castigar, así que el cartel no se destruye cuando se castiga.</p>` },
        { t: 'Detección y reuniones.', h: `<p>El monitoreo mensual + auditoría anual hace que la desviación se descubra rápido, lo que equivale a bajar el rezago de detección: castigar pronto es lo que vuelve poco rentable desviarse.</p>` },
        { t: 'Lecciones para la autoridad.', h: `<ul><li>Buscar <b>cuotas y reportes de ventas</b> en documentos incautados, más que precios.</li><li>Las firmas auditoras y asociaciones gremiales son canales de intercambio de información.</li><li>La <b>delación compensada</b> funciona porque el castigo es automático: si uno se retira, el cartel se desarma.</li></ul>` }
      ],
      leccion: `<ul><li>Los carteles se organizan alrededor de lo que <b>se puede observar</b>.</li><li>Un castigo que no destruye el cartel es más creíble.</li><li>El factor de descuento crítico baja con castigos más severos y con detección más rápida.</li></ul>${nota}`,
      prueba: 'calcular $\\delta^*$ antes y después de un mecanismo de castigo, y explicar por qué se monitorea cantidades con precios no observables.'
    };
  }, () => {
    const m0 = 0.08, up = 0.38, m1 = m0 * (1 + up);
    return {
      titulo: 'Algoritmos de precios: gasolineras en Alemania y Project Nessie de Amazon',
      etiqueta: 'Assad et al. (2024) · Calvano et al. (2020) · FTC contra Amazon',
      hechos: `<p><b>Alemania:</b> las estaciones de servicio debían reportar precios en tiempo real, lo que facilitó el uso de <i>algoritmos de precios</i> (AP); su adopción dependió de tener banda ancha. <b>Amazon:</b> entre 2014 y 2019 el algoritmo secreto <i>Project Nessie</i> subía precios cuando predecía que Walmart, Target y otros seguirían, y los bajaba si no. Según la FTC se activó unas 8 veces y generó más de US$1.000 millones. El juicio está programado para octubre de 2026.</p>`,
      pregunta: '¿Cómo se mide el efecto de adoptar algoritmos si la adopción no se observa y es ilegal solo cuando hay acuerdo?',
      pasos: [
        { t: 'Inferir la adopción.', h: `<p>La adopción no se observa; se detecta por <b>quiebres estructurales</b>: los precios cambian más rápido, responden más rápido a rivales y reaccionan más a shocks de clima y petróleo. Se clasifica a cada estación como adoptante después del quiebre.</p>` },
        { t: 'El diseño.', h: `<p>Se compara cada mercado local según cuántas estaciones adoptaron: 0, 1 o 2 o más. La variación viene de que la banda ancha llegó en fechas distintas. Es un diseño de <b>diferencias en diferencias con tratamiento por intensidad</b>.</p>` },
        { t: 'Los resultados.', h: `<ul><li>Margen promedio previo: ≈ €${L(m0, 2)} por litro.</li><li>Con 0 o 1 estación con algoritmo: <b>sin cambio</b> de margen.</li><li>En duopolios con <b>2 o más</b> algoritmos: el margen sube hasta ${L(up * 100, 0)} %, es decir de €${L(m0, 2)} a €${L(m1, 3)} por litro.</li></ul>` },
        { t: 'Leer el resultado.', h: `<p>Que el alza aparezca <b>solo cuando hay dos algoritmos</b> y recién <b>un año después</b> de la adopción generalizada es coherente con <b>colusión tácita aprendida</b>: los algoritmos responden rápido a los rivales (se detectan desvíos pronto, el castigo es creíble) y con el tiempo aprenden a coordinar precios más altos, sin comunicación directa. Es lo que Calvano et al. (AER 2020) encuentran en simulaciones con aprendizaje por refuerzo.</p>` },
        { t: 'Lo jurídico.', h: `<p>El derecho prohíbe <i>acuerdos</i>; la colusión tácita entre algoritmos es una <b>zona gris</b>. En Nessie el cargo es de método injusto de competencia (FTC Act §5) y monopolización (Sherman §2). El foco pasa de la <b>intención humana</b> a la <b>conducta algorítmica y sus efectos</b>. Las plataformas pueden mitigar el riesgo ajustando sus reglas (por ejemplo, el mecanismo de <i>Buy Box</i>).</p>` }
      ],
      leccion: `<ul><li>El efecto aparece con <b>varios</b> adoptantes en un mercado concentrado: es una predicción teórica testeable.</li><li>El rezago de un año distingue aprendizaje de un simple efecto de eficiencia.</li><li>Para una autoridad: auditar algoritmos, exigir transparencia y mirar la <i>velocidad de reacción</i> a rivales.</li></ul>${nota}`,
      prueba: 'te dan la tabla de márgenes por número de adoptantes y piden: qué efecto causal se identifica, qué predice la teoría de colusión y qué otras explicaciones habría que descartar (por ejemplo, eficiencia).'
    };
  }, () => ({
    titulo: 'Fuelwatch en Perth: cuando fijar el precio por 24 horas cambia el ciclo',
    etiqueta: 'Wang (2009) · Maskin y Tirole (1988)',
    hechos: `<p>En enero de 2001, Australia Occidental introdujo <i>Fuelwatch</i>: cada estación debe subir antes de las 14:00 un archivo con los precios del día siguiente; esos precios se hacen públicos y rigen desde las 6:00 del día siguiente y quedan <b>fijos por 24 horas</b>. El estudio usa este cambio legal como experimento natural para testear la teoría de <b>ciclos de precios de Edgeworth</b> de Maskin y Tirole, con ajuste discreto de precios.</p>`,
    pregunta: '¿Qué predice la teoría de ciclos sobre el efecto de aumentar el <i>compromiso de precios</i>, y qué se observó?',
    pasos: [
      { t: 'El ciclo de Edgeworth.', h: `<p>En los modelos de Maskin–Tirole, los precios no se estabilizan: hay <b>guerras de precios</b> (cada firma recorta un poco para quitarle clientes a la otra, hasta llegar abajo) seguidas de una <b>restauración</b>: alguien sube bruscamente el precio y los demás lo siguen. El ciclo tiene una fase de bajada gradual y una de subida brusca.</p>` },
      { t: 'Qué cambia con Fuelwatch.', h: `<p>Antes, un alza del líder se mantenía solo algunas horas si nadie la seguía, y cambiar el precio era costoso pero posible. Después, un alza debe <b>mantenerse un día entero</b>. Eso eleva mucho el costo de <i>liderar</i> la restauración: si nadie sigue, se pierde un día de ventas.</p>` },
      { t: 'La predicción.', h: `<p>Mayor compromiso de precios ⇒ nadie quiere liderar el alza ⇒ la fase baja del ciclo <b>se alarga</b> y el liderazgo de precios se reparte entre más firmas (en equilibrio mixto, cada una se anima con menor probabilidad).</p>` },
      { t: 'Lo observado.', h: `<ul><li>La longitud del tramo inferior del ciclo <b>aumenta</b>.</li><li>El liderazgo pasa de <b>una gran firma</b> a las <b>tres mayores</b>.</li><li>Los ciclos se vuelven más amplios y lentos, como anticipa la teoría.</li></ul>` },
      { t: 'Qué enseña de política.', h: `<p>Imponer <b>transparencia y rigidez temporal</b> altera el ciclo competitivo; una política pensada para informar al consumidor puede tener efectos sobre cómo se coordinan o compiten los vendedores. En particular, la transparencia en tiempo real facilitó también la adopción de algoritmos (ver el caso de Alemania).</p>` }
    ],
    leccion: `<ul><li>Un cambio institucional discreto sirve como <b>experimento natural</b> para testear una predicción teórica.</li><li>El compromiso de precios cambia el incentivo a liderar; la dinámica cíclica es una huella de la teoría de Maskin–Tirole.</li></ul>${nota}`,
    prueba: 'te describen una regla que fija los precios por un período y piden la predicción del modelo de ciclos y cómo se vería en los datos.'
  })]);

  // ============ IO empírica: la guerra de Detroit (1955) ============
  D.addCasos('empirica', [() => {
    const a = 100, b = 1, c = 20, qs = lam => (a - c) / (b * (1 + lam)), ps = lam => a - b * qs(lam);
    const lamFrom = q => (a - c) / (b * q) - 1;
    const filas = [['Competencia perfecta', 0], ['Cournot con $N=4$', 0.25], ['Colusión', 1]].map(([n, l]) => `<tr><td>${n}</td><td>${L(l, 2)}</td><td>${L(qs(l), 1)}</td><td>${L(ps(l), 1)}</td></tr>`).join('');
    return {
      titulo: 'La guerra de Detroit (1955): ¿demanda más baja o conducta más competitiva?',
      etiqueta: 'Bresnahan (1987)',
      hechos: `<p>Bresnahan (1987) es considerado el primer trabajo de IO estructural. Analiza por qué las ventas de automóviles nuevos en Detroit en 1955 fueron mucho <b>más competitivas</b> que en 1954 o 1956. El modelo base es un Hotelling estático: firmas con productos diferenciados que compiten en precios. Es el antecedente directo de Berry (1994), Nevo (2001) y Chen–Riordan (2008).</p>`,
      pregunta: 'Si en 1955 hubo precios más bajos y más cantidad, ¿cómo se distingue que cambió la <b>conducta</b> de que cambió la <b>demanda</b>?',
      pasos: [
        { t: 'El problema de identificación.', h: `<p>Un precio más bajo y más ventas pueden ser (i) un <i>desplazamiento de la demanda</i> (por ejemplo, más ingreso), o (ii) un cambio de <i>conducta</i> (competir más duro). Con solo precios y cantidades no se separan: hace falta algo que mueva la demanda pero no la conducta.</p>` },
        { t: 'La conducta como parámetro.', h: `<p>Con demanda inversa $P=a-bQ$ y costo marginal $c$, la condición de primer orden con conducta $\\lambda$ es $P-c+\\lambda P'(Q)\\,Q=0$, de donde $Q=\\dfrac{a-c}{b(1+\\lambda)}$. Con $a=${a}$, $b=${b}$, $c=${c}$:</p><table class="cmp"><thead><tr><th>Conducta</th><th>$\\lambda$</th><th>$Q$</th><th>$P$</th></tr></thead><tbody>${filas}</tbody></table>` },
        { t: 'Leer $\\lambda$ a partir de los datos.', h: `<p>Si demanda y costo no cambiaron, la cantidad observada revela la conducta: $\\lambda=\\dfrac{a-c}{bQ}-1$. Si en 1954 se vendieron $Q=48$ y en 1955 $Q=64$: $\\lambda_{54}=${L(lamFrom(48), 2)}$ y $\\lambda_{55}=${L(lamFrom(64), 2)}$. En 1955 la conducta parece parecerse a Cournot con 4 firmas y en 1954 a algo más colusivo. Pero <b>ese cálculo vale solo si $a$ y $c$ no se movieron</b>.</p>` },
        { t: 'Qué lo vuelve identificable.', h: `<p>Un desplazamiento de la demanda <b>en paralelo</b> (más ingreso) cambia $a$ pero no la pendiente. Una <b>rotación</b> de la demanda cambia la elasticidad y con ella el margen: si la conducta fuera constante, el markup variaría de una forma específica; si cambió la conducta, varía distinto. Se necesitan variables que roten la demanda (por ejemplo, el número de hogares, composición del ingreso) para identificar $\\lambda$.</p>` },
        { t: 'Qué concluye el trabajo.', h: `<p>La conducta en 1955 es más competitiva que en 1954 y 1956: es una <b>guerra de precios</b> y no solo un movimiento de demanda. Es un caso de estimación conjunta de demanda y oferta en que la conducta se trata como parámetro, como en el capítulo de NEIO.</p>` },
        { t: 'Limitación (Corts).', h: `<p>Con colusión tácita, el parámetro $\\lambda$ puede <b>subestimar</b> el poder de mercado (Corts, 1999): la conducta no es estática ni se captura en un solo número.</p>` }
      ],
      leccion: `<ul><li>El parámetro de conducta $\\lambda$ no se identifica con precios y cantidades solos: hace falta variación que <b>rote</b> la demanda.</li><li>Con $\\lambda\\in\\{0,1/N,1\\}$ se recuperan competencia, Cournot y colusión.</li></ul>${nota}`,
      prueba: 'te dan $a$, $b$, $c$ y una cantidad observada y piden el $\\lambda$ implícito y su interpretación; y luego por qué ese cálculo falla si la demanda se desplazó.'
    };
  }]);
})();
