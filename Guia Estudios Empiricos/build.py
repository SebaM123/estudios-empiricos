#!/usr/bin/env python3
"""Genera codigo.html (visor de código en Python, R y Stata, legible en el celular) a partir de code/, code_R/ y code_stata/.
Uso: python3 build.py   (sin dependencias externas). Vuelve a correrlo cada vez que cambies un script."""
import html, json, os, re
ROOT = os.path.dirname(os.path.abspath(__file__))
TEMAS = [
    ("00", "Esqueleto universal", "Plantilla de 10 pasos con puertas de control"),
    ("01", "Estudio de eventos financiero", "Retornos anormales, CAR, test BMP, placebo, curva de especificaciones"),
    ("02", "DiD y event study escalonado", "TWFE vs Callaway-Sant'Anna, pre-tendencias, HonestDiD, placebo"),
    ("03", "HHI, logit y fusión", "Concentración, demanda con instrumentos, GUPPI, simulación de fusión"),
    ("04", "Control sintético", "Pesos de donantes, brecha, placebos en el espacio"),
    ("05", "Regresión discontinua", "Local lineal, sensibilidad, donut, densidad, placebos"),
    ("06", "Nested logit y BLP", "pyblp (Python); nested por 2SLS (R, Stata)"),
    ("07", "Ejemplos canónicos simulados", "DiD 2x2, RDD de elecciones, control sintético"),
    ("08", "Ejemplos estilo Clarke", "Experimento, IPW/doble robustez, IV-LATE, RDD difuso, potencia, cuantiles, double ML"),
    ("09", "Puente logit, nested y mixto", "IIA, desvíos y GUPPI según el modelo (solo Python; acompaña la PPT puente_logit_mixto)"),
    ("10", "Micro-datos y ceros", "Micro-momentos con encuesta y sesgo de los atajos con participaciones cero (solo Python; acompaña la PPT micro_datos_ceros)"),
    ("11", "BLP: instrumentos y diagnósticos", "Monte Carlo con pyblp: BLP, diferenciación, óptimos; frontera y primera etapa (solo Python; acompaña la PPT blp_identificacion)"),
    ("12", "Contraste de conducta", "Pesos de beneficio kappa, contraste escalar Rivers-Vuong y poder con instrumentos débiles (solo Python; acompaña la PPT contraste_conducta)"),
    ("13", "Traspaso y fusión retrospectiva", "Matriz de traspaso, UPP a precios, y diferencias en diferencias para una fusión (solo Python; acompaña la PPT traspaso_retrospectiva)"),
    ("14", "Juegos: subjuegos y señalización", "Inducción hacia atrás, compromiso por capacidad y precio límite con criterio intuitivo (solo Python; acompaña la PPT juegos_subjuegos_senalizacion)"),
    ("15", "Costos de rivales y entrada", "Elevar costos de rivales (Cournot, dominante con franja) y sobreentrada con costo hundido (solo Python; acompaña la PPT costos_rivales_entrada)"),
    ("16", "Efectos coordinados", "Factor de descuento crítico en Cournot y Bertrand, simetría y frecuencia de interacción (solo Python; acompaña la PPT efectos_coordinados)"),
    ("17", "RD moderno (Cattaneo)", "Cobertura del IC convencional vs. robusto con corrección de sesgo, RD fuzzy y manipulación (solo Python; acompaña la PPT regresion_discontinua)"),
]
LANG = [("Python", "code", ".py"), ("R", "code_R", ".R"), ("Stata", "code_stata", ".do")]
def buscar(carpeta, num, ext):
    d = os.path.join(ROOT, carpeta)
    if not os.path.isdir(d): return None
    for f in sorted(os.listdir(d)):
        if f.startswith(num + "_") and f.endswith(ext): return os.path.join(d, f)
    # R tiene 07 = BLP a mano; lo mostramos junto al 06
    if carpeta == "code_R" and num == "06":
        for f in sorted(os.listdir(d)):
            if f.startswith("07_") and f.endswith(ext): return os.path.join(d, f)
    return None
datos = []
for num, titulo, desc in TEMAS:
    archivos = {}
    for lang, carpeta, ext in LANG:
        p = buscar(carpeta, num, ext)
        if p:
            parts = [(os.path.basename(p), open(p, encoding="utf-8").read())]
            if carpeta == "code_R" and num == "06":                    # nested (06) y BLP a mano (07) en R
                q = os.path.join(ROOT, carpeta, "06_nested_logit.R")
                if os.path.exists(q): parts.insert(0, ("06_nested_logit.R", open(q, encoding="utf-8").read()))
            archivos[lang] = parts
    datos.append(dict(num=num, titulo=titulo, desc=desc, archivos=archivos))
tpl = open(os.path.join(ROOT, "plantilla_codigo.html"), encoding="utf-8").read()
out = tpl.replace("/*DATOS*/[]", json.dumps(datos, ensure_ascii=False).replace("</", "<\\/"))
open(os.path.join(ROOT, "codigo.html"), "w", encoding="utf-8").write(out)
print("codigo.html generado:", sum(len(v) for d in datos for v in d["archivos"].values()), "archivos de código,", round(len(out) / 1024), "KB")
