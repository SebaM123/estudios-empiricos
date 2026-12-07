* 01 · Estudio de eventos financiero (Stata). Misma lógica que code/01_event_study_financiero.py
* Referencias: MacKinlay (1997), Kothari-Warner (2007), Boehmer-Musumeci-Poulsen (1991).
* Comandos de referencia: -estudy- (SSC) y -eventstudy2- (Kaspereit). Aquí todo con regress/predict para ver la mecánica.
* ORDEN: 1 evento y fecha | 2 ventanas | 3 retorno normal | 4 AR, CAR | 5 inferencia + placebo | 6 robustez (curva de especificaciones)
clear all
set seed 1
local N = 40
local T = 500

* ---- 0. DATOS (contrato): formato largo, una fila por empresa-día: firma, t, ret, mkt, ev (día del evento de la empresa)
set obs `T'
gen t = _n
gen mkt = rnormal(0.0004, 0.01)
tempfile mercado panel
save `mercado'
clear
save `panel', emptyok
forvalues i = 1/`N' {
    use `mercado', clear
    gen firma = `i'
    scalar a_ = rnormal(0, 3e-4)
    scalar b_ = runiform(0.6, 1.4)
    scalar s_ = runiform(0.01, 0.02)
    scalar ev_ = 280 + floor(runiform()*180)
    gen ev = ev_
    gen ret = a_ + b_*mkt + rnormal(0, s_)
    replace ret = ret + 0.6*0.03 if t == ev
    replace ret = ret + 0.4*0.03 if t == ev + 1
    append using `panel'
    save `panel', replace
}
use `panel', clear
sort firma t

* ---- 1-5. PROGRAMA: CAAR y t de Boehmer-Musumeci-Poulsen para una especificación
*      evvar = variable con el día del evento por empresa; (e0,e1) = ventana de estimación; (w0,w1) = ventana del evento;
*      modelo = mercado | media.  Devuelve r(caar), r(t_cs), r(t_bmp).
capture program drop evspec
program define evspec, rclass
    args evvar e0 e1 w0 w1 modelo
    quietly summarize firma
    local N = r(max)
    tempname M
    matrix `M' = J(`N', 2, .)
    forvalues i = 1/`N' {
        quietly summarize `evvar' if firma == `i', meanonly
        local ev = r(mean)
        if "`modelo'" == "mercado" {
            quietly regress ret mkt if firma == `i' & inrange(t, `ev'+`e0', `ev'+`e1')
            local a = _b[_cons]
            local b = _b[mkt]
        }
        else {
            quietly summarize ret if firma == `i' & inrange(t, `ev'+`e0', `ev'+`e1')
            local a = r(mean)
            local b = 0
        }
        local s2 = e(rmse)^2
        if "`modelo'" != "mercado" local s2 = r(Var)
        quietly summarize ret if firma == `i' & inrange(t, `ev'+`w0', `ev'+`w1')
        local L = r(N)
        local sr = r(sum)
        quietly summarize mkt if firma == `i' & inrange(t, `ev'+`w0', `ev'+`w1')
        local car = `sr' - `L'*`a' - `b'*r(sum)
        matrix `M'[`i', 1] = `car'
        matrix `M'[`i', 2] = `car'/sqrt(`L'*`s2')
    }
    preserve
    clear
    svmat double `M'
    quietly summarize `M'1
    local caar = r(mean)
    local tcs = r(mean)/(r(sd)/sqrt(r(N)))
    quietly summarize `M'2
    local tbmp = r(mean)/(r(sd)/sqrt(r(N)))
    restore
    return scalar caar = `caar'
    return scalar t_cs = `tcs'
    return scalar t_bmp = `tbmp'
end

* ---- Estimación principal: ventana de estimación [-250,-31], evento [-1,+1], modelo de mercado
evspec ev -250 -31 -1 1 mercado
local caar0 = r(caar)
display "CAAR[-1,+1] = " %6.4f r(caar) " | t cross-section = " %5.2f r(t_cs) " | t BMP = " %5.2f r(t_bmp)

* ---- 5. PLACEBO: mismas empresas, fechas de evento falsas (distribución nula de la CAAR; chequea el tamaño del test)
local B = 200
gen evf = .
tempname hold
postfile `hold' caar using placebo_caar, replace
forvalues b = 1/`B' {
    quietly {
        bysort firma (t): replace evf = 260 + floor(runiform()*235) if _n == 1
        bysort firma (t): replace evf = evf[1]
        evspec evf -250 -31 -1 1 mercado
    }
    post `hold' (r(caar))
}
postclose `hold'
preserve
use placebo_caar, clear
quietly summarize caar
local mu = r(mean)
local sd = r(sd)
gen extremo = abs(caar) >= abs(`caar0')
quietly summarize extremo
display "Placebo: media nula " %7.4f `mu' ", sd " %6.4f `sd' "; p empírico = " %5.3f r(mean)
restore

* ---- 6. ROBUSTEZ: curva de especificaciones (3 estimaciones x 5 eventos x 2 modelos = 30 variantes)
tempname spec
postfile `spec' str9 est str6 ventana str7 modelo caar tbmp using spec_curve, replace
foreach est in "-250 -31" "-150 -31" "-120 -11" {
    foreach w in "0 0" "-1 1" "-2 2" "-5 5" "0 1" {
        foreach m in mercado media {
            quietly evspec ev `est' `w' `m'
            post `spec' ("`=subinstr("`est'", " ", ",", .)'") ("`=subinstr("`w'", " ", ",", .)'") ("`m'") (r(caar)) (r(t_bmp))
        }
    }
}
postclose `spec'
use spec_curve, clear
quietly summarize caar
local mn = r(min)
local mx = r(max)
gen signif = abs(tbmp) > 1.96
quietly summarize signif
display "Curva de especificaciones: " _N " variantes; CAAR entre " %6.4f `mn' " y " %6.4f `mx' "; " %3.0f 100*r(mean) "% con |t| > 1.96"
