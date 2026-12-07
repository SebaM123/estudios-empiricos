# Guía de estudios empíricos: el orden de un buen estudio

Material de estudio, en español, sobre cómo **ordenar** un estudio empírico: eventos, diferencias en diferencias,
control sintético, regresión discontinua, demanda (logit, nested logit, BLP), concentración y fusiones.
Todo es HTML estático: se abre en el computador o en el celular, sin servidor ni dependencias.

## Qué hay
| Archivo | Contenido |
|---|---|
| `index.html` | Presentación de 25 diapositivas: el orden universal de 10 pasos, árbol de decisión, **fichas de implementación** (tratado, control, qué se compara, datos mínimos, supuesto), cada método con su resultado, robustez, errores clásicos y fuentes |
| `codigo.html` | Visor de código prototipo en **Python, R y Stata**, con botón de copiar; legible desde el celular |
| `code/`, `code_R/`, `code_stata/` | Los mismos scripts como archivos ejecutables |
| `build.py` | Regenera `codigo.html` desde los scripts (`python3 build.py`) |

Los datos son **simulados** (con verdad conocida), para ver qué recupera cada método. No hay datos reales ni confidenciales.

## Enlaces a la teoría
Las fichas y el "Mapa de la teoría" enlazan con los capítulos de dos libros HTML hermanos (`../Libro Libre Competencia/` y
`../Economía y Magíster/Inferencia Causal/`). Los enlaces funcionan al abrir desde la carpeta `HTML/` del computador.
Para que funcionen en la web o en el celular, publica también esos libros y cambia las dos bases del objeto `LIBROS` al inicio del script de `index.html`.

## Cómo correrlo
```bash
cd code
python3 01_event_study_financiero.py        # numpy, pandas, scipy, matplotlib
python3 06_nested_logit_blp_pyblp.py        # además: pip install pyblp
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
No se incluye licencia: elige una (por ejemplo MIT para el código y CC BY para los textos) antes de hacerlo público.
