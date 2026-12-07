// Casos de colusión avanzada: cartel ferroviario (demanda y guerras de precios), cartel de lisina (transferencias por unidad) y la carrera por delatar.
(function () {
  const D = DASH, R = String.raw, L = (x, d = 2) => D.L(x, d);
  const eq = s => '<div class="eq">$$' + s + '$$</div>';
  const nota = '<p class="nota">Los hechos vienen de tus apuntes de Montero (ApunteFalla); los números marcados como ilustrativos son míos.</p>';

  D.addCasos('colusion2', [() => {
    const P1 = 40, P2 = 100, d = 0.5, ds = 2 * P2 / (3 * P2 + P1), x = d * P1 / (2 - 3 * d);
    return {
      titulo: 'Cartel ferroviario: ¿las guerras de precios prueban que no hay cartel?',
      etiqueta: 'Porter (1983) · Ellison (1994) · Green y Porter (1984)',
      hechos: `<p>Según tus apuntes, el cartel de trenes de Estados Unidos sirvió de laboratorio para contrastar dos teorías sobre cómo la demanda afecta la colusión: <b>Rotemberg y Saloner (1986)</b> dice que la colusión es más difícil en <b>booms</b> (mayor tentación de desviarse) y <b>Green y Porter (1984)</b> que es más difícil en <b>recesiones</b> (una caída de ventas se confunde con una desviación y gatilla castigos injustificados). Porter (1983) y Ellison (1994) ponen a prueba ambas y encuentran evidencia de que la inestabilidad de la demanda puede romper la colusión <b>aun sin desviaciones deliberadas</b>.</p>`,
      pregunta: '¿Qué patrón de precios se esperaría en cada teoría y qué concluye una autoridad si ve una guerra de precios?',
      pasos: [
        { t: 'Lo que dice Rotemberg y Saloner.', h: `<p>Información completa: la demanda es baja (beneficio de monopolio $\\Pi_1=${P1}$) o alta ($\\Pi_2=${P2}$) y se observa. El umbral es $\\delta^*=\\dfrac{2\\Pi_2}{3\\Pi_2+\\Pi_1}=${L(ds, 2)}$. Si $\\delta=${L(d, 1)}$, el cartel no puede cobrar el precio de monopolio en el estado alto: limita el beneficio conjunto a $x\\le\\dfrac{\\delta\\Pi_1}{2-3\\delta}=${L(x, 0)}$. <b>Los precios (márgenes) son más bajos en el boom</b>. No hay guerras de precios: es un ajuste anticipado.</p>` },
        { t: 'Lo que dice Green y Porter.', h: `<p>Los precios del rival no se observan. Un cartel con $\\alpha=0{,}2$ de probabilidad de demanda baja y $\\delta=0{,}9$ necesita un castigo mínimo de $T=2$ períodos: <b>hay guerras de precios en equilibrio</b>, con períodos de precios bajos activados por ventas bajas, aun si todos cumplen. Son más probables en <b>recesiones</b>.</p>` },
        { t: 'Cómo se contrastan.', h: `<ul><li>Se modela la demanda y la oferta con un <b>parámetro de conducta</b> que cambia entre régimen cooperativo y de castigo (Porter, 1983).</li><li>Se estima la probabilidad de estar en cada fase y se pregunta si las fases de bajos precios siguen a shocks de demanda negativos o a ofertas más agresivas.</li><li>Ellison (1994) agrega que los quiebres pueden ocurrir por estabilidad de demanda aun sin desviación.</li></ul>` },
        { t: 'Lo que se concluye.', h: `<p>La demanda inestable <b>rompe</b> la colusión sin que haya traición. Por eso <b>una guerra de precios no prueba la ausencia de cartel</b>: puede ser parte de cómo el cartel se sostiene, como predice Green–Porter.</p>` },
        { t: 'Implicancias para una investigación.', h: `<ul><li>No descartar un cartel porque haya períodos de precios bajos: mirar su relación con la demanda.</li><li>Buscar <b>patrones de reversión</b>: precios que vuelven a subir tras $T$ períodos.</li><li>Distinguir de una guerra de precios por entrada o de ciclos de Edgeworth (que también alternan alzas y bajas).</li></ul>` }
      ],
      leccion: `<ul><li>Cada teoría predice un ciclo distinto: márgenes contracíclicos (R–S) o guerras de precios en recesión (G–P).</li><li>La demanda inestable puede romper la colusión sin traición.</li><li>La ausencia de precios estables no excluye un cartel.</li></ul>${nota}`,
      prueba: 'te piden comparar las predicciones de ambas teorías y calcular $\\delta^*$ o el $T$ mínimo con números.'
    };
  }, () => {
    const c = 10, z = 3;
    return {
      titulo: 'Cartel de lisina y aminoácidos: transferencias por unidad y scorecards',
      etiqueta: 'Harrington y Skrzypacz (2007, 2011)',
      hechos: `<p>En el cartel de <b>aminoácidos</b> (Ajinomoto, Sewon, ADM) se intentó dividir mercados geográficamente, pero se optó por acuerdos de <b>cuota y volumen</b>. Un ejecutivo de Ajinomoto elaboraba mensualmente <i>scorecards</i> con las ventas de cada firma, recibidas por teléfono o correo, consolidadas en planillas que se repartían en las reuniones trimestrales. Un directivo de ADM advertía que una política de "no tocar clientes ajenos" podía generar sospechas si los volúmenes no coincidían con las cuotas pactadas. En el cartel de <b>lisina</b>, por cada unidad vendida cada firma pagaba una transferencia $z$ que se repartía entre las demás.</p>`,
      pregunta: '¿Cómo ayudan los reportes y la transferencia por unidad a sostener un cartel cuando no se observan los precios?',
      pasos: [
        { t: 'El problema.', h: `<p>Con precios negociados bilateralmente y secretos, un rival no sabe si otro recorta precios. Un castigo simétrico (volver a competir) es costoso y se activa sin saber <b>quién</b> se desvió. Hace falta información interna sobre quién vende cuánto.</p>` },
        { t: 'Los scorecards.', h: `<p>Reportar y consolidar ventas por firma permite detectar quién excede su cuota (<b>lo observable es la cantidad</b>). Es la forma de convertir una desviación en precios en una desviación en volumen, que sí se ve. Las reuniones trimestrales cierran el ciclo: se discuten las cifras y se corrigen cuotas.</p>` },
        { t: 'La transferencia por unidad.', h: `<p>Con dos firmas: cada una paga $z$ por cada unidad que vende y recibe $z$ por cada unidad que vende la otra. Si una firma le quita una unidad a la rival, <b>paga $z$ de más y deja de recibir $z$</b>: el costo marginal efectivo sube en $2z$. Con $c=${c}$ y $z=${z}$, vender una unidad extra cuesta $c+2z=${c + 2 * z}$ en vez de ${c}. Eso elimina el incentivo a recortar precios por debajo de $c+2z$ aunque no se observe el precio.</p>` },
        { t: 'Sostener un precio colusivo.', h: `<p>Para que el precio de equilibrio sea un nivel $r$ superior al competitivo, se fija $z$ tal que $p^N(c,z)=c+2z+(\\text{markup por diferenciación})=r$. Ilustrativo: si no hay markup y el objetivo es $r=22$, $z=\\dfrac{22-10}2=6$. El cartel además exige que a cada firma le convenga <b>pagar</b> $z$ y no salirse: $-mz+\\delta V^C\\ge\\delta V^N$.</p>` },
        { t: 'Castigos asimétricos y rotativos.', h: `<p>Con monitoreo imperfecto, los castigos simétricos dejan de funcionar. Los acuerdos exitosos recurren a castigos <b>asimétricos</b> (quien se excede paga) y a <b>estructuras de reporte y auditoría</b>. La comunicación y los registros contables importan más que el mero temor al castigo.</p>` },
        { t: 'Qué mira la autoridad.', h: `<ul><li>Planillas, reportes de ventas por empresa, cuotas y actas de reuniones: son la evidencia directa.</li><li>Transferencias entre empresas sin justificación comercial.</li><li>Ventas que coinciden de forma inusual con cuotas pactadas.</li></ul>` }
      ],
      leccion: `<ul><li>Los carteles <b>institucionalizan</b> el monitoreo: reportes, auditoría, reuniones.</li><li>Un cargo por unidad vendida, repartido entre los demás, encarece quitarle clientes al socio.</li><li>Con monitoreo imperfecto, hay castigos asimétricos y rotativos.</li></ul>${nota}`,
      prueba: 'te piden explicar por qué un cartel monitorea cantidades y no precios y cómo una transferencia por unidad sube el costo efectivo de competir.'
    };
  }, () => {
    const rho = 0.2, F = 100, s = -rho * F, half = -F / 2;
    return {
      titulo: 'La carrera por delatar: cómo la delación compensada rompe un cartel',
      etiqueta: 'Delación compensada · teoría de juegos',
      hechos: `<p>Dos firmas integran un cartel. Si ninguna confiesa, la autoridad lo detecta con probabilidad $\\rho=${L(rho, 1)}$ y cada una paga la multa $F=${F}$: valor esperado $\\rho F=${F * rho}$. La política de delación exime de multa a la primera firma que confiese y entregue pruebas. Si ambas confiesan a la vez, se reparten la reducción.</p>`,
      pregunta: '¿Por qué la sola existencia de una política de delación puede desarmar un cartel?',
      pasos: [
        { t: 'La matriz.', h: `<table class="cmp"><thead><tr><th>Firma 1 \\ Firma 2</th><th>Callar</th><th>Confesar</th></tr></thead><tbody><tr><td><b>Callar</b></td><td>${D.fmt(s, 0)} ; ${D.fmt(s, 0)}</td><td>${D.fmt(-F, 0)} ; 0</td></tr><tr><td><b>Confesar</b></td><td>0 ; ${D.fmt(-F, 0)}</td><td>${D.fmt(half, 0)} ; ${D.fmt(half, 0)}</td></tr></tbody></table>` },
        { t: 'Estrategia dominante.', h: `<p>Si el otro calla, confesar da $0$ frente a $${D.fmt(s, 0)}$. Si el otro confiesa, confesar da $${D.fmt(half, 0)}$ frente a $${D.fmt(-F, 0)}$. <b>Confesar domina</b>. El equilibrio (confesar, confesar) es peor que (callar, callar), pero cada firma teme que la otra delate primero: un <b>dilema del prisionero dentro del cartel</b>.</p>` },
        { t: 'Por qué importa el "primero".', h: `<p>Si todos los confesores recibieran la misma reducción, la carrera se debilitaría. La exención <b>solo para el primero</b> (o un beneficio mayor para el primero) convierte la delación en una carrera: nadie quiere ser el segundo.</p>` },
        { t: 'Efectos de equilibrio.', h: `<ul><li><b>Disuasión ex ante:</b> sabiendo que el socio puede delatar, el cartel es menos atractivo y menos estable.</li><li><b>Desestabilización ex post:</b> aumenta la probabilidad de detección y reduce el tiempo de vida del cartel.</li><li><b>Reposicionamiento:</b> hay que cuidar que la delación no sea usada estratégicamente por el líder (por eso se excluye al instigador).</li></ul>` },
        { t: 'Condiciones para que funcione.', h: `<ul><li><b>Multas altas</b>: si la multa es baja, el castigo esperado de callar ($\\rho F$) es menor que lo que implica ser delatado, pero también puede ser menor que el costo de delatar.</li><li><b>Probabilidad de detección significativa</b> sin delación (si ρ fuese cero, nadie delata).</li><li><b>Certeza</b> sobre el beneficio: una política clara y predecible.</li></ul>` }
      ],
      leccion: `<ul><li>La delación vuelve el cartel un <b>dilema del prisionero</b> entre sus propios miembros.</li><li>El beneficio mayor para el primero crea la carrera.</li><li>Multas altas y detección creíble son complementos.</li></ul>${nota}`,
      prueba: 'te dan $\\rho$ y $F$ y piden la matriz de pagos, el equilibrio y qué cambiaría si el beneficio fuera igual para los dos primeros delatores.'
    };
  }]);
})();
