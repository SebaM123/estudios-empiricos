* 05 · Regresión discontinua (Stata). Ver code/05_regresion_discontinua.py
* Paquetes: rdrobust (Calonico-Cattaneo-Titiunik), rddensity (test de manipulación), rdplot
* ORDEN: 1 regla D=1{X>=c} | 2 densidad y balance | 3 gráfico por tramos | 4 local lineal | 5 sensibilidad | 6 placebos | 7 efecto LOCAL
* NOTA: archivo NO ejecutado en esta sesión (Stata no está instalado aquí); revisar sintaxis al primer uso.
clear all
set seed 5
set obs 3000
gen x = rnormal()
gen cov = 1 + .5*x + rnormal()
gen y = 3 + 1.2*x + .4*x^2 + 2*(x >= 0) + rnormal()

rdplot y x, c(0) nbins(25 25)                         // 3. SIEMPRE primero
rddensity x, c(0)                                      // 2. manipulación de la variable de asignación
rdrobust cov x, c(0)                                   // 2. balance de covariable previa (debe ser ~0)
rdrobust y x, c(0)                                     // 4. ancho de banda óptimo (CCT), IC robusto con sesgo corregido
local h = e(h_l)
* 5. sensibilidad al ancho de banda y al polinomio
foreach m in 0.5 1 1.5 2 {
    rdrobust y x, c(0) h(`=`h'*`m'')
}
rdrobust y x, c(0) p(2)
rdrobust y x if abs(x) > 0.05, c(0)                    // donut
* 6. placebos en umbrales falsos (cada lado por separado)
foreach cf in -1 -0.5 {
    rdrobust y x if x < 0, c(`cf')
}
foreach cf in 0.5 1 {
    rdrobust y x if x >= 0, c(`cf')
}
