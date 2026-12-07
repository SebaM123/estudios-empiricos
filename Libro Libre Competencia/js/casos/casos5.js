// Casos de fusiones: cereales (Nevo), 3→2 en Cournot, central de compras frente a fusión de distribuidores, y conglomerado de paquetes.
(function () {
  const D = DASH, R = String.raw, L = (x, d = 2) => D.L(x, d);
  const eq = s => '<div class="eq">$$' + s + '$$</div>';
  const nota = '<p class="nota">Los hechos y la estructura vienen de tus apuntes (ApunteOrg y la guía final de Montero); los números marcados como ilustrativos son míos.</p>';

  D.addCasos('fusiones', [() => ({
    titulo: 'Cereales listos para comer: simular fusiones con demanda estimada',
    etiqueta: 'Nevo (2001)',
    hechos: `<p>Mercado de cereales en EE.UU.: alta concentración ($C3=75\\,\\%$, $C6=90\\,\\%$), márgenes de 45 %, razón publicidad/ventas de 13 % y 67 marcas nuevas en los años 80. Preguntas de Nevo: ¿hay colusión? ¿qué parte de los márgenes se debe a (1) la diferenciación, (2) que las empresas son multiproducto y (3) la colusión? Estimó demanda con coeficientes aleatorios (efectos fijos de producto y período, interacciones con demografía) usando como instrumentos los precios del mismo producto en otros mercados (Hausman), porque los instrumentos de BLP no eran viables en su muestra.</p>`,
    pregunta: '¿Cómo se predice el efecto de una fusión entre marcas y por qué el efecto cambia tanto según quiénes se fusionen?',
    pasos: [
      { t: 'Estimar demanda y recuperar costos.', h: `<p>Con la demanda estimada y la hipótesis de conducta (Bertrand multiproducto), la condición de primer orden $p-mc=-(\\Omega\\circ O)^{-1}s$ permite recuperar el costo marginal de cada producto. Nevo compara los márgenes implícitos bajo competencia, colusión parcial y colusión completa, y concluye que los altos márgenes se explican sobre todo por la <b>diferenciación</b> y por el hecho de que las firmas son <b>multiproducto</b>, no por colusión.</p>` },
      { t: 'Simular la fusión.', h: `<p>Se cambia la matriz de propiedad $\\Omega$ (la nueva firma internaliza los productos de ambas) y se resuelve el nuevo equilibrio de precios con los mismos costos. Es un contrafactual: no se observa, se calcula.</p>` },
      { t: 'Resultados (según tus apuntes).', h: `<table class="cmp"><thead><tr><th>Fusión</th><th>Alza de precios</th><th>Comentario</th></tr></thead><tbody><tr><td>Post–Nabisco</td><td>1,5 % a 3,1 %</td><td>Una baja de costos de 5 % elimina el efecto</td></tr><tr><td>GM–Nabisco</td><td>7,5 %</td><td>Necesita una baja de costos mayor que 10 %</td></tr><tr><td>GM–Chex (Ralston)</td><td>12,2 % (precio de Chex)</td><td></td></tr><tr><td>Con Quaker Oats</td><td>40 % a 70 %</td><td>Productos muy cercanos con márgenes altos</td></tr></tbody></table>` },
      { t: 'Por qué difieren.', h: `<p>El efecto depende de la <b>razón de desvío</b>: si al subir el precio de un producto sus clientes van sobre todo al producto del socio, la fusión "recupera" esas ventas y el incentivo a subir el precio es grande. Eso es lo que mide el GUPPI. La participación de mercado sola no basta: dos marcas pequeñas pero muy parecidas pueden tener un efecto grande.</p>` },
      { t: 'Eficiencias como contraparte.', h: `<p>El resultado se contrasta con los ahorros de costo necesarios para neutralizar el alza: 5 % en el primer caso, más de 10 % en el segundo. La autoridad evalúa si es creíble lograrlos <i>por la fusión</i> y que se traspasen a precios.</p>` },
      { t: 'Limitaciones.', h: `<ul><li>Los resultados dependen de la forma de la demanda (el logit impone sustitución proporcional; BLP la relaja).</li><li>No hay reposicionamiento de productos ni entrada: el equilibrio es estático.</li><li>Si los costos recuperados salen negativos o absurdos, la demanda está mal estimada.</li></ul>` }
    ],
    leccion: `<ul><li>Con productos diferenciados, la fusión se evalúa por la <b>cercanía</b> de las partes, no solo por la cuota.</li><li>La simulación pone números a la presión alcista y a las eficiencias necesarias.</li></ul>${nota}`,
    prueba: 'te dan las razones de desvío y los márgenes y piden el GUPPI y la comparación con una eficiencia dada; o te piden criticar una simulación.'
  }), () => {
    const a = 100, c = 40, A = a - c, n = 3;
    const P0 = c + A / (n + 1), P1 = c + A / n;
    return {
      titulo: 'Fusión 3 a 2 en un mercado Cournot: ¿por qué las empresas la proponen?',
      etiqueta: 'Salant, Switzer y Reynolds (1983)',
      hechos: `<p>En un mercado de bienes homogéneos con competencia en cantidades y demanda lineal $P=${a}-Q$, tres empresas idénticas con costo marginal $c=${c}$ ofrecen ${L(A / (n + 1) * n / n, 0)} unidades cada una. Dos de ellas notifican una fusión. No alegan sinergias.</p>`,
      pregunta: '¿Sube el precio? ¿Es rentable para las partes? ¿Qué debería pensar la autoridad?',
      pasos: [
        { t: 'Antes.', h: `<p>Con $n=3$: $q=\\dfrac{A}{n+1}=${L(A / 4, 0)}$ por firma, $Q=${L(3 * A / 4, 0)}$, $P=${L(P0, 0)}$ y beneficio $\\pi=\\dfrac{A^2}{16}=${L(A * A / 16, 0)}$ por firma.</p>` },
        { t: 'Después.', h: `<p>Quedan 2 firmas: $q=\\dfrac A3=${L(A / 3, 0)}$ cada una, $Q=${L(2 * A / 3, 0)}$, $P=${L(P1, 0)}$ (+${L((P1 / P0 - 1) * 100, 1)} %). La firma fusionada gana $\\dfrac{A^2}9=${L(A * A / 9, 0)}$.</p>` },
        { t: 'Rentabilidad para las partes.', h: `<p>Antes ganaban juntas $2\\cdot${L(A * A / 16, 0)}=${L(2 * A * A / 16, 0)}$ y después ganan ${L(A * A / 9, 0)}: la fusión <b>reduce</b> su beneficio. La razón: al restringir su producción sube el precio, pero la firma rival aumenta la suya y capta parte del alza.</p>` },
        { t: '¿Por qué la proponen entonces?', h: `<p>Si una fusión no rentable igual se propone, hay que preguntarse por qué. Posibilidades: (i) <b>sinergias</b> que no declaran o que declaran después; (ii) <b>efectos coordinados</b> (con 2 firmas, $\\delta^*$ baja de 0,67 a 0,5); (iii) <b>poder de compra</b>; (iv) un modelo mal especificado (Cournot con firmas idénticas es un supuesto fuerte); (v) una estrategia para eliminar a un rival o a un <i>maverick</i>.</p>` },
        { t: 'Qué pediría la autoridad.', h: `<ul><li>Documentos internos que muestren cómo evalúan la operación.</li><li>Evidencia de la conducta histórica de las partes y de los rivales (precios, cuotas).</li><li>Verificación de las eficiencias: ¿bastarían ${L(A / 4, 0)} de ahorro (37,5 % del costo) para neutralizar el alza?</li></ul>` }
      ],
      leccion: `<ul><li>En Cournot, una fusión pequeña sin sinergias <b>no es rentable</b>: la rentabilidad exige o una parte muy grande de la industria o eficiencias.</li><li>Una fusión "irracional" bajo el modelo simple es una <b>señal</b> para buscar otras razones.</li></ul>${nota}`,
      prueba: 'te piden el beneficio antes y después de una fusión Cournot, el ahorro necesario para neutralizar el alza y qué concluyes si las partes igual la proponen.'
    };
  }, () => ({
    titulo: 'Central de compras de farmacias frente a fusión de cadenas',
    etiqueta: 'Guía final de Montero · alianzas de compra',
    hechos: `<p>Un proveedor $M$ (un laboratorio) vende a dos distribuidores (farmacias) que compiten en precios finales (modelo tipo Hotelling), y negocian el precio mayorista $w$. Se comparan tres estructuras: (c) negociaciones separadas, (d) una <b>alianza de compra</b> (los dos distribuidores negocian juntos con $M$ pero siguen compitiendo en ventas) y (e) una <b>fusión</b> completa de los distribuidores. Una asociación de consumidores (Conadecus en el ejemplo) debe opinar. El ejemplo del apunte: una central de compras de varias cadenas de farmacias frente a los laboratorios.</p>`,
    pregunta: '¿En qué se diferencian una alianza de compra y una fusión, y por qué la primera puede beneficiar a los consumidores y la segunda no?',
    pasos: [
      { t: 'Alianza de compra: qué cambia.', h: `<p>Solo cambia la <b>negociación aguas arriba</b>: $\\max_w[\\Pi^M(w)]^\\beta[\\Pi^R(w)]^{1-\\beta}$ con $R$ la alianza. Internaliza el efecto de un $w$ alto sobre <b>ambos</b> distribuidores, así que el mayorista de equilibrio $w$ <b>baja</b> frente al caso de negociaciones separadas. Si el peso de la alianza en la negociación es alto, $w$ se acerca al costo de $M$.</p>` },
      { t: 'La competencia minorista sigue.', h: `<p>Como los distribuidores siguen compitiendo en precios finales, el menor costo $w$ tiende a trasladarse a menores precios o mayores servicios (aunque en un Hotelling con cobertura total el efecto cuantitativo puede ser pequeño). La alianza suele ser <b>pro-consumidor</b>.</p>` },
      { t: 'Fusión: qué cambia.', h: `<p>El distribuidor fusionado fija $(p_1,p_2)$ juntos: bajar $p_1$ le quita demanda a la tienda 2, pero solo la traslada dentro de la misma empresa. Pierde el incentivo a competir y tiende a <b>subir ambos precios</b>. Además, ahora no teme perder clientes frente a un rival si $M$ sube $w$.</p>` },
      { t: 'El resultado.', h: `<p>Con la fusión, $w$ puede bajar (más poder de negociación) pero el precio final <b>no cae necesariamente</b> y en muchos modelos sube: $p^{fus}\\gt p^{alianza}$ y $p^{fus}\\gt p^{\\text{dos rivales}}$. Un menor $w$ no se traspasa si ya no hay competencia que lo obligue.</p>` },
      { t: 'Matiz.', h: `<p>Si la alianza de compra se usa como plataforma para <b>coludir aguas abajo</b> (intercambio de información de precios), el efecto puede ser negativo. Es una zona de riesgo que la autoridad vigila.</p>` },
      { t: 'Para el caso de medicamentos.', h: `<p>En el mercado de remedios, las cadenas tienen poder de negociación frente a los laboratorios limitado porque deben tener lo que el médico recetó (según el estudio de la FNE). Una central de compras puede mejorar su posición negociadora; lo relevante para la competencia es <b>si las farmacias siguen compitiendo entre sí</b> y si el ahorro llega al paciente.</p>` }
    ],
    leccion: `<ul><li>Alianza de compra: competencia minorista intacta, menor mayorista, tiende a beneficiar al consumidor.</li><li>Fusión: elimina la competencia minorista; aun con menor mayorista, el precio final suele subir.</li><li>Error común: confundir ambas, o asumir que más poder de compra es siempre malo.</li></ul>${nota}`,
    prueba: 'comparar $w$ y $p$ en los tres escenarios y decidir qué opinaría una asociación de consumidores de cada uno.'
  }), () => {
    const sb = 3, ss = sb / 3, pB = sb / 6, PA = 2 * sb / 3;
    return {
      titulo: 'Conglomerado que vende solo paquetes: ¿aprobar la fusión?',
      etiqueta: 'Chen y Rey · Ide y Montero · guía final',
      hechos: `<p>Dos mercados independientes (ropa y alimentos), con dos firmas por mercado ($A_1$, $B_1$; $A_2$, $B_2$) que compiten a la Bertrand con costo $c$. Los consumidores quieren una unidad de cada producto. Cada visita a una tienda cuesta un <i>shopping cost</i> $s\\in[0,\\bar s]$ distribuido en forma uniforme. $A_1$ y $A_2$ se fusionan en un conglomerado que vende <b>solo paquetes</b> (producto 1 más producto 2).</p>`,
      pregunta: '¿Es rentable la fusión para las partes? ¿Sube el precio? ¿Debe la autoridad aprobarla si solo le importa el excedente de los consumidores?',
      pasos: [
        { t: 'Antes de la fusión.', h: `<p>Con cuatro firmas independientes y Bertrand, todas fijan $p=c$ y las utilidades de $A_1$ y $A_2$ son esencialmente <b>cero</b>.</p>` },
        { t: 'El conglomerado y el one-stop shopping.', h: `<p>Quienes eligen el paquete ahorran una visita (un $s$). El conglomerado puede cobrar un precio de paquete $P_A$ mayor que la suma de precios individuales de los rivales: parte de la prima es el pago por la <b>conveniencia</b>. Con $s$ uniforme en $[0,\\bar s]$ y $c=0$: el consumidor indiferente es $s^*=\\dfrac{\\bar s}3$, $p_B=\\dfrac{\\bar s}6$ y $P_A=\\dfrac{2\\bar s}3$. Con $\\bar s=${sb}$: $s^*=${L(ss, 1)}$, $p_B=${L(pB, 2)}$ y $P_A=${L(PA, 2)}$, mayor que $2p_B=${L(2 * pB, 2)}$ (prima de ${L(PA - 2 * pB, 2)}).</p>` },
        { t: '¿Es la fusión rentable?', h: `<p>Sí: pasa de ganancias cercanas a cero a una renta positiva. No hace falta "forzarla": es <b>endógenamente rentable</b>.</p>` },
        { t: 'Efecto en los rivales.', h: `<p>Después, $B_1$ y $B_2$ quedan en desventaja: no ofrecen la conveniencia del paquete. Tienen incentivo a fusionarse también (conglomerado $B$), y la lógica es simétrica. El resultado puede ser un mercado con dos conglomerados.</p>` },
        { t: '¿Aprobar?', h: `<p>Para el consumidor hay dos fuerzas: <b>sube el precio</b> para quienes no valoran la conveniencia (tienen $s$ bajo y pagan más por el paquete o van a los rivales) y <b>baja el costo de visitas</b> para quienes sí la valoran ($s$ alto). Si la mayoría tiene $s$ pequeño, pesa la subida de precio; si la mayoría tiene $s$ grande, hay muchos que se benefician de ahorrarse una visita y pagan encantados la prima. La autoridad no puede concluir "sube precios, entonces es mala": debe mirar la distribución de $s$.</p>` }
      ],
      leccion: `<ul><li>Una fusión conglomerada puede ser rentable por la <b>conveniencia</b> (one-stop shopping) aunque no haya poder en cada mercado por separado.</li><li>El efecto en el consumidor depende de cuánto valora la conveniencia: no es automático.</li><li>Error común: comparar solo precios, sin mirar beneficios pre y post fusión ni la valoración del ahorro de visitas.</li></ul>${nota}`,
      prueba: 'te piden $s^*$, $p_B$ y $P_A$ con $s$ uniforme, la rentabilidad de la fusión y una recomendación de aprobar o rechazar con argumentos.'
    };
  }]);
})();
