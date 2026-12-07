* 08 · Ejemplos al estilo de Clarke, "Applied Microeconometrics" (Stata). Ver code/08_clarke_ejemplos.py
* Datos simulados con verdad conocida; reproduce la ESTRUCTURA de los cap. 2, 3, 5, 6, 7, 8 y 9, no sus resultados.
* Solo comandos nativos de Stata (16+): teffects, ivregress, poregress, qreg, permute, bootstrap.
clear all
set seed 8

* A. Experimento: diferencia de medias, inferencia por aleatorización y bootstrap
set obs 400
gen w = (_n <= 200)
gen y = 2 + 1*w + rnormal(0,3)
reg y w, robust
permute w _b[w], reps(2000) nodots: reg y w                  // inferencia por aleatorización
bootstrap _b[w], reps(2000) nodots: reg y w                  // bootstrap

* B. Observables: ingenua, regresión, ajuste por regresión, IPW, doble robustez, recorte, score sin X2
clear
set obs 2000
forvalues j = 1/3 {
    gen x`j' = rnormal()
}
gen p = invlogit(-1 + 1*x1 + .8*x2 - .3*x3)
gen w = (runiform() < p)
gen y0 = .5*x1 + .2*x2 - .1*x3 + rnormal()
gen y1 = 2 + 2*x1 + 1.5*x2 - .1*x3 + rnormal()
gen y = cond(w, y1, y0)
gen te = y1 - y0
quietly sum te
display "ATE verdadero = " %5.2f r(mean)
reg y w, robust                                                  // ingenua
reg y w x1 x2 x3, robust                                         // regresión: impone efecto homogéneo
teffects ra (y x1 x2 x3) (w)                                     // ajuste por regresión (ATE)
teffects ipw (y) (w x1 x2 x3)                                    // ponderación inversa
teffects aipw (y x1 x2 x3) (w x1 x2 x3)                          // doblemente robusto
quietly logit w x1 x2 x3
predict ps, pr
teffects ipw (y) (w x1 x2 x3) if inrange(ps, .02, .98)         // recorte: descarta e fuera de [0.02, 0.98]
teffects ipw (y) (w x1 x3)                                       // score sin X2: queda sesgo
teffects overlap                                                 // gráfico de traslape

* C. IV / LATE (complidores 50%, siempre 20%, nunca 30%)
clear
set obs 6000
gen u0 = runiform()
gen tipo = cond(u0 < .5, 1, cond(u0 < .7, 2, 3))                 // 1 complidor, 2 siempre, 3 nunca
gen z = (runiform() < .5)
gen d = cond(tipo == 2, 1, cond(tipo == 3, 0, z))
gen u = rnormal() + 1*(tipo == 2) - .5*(tipo == 3)
gen y = 1 + cond(tipo == 1, 2, 1)*d + u
reg y d                                                          // MCO sesgado por selección
reg y z                                                          // ITT
reg d z                                                          // primera etapa
ivregress 2sls y (d = z), robust                                 // LATE (Wald); verdad 2,0 para complidores
estat firststage

* D. RDD difuso (corte en 0)
clear
set obs 30000
gen x = runiform(-1, 1)
gen d = (runiform() < .15 + .6*(x >= 0))
gen y = 1 + .8*x + 1.5*d + rnormal()
rdrobust y x, c(0) fuzzy(d)                                      // verdad 1,5
rdrobust d x, c(0)                                               // primera etapa

* E. Potencia por simulación y pruebas múltiples
capture program drop potencia
program define potencia, rclass
    args n
    clear
    quietly set obs `n'
    gen w = (_n <= `n'/2)
    gen y = .25*w + rnormal()
    quietly ttest y, by(w)
    return scalar rej = (r(p) < .05)
end
foreach n in 100 200 400 800 {
    quietly simulate rej = r(rej), reps(1000) nodots: potencia `n'
    quietly sum rej
    display "n = `n': potencia = " %4.2f r(mean)
}
clear
set obs 400
gen w = (_n <= 200)
forvalues j = 1/20 {
    gen y`j' = rnormal() + cond(`j' <= 4, .35*w, 0)
}
gen long id = _n
matrix P = J(20, 1, .)
forvalues j = 1/20 {
    quietly ttest y`j', by(w)
    matrix P[`j', 1] = r(p)
}
svmat P, names(p)
gen k = _n if _n <= 20
sort p1
gen rango = _n if _n <= 20
gen holm = p1 < .05/(20 - rango + 1) if _n <= 20
replace holm = 0 if holm[_n-1] == 0 & _n > 1 & _n <= 20           // Holm paso a paso: se detiene en el primer no rechazo
count if p1 < .05 & _n <= 20
display "sin corregir: " r(N)
count if p1 < .05/20 & _n <= 20
display "Bonferroni: " r(N)
count if holm == 1
display "Holm: " r(N)

* F. Cuantiles
clear
set obs 4000
gen w = (_n <= 2000)
gen y = exp(rnormal(0, .6))*(1 + .5*w)
reg y w
foreach q in .1 .5 .9 {
    qreg y w, quantile(`q')                                      // QTE
}

* G. Double ML con cross-fitting nativo de Stata (poregress: partialling-out con lasso)
clear
set obs 6000
forvalues j = 1/10 {
    gen x`j' = rnormal()
}
gen g = sin(x1) + .5*x2^2 + .5*x3
gen d = g + rnormal()
gen y = 1*d + g + rnormal()
reg y d x1-x10                                                   // MCO lineal: sesgado por la confusión no lineal
gen x2c = x2^2
gen x1s = sin(x1)
poregress y d, controls(c.(x1-x10)##c.(x1-x10) x1s x2c) rseed(8) // lasso con interacciones; verdad 1,0
xporegress y d, controls(c.(x1-x10)##c.(x1-x10) x1s x2c) xfolds(5) rseed(8)   // con cross-fitting
