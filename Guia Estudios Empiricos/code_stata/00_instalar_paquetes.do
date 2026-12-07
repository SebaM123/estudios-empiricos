* 00 · Paquetes de Stata usados en esta guía (se instalan una vez)
* ssc install reghdfe, replace     // efectos fijos de alta dimensión (requiere ftools)
* ssc install ftools, replace
* ssc install csdid, replace        // Callaway-Sant'Anna (requiere drdid)
* ssc install drdid, replace
* ssc install eventstudyinteract, replace   // Sun-Abraham
* ssc install avar, replace
* ssc install did_imputation, replace       // Borusyak-Jaravel-Spiess
* ssc install honestdid, replace            // Rambachan-Roth (o: net install honestdid, from(https://raw.githubusercontent.com/mcaceresb/stata-honestdid/main))
* ssc install synth, replace all    // control sintético
* net install synth_runner, from(https://raw.githubusercontent.com/bquistorff/synth_runner/master/) replace   // NO está en SSC; placebos e inferencia
* ssc install rdrobust, replace
* net install rddensity, from(https://raw.githubusercontent.com/rdpackages/rddensity/master/stata) replace
* ssc install estout, replace
