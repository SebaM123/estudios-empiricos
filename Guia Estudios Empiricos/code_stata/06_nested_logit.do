* 06 · Nested logit por 2SLS (forma lineal de Berry) en Stata. Equivalente simplificado de code/06_nested_logit_blp_pyblp.py
* ln(s_j) - ln(s_0) = x'b - a*p + rho*ln(s_{j|g}) + xi ; ln(s_{j|g}) es endógeno: instrumentos = tamaño y características del nido
* BLP completo: usa pyblp (Python). Simulación de fusión con nested logit: -mergersim- (Björnerstedt-Verboven).
* NOTA: archivo NO ejecutado en esta sesión (Stata no está instalado aquí); revisar sintaxis al primer uso.
clear all
set seed 21
local alpha = 2
local rho = .5
local M = 600
* ---- datos: M mercados, 2 nidos de 1 a 3 productos cada uno (la variación de tamaño identifica rho)
set obs `M'
gen m = _n
gen n1 = 1 + floor(3*runiform())
gen n2 = 1 + floor(3*runiform())
expand 6
bysort m: gen k = _n
gen nest = cond(k <= 3, 1, 2)
bysort m nest: gen jn = _n
keep if (nest == 1 & jn <= n1) | (nest == 2 & jn <= n2)
gen x = rnormal()
gen w = rnormal()
gen xi = rnormal(0, .6)
gen c = 1 + .5*w + rnormal(0, .3)
gen p = c + .6 + .3*xi
gen double delta = .5 + x - `alpha'*p + xi
gen double e = exp(delta/(1 - `rho'))
bysort m nest: egen double Dg = total(e)
bysort m nest: gen byte first = (_n == 1)
gen double Dg1 = Dg^(1 - `rho') * first
bysort m: egen double den = total(Dg1)
gen double s = e/(Dg^`rho')/(1 + den)
gen double s0 = 1/(1 + den)
bysort m nest: egen double sn = total(s)
gen double sg = s/sn
gen y = ln(s) - ln(s0)
gen lsg = ln(sg)
gen n_nido = cond(nest == 1, n1, n2)
bysort m nest: egen double x_nido = total(x)
replace x_nido = x_nido - x
bysort m nest: egen double w_nido = total(w)
replace w_nido = w_nido - w
bysort m: egen double x_riv = total(x)
replace x_riv = x_riv - x
bysort m: egen double w_riv = total(w)
replace w_riv = w_riv - w

* ---- 1. Logit: OLS vs 2SLS (ignora los nidos)
regress y x p
ivregress 2sls y x (p = w w_riv x_riv), vce(robust)
* ---- 2. Nested logit: instrumentar precio y ln(s_j|g)
ivregress 2sls y x (p lsg = w w_riv x_riv n_nido x_nido w_nido), vce(robust)
estat firststage
* ---- 3. Elasticidad propia: alpha*p*[ s - 1/(1-rho) + rho/(1-rho)*sg ] con alpha = -_b[p], rho = _b[lsg]
gen eprop = -_b[p]*p*(s - 1/(1 - _b[lsg]) + _b[lsg]/(1 - _b[lsg])*sg)
summarize eprop
