"""
00 · ESQUELETO UNIVERSAL de un estudio empírico (evento, DiD, demanda, fusión)
==============================================================================
Copia este archivo para cada estudio nuevo. Cada paso es una función con su "puerta" (assert) que
obliga a no avanzar si el paso anterior está mal. Los scripts 01, 02 y 03 son implementaciones concretas.

Orden:  P1 pregunta -> P2 datos y unidad -> P3 tratados -> P4 controles -> P5 supuestos y diseño
        -> P6 estimación principal -> P7 diagnósticos -> P8 robustez -> P9 magnitud e interpretación -> P10 reporte
"""
from dataclasses import dataclass, field
import pandas as pd, numpy as np

@dataclass
class Estudio:
    # P1 -- escribe esto ANTES de abrir datos
    pregunta: str = "¿Qué efecto causal tiene X sobre Y, para quién, en qué horizonte?"
    parametro: str = "ATT / CAR / elasticidad / cambio de precio (elige uno y defínelo)"
    unidad: str = "empresa | tienda | mercado-mes | producto-mercado"
    frecuencia: str = "diaria | semanal | mensual | anual"
    fecha_tratamiento: str = "qué día/mes se entera o se aplica (anuncio vs. efectividad)"
    tratados: str = "regla de asignación escrita en una frase"
    controles: str = "nunca tratados | aún no tratados | sintéticos | pares de la industria"
    supuestos: list = field(default_factory=lambda: ["tendencias paralelas", "no anticipación", "SUTVA / sin derrames"])
    notas: list = field(default_factory=list)

# P2 -----------------------------------------------------------------------------------------------
def p2_datos(df: pd.DataFrame, unidad: str, tiempo: str):
    assert not df.duplicated([unidad, tiempo]).any(), "duplicados unidad-tiempo"
    n = df.groupby(unidad)[tiempo].nunique()
    print(f"unidades {df[unidad].nunique()}, períodos {df[tiempo].nunique()}, balanceado = {n.nunique() == 1}")
    print("faltantes por columna:\n", df.isna().mean().round(3).to_string())
    return df

# P3 -----------------------------------------------------------------------------------------------
def p3_tratados(df, unidad, tiempo, regla):
    """regla(df) -> Serie de fecha de tratamiento por unidad (NaN/inf = nunca tratado). Guarda la 'cohorte' g."""
    g = regla(df)
    print("Cohortes:\n", g.value_counts(dropna=False).sort_index().to_string())
    assert g.notna().sum() > 0, "sin tratados"
    return g

# P4 -----------------------------------------------------------------------------------------------
def p4_controles(df, g, covariables):
    """Balance de covariables PRE entre tratados y controles (diferencia estandarizada; |d|>0.25 es señal de alerta)."""
    tr = df[df[g.name].notna()]; ct = df[df[g.name].isna()]
    for c in covariables:
        d = (tr[c].mean() - ct[c].mean()) / np.sqrt((tr[c].var() + ct[c].var()) / 2)
        print(f"  {c}: dif. estandarizada = {d:.2f}")

# P5-P10 son las funciones concretas de los scripts 01 (evento), 02 (DiD) y 03 (demanda/fusión).
# Checklist de reporte (P10): ¿gráfico principal? ¿magnitud en unidades económicas? ¿intervalo? ¿qué NO se puede decir?
