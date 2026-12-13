# Guía de estudios empíricos: el orden de un buen estudio

Material de estudio, en español, sobre cómo **ordenar** un estudio empírico: eventos, diferencias en diferencias,
control sintético, regresión discontinua, demanda (logit, nested logit, BLP), concentración y fusiones.
Todo es HTML estático: se abre en el computador o en el celular, sin servidor ni dependencias.

## Qué hay
| Archivo | Contenido |
|---|---|
| `index.html` | Presentación de 26 diapositivas: el orden universal de 10 pasos, árbol de decisión, **fichas de implementación** (tratado, control, qué se compara, datos mínimos, supuesto), cada método con su resultado, robustez, errores clásicos y fuentes |
| `codigo.html` | Visor de código prototipo en **Python, R y Stata**, con botón de copiar; legible desde el celular |
| `code/`, `code_R/`, `code_stata/` | Los mismos scripts como archivos ejecutables |
| `code/09_…` a `code/17_…` | Nueve scripts adicionales, **solo en Python**, que acompañan las clases de abajo (ver «Clases complementarias») |
| `build.py` | Regenera `codigo.html` desde los scripts (`python3 build.py`) |

Los datos son **simulados** (con verdad conocida), para ver qué recupera cada método. No hay datos reales ni confidenciales.

## Clases complementarias (diapositivas beamer)
En `../Libro Libre Competencia/ppts/` hay nueve clases con su PDF y su fuente `.tex`; cada una tiene un script de simulación en `code/`.
Todas usan datos o juegos simulados y sus conclusiones valen solo para el diseño simulado.

| Clase (`ppts/`) | Script | Tema |
|---|---|---|
| `puente_logit_mixto` | `09_puente_logit_nested_mixto.py` | Del logit al nested, probit y logit mixto; desvíos y GUPPI |
| `micro_datos_ceros` | `10_micro_datos_y_ceros.py` | Ceros en participaciones y micro-momentos |
| `blp_identificacion` | `11_blp_instrumentos_diagnosticos.py` | Instrumentos BLP, instrumentos débiles, diferenciación (requiere `pyblp`) |
| `contraste_conducta` | `12_contraste_de_conducta.py` | Contraste de conducta (Rivers–Vuong, Backus–Conlon–Sinkinson) |
| `traspaso_retrospectiva` | `13_traspaso_y_fusion_retrospectiva.py` | Matriz de traspaso, UPP a precios, retrospectiva con diferencias en diferencias |
| `juegos_subjuegos_senalizacion` | `14_juegos_subjuegos_y_senalizacion.py` | Subjuegos, compromiso (Dixit) y señalización |
| `costos_rivales_entrada` | `15_costos_rivales_y_entrada.py` | Elevar costos de rivales y sobreentrada |
| `efectos_coordinados` | `16_efectos_coordinados_fusiones.py` | Factor de descuento crítico en fusiones |
| `regresion_discontinua` | `17_rd_moderno_cattaneo.py` | RD moderno: ancho de banda, IC robusto con corrección de sesgo (CCT), fuzzy y manipulación |

Para compilar una clase: `cd "Libro Libre Competencia/ppts" && latexmk -xelatex <clase>.tex` (usa `preambulo.tex`, tema metropolis).

## Enlaces a la teoría
Las fichas y el "Mapa de la teoría" enlazan con los capítulos de dos libros HTML hermanos (`../Libro Libre Competencia/` y
`../Economía y Magíster/Inferencia Causal/`). Los enlaces funcionan al abrir desde la carpeta `HTML/` del computador.
Para que funcionen en la web o en el celular, publica también esos libros y cambia las dos bases del objeto `LIBROS` al inicio del script de `index.html`.

## Cómo correrlo
```bash
cd code
python3 01_event_study_financiero.py        # numpy, pandas, scipy, matplotlib
python3 06_nested_logit_blp_pyblp.py        # además: pip install pyblp
python3 14_juegos_subjuegos_y_senalizacion.py   # 09-16: numpy (algunos scipy); el 11 usa además pandas y pyblp
Rscript code_R/02_did_event_study_escalonado.R   # opcional: did, fixest, HonestDiD, Synth, rdrobust, rddensity
# Stata: do code_stata/02_did_event_study_escalonado.do   (ver code_stata/00_instalar_paquetes.do)
```

## Publicarlo en GitHub Pages
1. Crea un repositorio y sube esta carpeta tal cual.
2. En *Settings → Pages*, elige la rama `main` y la carpeta raíz.
3. Abre `https://<usuario>.github.io/<repositorio>/` (en el celular funciona igual).
El archivo `.nojekyll` evita que GitHub procese el sitio.

## Referencias principales
Roth, Sant'Anna, Bilinski y Poe (2023); Baker, Callaway, Cunningham, Goodman-Bacon y Sant'Anna (2025); Callaway y Sant'Anna (2021);
Rambachan y Roth (2023); MacKinlay (1997); Kothari y Warner (2007); Abadie, Diamond y Hainmueller (2010) y Abadie (2021);
Lee y Lemieux (2010); Calonico, Cattaneo y Titiunik (2014); Berry, Levinsohn y Pakes (1995); Nevo (2000); Conlon y Gortmaker (2020);
Cunningham, *Causal Inference: The Mixtape*. Las referencias vienen de búsquedas puntuales: verifica la versión publicada antes de citar.

## Aviso
Material didáctico. Los resultados numéricos salen de simulaciones y no reproducen los de los artículos citados.
Licencias (definidas en la raíz del repositorio publicado): código bajo MIT y contenido bajo CC BY 4.0.
