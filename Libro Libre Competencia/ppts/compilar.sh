#!/bin/bash
# Compila todas las presentaciones de esta carpeta (requiere xelatex y latexmk).
cd "$(dirname "$0")"
for f in *.tex; do
  [ "$f" = "preambulo.tex" ] && continue
  latexmk -xelatex -interaction=nonstopmode -halt-on-error "$f" >/dev/null 2>&1 && echo "OK  $f" || echo "ERROR $f"
done
latexmk -c >/dev/null 2>&1
