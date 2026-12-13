#!/usr/bin/env python3
"""Convierte main.tex (+ capítulos) en un HTML autocontenido: 'Inferencia Causal.html'.

Uso:   python3 build_html.py
Requiere: pandoc en el PATH. Las fórmulas se renderizan con MathJax (necesita internet al abrir el HTML).
Cada vez que edites los .tex, vuelve a correr este script.
"""
import re, subprocess, html, sys, tempfile, pathlib

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / "Inferencia Causal.html"

# ----------------------------------------------------------------------------
# 1. Aplanar el LaTeX
# ----------------------------------------------------------------------------
main = (HERE / "main.tex").read_text()
front = main.split(r"\frontmatter")[1].split(r"\tableofcontents")[0].replace(r"\maketitle", "")
body = main.split(r"\mainmatter")[1].split(r"\end{document}")[0]
body = re.sub(r"\\input\{([^}]+)\}", lambda m: (HERE / (m.group(1) + ".tex")).read_text(), body)
src = front + body

# código
src = src.replace(r"\begin{stata}", r"\begin{lstlisting}[language=Stata]").replace(r"\end{stata}", r"\end{lstlisting}")
src = src.replace(r"\begin{rcode}", r"\begin{lstlisting}[language=R]").replace(r"\end{rcode}", r"\end{lstlisting}")

# ----------------------------------------------------------------------------
# 2. Numeración propia (capítulos, secciones, teoremas) y referencias cruzadas
# ----------------------------------------------------------------------------
ch = 0
sec = 0
sub = 0
appendix = False
counters = {"supuesto": 0, "definicion": 0, "resultado": 0}
names = {"supuesto": "Supuesto", "definicion": "Definición", "resultado": "Resultado"}
labels = {}
out_lines = []
cur_num = ""


def chap_label(n):
    return chr(ord("A") + n - 1) if appendix else str(n)


for line in src.split("\n"):
    if r"\appendix" in line:
        appendix = True
        ch = 0
        continue
    m = re.match(r"\\chapter\{(.*?)\}\s*(\\label\{([^}]+)\})?\s*$", line)
    if m:
        ch += 1
        sec = sub = 0
        counters = {k: 0 for k in counters}
        num = chap_label(ch)
        title = m.group(1)
        prefix = "Apéndice " if appendix else "Capítulo "
        out_lines.append(r"\chapter*{⟦" + prefix + num + r"⟧ " + title + "}")
        if m.group(3):
            labels[m.group(3)] = num
            out_lines.append(r"\label{" + m.group(3) + "}")
        continue
    m = re.match(r"\\section\{(.*?)\}\s*(\\label\{([^}]+)\})?\s*$", line)
    if m:
        sec += 1
        sub = 0
        num = f"{chap_label(ch)}.{sec}"
        out_lines.append(r"\section*{⟦" + num + r"⟧ " + m.group(1) + "}")
        if m.group(3):
            labels[m.group(3)] = num
            out_lines.append(r"\label{" + m.group(3) + "}")
        continue
    m = re.match(r"\\subsection\{(.*)\}\s*$", line)
    if m:
        sub += 1
        out_lines.append(r"\subsection*{⟦" + f"{chap_label(ch)}.{sec}.{sub}" + r"⟧ " + m.group(1) + "}")
        continue
    m = re.match(r"\\subsubsection\{(.*)\}\s*$", line)
    if m:
        out_lines.append(r"\subsubsection*{" + m.group(1) + "}")
        continue
    # cajas y teoremas
    m = re.match(r"\\begin\{(cuando|ojo|idea)\}(\[(.*)\])?\s*(.*)$", line)
    if m:
        default = {"cuando": "Cuándo usarlo", "ojo": "Ojo", "idea": "Idea clave"}[m.group(1)]
        title = m.group(3) or default
        out_lines.append(r"\begin{" + m.group(1) + "}")
        out_lines.append("")
        out_lines.append("§§" + title + "§§")
        out_lines.append("")
        if m.group(4):
            out_lines.append(m.group(4))
        continue
    m = re.match(r"\\begin\{(supuesto|definicion|resultado)\}(\[(.*)\])?\s*(.*)$", line)
    if m:
        env = m.group(1)
        counters[env] += 1
        num = f"{chap_label(ch)}.{counters[env]}"
        title = f"{names[env]} {num}" + (f" ({m.group(3)})" if m.group(3) else "")
        out_lines.append(r"\begin{" + env + "}")
        out_lines.append("")
        out_lines.append("§§" + title + "§§")
        out_lines.append("")
        lm = re.search(r"\\label\{([^}]+)\}", line)
        if m.group(4):
            out_lines.append(re.sub(r"\\label\{[^}]+\}", "", m.group(4)))
        continue
    lm = re.match(r"\s*\\label\{([^}]+)\}\s*$", line)
    if lm and counters and any(counters.values()):
        # etiqueta dentro de un supuesto: asociar al último
        labels[lm.group(1)] = f"{chap_label(ch)}.{max(counters.values())}"
        continue
    out_lines.append(line)

src = "\n".join(out_lines)
src = re.sub(r"\\label\{(sup:[^}]+)\}", "", src)
src = re.sub(r"\\ref\{([^}]+)\}", lambda m: r"\hyperref[" + m.group(1) + "]{" + labels.get(m.group(1), "?") + "}", src)

preamble = r"""\documentclass{book}
\usepackage{amsmath,amssymb}
\newcommand{\E}{\mathbb{E}}\renewcommand{\Pr}{\mathbb{P}}
\newcommand{\ind}[1]{\mathbb{1}\{#1\}}\newcommand{\indep}{\perp\!\!\!\perp}
\newcommand{\ATT}{\mathrm{ATT}}\newcommand{\ATE}{\mathrm{ATE}}\newcommand{\ATU}{\mathrm{ATU}}
\newcommand{\LATE}{\mathrm{LATE}}\newcommand{\ITT}{\mathrm{ITT}}\newcommand{\CATE}{\mathrm{CATE}}
\newcommand{\Var}{\mathrm{Var}}\newcommand{\Cov}{\mathrm{Cov}}
\begin{document}
"""
tmp = pathlib.Path(tempfile.mkdtemp()) / "flat.tex"
tmp.write_text(preamble + src + "\n\\end{document}\n")

raw = subprocess.run(
    ["pandoc", str(tmp), "-f", "latex", "-t", "html5", "--mathjax", "--wrap=none"],
    capture_output=True, text=True, check=True,
).stdout

# ----------------------------------------------------------------------------
# 3. Post-procesamiento del HTML
# ----------------------------------------------------------------------------
# títulos de caja
def box(m):
    cls, title, rest = m.group(1), m.group(2), m.group(3)
    return f'<div class="box {cls}"><div class="box-title">{title}</div>{rest}</div>'

raw = re.sub(r'<div class="(cuando|ojo|idea|supuesto|definicion|resultado)">\s*<p>§§(.*?)§§</p>(.*?)</div>',
             box, raw, flags=re.S)

# números de sección
def num_heading(m):
    tag, attrs, num, title = m.group(1), m.group(2), m.group(3), m.group(4)
    return f'<{tag}{attrs}><span class="secnum">{num}</span>{title}</{tag}>'

raw = re.sub(r'<(h[1-4])([^>]*)>⟦(.*?)⟧ (.*?)</\1>', num_heading, raw, flags=re.S)
raw = raw.replace('class="unnumbered"', "")
# tablas con scroll
raw = raw.replace("<table", '<div class="table-wrap"><table').replace("</table>", "</table></div>")
# marcar el primer h1 («Cómo usar este apunte»)
raw = re.sub(r'<h1 id="cómo-usar-este-apunte">', '<h1 id="intro">', raw)

# TOC a partir de los encabezados
toc = []
for m in re.finditer(r'<(h1|h2)\s+id="([^"]+)"[^>]*>(.*?)</\1>', raw, flags=re.S):
    tag, hid, inner = m.groups()
    if "mapa-rápido" in hid:
        continue
    txt = re.sub(r"<span class=\"secnum\">(.*?)</span>", r'<b>\1</b> ', inner)
    txt = re.sub(r"<span class=\"math[^>]*>(.*?)</span>", lambda m: re.sub(r"\\\\\(|\\\\\)|\\\\times|\\\\ ", lambda q: "\u00d7" if "times" in q.group(0) else "", m.group(1)).replace("\\times","\u00d7").replace("\\(","").replace("\\)",""), txt)
    toc.append((tag, hid, txt))
toc_html = []
open_ch = False
for tag, hid, txt in toc:
    if tag == "h1":
        if open_ch:
            toc_html.append("</ul></li>")
        toc_html.append(f'<li class="ch"><a href="#{hid}">{txt}</a><ul>')
        open_ch = True
    else:
        toc_html.append(f'<li><a href="#{hid}">{txt}</a></li>')
if open_ch:
    toc_html.append("</ul></li>")
toc_html = "<ul>" + "".join(toc_html) + "</ul>"

import base64, mimetypes
def embed(m):
    f = HERE / m.group(1)
    if not f.exists():
        return m.group(0)
    mt = mimetypes.guess_type(str(f))[0] or "image/png"
    return 'src="data:%s;base64,%s"' % (mt, base64.b64encode(f.read_bytes()).decode())
# figuras con variante oscura: se emiten dos <img> y el CSS muestra la del tema activo
def pair(m):
    tag=m.group(0); base=m.group(1)
    if (HERE / (base+"_dark.png")).exists():
        light=tag.replace('class="','class="img-light ',1) if 'class="' in tag else tag.replace('<img','<img class="img-light"',1)
        dark=(tag.replace('class="','class="img-dark ',1) if 'class="' in tag else tag.replace('<img','<img class="img-dark"',1)).replace(base+".png",base+"_dark.png")
        return light+dark
    return tag
raw = re.sub(r'<img[^>]*src="(fig_[A-Za-z0-9_]+)\.png"[^>]*>', pair, raw)
raw = re.sub(r'src="([^"]+\.(?:png|jpg|jpeg|gif|svg))"', embed, raw)

page = open(HERE / "html_template.html").read()
fc = (HERE / "flowchart.html").read_text()
marker = '<h3  id="escenarios-según-el-tratamiento"'
if marker in raw:
    raw = raw.replace(marker, fc + "\n" + marker, 1)
else:
    print("WARN: marcador del diagrama no encontrado")
page = page.replace("{{TOC}}", toc_html).replace("{{BODY}}", raw)
sims = (HERE / "sims_ic.js").read_text()
page = page.replace("</body>", "<script>\n" + sims + "\n</script>\n</body>", 1)
OUT.write_text(page)
print("OK ->", OUT, f"({len(page)//1024} KB)")
