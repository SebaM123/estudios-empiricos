// Casos de discriminación de precios: aerolíneas (tercer grado), versiones (segundo grado) y membresía con cargo fijo (tarifa en dos partes).
(function () {
  const D = DASH, R = String.raw, L = (x, d = 2) => D.L(x, d);
  const eq = s => '<div class="eq">$$' + s + '$$</div>';
  const nota = '<p class="nota">Los números son <b>ilustrativos</b>. Los resultados cualitativos son los de la teoría estándar y los apuntes de Montero.</p>';

  D.addCasos('discgrados', [() => {
    const A1 = 10, A2 = 6, c = 2, p1 = (A1 + c) / 2, p2 = (A2 + c) / 2, pu = (A1 + A2 + 2 * c) / 4;
    const cs = (a, p) => (a - p) * (a - p) / 2;
    return {
      titulo: 'Pasajes de avión: por qué el mismo asiento cuesta distinto',
      etiqueta: 'Tercer grado · Borenstein y Rose (1994)',
      hechos: `<p>En aerolíneas, el precio de un pasaje en la misma ruta y el mismo vuelo varía mucho. Se vende más caro a quien viaja por trabajo (compra tarde, necesita flexibilidad, paga la empresa) y más barato a quien viaja por turismo (compra con anticipación, tiene alternativas). Borenstein y Rose (JPE, 1994) documentan que la dispersión de tarifas <b>aumenta</b> con la competencia en la ruta.</p>`,
      pregunta: '¿Qué grado de discriminación es, cuánto sube el precio al grupo menos elástico y cuándo es una práctica dañina?',
      pasos: [
        { t: 'Los dos grupos.', h: `<p>Negocios: demanda $q_1=${A1}-p_1$ (poco elástica: necesita viajar). Turismo: $q_2=${A2}-p_2$ (más elástica: puede no viajar o cambiar de fecha). Costo marginal de un asiento, $c=${c}$. La aerolínea puede distinguirlos por la <b>anticipación</b> de la compra y las <b>condiciones</b> del pasaje (no reembolsable, mínimo de estadía), que no se pueden revender fácilmente: pasajes nominativos.</p>` },
        { t: 'Regla de Lerner por grupo.', h: `<p>Con $q_k=A_k-p_k$, $p_k=\\dfrac{A_k+c}2$: $p_1=${L(p1, 1)}$ y $p_2=${L(p2, 1)}$. Los negocios pagan el ${L((p1 / p2 - 1) * 100, 0)} % más. Los márgenes de Lerner son $\\dfrac{p-c}{p}$: ${L((p1 - c) / p1 * 100, 0)} % y ${L((p2 - c) / p2 * 100, 0)} %: mayor donde la demanda es menos elástica.</p>` },
        { t: 'Contra el precio único.', h: `<p>El precio único óptimo sería $p=${L(pu, 1)}$ (ambos viajan). Con discriminación sube el precio de negocios (${L(pu, 1)}→${L(p1, 1)}) y baja el de turismo (${L(pu, 1)}→${L(p2, 1)}). El excedente de los consumidores pasa de $${L(cs(A1, pu) + cs(A2, pu), 1)}$ a $${L(cs(A1, p1) + cs(A2, p2), 1)}$ y el del grupo de turismo sube de ${L(cs(A2, pu), 1)} a ${L(cs(A2, p2), 1)}. Pero la cantidad total no cambia (6 asientos en ambos casos) y el bienestar baja levemente: el cambio de precio asigna mal los asientos entre grupos.</p>` },
        { t: 'El efecto de la competencia.', h: `<p>Si la discriminación fuera solo extracción de rentas, debería desaparecer cuando hay más competencia. Borenstein y Rose encuentran lo contrario: la dispersión sube. Es coherente con que, en competencia, la discriminación es una forma de <b>competir por los clientes del rival</b> (cada firma tiene clientes leales de negocios y clientes disputados de turismo). Ese es el motivo competitivo de la discriminación (capítulo DP.8).</p>` },
        { t: 'Cuándo importa para la autoridad.', h: `<ul><li>Si la diferencia es <b>discriminación arbitraria</b> entre clientes en igual situación y la firma es dominante.</li><li>Si el grupo inelástico es <b>cautivo</b> (sin alternativa) y paga más por falta de competencia.</li><li>Rara vez se persigue por sí misma; importa cuando se combina con exclusión de rivales.</li></ul>` }
      ],
      leccion: `<ul><li>Tercer grado: un precio por grupo observable; paga más el menos elástico.</li><li>Con demandas lineales, el producto total no cambia y el bienestar baja; en la práctica puede subir si abre mercados.</li><li>En competencia, la discriminación puede ser <b>procompetitiva</b>.</li></ul>${nota}`,
      prueba: 'te dan dos demandas lineales y piden precios y márgenes por grupo, compararlos con precio único y comentar el bienestar.'
    };
  }, () => {
    const tl = 1, th = 2, lam = 0.6, qL = tl - (1 - lam) / lam * (th - tl), pL = tl * qL, pH = th * th - (th - tl) * qL;
    const prof = lam * (pL - qL * qL / 2) + (1 - lam) * (pH - th * th / 2);
    const uni = (1 - lam) * (th * th - th * th / 2);
    return {
      titulo: 'Planes básico y premium: por qué se "daña" la versión barata',
      etiqueta: 'Segundo grado · Mussa y Rosen (1978)',
      hechos: `<p>Muchas empresas venden varias versiones del mismo producto: software personal y profesional, planes de datos con velocidad limitada, pasajes con y sin cambios, productos con "modo económico". La versión barata suele ser la versión cara <b>con funciones limitadas a propósito</b>, a veces sin ahorro de costo. Son ejemplos de manual; las firmas reales difieren en detalles.</p>`,
      pregunta: '¿Por qué le conviene a la empresa empeorar la versión barata, y cuánto gana el cliente de alta valoración?',
      pasos: [
        { t: 'Los clientes y la tecnología.', h: `<p>Dos tipos que valoran la calidad en $\\theta_L=${tl}$ y $\\theta_H=${th}$, con proporciones ${L(lam * 100, 0)} % y ${L((1 - lam) * 100, 0)} %. Costo $\\tfrac12q^2$. La empresa no ve el tipo. Con información perfecta ofrecería $q_L=1$ y $q_H=2$ y ganaría $1{,}1$.</p>` },
        { t: 'El problema: el tipo alto se disfraza.', h: `<p>Si ofreciera la calidad eficiente a cada uno, el tipo alto compraría la versión barata: valora la calidad, pero paga menos. Hay que <b>darle una razón para comprar la versión cara</b>: dejarle una renta o empeorar la barata.</p>` },
        { t: 'Cuánto se empeora.', h: `<p>La calidad baja óptima es $q_L=\\theta_L-\\dfrac{1-\\lambda}{\\lambda}(\\theta_H-\\theta_L)=${tl}-\\dfrac{${L(1 - lam, 1)}}{${L(lam, 1)}}\\cdot${th - tl}=${L(qL, 3)}$: cerca de un tercio de la eficiente. La calidad alta queda en $q_H=2$ (sin distorsión).</p>${eq(R`p_L=\theta_Lq_L=${L(pL, 3)},\qquad p_H=\theta_Hq_H-(\theta_H-\theta_L)q_L=${L(pH, 3)}`)}` },
        { t: 'Quién gana.', h: `<p>La empresa gana $${L(prof, 3)}$ (en lugar de $1{,}1$ con información perfecta): el desconocimiento le cuesta $${L(1.1 - prof, 3)}$. El tipo alto recibe una renta de $(\\theta_H-\\theta_L)q_L=${L((th - tl) * qL, 3)}$. El tipo bajo no gana nada. Sin la versión barata (un solo producto de calidad 2 a precio 4) la empresa solo vendería al tipo alto y ganaría $${L(uni, 2)}$: <b>la versión dañada aumenta el beneficio</b> porque atrae al tipo bajo sin canibalizar al alto.</p>` },
        { t: 'Para una autoridad.', h: `<ul><li>No es ilegal ofrecer versiones; si la barata no es dañada a propósito, además aumenta el acceso.</li><li>Preocupa si la versión barata se degrada para <b>excluir a competidores</b> o si la versión premium se vuelve necesaria para poder usar productos complementarios.</li><li>El acceso de los clientes de bajo valor es el beneficio social: sin versión barata, no comprarían.</li></ul>` }
      ],
      leccion: `<ul><li>No se distorsiona al tipo más alto; se distorsiona hacia abajo la calidad de los demás para poder cobrar más al de arriba.</li><li>La información privada deja una <b>renta</b> al tipo alto.</li><li>Servir a más tipos con versiones distintas puede aumentar la cobertura.</li></ul>${nota}`,
      prueba: 'te dan dos tipos y proporciones y piden las calidades y precios de cada versión, la renta del tipo alto y qué pasa si la proporción de tipo bajo es muy pequeña (se excluye).'
    };
  }, () => {
    const aL = 8, aH = 10, c = 2, pS = c + (aH - aL) / 2, F = (aL - pS) * (aL - pS) / 2;
    const prof = pp => (aL - pp) * (aL - pp) + (pp - c) * (aL + aH - 2 * pp);
    return {
      titulo: 'Membresía con cargo fijo: por qué el precio por unidad queda sobre el costo',
      etiqueta: 'Tarifa en dos partes · Oi (1971)',
      hechos: `<p>Gimnasios, clubes de compra, planes de telefonía y parques de entretención cobran un <b>cargo fijo</b> por acceder más un <b>precio por uso</b>. Oi (1971) lo analizó con el ejemplo de un parque de entretención: ¿conviene cobrar solo entrada, solo por brinquito, o ambos?</p>`,
      pregunta: '¿Cómo se fija la tarifa cuando hay clientes que usan mucho y otros que usan poco?',
      pasos: [
        { t: 'Si todos fueran iguales.', h: `<p>Con demanda $q=a-p$ para todos, el vendedor fija $p=c$ (eficiente) y $F=\\frac12(a-c)^2$ (el excedente del cliente): replica la discriminación perfecta.</p>` },
        { t: 'Cuando difieren.', h: `<p>Dos grupos con $a_L=${aL}$ y $a_H=${aH}$, $c=${c}$. Un único contrato: el cargo fijo no puede superar el excedente del grupo bajo, $F=\\frac12(a_L-p)^2$, o éste no compra. Con $p=c$, $F=${L((aL - c) * (aL - c) / 2, 0)}$ y el beneficio es $2F=${L(prof(c), 0)}$; el grupo alto se queda con renta (compra más unidades a $p=c$).</p>` },
        { t: 'Subir el precio por unidad.', h: `<p>Un pequeño $p\\gt c$ cobra un margen sobre cada unidad que compra el grupo alto (consume más) y sacrifica un poco de cargo fijo (el excedente del grupo bajo cae). Cerca de $p=c$ el primer efecto es de primer orden y el segundo de segundo orden. Con $\\Pi(p)=(a_L-p)^2+(p-c)(a_L+a_H-2p)$: $p^*=c+\\dfrac{a_H-a_L}2=${L(pS, 1)}$, $F^*=${L(F, 2)}$ y $\\Pi^*=${L(prof(pS), 1)}$ (frente a $${L(prof(c), 0)}$ con $p=c$).</p>` },
        { t: 'Otras opciones.', h: `<p>Servir solo al grupo alto con $p=c$ y $F=\\frac12(a_H-c)^2$ da $${L((aH - c) * (aH - c) / 2, 0)}$, menos que servir a ambos con la tarifa óptima. Si la diferencia entre grupos fuera mayor, convendría excluir al grupo bajo.</p>` },
        { t: 'Para una autoridad.', h: `<ul><li>La tarifa en dos partes puede ser <b>eficiente</b> (cercana al costo marginal por uso) y recuperar costos fijos.</li><li>Un cargo fijo alto con precio por uso bajo puede <b>encerrar</b> al cliente: ya pagó el acceso y le cuesta cambiarse.</li><li>En monopolios naturales, las tarifas en dos partes y los precios de Ramsey permiten recuperar costos fijos con poca ineficiencia.</li></ul>` }
      ],
      leccion: `<ul><li>Con clientes distintos, el precio por unidad óptimo queda <b>sobre</b> el costo marginal: $p^*=c+(a_H-a_L)/2$.</li><li>La tarifa en dos partes es un caso de discriminación de segundo grado: quien consume más paga más en total y menos por unidad.</li></ul>${nota}`,
      prueba: 'resolver $p^*$ y $F^*$ con dos tipos, comparar con $p=c$ y con servir solo al tipo alto.'
    };
  }]);
})();
