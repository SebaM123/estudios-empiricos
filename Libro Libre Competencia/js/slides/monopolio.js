DASH.slides = DASH.slides || {};
DASH.slides.monopolio = {
  titulo: 'Monopolio y discriminación de precios', subtitulo: 'Poder de mercado, traspaso, costo social y regulación',
  slides: [
    { sec: 'El problema del monopolista' },
    { t: 'Un único oferente: qué cambia', b: [
      { ul: ['El monopolista enfrenta toda la demanda de mercado, $P(Q)$ (demanda <i>inversa</i>: el precio al que se vende $Q$).', 'Para vender más debe <a>bajar el precio a todos</a> los clientes.', 'Es el origen del <b>poder de mercado</b>: cobra sobre el costo marginal y produce menos que lo eficiente.'] },
      { eq: '\\max_Q\\ \\Pi=P(Q)\\,Q-C(Q)' }] },
    { t: 'Ingreso marginal', b: [
      { p: 'Condición de primer orden: derivar el ingreso total $R(Q)=P(Q)Q$.' },
      { eq: 'IMg=\\frac{dR}{dQ}=P(Q)+P\'(Q)\\,Q\\qquad\\Rightarrow\\qquad IMg=CMg' },
      { ul: ['$IMg<P$ porque $P\'<0$: la unidad adicional se vende a $P$, pero obliga a bajar el precio de todas las anteriores (resta $P\'Q$).', 'El monopolista iguala <b>ingreso marginal</b> y costo marginal; la firma competitiva iguala <i>precio</i> y costo marginal.'] }] },
    { t: 'Demanda lineal: solución', b: [
      { p: '$P=a-bQ$, $CMg=c$. Ingreso: $R=aQ-bQ^2$, luego $IMg=a-2bQ$ (pendiente doble que la demanda).' },
      { eq: 'a-2bQ=c\\ \\Rightarrow\\ Q^M=\\frac{a-c}{2b},\\quad P^M=a-bQ^M=\\frac{a+c}{2},\\quad \\Pi^M=\\frac{(a-c)^2}{4b}' },
      { ej: '$a=100,\\ b=1,\\ c=20$' },
      { tab: { h: ['', 'Competencia', 'Monopolio'], r: [['$Q$', '80', '40'], ['$P$', '20', '60'], ['$\\Pi$', '0', '1.600']] } }] },
    { sec: 'Regla de Lerner' },
    { t: 'Elasticidad y Lerner', b: [
      { p: 'Elasticidad precio de la demanda: cuánto cae $Q$ (en %) si $P$ sube 1 %.' },
      { eq: '\\varepsilon=-\\frac{dQ}{dP}\\,\\frac{P}{Q}\\ \\Rightarrow\\ P\'Q=-\\frac{P}{\\varepsilon}' },
      { eq: 'P+P\'Q=c\\ \\Rightarrow\\ P\\Big(1-\\frac1\\varepsilon\\Big)=c\\ \\Rightarrow\\ \\frac{P-c}{P}=\\frac1\\varepsilon' },
      { res: 'El margen del monopolista es <b>inverso a la elasticidad</b> (índice de Lerner $L=1/\\varepsilon$).' },
      { nota: 'Nunca opera donde $\\varepsilon\\le1$: el ingreso marginal sería $\\le0<c$.' }] },
    { sec: 'Costo social' },
    { t: 'Transferencia y peso muerto', b: [
      { ul: ['<b>Transferencia</b>: el consumidor paga más por lo que sigue comprando (va al productor).', '<b>Peso muerto</b>: unidades con valor mayor que el costo ($P>c$) que no se transan.'] },
      { eq: 'PM=\\tfrac12\\,(P^M-c)\\,(Q^C-Q^M)=\\tfrac12\\cdot\\frac{a-c}{2}\\cdot\\frac{a-c}{2b}\\cdot 2=\\frac{(a-c)^2}{8b}' },
      { ej: 'En el ejemplo: $\\tfrac12\\cdot40\\cdot40=800$, la mitad del beneficio del monopolista.' },
      { nota: 'Harberger (1954): pérdida pequeña como % del PIB. Posner (1975): el costo real incluye los recursos gastados en obtener y proteger la renta (<i>rent-seeking</i>).' }] },
    { sec: 'Costos, impuestos y traspaso' },
    { t: 'Traspaso de costos al precio', b: [
      { p: 'El <b>traspaso</b> $\\rho=dP/dc$ mide cuánto de un aumento de costo (o de un impuesto específico) llega al precio. Depende de la <b>curvatura</b> de la demanda.' },
      { tab: { h: ['Demanda', 'Precio del monopolista', 'Traspaso'], r: [['Lineal $P=a-bQ$', '$\\frac{a+c}{2}$', '$\\frac12$'], ['Elasticidad constante $\\varepsilon$', '$\\frac{\\varepsilon}{\\varepsilon-1}\\,c$', '$\\frac{\\varepsilon}{\\varepsilon-1}\\gt1$'], ['Competencia, costo constante', '$c$', '$1$']] } },
      { nota: 'Con elasticidad constante el consumidor paga <b>más</b> que el impuesto.' }] },
    { t: 'Impuesto a un monopolista: ejemplo', b: [
      { ej: '$a=100,\\ b=1,\\ c=20,\\ t=10$' },
      { tab: { h: ['', 'Sin impuesto', 'Con impuesto'], r: [['$P$', '60', '65'], ['$Q$', '40', '35'], ['Beneficio', '1.600', '1.225'], ['Recaudación', '0', '350'], ['Excedente total', '2.400', '2.187,5']] } },
      { res: 'Traspaso de 50 %. El impuesto <b>agrava</b> la distorsión de un monopolio que ya produce menos que lo eficiente.' }] },
    { t: 'Más allá del triángulo', b: [
      { eq: 'PM\\approx\\tfrac12\\,\\varepsilon\\,L^2\\,P\\,Q\\qquad(\\text{Harberger, 1954})' },
      { ul: ['<b>Rent-seeking</b> (Posner, 1975; Tullock): las rentas se gastan en obtener y proteger la posición monopólica; el costo social tiende al beneficio monopólico.', '<b>Ineficiencia X</b> (Leibenstein): sin presión competitiva, los costos son más altos de lo necesario.', '<b>Dinámica</b>: menos innovación o calidad; Arrow (efecto de reemplazo) frente a Schumpeter.'] }] },
    { sec: 'Varias plantas, entrada y casos' },
    { t: 'Monopolio multiplanta', b: [
      { eq: 'IMg(Q)=CMg_1(q_1)=CMg_2(q_2)' },
      { ej: '$P=100-Q$, $CMg_1=q_1$, $CMg_2=2q_2$' },
      { p: 'Resultado: $q_1=25$, $q_2=12{,}5$, $Q=37{,}5$, $P=62{,}5$.' },
      { nota: 'Se iguala el costo <b>marginal</b> entre plantas, no la cantidad producida.' }] },
    { t: 'Mercados contestables', b: [
      { ul: ['Sin costos hundidos, un entrante puede <i>entrar y salir</i> (hit-and-run): el monopolista debe fijar un precio que no deje espacio a la entrada (Baumol, Panzar y Willig, 1982).', 'Con costos hundidos, el incumbente puede usar precios límite o capacidad para disuadir.', 'Lo relevante no es cuántas firmas hay, sino <b>cuán contestable</b> es el mercado.'] }] },
    { t: 'Monopolio local y entrada que sube el precio', b: [
      { p: 'Hotelling con una firma: consumidor marginal $x=\\frac{v-p}{t}$, $p^M=\\frac{v+c}{2}$, cobertura parcial $x^*=\\frac{v-c}{2t}\\lt1$.' },
      { ej: '$v=10,\\ c=2,\\ t=5$: $p^M=6$ y $x^*=0{,}8$' },
      { res: 'Con duopolio y cobertura total, $p^D=c+t=7\\gt p^M=6$: la entrada <b>sube</b> el precio (si $v-c\\lt2t$).' }] },
    { t: 'Un monopolio legal: notarios', b: [
      { ul: ['Derechos exclusivos y número fijo de notarías; precios regulados por decreto.', 'Margen operacional de 39 % frente a 23 % de un benchmark (según tus apuntes de la FNE).', 'Recomendación: libre entrada, flexibilidad comercial y regulación de calidad, no de precios.'] },
      { nota: 'Un margen alto sobre un benchmark es una <b>señal</b>, no una prueba de poder de mercado.' }] },
    { sec: 'Regulación' },
    { t: 'Precio máximo y monopolio natural', b: [
      { ul: ['<b>Precio máximo</b> $\\bar p\\in[c,P^M)$: el monopolista ya no gana subiendo el precio y produce $Q=(a-\\bar p)/b$. Sube la cantidad y baja el peso muerto. Con $\\bar p=c$: óptimo, pero sin renta.',
        '<b>Monopolio natural</b> (costo medio decreciente): $P=CMg$ deja pérdidas $\\Rightarrow$ subsidios, tarifas en dos partes o precios de Ramsey:'] },
      { eq: '\\frac{p_i-c_i}{p_i}=\\frac{\\lambda}{\\varepsilon_i}' }] },
    { sec: 'Discriminación de precios' },
    { t: 'Qué es y cuándo es posible', b: [
      { p: 'Cobrar precios distintos por el mismo producto, no justificados por diferencias de costo. Requiere: (i) poder de mercado, (ii) poder distinguir clientes, (iii) evitar la reventa.' },
      { ul: ['<b>Primer grado</b> (perfecta): cada unidad a la máxima disposición a pagar. Sin peso muerto; todo el excedente es del productor.', '<b>Segundo grado</b>: menús por cantidad o calidad; cada tipo se autoselecciona (tramos, volumen, clases).', '<b>Tercer grado</b>: precios por grupo observable (edad, región).'] }] },
    { t: 'Tercer grado: derivación', b: [
      { p: 'Dos mercados $k=1,2$ con demandas $Q_k(p_k)$ y costo marginal común $c$:' },
      { eq: '\\max_{p_1,p_2}\\ \\sum_k(p_k-c)\\,Q_k(p_k)\\ \\Rightarrow\\ \\frac{p_k-c}{p_k}=\\frac{1}{\\varepsilon_k}\\quad(k=1,2)' },
      { res: 'En cada grupo se aplica la regla de Lerner: paga <b>más</b> el grupo <b>menos elástico</b>.' }] },
    { t: 'Bienestar de la discriminación', b: [
      { res: 'La discriminación de tercer grado solo puede aumentar el bienestar si aumenta el <b>producto total</b> (Robinson, 1933; Schmalensee, 1981).' },
      { ul: ['Con demandas lineales y ambos mercados atendidos, el producto total no cambia y el bienestar <a>cae</a>.', 'Si permite atender a un grupo que sin discriminar quedaría fuera, el producto sube y el bienestar puede aumentar.'] }] },
    { t: 'Ideas clave', b: [
      { ol: ['Monopolio: $IMg=CMg$, con $IMg<P$.', 'Lerner: $(P-c)/P=1/\\varepsilon$.', 'Peso muerto $=(a-c)^2/8b$ con demanda lineal.', 'Regulación: precio máximo; en monopolio natural, precios de Ramsey.', 'Discriminación: más bienestar solo si sube la cantidad total.'] }] }
  ]
};
