(function () {
  const D = DASH, L = D.L, pick = D.pick, eq = D.eq, p = D.par, R = D.R;

  DASH.addFamilia({
    id: 'hotelling', nombre: 'Hotelling',
    casos: [
      { nombre: 'Transporte lineal, firmas en los extremos', sel: { transp: 'lineal' } },
      { nombre: 'Transporte cuadrático, ubicaciones generales', sel: { transp: 'cuad' } }
    ],
    dims: [
      { id: 'transp', label: 'Costo de transporte', opts: [['lineal', 'Lineal (extremos)'], ['cuad', 'Cuadrático (ubicaciones a, b)']] }
    ],
    gen(sel) {
      const lin = sel.transp === 'lineal';
      const t = pick([3, 4, 6]), c = pick([2, 4]);
      const a = lin ? 0 : pick([0, 0.1, 0.2]), b = lin ? 0 : pick([0, 0.1, 0.2]);
      const e = lin ? 1 : 2, Lg = 1 - a - b, d = a - b;
      const g = x => t * Math.pow(Math.abs(x), e);
      const xhat = (p1, p2) => (1 + a - b) / 2 + (p2 - p1) / (2 * t * Lg);
      const p1s = c + t * Lg * (1 + d / 3), p2s = c + t * Lg * (1 - d / 3);
      const x1 = (1 + d / 3) / 2, x2 = 1 - x1;
      const pi1 = (p1s - c) * x1, pi2 = (p2s - c) * x2;
      const t1 = c + 3 + pick([0, 1, 2]), t2 = t1 + pick([0.5, 1]);
      const xt = xhat(t1, t2);
      const Vmin = p1s + g(x1 - a);
      const T = lin ? t * (x1 * x1 + x2 * x2) / 2
        : t * ((Math.pow(x1 - a, 3) + a ** 3) / 3 + (b ** 3 + Math.pow(1 - b - x1, 3)) / 3);

      const loc = lin
        ? 'La firma 1 está en $x=0$ y la firma 2 en $x=1$.'
        : `La firma 1 está en $x=${L(a)}$ y la firma 2 en $x=${L(1 - b)}$.`;
      const costo = lin ? `un consumidor ubicado en $x$ que compra a la firma ubicada en $\\ell$ paga un costo de transporte $${t}\\,|x-\\ell|$` : `un consumidor ubicado en $x$ que compra a la firma ubicada en $\\ell$ paga un costo de transporte $${t}\\,(x-\\ell)^2$`;
      const enunciado = p(`Una ciudad lineal de largo 1 tiene consumidores distribuidos uniformemente en $[0,1]$. Dos firmas con costo marginal $c=${c}$ fijan precios simultáneamente. ${loc} Cada consumidor compra una unidad a la firma que le dé mayor utilidad $V-p_i-\\text{transporte}$; ${costo}. Suponga que $V$ es suficientemente alto para que todos compren.`);

      const indif = lin
        ? R`p_1+t\,x=p_2+t\,(1-x)\ \Rightarrow\ \hat x=\frac12+\frac{p_2-p_1}{2t}`
        : R`p_1+t(x-a)^2=p_2+t(x-(1-b))^2\ \Rightarrow\ \hat x=\frac{1+a-b}{2}+\frac{p_2-p_1}{2t(1-a-b)}`;

      const pa = {
        enun: `Encuentre el consumidor indiferente $\\hat x(p_1,p_2)$ y las demandas de cada firma. Evalúe con $p_1=${t1}$ y $p_2=${t2}$.`,
        resp: [['$D_1=\\hat x$', xt], ['$D_2=1-\\hat x$', 1 - xt]],
        sol:
          p('El consumidor indiferente es aquel para el cual ambas firmas ofrecen igual utilidad:') + eq(indif) +
          p('Los consumidores a la izquierda de $\\hat x$ compran a la firma 1 y los de la derecha a la firma 2:') +
          eq(R`D_1=\hat x,\qquad D_2=1-\hat x`) +
          eq(R`\hat x(${t1},${t2})=${L(xt, 3)},\qquad D_2=${L(1 - xt, 3)}`)
      };
      const pb = {
        enun: 'Plantee el problema de la firma 1 y encuentre el equilibrio de Nash en precios. Reporte $p_1^*$, $p_2^*$ y $\\pi_1^*$.',
        resp: [['$p_1^*$', p1s], ['$p_2^*$', p2s], ['$\\pi_1^*$', pi1]],
        sol:
          eq(R`\max_{p_1}\ \pi_1=(p_1-c)\,\hat x(p_1,p_2)`) +
          p('Condición de primer orden:') +
          eq(R`\hat x-\frac{p_1-c}{2tL}=0\ \Rightarrow\ p_1-c=2tL\,\hat x\qquad (L=1-a-b=${L(Lg)})`) +
          p('Reemplazando $\\hat x$ y haciendo lo mismo para la firma 2 se obtiene un sistema lineal:') +
          eq(R`2p_1-p_2=c+tL(1+d),\qquad 2p_2-p_1=c+tL(1-d),\qquad d=a-b=${L(d)}`) +
          eq(R`p_1^*=c+tL\left(1+\frac d3\right)=${L(p1s)},\qquad p_2^*=c+tL\left(1-\frac d3\right)=${L(p2s)}`) +
          eq(R`\hat x^*=\frac12\left(1+\frac d3\right)=${L(x1, 3)},\qquad \pi_1^*=(p_1^*-c)\hat x^*=${L(pi1)},\quad \pi_2^*=${L(pi2)}`) +
          p('Los márgenes dependen de $t$ (costo de transporte): sin diferenciación ($t\\to0$) se vuelve a Bertrand con margen cero. La firma con mejor ubicación (más al centro) cobra más.')
      };
      const pc = {
        enun: 'Calcule el valor mínimo de $V$ para que, en el equilibrio, todos los consumidores compren (mercado cubierto).',
        resp: [['$V_{\\min}$', Vmin]],
        sol:
          p('El consumidor con menor utilidad es el indiferente $\\hat x^*$, que paga el precio y el transporte hasta la firma 1:') +
          eq(R`V_{\min}=p_1^*+${lin ? 't\\,\\hat x^*' : 't(\\hat x^*-a)^2'}=${L(p1s)}+${L(g(x1 - a))}=${L(Vmin)}`) +
          p('Si $V$ es menor, los consumidores en el centro no compran y las firmas compiten como monopolios locales.')
      };
      const pd = {
        enun: 'Calcule la participación de la firma 1 en el equilibrio y el costo total de transporte que pagan los consumidores.',
        resp: [['$\\hat x^*$', x1], ['Costo total de transporte', T]],
        sol:
          eq(R`\hat x^*=${L(x1, 3)}`) +
          (lin
            ? eq(R`T=t\left[\int_0^{\hat x^*}x\,dx+\int_{\hat x^*}^1(1-x)\,dx\right]=t\,\frac{(\hat x^*)^2+(1-\hat x^*)^2}{2}=${L(T)}`)
            : eq(R`T=t\left[\int_0^{\hat x^*}(x-a)^2dx+\int_{\hat x^*}^1(x-(1-b))^2dx\right]=\frac t3\left[(\hat x^*-a)^3+a^3+b^3+(1-b-\hat x^*)^3\right]=${L(T)}`)) +
          p('Este costo es una pérdida social: un planificador que quiera minimizar transporte pondría las firmas más cerca (en el equilibrio con precios, las firmas se alejan para suavizar la competencia: principio de máxima diferenciación en el caso cuadrático).')
      };
      return { titulo: 'Hotelling: competencia en precios con diferenciación horizontal', enunciado, partes: [pa, pb, pc, pd] };
    }
  });
})();
