* 03 · HHI, demanda logit con instrumentos y GUPPI (Stata). Ver code/03_demanda_hhi_fusion.py
* Referencias: Nevo (2000), Berry (1994), Farrell-Shapiro (2010). Simulación de fusión con nested logit: paquete -mergersim-
* (Björnerstedt y Verboven); búscalo con -findit mergersim-. Para BLP completo usa pyblp (Python).
* ORDEN: 1 mercado y unidad | 2 datos mínimos | 3 HHI | 4 demanda (Berry, 2SLS) | 5 desvíos y márgenes | 6 GUPPI | 7 robustez
* NOTA: archivo NO ejecutado en esta sesión (Stata no está instalado aquí); revisar sintaxis al primer uso.
clear all
set seed 3
local M = 400
local J = 4
local alpha = 2
set obs `=`M'*`J''
gen m = ceil(_n/`J')
bysort m: gen j = _n
gen dueno = cond(j<=2, 0, j-2)                       // productos 1-2: dueño 0; 3: dueño 1; 4: dueño 2
gen x = rnormal()
gen w = rnormal()                                    // shifter de costo = instrumento
gen xi = rnormal(0, 1.2)
gen c = 1 + .4*w + .3*x + rnormal(0, .5)
gen p = c + .5 + .3*xi
* equilibrio Bertrand aproximado (iteración de punto fijo en logit)
forvalues k = 1/60 {
    gen double d_ = x - `alpha'*p + xi
    bysort m: egen double den_ = total(exp(d_))
    gen double s_ = exp(d_)/(1 + den_)
    replace p = c + 1/(`alpha'*(1 - s_))
    drop d_ den_ s_
}
gen double d_ = x - `alpha'*p + xi
bysort m: egen double den_ = total(exp(d_))
gen double s = exp(d_)/(1 + den_)
gen double s0 = 1/(1 + den_)
drop d_ den_
gen y = ln(s) - ln(s0)
bysort m: egen w_riv = total(w)
replace w_riv = w_riv - w

* ---- 3. HHI pre y post (fusión de dueños 1 y 2)
preserve
collapse (sum) s, by(m dueno)
bysort m: egen tot = total(s)
gen sh = s/tot
gen sh2 = (sh*100)^2
collapse (sum) hhi_pre = sh2, by(m)
summarize hhi_pre
restore

* ---- 4. Demanda: OLS vs 2SLS (el precio es endógeno)
regress y x p, vce(robust)
ivregress 2sls y x (p = w w_riv), vce(robust)
estat firststage                                     // F de instrumentos excluidos (regla práctica >10)
estat endogenous                                     // test de endogeneidad del precio

* ---- 5-6. Margen bajo Bertrand-logit (monoproducto): markup = 1/(alpha*(1-s)); GUPPI de a hacia b
scalar alpha_hat = -_b[p]
gen markup = 1/(alpha_hat*(1 - s))
gen cmg = p - markup
* desvío de j a k en logit: s_k/(1-s_j); GUPPI_j = D_jk*(p_k-c_k)/p_j  (para dueños 1 y 2 en el mismo mercado)
* Simulación completa del equilibrio post-fusión: ver -mergersim- o la versión Python/R de esta guía.
summarize markup cmg
