* 02 · DiD / event study con adopción escalonada (Stata). Ver code/02_did_event_study_escalonado.py
* Paquetes: reghdfe, csdid (+drdid), eventstudyinteract, did_imputation, honestdid, bacondecomp (ver 00_instalar_paquetes.do)
* ORDEN: 1 unidad y frecuencia | 2 tratados (cohorte g) | 3 controles | 4 estimar | 5 pre-tendencias | 6 robustez
* NOTA: archivo NO ejecutado en esta sesión (Stata no está instalado aquí); revisar sintaxis al primer uso.
clear all
set seed 7
local N = 400
local T = 12
set obs `N'
gen id = _n
gen u = runiform()
gen g = 5 if u < .2
replace g = 7 if u >= .2 & u < .4
replace g = 9 if u >= .4 & u < .6
replace g = 0 if missing(g)             // 0 = nunca tratado (convención de csdid)
gen a = rnormal()
expand `T'
bysort id: gen t = _n - 1
gen rel = t - g if g > 0
gen mult = cond(g==5, 1, cond(g==7, 1.5, 2))
gen tau = cond(g > 0 & t >= g, (0.5 + 0.25*rel)*mult, 0)
gen y = a + 1.5*t/(`T'-1) + rnormal() + tau
gen D = (g > 0 & t >= g)
xtset id t

* ---- 4a. TWFE estático (solo para mostrar el sesgo con efectos heterogéneos)
reghdfe y D, absorb(id t) vce(cluster id)

* ---- 4b. Event study dinámico TWFE (ref. -1); los nunca tratados tienen rel missing -> se fijan en la referencia
gen relb = rel
replace relb = -1 if g == 0
replace relb = -8 if relb < -8 & !missing(relb)
replace relb = 6  if relb > 6  & !missing(relb)
gen relb2 = relb + 9                     // las variables factoriales no admiten valores negativos: -8..6 pasa a 1..15, referencia (-1) = 8
reghdfe y ib8.relb2, absorb(id t) vce(cluster id)

* ---- 4c. Callaway-Sant'Anna (robusto). gvar = período de primer tratamiento (0 = nunca)
gen t1 = t + 1                          // csdid: el tiempo no debe coincidir con el código 0 de 'nunca tratado'
gen g1 = cond(g > 0, g + 1, 0)
csdid y, ivar(id) time(t1) gvar(g1) method(reg) notyet     // quitar -notyet- para usar solo nunca tratados
estat event, window(-4 4)               // agregación event study
estat simple                            // ATT promedio

* ---- 4d. Sun-Abraham (interacción ponderada) con eventstudyinteract (ssc install eventstudyinteract)
gen first_treat = cond(g > 0, g, .)
gen byte nunca = (g == 0)
forvalues k = 2/8 {
    gen byte g_l`k' = (relb == -`k')       // rezagos pre; e = -1 es la referencia (se omite)
}
forvalues k = 0/6 {
    gen byte g_`k' = (relb == `k')
}
eventstudyinteract y g_l8 g_l7 g_l6 g_l5 g_l4 g_l3 g_l2 g_0 g_1 g_2 g_3 g_4 g_5 g_6, cohort(first_treat) control_cohort(nunca) absorb(id t) vce(cluster id)
matrix list e(b_iw)

* ---- 5. Pre-tendencias: test conjunto de los coeficientes previos del TWFE dinámico (e = -8 a -2; la referencia es e = -1 = categoría 8)
quietly reghdfe y ib8.relb2, absorb(id t) vce(cluster id)
testparm 1.relb2 2.relb2 3.relb2 4.relb2 5.relb2 6.relb2 7.relb2

* ---- 5b. Sensibilidad de Rambachan-Roth (honestdid). Requiere referencia universal (long2) y solo nunca tratados.
csdid y, ivar(id) time(t1) gvar(g1) method(reg) long2 agg(event)
estat event, window(-4 4) estore(cs_ev)
estimates restore cs_ev
* coeficientes: 1 Pre_avg, 2 Post_avg, 3-6 Tm5..Tm2 (e=-1 omitido), 7-11 Tp0..Tp4
honestdid, pre(3/6) post(7/11) mvec(0 0.5 1 1.5 2)          // efecto en e = 0; M = múltiplo de la mayor pre-tendencia

* ---- 6. Robustez
* placebo por permutación: permutar g entre id con -bysort- + -gen rand- y re-estimar csdid en un loop con -postfile-
* Descomposición de Goodman-Bacon:  ssc install bacondecomp  ;  bacondecomp y D, ddetail
