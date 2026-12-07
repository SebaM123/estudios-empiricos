// Casos de regulación y medio ambiente (curso de Fallas de Mercado, J. P. Montero): revisiones técnicas, restricción vehicular en Santiago, Bogotá,
// Weitzman, cemento (Fowlie–Reguant–Ryan) y certificación voluntaria (Cicala et al.).
(function () {
  const D = DASH, R = String.raw, L = (x, d = 2) => D.L(x, d), F = (x, d = 2) => D.fmt(x, d);
  const eq = s => '<div class="eq">$$' + s + '$$</div>';
  const nota = '<p class="nota">Los números de este caso son <b>ilustrativos</b> (los escogí para que se vea la lógica); la estructura del modelo y los resultados cualitativos son los de tus apuntes de Montero.</p>';

  // ============ Revisiones técnicas: competencia y corrupción ============
  D.addCasos('transporte', [() => {
    const p = 1, c = 0.35, g = 0.5;
    const th = g / (1 + 2 * g), DC = 1 - th;
    const pCC = (p - c) / 2, pNN = p / 2, pCN = (p - c) * DC, pNC = p * th;
    const cMin = p / (2 * (1 + g)), cMax = p / (1 + 2 * g);
    const dCC = pCC - pNC, dNN = pNN - pCN;
    return {
      titulo: 'Revisiones técnicas: ¿por qué más plantas compiten por aprobar más autos?',
      etiqueta: 'Barahona, Montero y Skorin (2025)',
      hechos: `<p>Las revisiones técnicas son una certificación <i>pasa/no pasa</i> que el Estado delega en plantas privadas. Al conductor le importa sobre todo <b>aprobar</b> (no la calidad del control). Una planta puede ser <b>corrupta</b>: aprueba autos que debieron fallar y así "asegura" al cliente contra el costo de reparar y volver a pasar. En Chile el derecho a operar se subasta y el precio se fija ex ante; las plantas no pueden ofrecer otros servicios. Empíricamente, cuando <b>entra un competidor</b> sube la tasa de aprobación: la planta nueva parte con una tasa baja (la fiscalizan), pero al tiempo captura clientes con menos reprobaciones y se relaja; la planta que ya estaba también se relaja (se la compara antes y después, <i>misma planta</i>).</p>`,
      pregunta: 'Con dos plantas que compiten por conductores, ¿cuándo es un equilibrio que ambas sean corruptas aunque les convendría a ambas ser honestas? ¿Qué política elimina la corrupción?',
      pasos: [
        { t: 'Plantear el juego.', h: `<p>Hay una masa 1 de conductores con tipo $\\theta\\sim U[0,1]$ (probabilidad de reprobar una revisión honesta). Cada planta $i$ elige $a_i=1$ (corrupta, $C$) o $a_i=0$ (honesta, $NC$) y cobra el mismo precio $p=${p}$. Ser corrupta cuesta $c=${c}$ por inspección (probabilidad de ser detectada × sanción). Un conductor $\\theta$ que va a $i$ obtiene</p>${eq(R`u_{\theta i}=\theta\,a_i-\gamma D_i-p`)}<p>donde $D_i$ es la fracción de conductores que va a $i$ y $\\gamma=${g}$ mide cuánto molesta la fila. La corrupta le da al conductor un "seguro" que vale $\\theta$ (mientras peor auto, más vale).</p>` },
        { t: 'Beneficios cuando las dos hacen lo mismo.', h: `<p>Si ambas son corruptas, o ambas honestas, la diferencia de utilidad $-\\gamma(D_1-D_2)$ no depende de $\\theta$: el único reparto estable es $D_i=1/2$.</p>${eq(R`\pi(C,C)=\frac{p-c}{2}=${L(pCC, 3)},\qquad \pi(NC,NC)=\frac p2=${L(pNN, 3)}`)}<p>Para ellas, $(NC,NC)$ es mejor que $(C,C)$: ser corruptas solo gasta $c$ sin ganar clientes.</p>` },
        { t: 'Beneficios cuando una es corrupta y la otra honesta.', h: `<p>Sea $\\tilde\\theta$ el conductor indiferente entre ambas. Va a la honesta quien tiene $\\theta\\lt\\tilde\\theta$, así que $D_{NC}=\\tilde\\theta$ y $D_C=1-\\tilde\\theta$. La indiferencia es $-\\gamma\\tilde\\theta-p=\\tilde\\theta-\\gamma(1-\\tilde\\theta)-p$, de donde</p>${eq(R`\tilde\theta=\frac{\gamma}{1+2\gamma}=${L(th, 3)},\quad D_C=\frac{1+\gamma}{1+2\gamma}=${L(DC, 3)}`)}${eq(R`\pi(C,NC)=(p-c)D_C=${L(pCN, 4)},\qquad \pi(NC,C)=p\,\tilde\theta=${L(pNC, 4)}`)}<p>La corrupta se lleva a la mayor parte de los conductores, sobre todo a los que más necesitan el "seguro". La honesta queda con los que casi aprobarían igual.</p>` },
        { t: 'La matriz de pagos y los equilibrios.', h: `<table class="cmp"><thead><tr><th>Planta 1 \\ Planta 2</th><th>Corrupta</th><th>Honesta</th></tr></thead><tbody><tr><td><b>Corrupta</b></td><td>${L(pCC, 3)} ; ${L(pCC, 3)}</td><td>${L(pCN, 3)} ; ${L(pNC, 3)}</td></tr><tr><td><b>Honesta</b></td><td>${L(pNC, 3)} ; ${L(pCN, 3)}</td><td>${L(pNN, 3)} ; ${L(pNN, 3)}</td></tr></tbody></table><p>Dado que la rival es corrupta, conviene seguir siendo corrupta ($${L(pCC, 3)}>${L(pNC, 3)}$). Dado que la rival es honesta, también conviene ser honesta ($${L(pNN, 3)}>${L(pCN, 3)}$). Hay <b>dos equilibrios</b> simétricos: $(C,C)$ y $(NC,NC)$. No es un dilema del prisionero: es un <b>juego de coordinación</b>. Los dos equilibrios existen cuando</p>${eq(R`\frac{p}{2(1+\gamma)}\le c\le\frac{p}{1+2\gamma}\quad\Longleftrightarrow\quad ${L(cMin, 3)}\le c\le ${L(cMax, 3)}`)}<p>y aquí $c=${c}$ está en ese rango.</p>` },
        { t: '¿Cuál se juega? Riesgo.', h: `<p>Cuánto pierde cada planta si se equivoca al desviarse: en $(C,C)$ pasarse a honesta pierde $${L(pCC, 3)}-${L(pNC, 3)}=${L(dCC, 3)}$; en $(NC,NC)$ pasarse a corrupta pierde $${L(pNN, 3)}-${L(pCN, 3)}=${L(dNN, 3)}$. Como $${L(dCC, 3)}>${L(dNN, 3)}$, el equilibrio $(C,C)$ es <b>riesgo-dominante</b>: arriesgarse a ser honesta cuesta mucho si la rival es corrupta, y arriesgarse a ser corrupta cuesta poco si la rival es honesta. Eso explica que la corrupción se imponga aunque ambas ganaran más siendo honestas.</p>` },
        { t: '¿Se puede acabar la corrupción?', h: `<ul><li><b>Más fiscalización</b> (subir $c$): si $c\\gt p/(1+2\\gamma)=${L(cMax, 3)}$, ser corrupta nunca conviene y solo queda $(NC,NC)$. Pero detectar cuesta, y hay un límite.</li><li><b>Más plantas</b> ($n\\gt2$): empeora, porque aumenta el robo de clientes y la corrupción es más probable en equilibrio (puede aparecer especialización: unas corruptas, otras no).</li><li><b>Delegación monopólica</b>: con una sola planta no hay a quién quitarle clientes. Es honesta si $p\\gt p-c$, es decir siempre que $c\\gt0$. Es la solución robusta del paper. Si se quiere mantener competencia, se puede <b>restringir la libertad de elegir planta</b> (asignar conductores).</li></ul>` }
      ],
      leccion: `<ul><li>La corrupción aquí <b>no viene de que alguien sea malo</b> sino de una falla de coordinación: cada planta teme perder clientes si es la única honesta.</li><li>Paradoja: la <b>colusión</b> entre plantas (fijar un estándar mínimo común) podría ser socialmente preferible.</li><li>La regla útil: cuando el consumidor compra una <i>aprobación</i> y no calidad, más competencia puede empeorar la calidad del certificado.</li></ul>${nota}`,
      prueba: 'te dan $p$, $c$ y $\\gamma$ y piden: (i) beneficios en cada perfil, (ii) equilibrios en estrategias puras, (iii) el rango de $c$ donde hay multiplicidad y (iv) una política para eliminar la corrupción. Fíjate siempre en la condición de equilibrio de cada planta por separado.'
    };
  }, () => {
    const odds = b => Math.exp(b), sh = b => odds(b) / (1 + odds(b));
    return {
      titulo: 'Restricción vehicular en Santiago: medir un efecto en la composición de la flota',
      etiqueta: 'Gallego, Montero y Salas (2013)',
      hechos: `<p>Santiago concentra cerca del 40 % de la población de Chile. Medidas: <b>1985</b> prohíbe importar autos usados; <b>1986</b> restricción en días críticos; <b>1990</b> restricción <b>todos los días hábiles</b> de marzo a septiembre entre 6:30 y 20:30 hrs; <b>1992</b> se exige convertidor catalítico a los autos nuevos, que quedan <b>exentos</b> de la restricción. Esto solo aplicaba en Santiago. Datos: flota de las 323 comunas en 2006, precios de modelos entre 1988 y 2000 y resultados de revisiones técnicas (2008 y 2016).</p>`,
      pregunta: '¿Cómo se estima el efecto de la restricción sobre qué autos compró la gente, y cómo se lee el coeficiente?',
      pasos: [
        { t: 'Qué variación aprovecha el diseño.', h: `<p>La restricción trata distinto a autos de distintas cohortes: los de la cohorte 1992 y 1993 quedan en lados opuestos de una frontera de exención (1992 es el año del cambio). Entonces se compara, <b>dentro de una misma comuna</b>, cuántos autos de una cohorte y de la otra hay. Así se neutralizan factores propios de cada comuna (ingreso, urbanización).</p>` },
        { t: 'La variable dependiente.', h: `<p>Para cada comuna $i$: $y_i=\\dfrac{q_i^{92}}{q_i^{92}+q_i^{93}}$ (la proporción de autos 1992 sobre el total 1992+1993). Se usa la transformación logística porque $y_i\\in(0,1)$:</p>${eq(R`\log\!\Big(\frac{y_i}{1-y_i}\Big)=\beta_{92,93}\,DR_i^{92,93}+x_i'\gamma+\varepsilon_i`)}<p>$DR_i^{92,93}$ indica que la comuna está expuesta a la restricción; $x_i$ son controles.</p>` },
        { t: 'Leer el coeficiente.', h: `<p>El coeficiente es un <b>log-odds</b>. Con $\\hat\\beta=-0{,}284$ el cociente $q^{92}/q^{93}$ se multiplica por $e^{-0{,}284}=${L(odds(-0.284), 3)}$, un ${L((1 - odds(-0.284)) * 100, 1)} % menos. Si sin la restricción la proporción hubiese sido 50 %, con ella pasa a $${L(sh(-0.284) * 100, 1)}$ %. Con controles, $\\hat\\beta=-0{,}253$: el cociente se multiplica por ${L(odds(-0.253), 3)} y la proporción baja a ${L(sh(-0.253) * 100, 1)} %. El efecto es parecido con y sin controles: es una señal de robustez.</p>` },
        { t: 'Qué se concluye y qué no.', h: `<p>La restricción redujo significativamente la participación de los autos de la cohorte afectada: <b>cambió la composición de la flota</b>, lo que es un efecto <i>no buscado</i> de una política pensada para reducir el uso. Lo que no dice: cuánto contaminación evitó, ni el bienestar. Para eso hay que modelar el mercado de autos (concesionarios y hogares) y la demanda de kilómetros, que es lo que sigue en las notas.</p>` },
        { t: 'Amenazas a la identificación.', h: `<ul><li>Otras políticas que cambian en 1992 y no solo la restricción.</li><li>Que las comunas de Santiago difieran del resto por algo que cambió en esos años (ingreso, importaciones).</li><li>Medición: la flota es del año 2006, no la contemporánea.</li></ul><p>Por eso es bueno comparar contra comunas no expuestas y mostrar que el coeficiente no cambia con controles.</p>` }
      ],
      leccion: `<ul><li>Una política de <b>racionamiento</b> (restringir días de circulación) cambia qué autos compra la gente: el margen de ajuste importa tanto como el uso.</li><li>Para identificar, se compara <b>cohortes que cruzan la frontera de la regla</b> dentro de una misma unidad.</li><li>Con una variable dependiente en proporción se usa logit y se interpreta en <b>log-odds</b>.</li></ul>`,
      prueba: 'te dan un coeficiente en una regresión logística y piden interpretarlo (odds, proporción), explicar la fuente de variación y nombrar amenazas a la identificación.'
    };
  }, () => {
    const c = 0.2, g = 2, Rr = 0.3;
    const xni = (1 - c) / (1 + g), xfb = (1 - c) / (1 + 2 * g), tau = g * xfb;
    const z = (1 - Rr * g) / (g * (1 - Rr)), Fp = (1 - Rr) * Math.pow(1 - c, 2) / (2 * Math.pow(1 + Rr * g + z * g * (1 - Rr), 2));
    return {
      titulo: 'Bogotá 2020: pagar para eximirse del "Pico y Placa"',
      etiqueta: 'Montero, Sepúlveda y Basso (2025)',
      hechos: `<p>Antes del Covid-19, Bogotá era la ciudad más congestionada del mundo. <i>Pico y Placa</i> restringía la circulación de cerca del 50 % de los autos. <b>Septiembre 2020:</b> se permite comprar un pase de exención (solo de 6 meses hasta agosto 2021); <b>desde septiembre 2021</b> hay pases diarios, semanales y mensuales. Costo promedio: unos US$9 por día (entre US$5 y 13), que varía con el valor del auto y sus emisiones. Toda la recaudación se destina al transporte público. Es la segunda ciudad del mundo con una reforma así (la primera fue Cali).</p>`,
      pregunta: '¿Por qué una restricción por placa es ineficiente, cómo la corrige una exención pagada y qué muestran los datos?',
      pasos: [
        { t: 'Modelo de congestión.', h: `<p>Conductores homogéneos, masa 1. El excedente de manejar $x_i$ km es $B(x_i)-C(x_i)-T(x_i,x_{-i})$ con $B'(x)=1-x$, $C'(x)=c$ y un costo de congestión $T=\\gamma x_{-i}x_i$. Sin intervención, con simetría, $x^{ni}=\\dfrac{1-c}{1+\\gamma}$. El óptimo social internaliza que cada km daña a los demás: $x^{fb}=\\dfrac{1-c}{1+2\\gamma}$. Con $c=${c}$ y $\\gamma=${g}$: $x^{ni}=${L(xni, 3)}$ y $x^{fb}=${L(xfb, 3)}$: se maneja demasiado.</p>` },
        { t: 'La solución ideal: un precio.', h: `<p>Un cargo por km $\\tau^{fb}=\\gamma x^{fb}$ iguala la externalidad marginal y restituye el primer mejor. Aquí $\\tau^{fb}=${L(tau, 3)}$. Pero cobrar por km exige tecnología y aceptación política.</p>` },
        { t: 'La restricción por placa raciona sin precio.', h: `<p>Racionar proporcionalmente (a todos por igual, cada salida tiene la misma probabilidad de ser cancelada) tiene un defecto: se pierden viajes de <b>alto valor</b> y se conservan algunos de valor social negativo, porque nadie distingue entre un viaje urgente y uno prescindible. Por eso, salvo que la congestión sea muy alta, la restricción puede <b>reducir el bienestar</b>.</p>` },
        { t: 'Exención con cargo fijo (septiembre 2020).', h: `<p>Con restricción $R$ (fracción habilitada de días) y un cargo fijo $F$ que permite circular en días restringidos, quienes más valoran manejar pagan. En equilibrio</p>${eq(R`F=\frac{(1-R)(1-c)^2}{2\,[\,1+R\gamma+z\gamma(1-R)\,]^2}`)}<p>y la fracción óptima de exentos es $z^*=\\dfrac{1-R\\gamma}{\\gamma(1-R)}$. Con $R=${Rr}$: $z^*=${L(z, 3)}$ (un ${L(z * 100, 1)} % paga) y $F=${L(Fp, 4)}$. Hay solución interior si $R\\gamma\\lt1$ (si no, nadie paga) y $\\gamma\\gt1$ (si no, conviene eliminar la restricción).</p>` },
        { t: 'Exención por día (septiembre 2021).', h: `<p>El pase diario cobra por salida: el precio de cada día de uso selecciona viajes por valor y se acerca al cobro por km. Lo que pagan conductores se usa para bajar tarifas de transporte público.</p>` },
        { t: 'La evidencia.', h: `<p>Con <b>diferencias en diferencias</b> (Bogotá contra Medellín, con tendencias de PIB similares y tendencias paralelas previas al evento) el coeficiente de interacción <i>Bogotá × Post agosto 2021</i> es negativo y significativo para la <b>velocidad</b> del tráfico: más autos circulan al poder pagar, como predice el modelo. No es una falla: es el costo de una reforma que ganó en eficiencia y en recaudación.</p>` }
      ],
      leccion: `<ul><li>Racionar sin precios cuesta bienestar. Un <b>precio por la exención</b> restituye selección por valor y genera ingresos.</li><li>La reforma es un paso hacia el cobro vial completo con recaudación a transporte público (México, São Paulo, Lima, Santiago son los candidatos).</li><li>Comparar el valor de $z^*$ y las condiciones $R\\gamma\\lt1$, $\\gamma\\gt1$ dice <i>cuándo</i> conviene.</li></ul>${nota}`,
      prueba: 'derivar $x^{ni}$, $x^{fb}$ y la tarifa pigouviana; calcular $z^*$ y $F$ con números; y comentar un diferencias en diferencias con Medellín como control.'
    };
  }]);

  // ============ Weitzman: impuesto o cuota ============
  D.addCasos('ambiental', [() => {
    const s2 = 1, row = (b, c) => ({ b, c, lq: s2 / (2 * (b + c)), lp: s2 * b * b / (2 * c * c * (b + c)), d: s2 * (c - b) / (2 * c * c) });
    const co2 = row(1, 4), tox = row(6, 1);
    return {
      titulo: 'Weitzman (1974): ¿precio o cantidad cuando el regulador no conoce los costos?',
      etiqueta: 'Fallas de mercado · Parte ambiental',
      hechos: `<p>Un regulador quiere reducir una contaminación. Conoce bien el beneficio marginal de abatir pero <b>no los costos</b> de las firmas: hay un shock $\\theta$ de costos que él no observa y no puede corregir después. Puede fijar una <b>cantidad</b> $\\bar q$ (cap and trade) o un <b>precio</b> $\\bar p$ (impuesto). Beneficio marginal $B'(q)=a-bq$; costo marginal $C'(q,\\theta)=v+cq+\\theta$, con $E[\\theta]=0$ y $\\mathrm{Var}(\\theta)=\\sigma^2$.</p>`,
      pregunta: '¿Qué instrumento conviene según la forma de las curvas? Aplicarlo a una contaminación de stock (CO₂) y a una sustancia con umbral tóxico.',
      pasos: [
        { t: 'El mejor resultado con información completa.', h: `<p>Si se conociera $\\theta$, se igualaría beneficio y costo marginal: $q^*(\\theta)=\\dfrac{a-v-\\theta}{b+c}$. Ese es el punto de comparación.</p>` },
        { t: 'Pérdida de la cuota.', h: `<p>La cuota fija $\\bar q=q^*(0)$. Cuando sale $\\theta\\neq0$, la cantidad queda alejada del óptimo en $\\theta/(b+c)$. La pérdida es el triángulo entre las curvas, $\\tfrac12(b+c)\\big(\\theta/(b+c)\\big)^2$, y esperada:</p>${eq(R`L_q=\frac{\sigma^2}{2(b+c)}`)}` },
        { t: 'Pérdida del impuesto.', h: `<p>El impuesto fija el precio $\\bar p=B'(\\bar q)$. Las firmas ajustan la cantidad: $q_p=\\bar q-\\theta/c$. La distancia al óptimo es $\\dfrac{b\\,\\theta}{c(b+c)}$, así que</p>${eq(R`L_p=\frac{\sigma^2\,b^2}{2c^2(b+c)}`)}` },
        { t: 'Comparar.', h: `<p>La ventaja del impuesto sobre la cuota es</p>${eq(R`\Delta=L_q-L_p=\frac{\sigma^2}{2(b+c)}\Big(1-\frac{b^2}{c^2}\Big)=\frac{\sigma^2\,(c-b)}{2c^2}`)}<p>El signo de $c-b$ decide: <b>impuesto si el costo marginal es más empinado que el beneficio marginal ($c\\gt b$)</b>; cuota en caso contrario. Intuición: si el beneficio marginal es plano (el daño casi no depende de cuánto se emita) un error en la cantidad cuesta poco y conviene dejar que las firmas ajusten con el precio. Si el beneficio marginal es empinado (hay umbral) un error en cantidad es muy costoso y hay que fijarla.</p>` },
        { t: 'Contaminación de stock (CO₂).', h: `<p>El daño depende de la concentración acumulada: emitir una tonelada más hoy casi no cambia el daño marginal ($b$ pequeño). Con $b=${co2.b}$ y $c=${co2.c}$: $L_q=${L(co2.lq, 3)}$, $L_p=${L(co2.lp, 3)}$ y $\\Delta=${L(co2.d, 3)}\\gt0$: <b>conviene el impuesto</b>.</p>` },
        { t: 'Sustancia con umbral tóxico.', h: `<p>El daño marginal sube muy rápido al pasar cierto nivel ($b$ grande). Con $b=${tox.b}$ y $c=${tox.c}$: $L_q=${L(tox.lq, 3)}$, $L_p=${L(tox.lp, 3)}$ y $\\Delta=${L(tox.d, 3)}\\lt0$: <b>conviene la cuota</b>.</p>` },
        { t: 'Extensiones (de tus apuntes).', h: `<ul><li>Si los shocks de costo y de beneficio están <b>correlacionados</b> positivamente, $E[\\theta\\eta]\\gt0$, cambia la comparación.</li><li>Con <i>stock pollutants</i> y horizonte dinámico, el impuesto tiende a ser mejor.</li><li>Con <i>incomplete enforcement</i> la falta de cumplimiento afecta tanto a precios como a cantidades.</li></ul>` }
      ],
      leccion: `<ul><li>Cuando el regulador no conoce los costos, <b>importa la pendiente relativa</b> de beneficios y costos marginales.</li><li>La regla: impuesto si $c\\gt b$; cuota si $c\\lt b$.</li><li>Además, el impuesto da certeza de costo a las firmas y la cuota certeza ambiental.</li></ul>${nota}`,
      prueba: 'derivar $\\Delta=\\sigma^2(c-b)/(2c^2)$ y aplicarlo a dos casos con pendientes distintas, argumentando con la forma de las curvas.'
    };
  }]);

  // ============ Cemento: poder de mercado y fuga ============
  D.addCasos('permisos', [() => {
    const a = 100, c = 20, d = 45;
    const Wf = Q => a * Q - Q * Q / 2 - (c + d) * Q;
    const Qs = a - c - d, Q0 = (a - c) / 2, Qd = (a - c - d) / 2, tauO = 2 * d - (a - c);
    return {
      titulo: 'Cemento en EE.UU.: por qué nunca conviene internalizar todo el daño',
      etiqueta: 'Fowlie, Reguant y Ryan (JPE, 2016)',
      hechos: `<p>El cemento Portland es una industria <b>concentrada</b> (poder de mercado) y sujeta a <b>competencia extranjera</b> (fuga de carbono, <i>leakage</i>). Se evaluaron cuatro instrumentos: (1) <b>permisos subastados</b> (equivalente a un impuesto), (2) <b>grandfathering</b> (permisos gratis), (3) <b>permisos basados en producción</b> (equivale a un impuesto que crece con la producción) y (4) <b>ajustes fronterizos</b> (gravar el carbono de las importaciones al mismo nivel). La entrada se modela así: una firma entra si su renta cubre un costo fijo alto con un margen razonable. Resultado clave: <b>nunca es óptimo aplicar el costo social completo del carbono</b>.</p>`,
      pregunta: '¿Por qué, en una industria concentrada, el impuesto óptimo es menor que el daño marginal? Mostrarlo con un monopolio.',
      pasos: [
        { t: 'El modelo mínimo.', h: `<p>Un monopolista con demanda $P=a-Q$ y costo marginal $c$. Cada unidad produce un daño externo $d$. Valores: $a=${a}$, $c=${c}$, $d=${d}$.</p>` },
        { t: 'El óptimo social.', h: `<p>Se produce hasta que el valor marginal iguale costo más daño: $a-Q=c+d$, es decir $Q^*=a-c-d=${Qs}$. El bienestar es $W(Q)=aQ-Q^2/2-(c+d)Q$.</p>` },
        { t: 'Sin política.', h: `<p>El monopolista restringe: $Q^0=(a-c)/2=${Q0}$. Es <i>más</i> que $Q^*$, porque el daño es grande, pero el monopolio ya reduce algo. $W(Q^0)=${L(Wf(Q0), 1)}$.</p>` },
        { t: 'Impuesto igual al daño ($\\tau=d$).', h: `<p>Se "internaliza" todo. Pero el monopolista ya restringía por su cuenta: con el impuesto produce $Q=(a-c-d)/2=${L(Qd, 1)}$, <b>la mitad</b> del óptimo. $W=${L(Wf(Qd), 1)}$, <b>peor que no hacer nada</b> ($${L(Wf(Q0), 1)}$).</p>` },
        { t: 'El impuesto óptimo.', h: `<p>Se busca $\\tau$ tal que el monopolista produzca $Q^*$: $(a-c-\\tau)/2=a-c-d$, o sea</p>${eq(R`\tau^*=2d-(a-c)=d-Q^*=${L(tauO, 1)}`)}<p>Es <b>menor que $d=${d}$</b>: se descuenta el efecto del poder de mercado. $W(Q^*)=${L(Wf(Qs), 1)}$, el máximo. En general $\\tau^*=d-(\\text{distorsión por markup})$.</p>` },
        { t: 'Sumar la fuga de carbono.', h: `<p>Con competidores extranjeros que no pagan el impuesto, un impuesto alto desplaza producción (y emisiones) al extranjero: parte de lo abatido se "fuga". La política debe equilibrar tres efectos: (i) corregir el daño, (ii) no agravar el poder de mercado, (iii) no empujar la producción afuera. Los <b>permisos basados en producción</b> o los <b>ajustes fronterizos</b> subsidian o cobran en frontera para limitar la fuga a costa de un precio menos informativo del carbono.</p>` }
      ],
      leccion: `<ul><li>Con poder de mercado, el impuesto óptimo es <b>menor</b> que el daño marginal.</li><li>Con competencia externa, la fuga hace que internalizar todo traslade el daño en vez de eliminarlo.</li><li>El diseño depende de la combinación (poder de mercado × fuga), no de una regla única.</li></ul>${nota}`,
      prueba: 'te dan una demanda lineal, un costo marginal y un daño $d$, y piden: producción sin política, con $\\tau=d$, óptima, y el impuesto óptimo, comparando bienestares.'
    };
  }]);

  // ============ Certificación voluntaria ============
  D.addCasos('mecanismos', [() => {
    const row = k => { const dstar = 1 - 2 * k; return { k, dstar, tau: (dstar + 1) / 2 }; };
    const a = row(0.1), b = row(0.3);
    return {
      titulo: 'Certificación voluntaria: usar la selección adversa como instrumento',
      etiqueta: 'Cicala et al. (NBER, 2022)',
      hechos: `<p>Hay un continuo de firmas que contaminan con intensidad $d\\in[d_0,d_1]$, <b>información privada</b> de cada una; el regulador solo sabe el rango. Todas producen un bien que se vende a $p\\gt d_1$, por lo que socialmente <b>todas deberían producir</b>. Certificarse (probar su intensidad) tiene un costo. La idea: ofrecer un <b>menor costo regulatorio a quien se certifica</b>. Esto atrae sobre todo a las firmas más limpias; al irse, las que no se certifican son en promedio más sucias, y eso a su vez eleva el costo de no certificarse.</p>`,
      pregunta: '¿Cuántas firmas se certifican y por qué no conviene que se certifiquen todas?',
      pasos: [
        { t: 'Estilizar.', h: `<p>Sea $d\\sim U[0,1]$ y un costo de certificación $k$. Una firma no certificada paga un impuesto $\\tau$ igual al daño <i>esperado</i> entre las no certificadas; una certificada paga su propio $d$ y además $k$.</p>` },
        { t: 'La firma indiferente.', h: `<p>Se certifica quien ahorra más que $k$: $\\tau-d\\ge k$, es decir $d\\le d^*=\\tau-k$. Las más limpias se certifican.</p>` },
        { t: 'El impuesto de los no certificados.', h: `<p>Quedan las firmas con $d\\in[d^*,1]$, cuyo daño promedio es $\\tau=\\dfrac{d^*+1}{2}$. Entonces $d^*=\\dfrac{d^*+1}{2}-k$, y</p>${eq(R`d^*=1-2k`)}<p>Con $k=${a.k}$: $d^*=${L(a.dstar, 2)}$ y $\\tau=${L(a.tau, 2)}$: se certifica el ${L(a.dstar * 100, 0)} % de las firmas. Con $k=${b.k}$: $d^*=${L(b.dstar, 2)}$ y $\\tau=${L(b.tau, 2)}$: solo se certifica el ${L(b.dstar * 100, 0)} %.</p>` },
        { t: 'Desarmar (<i>unraveling</i>).', h: `<p>Cada vez que las más limpias se van, el promedio de los que quedan sube, y con eso el impuesto $\\tau$ sube, lo que atrae a más. Si $k$ es pequeño casi todas se certifican. Eso es un <b>resultado de selección adversa usado a favor del regulador</b>: la información privada se revela sola.</p>` },
        { t: '¿Por qué no es óptimo que se certifiquen todas?', h: `<p>Certificarse es costoso ($k$ por firma). Para las firmas con $d$ cercano a $\\tau$ no vale la pena gastar $k$ para revelar un daño que es casi el promedio. Por eso la certificación puede estar <b>gravada</b>, de modo que solo se certifique quien realmente ahorra más de lo que cuesta.</p>` },
        { t: 'Si el regulador no conoce la distribución.', h: `<p>Se prueba (para el caso en que el precio es exógeno) que el mecanismo sigue funcionando: la certificación voluntaria, con impuestos diferenciados, mejora sobre un impuesto uniforme.</p>` }
      ],
      leccion: `<ul><li>Un impuesto uniforme es ineficiente cuando el daño varía y es privado: las limpias pagan de más y las sucias de menos.</li><li>Ofrecer una vía de revelación <b>voluntaria</b> hace que las más limpias se separen, y esto sube el costo de quedarse atrás.</li><li>La certificación es costosa, así que el óptimo mantiene parte de las firmas sin certificar.</li></ul>${nota}`,
      prueba: 'plantear la firma indiferente, resolver el punto fijo $d^*=1-2k$ y discutir qué pasa al subir $k$ y por qué la certificación debe tener un costo.'
    };
  }]);
})();
