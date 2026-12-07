// Ampliaciones de capítulos ya registrados (se carga al final): Hotelling avanzado, precios de lista, shopping costs, exclusión dinámica, colusión contra el regulador.
(function () {
  const D = DASH, R = String.raw;
  const cap = id => D.caps.find(c => c.id === id);
  const add = (id, fam, html) => { const c = cap(id); if (!c) return; if (fam) c.fams = (c.fams || []).concat(fam); if (html) c.contenido += html; };

  add('diferenciacion', ['hotelling2'], R`
<h3>4.5 Extensiones de Hotelling</h3>
<h4>Ciudad circular de Salop</h4>
<p>Con más de dos firmas, la línea es engorrosa; en un círculo de largo 1 con $N$ firmas equiespaciadas, la demanda de $i$ es $D_i=\frac1N+\frac{p_{i+1}+p_{i-1}-2p_i}{2t}$ y el equilibrio simétrico $p^*=c+\frac tN$, con beneficio $t/N^2$. El precio cae con $N$, pero la competencia es <b>local</b> (cada firma compite solo con sus vecinas). Con costo fijo $F$ y entrada libre, $N^*=\sqrt{t/F}$, mientras que el óptimo social ($\min\ \frac{t}{4N}+NF$) es $N^o=N^*/2$: hay <b>entrada excesiva</b>.</p>
<h4>Competencia que aumenta precios</h4>
<p>Con un monopolio local de cobertura parcial ($v-c<2t$), $p^m=\frac{v+c}{2}<c+t=p^D$: el monopolista baja el precio para ampliar la cobertura, y con dos firmas, cada una atiende su lado y puede subirlo. Con mejores respuestas crecientes (complementariedad estratégica) y entrada que cambia con quién compite cada firma, la entrada puede <b>subir</b> precios (evidencia en antiácidos, marcas propias de alimentos y comida rápida, según tus apuntes).</p>
<h4>Fricciones de búsqueda</h4>
<p>Otra explicación: con más tiendas, los consumidores comparan menos y la elasticidad percibida cae; $p^*=\frac{\varepsilon}{\varepsilon-1}c$ sube. Empíricamente se distingue entre un cambio en la red de sustitución y el efecto de la búsqueda, estimando pendientes de mejor respuesta y el efecto de la entrada sobre elasticidades y participaciones.</p>`);

  add('verticales', ['listas'], R`
<h3>V.5 Precios de lista y negociación bilateral (Cussen y Montero)</h3>
<p>Cussen y Montero (2023, 2024), según tus apuntes, estudian proveedores que fijan precios de lista públicos y compradores que negocian bilateralmente. Cuando solo hay <b>grandes compradores</b> que negocian, el precio de lista pierde relevancia: no existe un mercado <i>spot</i> al que recurrir y el precio negociado surge del poder de negociación. Si existe un <b>borde competitivo</b> de pequeños compradores que compran al precio de lista, este sí es una <i>outside option</i> y puede sostener la colusión entre proveedores: el borde no necesita ser activo en equilibrio, solo creíble fuera de equilibrio. Los precios de lista altos y públicos pueden servir como coordinación. La estimación usa el equilibrio de negociación simultánea <i>Nash-en-Nash</i> entre múltiples enlaces verticales, como Crawford y Yurukoglu (2012).</p>`);

  add('musthave', ['shopping'], R`
<h3>13.4 Shopping costs y conglomerados (guía final)</h3>
<p>Con consumidores que tienen costos de visita $s$ heterogéneos y empresas independientes, el equilibrio es Bertrand. Si dos empresas de mercados no relacionados forman un <b>conglomerado que vende solo el paquete</b>, los consumidores con $s\ge s^*=P_A-2p_B$ prefieren el one-stop shopping. Con $s\sim U[0,\bar s]$ (sistema de la guía): $s^*=\bar s/3$, $P_A=2c+\frac{2\bar s}3$, $p_B=c+\frac{\bar s}6$. El paquete cuesta más que la suma ($P_A-2p_B=\bar s/3$), la fusión es rentable, el bienestar total sube pero el excedente de los consumidores baja: el resultado depende del estándar que use la autoridad. Se conecta con Chen y Rey (loss leading) y con Ide y Montero (must-have).</p>`);

  add('exclusion', ['dinamica'], R`
<h3>11.6 Exclusión dinámica con descuentos por unidad</h3>
<p>La literatura clásica (Fumagalli–Motta, Whinston) suele exigir contratos lump-sum para excluir cuando hay competencia feroz aguas abajo. Un modelo de dos períodos muestra que puede haber exclusión con <b>descuentos por unidad</b>. Con $c_I-c_E<F<2(c_I-c_E)$: en $t=2$, el incumbente fija el precio límite $p_I^2=c_E+F-\varepsilon$; en $t=1$, el precio $p_I^1=F+2c_E-c_I-\varepsilon$, un descuento de $d^*=c_I-c_E$, deja a $E$ indiferente entre entrar o no. El beneficio es $2F-3(c_I-c_E)$, rentable si $F>\tfrac32(c_I-c_E)$. El precio de $t=1$ está bajo el costo, pero las rentas que lo financian vienen del precio límite de $t=2$, no de monopolizar después. Si $F>2(c_I-c_E)$ el entrante es demasiado ineficiente y si $F<c_I-c_E$ demasiado eficiente: el esquema deja de ser relevante.</p>`);

  add('clima', ['colamb'], R`
<h3>19.6 Colusión contra el regulador (Ale-Chilet et al., 2025)</h3>
<p>Según tus apuntes, el cartel de fabricantes de autos en Alemania muestra una colusión distinta de la de precios: las firmas coordinan el <i>cumplimiento</i> para reducir la sanción esperada (difusión de responsabilidad, menor probabilidad de detección). Con sanción esperada $s=pF$ por unidad, una firma que decide sola emite $e=a-s$; con colusión entre $N$ firmas la sanción por firma cae a $pF/N$, las emisiones suben y el excedente de las firmas aumenta, pero el bienestar cae por el daño ambiental. Es un contraejemplo a "colusión = menos producto". La política debe usar multas <i>collusion-proof</i>, $F^{CP}\ge dN/p$, junto con responsabilidad individual y auditorías.</p>`);

  add('mecanismos', null, R`
<h3>18.7 Regla de rebate general</h3>
<p>Del problema de la firma, el pago neto $\hat C(l)+p\,l\,(1-\alpha(l))$ coincide con el objetivo del regulador si $p\,l\,(1-\alpha(l))=D(l)$ con $p=D'(l)$, de donde $\alpha(l)=1-\dfrac{D(l)}{D'(l)\,l}$ (Montero, 2008). Con daño cuadrático $D(l)=\frac d2l^2$ da $\alpha=1/2$. Con $n$ firmas se minimiza $\sum_iC_i(z_i)+D(\sum_iz_i)$ con pagos que hagan que cada firma internalice su contribución marginal al daño.</p>`);
})();

// Orden de la Parte VI (siguiendo a Carlton y Perloff: prácticas de precios, estrategia y relaciones verticales)
(function () {
  const ord = { verticales: -4, chicago: -3, exclusion: -2, bundling: -1, tying: 0, musthave: 1 };
  Object.keys(ord).forEach(id => { const c = DASH.caps.find(x => x.id === id); if (c) c.orden = ord[id]; });
})();
