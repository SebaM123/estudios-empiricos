* 04 · Control sintético (Stata). Ver code/04_control_sintetico.py
* Paquetes: synth (Abadie-Diamond-Hainmueller), synth_runner (inferencia con placebos), allsynth/sdid (synthetic DiD)
* ORDEN: 1 unidad tratada y T0 | 2 donantes | 3 pesos | 4 ajuste pre | 5 brecha | 6 placebos | 7 robustez
* NOTA: archivo NO ejecutado en esta sesión (Stata no está instalado aquí); revisar sintaxis al primer uso.
clear all
set seed 11
local J = 30
local T = 30
local T0 = 20
set obs `=(`J'+1)*`T''
gen id = ceil(_n/`T')
bysort id: gen t = _n
gen f1 = .
gen f2 = sin(t/3)
* factor común f1: paseo aleatorio (igual para todas las unidades)
preserve
    clear
    set obs `T'
    gen t = _n
    gen f1 = sum(rnormal(0, .3))
    tempfile fac
    save `fac'
restore
drop f1
merge m:1 t using `fac', nogen
bysort id (t): gen l1 = runiform(0, 2) if _n == 1
bysort id (t): gen l2 = runiform(-1, 1) if _n == 1
bysort id (t): replace l1 = l1[1]
bysort id (t): replace l2 = l2[1]
replace l1 = 1 if id == 1
replace l2 = .5 if id == 1
gen y = 10 + l1*f1 + l2*f2 + rnormal(0, .15)
replace y = y + 3*(1 - exp(-.4*(t - `T0'))) if id == 1 & t > `T0'
xtset id t

* ---- 3-5. Pesos y brecha (predictores = resultados pre rezagados)
synth y y(1) y(5) y(10) y(15) y(20), trunit(1) trperiod(`=`T0'+1') counit(2/`=`J'+1') fig keep(synth_res, replace)
* ---- 5. Efecto = brecha entre tratada y sintética (el archivo guardado trae _Y_treated, _Y_synthetic, _time)
preserve
use synth_res, clear
gen brecha = _Y_treated - _Y_synthetic
gen pre = _time <= `T0'
quietly summarize brecha if pre
display "RMSPE pre = " %6.3f sqrt(r(mean)^2 + r(sd)^2*(r(N)-1)/r(N))
list _time brecha if inlist(_time, `=`T0'+1', `=`T0'+5', `T')
restore

* ---- 6. Inferencia con placebos en el espacio: aplicar synth a cada donante (el tratado sale de la piscina)
tempname hold
postfile `hold' unidad ratio using placebos, replace
forvalues j = 1/`=`J'+1' {
    local don ""
    forvalues k = 2/`=`J'+1' {
        if `k' != `j' local don `don' `k'
    }
    quietly synth y y(1) y(5) y(10) y(15) y(20), trunit(`j') trperiod(`=`T0'+1') counit(`don') keep(tmp, replace)
    preserve
    use tmp, clear
    gen b = _Y_treated - _Y_synthetic
    quietly summarize b if _time <= `T0'
    local rpre = sqrt(r(mean)^2 + r(sd)^2*(r(N)-1)/r(N))
    quietly summarize b if _time > `T0'
    local rpost = sqrt(r(mean)^2 + r(sd)^2*(r(N)-1)/r(N))
    restore
    post `hold' (`j') (`rpost'/`rpre')
}
postclose `hold'
preserve
use placebos, clear
quietly summarize ratio if unidad == 1
local r1 = r(mean)
gen mayor = ratio >= `r1'
quietly summarize mayor
display "Razon RMSPE post/pre tratada = " %5.1f `r1' " | p exacto (placebos) = " %5.3f r(mean)
summarize ratio if unidad > 1, detail
restore
* Con -synth_runner- (net install synth_runner, from(https://raw.githubusercontent.com/bquistorff/synth_runner/master/)) todo esto va en una línea:
synth_runner y y(1) y(5) y(10) y(15) y(20), trunit(1) trperiod(`=`T0'+1') gen_vars
display "p conjunto post (synth_runner) = " e(pval_joint_post) " | estandarizado = " e(pval_joint_post_std)
* ---- 7. Robustez: leave-one-out (repetir synth sin los donantes de mayor peso con -counit()-) y placebo en el tiempo (trperiod falso < T0)
