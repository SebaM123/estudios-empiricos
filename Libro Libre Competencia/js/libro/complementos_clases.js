// Complementos incorporados desde las ocho clases de ppts/ (puente logit-mixto, micro-datos, BLP, conducta, traspaso, juegos, costos de rivales, coordinados).
// Se insertan en capítulos existentes. Todos los números salen de los scripts 09-16 (simulaciones con verdad conocida): valen para ese diseño.
(function () {
  const D = DASH, R = String.raw;
  const nota = t => '<p class="nota">' + t + '</p>';
  // inserta html antes del primer <h3> que contenga `marca`; si no la encuentra, agrega al final
  const meter = (id, marca, html) => {
    const c = D.caps.find(x => x.id === id); if (!c || !c.contenido) return;
    const i = c.contenido.search(new RegExp('<h3>\\s*[0-9A-Z]+\\.[0-9]+\\s+' + marca));
    c.contenido = i >= 0 ? c.contenido.slice(0, i) + html + c.contenido.slice(i) : c.contenido + html;
  };

  // ===================== ESTRATEGIA: subjuegos, compromiso, señalización, costos de rivales, entrada =====================
  meter('estrategia', 'ZZZ_no_existe', R`
<h3>9.1 Amenazas creíbles y perfección en subjuegos</h3>
<p>Muchas decisiones en IO son <b>secuenciales</b>: una empresa decide entrar y la otra responde. El equilibrio de Nash exige que nadie quiera desviarse <i>dado</i> lo que hace el otro, pero no exige que las acciones sean óptimas en los nodos que no se alcanzan. Eso permite equilibrios sostenidos por <b>amenazas no creíbles</b>.</p>
<div class="def"><b>Perfección en subjuegos (Selten).</b> Un perfil de estrategias es perfecto en subjuegos si es equilibrio de Nash en <i>cada</i> subjuego. En juegos finitos con información perfecta se encuentra por <b>inducción hacia atrás</b>.</div>
<p><b>Ejemplo (juego de entrada).</b> Pagos (entrante, incumbente): entra y acomoda $(2,3)$; entra y pelea $(-1,0)$; no entra $(0,5)$. Hay dos equilibrios de Nash: (Entra, Acomoda) y (No entra, Pelea). Si el entrante entra, al incumbente le conviene acomodar ($3>0$); anticipándolo, el entrante entra. Solo (Entra, Acomoda) es perfecto en subjuegos: (No entra, Pelea) descansa en una amenaza que no se cumpliría. Para disuadir, el incumbente debe <i>cambiar sus pagos antes</i> de que el entrante decida, es decir, comprometerse.</p>

<h3>9.2 Compromiso: la capacidad como disuasión (Dixit 1980)</h3>
<p>Demanda $P=1-Q$, costo marginal 0. El incumbente instala capacidad $K$ de forma irreversible; el entrante la observa y decide entrar pagando un costo hundido $F$. Si entra, produce $q_e=(1-K)/2$ y gana $q_e^2-F$, así que no entra si $K\ge K^*=1-2\sqrt F$. Disuadir exige producir más que el monopolio; solo conviene si la utilidad disuadiendo supera la de acomodar (líder de Stackelberg: $1/8$).</p>
<table class="cmp"><thead><tr><th>$F$</th><th>$K^*$</th><th>Utilidad disuadiendo</th><th>Resultado</th></tr></thead><tbody>
<tr><td>0,005</td><td>0,859</td><td>0,121 (&lt; 0,125)</td><td>acomoda</td></tr>
<tr><td>0,030</td><td>0,654</td><td>0,226</td><td>disuade</td></tr>
<tr><td>0,100</td><td>0,368</td><td>0,233</td><td>entrada bloqueada</td></tr></tbody></table>
<p>Con costo de entrada bajo, disuadir sale caro y se acomoda; con costo intermedio vale sobreinvertir en capacidad; con costo alto la entrada ya está bloqueada. El compromiso funciona porque es <b>irreversible</b>. Bulow, Geanakoplos y Klemperer (1985) muestran que según haya sustitutos o complementos estratégicos el incumbente puede preferir acomodar.</p>

<h3>9.3 Señalización y precio límite con información incompleta</h3>
<p>El entrante no sabe si el incumbente tiene costo bajo (L) o alto (H). El incumbente fija precio bajo (Lo) o alto (Hi) y luego decide el entrante. Pagos del entrante: contra H $+2$, contra L $-2$, no entrar $0$; prior $P(L)=0{,}6$. Incumbente (período 1 más período 2): L gana 4 con Lo y 3 con Hi; H gana 1 con Lo y 3 con Hi; en el período 2, sin entrada L gana 6 y H 4, con entrada L gana 2 y H 1.</p>
<div class="def"><b>Equilibrio bayesiano perfecto.</b> Estrategias óptimas dadas las creencias, y creencias por Bayes donde sea posible; fuera de la ruta de equilibrio, creencias que justifiquen la respuesta.</div>
<ul>
<li><b>No hay equilibrio separador</b>: si L envía Lo y H envía Hi, H prefiere imitar ($1+4=5>3+1=4$).</li>
<li><b>Agrupador en Hi</b>: se sostiene solo con la creencia fuera de la ruta de que Lo viene de H. El <b>criterio intuitivo</b> (Cho y Kreps 1987) lo descarta: desviarse a Lo solo puede convenir a L, así que debe creerse que es L, no hay entrada y L gana ($10>9$).</li>
<li><b>Agrupador en Lo</b>: sobrevive. Desviarse a Hi solo podría convenir a H, pero creyéndolo H entran y gana $4<5$. Es el <b>precio límite</b> (Milgrom y Roberts 1982): el precio bajo no revela el tipo, pero impide la entrada.</li>
</ul>
`+ nota('Pagos inventados; script 14_juegos_subjuegos_y_senalizacion.py. Con otros pagos podría haber separación.') + R`

<h3>9.4 Elevar costos de rivales: dos ejemplos numéricos</h3>
<p><b>Duopolio de Cournot.</b> $P=1-Q$, costo marginal inicial 0,2 las dos. La empresa 1 eleva en $\Delta$ el costo de la 2: con $\Delta=0{,}10$ el precio sube de $0{,}467$ a $0{,}500$ y la ganancia bruta de la empresa 1 es $0{,}019$; con $\Delta=0{,}20$ el precio llega a $0{,}533$ y la ganancia a $0{,}040$. Conviene si esa ganancia supera lo que cuesta elevar el costo del rival. Los consumidores pierden aunque la rival siga operando.</p>
<p><b>Dominante con franja.</b> Demanda $D(p)=1-p$; franja con oferta $S(p)=p-c_f$; dominante con costo 0 sobre su demanda residual. Elevar $c_f$ de 0 a 0,10 sube el precio de $0{,}250$ a $0{,}275$ y la utilidad del dominante de $0{,}125$ a $0{,}151$, <b>sin sacrificar utilidades presentes</b>: esa es la diferencia con la depredación (Salop y Scheffman 1983).</p>

<h3>9.5 Entrada con costo hundido: la sobreentrada</h3>
<p>Cournot con $N$ empresas, $P=1-Q$, costo marginal 0 y costo hundido $F$. Cada empresa gana $1/(N+1)^2-F$; entran hasta que la ganancia se agota. Con $F=0{,}005$ entran 13 empresas y el óptimo social es 5 (bienestar $0{,}432$ frente a $0{,}461$); con $F=0{,}02$ entran 6 y el óptimo es 3. Cada entrante ignora que le quita ventas a los demás y ese robo de negocio no es un beneficio social (Mankiw y Whinston 1986).</p>
`+ nota('Resultado de un modelo de un solo diseño (Cournot, producto homogéneo, costo marginal 0): con productos diferenciados o entrantes más eficientes la conclusión se debilita o se revierte. Scripts 15_costos_rivales_y_entrada.py.'));

  // ===================== FUSIONES: coordinados cuantitativo, traspaso, retrospectiva (antes del resumen) =====================
  meter('fusiones', 'Resumen y checklist', R`
<h3>FU.99 Efectos coordinados: el factor de descuento crítico</h3>
<p>Con castigo de reversión a Nash, la colusión se sostiene si $\delta\ge\delta^*=\dfrac{\pi^D-\pi^M}{\pi^D-\pi^C}$. Una fusión cambia $\delta^*$ por el número de empresas, su simetría y la frecuencia con que interactúan.</p>
<ul>
<li><b>Cournot simétrico</b> ($P=1-Q$): $\delta^*=0{,}529$ con 2 empresas, $0{,}571$ con 3, $0{,}610$ con 4 y $0{,}671$ con 6. Una fusión de 4 a 3 lo baja de $0{,}610$ a $0{,}571$: si el factor de descuento está entre ambos, la colusión pasa de no sostenible a sostenible.</li>
<li><b>Bertrand homogéneo con participaciones $s_i$</b>: $\delta_i^*=1-s_i$, y la colusión exige $\delta\ge1-s_{\min}$. Cuatro empresas de 25 %: $0{,}750$; fusión simétrica a 3 de 33,3 %: $0{,}667$; asimétrica (70 %, 20 %, 10 %): $0{,}900$. La empresa más pequeña limita la colusión.</li>
<li><b>Frecuencia</b>: con 6 empresas ($\delta^*=0{,}671$ por período), $\delta$ anual de 0,5 no sostiene colusión con una interacción al año ($0{,}5$) pero sí con cuatro ($0{,}841$).</li>
</ul>
`+ nota('Modelos de juguete; es una condición necesaria, no la probabilidad de colusión. Script 16_efectos_coordinados_fusiones.py.') + R`

<h3>FU.99 Del UPP a precios: la matriz de traspaso</h3>
<p>El UPP es un cambio en el costo de oportunidad, no en el precio. Para llegar al precio se aplica la <b>matriz de traspaso</b> $\mathcal P=\partial p/\partial mc=\left(I-\partial\eta/\partial p\right)^{-1}$, con $\eta=\Omega^{-1}s$ el margen, y se aproxima $\Delta p\approx\mathcal P\cdot UPP$ (Jaffe y Weyl 2013).</p>
<ul>
<li>En el logit de producto único la diagonal es $1-s_j$ y <b>no depende de $\alpha$</b>: la curvatura la fija la participación.</li>
<li>Fuera de la diagonal, el costo de un rival sube mi precio (positivo, pequeño) y el de un producto hermano lo baja (en el ejemplo, $-0{,}084$): en el logit el margen depende de la participación total de la empresa.</li>
<li>Ejemplo simulado (logit, 5 productos, fusión A+B): error medio en las partes de $0{,}005$ con la matriz completa, $0{,}003$ solo con la diagonal y $0{,}015$ con un traspaso fijo de 0,8. Para los <b>rivales</b> la diagonal da cero por construcción; hacen falta los elementos fuera de ella.</li>
</ul>
`+ nota('Un solo diseño simulado con participaciones pequeñas. Cuidado con logs frente a niveles: $\\rho^{\\log}=\\rho/\\mu$ (Sangani 2026). Script 13_traspaso_y_fusion_retrospectiva.py.') + R`

<h3>FU.99 Evaluación retrospectiva de una fusión</h3>
<p>La simulación prospectiva depende del modelo de demanda; la retrospectiva mira lo que pasó, con diferencias en diferencias: tratados = mercados donde las partes se traslapan; control = mercados donde solo está una de ellas (Hastings 2004; Ashenfelter y Hosken 2010). El supuesto es que sin la fusión ambos grupos habrían evolucionado igual.</p>
<p>En una simulación con 400 mercados y un choque de costos común de $+0{,}10$: efecto verdadero sobre los productos de la empresa A $+0{,}071$; el antes-después sin control da $+0{,}157$ (más que duplica el efecto, porque mezcla la fusión con el choque); las diferencias en diferencias dan $+0{,}077$ (error estándar $0{,}010$). El efecto sobre los rivales ($+0{,}003$) es demasiado pequeño para distinguirlo del ruido. Hay que revisar anticipación, selección de las fusiones revisadas, entrada posterior y cambios de calidad.</p>
`);

  // ===================== CONDIF: contraste de conducta (antes de la simulación de fusión) =====================
  meter('condif', 'Simulación de una fusión', R`
<h3>4.99 Contraste de conducta con instrumentos: Rivers–Vuong y Backus–Conlon–Sinkinson</h3>
<p>La conducta se resume en pesos de beneficio $\kappa$ entre empresas; el margen implícito es $\eta^m=-(H(\kappa)\odot D)^{-1}s$ y el costo marginal implícito $mc^m=p-\eta^m$. Un modelo se contrasta pidiendo que $mc^m$ no se mueva con instrumentos excluidos de la oferta, $E[\omega^m\mid z]=0$.</p>
<ul>
<li>Todos los modelos son falsos: el contraste de Rivers–Vuong (2002) <b>ordena</b> modelos (¿cuál se acerca más a $E[\omega^m\mid z]=0$?), no dice cuál es verdadero. Con instrumentos débiles el contraste se degenera (Duarte, Magnolfi, Sølvsten y Sullivan 2024).</li>
<li>Backus, Conlon y Sinkinson usan un contraste escalar con la dirección discriminante $g(z)=E[\Delta\eta\mid x,z]-E[\Delta\eta\mid x]$.</li>
</ul>
<p><b>Simulación</b> (Bertrand $\kappa=0$ frente a colusión $\kappa=1$, 4 productos, 300 mercados, 200 réplicas): con la verdad Bertrand el contraste favorece Bertrand el 100 % de las veces, y con la verdad colusión, colusión el 100 %; con $\kappa=0{,}4$ elige Bertrand (el más cercano) el 100 %; con $\kappa=0{,}6$, casi equidistante, responde "no distingue" el 92 %; con instrumentos débiles no distingue el 86 % al 94 %. El ajuste simple del costo acierta en este diseño limpio, pero siempre elige un modelo (con $\kappa=0{,}6$ elige Bertrand el 40 %, casi al azar) y no mide incertidumbre.</p>
`+ nota('Resultados de un diseño simulado con demanda conocida; con demanda estimada, el error de demanda también sesga los márgenes. Script 12_contraste_de_conducta.py.'));

  // ===================== BLP: puente logit-mixto, micro-datos y ceros, instrumentos =====================
  meter('blp', 'Limitaciones', R`
<h3>3.99 Puente: del logit al anidado y al logit mixto</h3>
<p>Los tres modelos dan el mismo $\ln(s_j/s_0)$ de Berry pero distinta sustitución: el logit impone IIA (los desvíos son proporcionales a la participación); el anidado agrega correlación dentro del nido con $\rho$ (inversión $\ln(s_j/s_0)=\delta_j+\alpha p_j+\rho\ln s_{j|g}+\xi$); el logit mixto deja que el coeficiente de precio varíe entre consumidores. El probit (con simulación GHK) permite correlaciones libres.</p>
<p>En una simulación con logit mixto verdadero (coeficiente de precio log-normal, 1200 mercados), el desvío de las ventas del producto 1 al 2 es $0{,}216$ con logit, $0{,}391$ con anidado y $0{,}291$ en la verdad; el GUPPI correspondiente es $7{,}9\%$, $14{,}3\%$ y $10{,}7\%$. El logit subestima y el anidado sobreestima: las conclusiones de política dependen del modelo.</p>

<h3>3.99 Micro-datos y ceros en las participaciones</h3>
<ul>
<li><b>Micro-momentos</b> (Petrin 2002; BLP 2004; Conlon y Gortmaker 2023): se agrega a los momentos agregados información individual, por ejemplo $E[\text{ingreso}\mid j]$. En la simulación (interacción precio×ingreso, verdad $\pi=0{,}5$), con solo momentos agregados la estimación fue $-0{,}36$ (desviación estándar $0{,}26$; el signo no se identifica si el ingreso no varía entre mercados), y con el micro-momento $0{,}49$ (desviación estándar $0{,}03$).</li>
<li><b>Ceros en las participaciones</b> (Gandhi, Lu y Shi; Dubé, Hortaçsu y Joo): $\ln s_j$ no está definido. Con 35 % de pares con cero y $N=60$, el $\alpha$ verdadero es $-1{,}03$; descartar los ceros da $-0{,}50$ y reemplazarlos por $0{,}5/N$ da $-0{,}67$: ambos sesgados hacia cero.</li>
</ul>
`+ nota('Resultados de simulaciones con verdad conocida (scripts 09 y 10); revisa la sección con el detalle de cada diseño.') + R`

<h3>3.99 Identificación e instrumentos débiles en BLP</h3>
<p>La identificación de $\sigma$ depende de qué variación de los instrumentos mueve las participaciones. Con instrumentos BLP clásicos (características de los rivales) la fuerza se debilita (Armstrong 2016). Alternativas: instrumentos de diferenciación (Gandhi y Houde), instrumentos óptimos (Chamberlain; Reynaert y Verboven) y reconocer las soluciones en el borde ($\sigma=0$), que reflejan falta de información y no óptimos locales.</p>
<p><b>Monte Carlo con pyblp</b> (verdad $\alpha=-2$, $\sigma=0{,}8$; $T=100$, $J=6$; 25 réplicas): BLP sin ecuación de costo, $F=1{,}3$, $\hat\alpha=-1{,}51$ (desviación estándar $1{,}33$) y $\hat\sigma$ en cero el 52 % de las veces; BLP con ecuación de costo, $F=27{,}6$, $\hat\alpha=-2{,}01$ ($0{,}06$) y $\hat\sigma=0{,}81$ ($0{,}54$), con 20 % en cero; instrumentos de diferenciación más costo, $\hat\alpha=-2{,}01$, $\hat\sigma=0{,}61$ y 36 % en cero; instrumentos óptimos en un paso, $\hat\sigma=0{,}45$ y 56 % en cero.</p>
`+ nota('Script 11_blp_instrumentos_diagnosticos.py; requiere pyblp.'));

  // simulador comparativo de excedentes (js/modules/sims_excedentes.js) en los capítulos afines
  ['cperfecta', 'monopolio', 'comparacion', 'discgrados'].forEach(id => {
    const c = D.caps.find(x => x.id === id);
    if (c) { c.sims = c.sims || []; if (!c.sims.some(s => s.modulo === 'sim_excedentes')) c.sims.push({ nombre: 'Reparto de excedentes', modulo: 'sim_excedentes' }); }
  });
})();
