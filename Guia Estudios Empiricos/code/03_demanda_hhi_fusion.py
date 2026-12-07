"""
03 · Concentración, demanda logit con instrumentos y simulación de fusión
=========================================================================
Referencias: Nevo (2000, "A practitioner's guide to BLP"), Berry (1994), Berry-Levinsohn-Pakes (1995),
Conlon-Gortmaker (2020, "Best practices ... PyBLP"), Miller-Weinberg (2017), Ashenfelter-Hosken-Weinberg
(retrospectivas de fusiones), Farrell-Shapiro (2010, UPP). Paquete: `pyblp` (siguiente paso natural).

ORDEN GUÍA:
  1. Mercado relevante y unidad (mercado = ciudad-mes, producto = marca-presentación); definir el bien externo
  2. Datos mínimos: participaciones s_jt (cantidades / tamaño de mercado), precios p_jt, características x_jt,
     costos / shifters de costo z_jt (instrumentos), estructura de propiedad
  3. Concentración: HHI, delta HHI (filtro, NO prueba de daño)
  4. Demanda: inversión de Berry ln(s_j/s_0) = x'b - a p + xi; OLS vs 2SLS (p es endógeno)
  5. Elasticidades, razones de desvío, márgenes implícitos (FOC Bertrand)
  6. Presión de precios: GUPPI/UPP; simulación de fusión con costos fijos
  7. Robustez: instrumentos alternativos, anidamiento (nested logit), pass-through, eficiencias
Los datos son simulados; con ellos se ve cuánto sesga el OLS y que 2SLS recupera el parámetro verdadero.
"""
import numpy as np, pandas as pd

rng = np.random.default_rng(3)
ALPHA_TRUE, BETA_TRUE = 2.0, 1.0

# ------------------------------------------------------------ 1-2. DATOS (contrato: DataFrame largo mercado x producto)
def simular(M=400, J=4):
    rows = []
    for m in range(M):
        x = rng.normal(0, 1, J); w = rng.normal(0, 1, J)          # w = shifter de costo (instrumento)
        xi = rng.normal(0, 1.2, J)
        c = 1.0 + 0.4 * w + 0.3 * x + rng.normal(0, 0.5, J)   # costo con shock no observado
        p = c + 0.5 + 0.3 * xi                                      # precio reacciona a xi: endógeno
        for _ in range(60):                                         # resuelve equilibrio Bertrand aprox.
            d = BETA_TRUE * x - ALPHA_TRUE * p + xi
            s = np.exp(d) / (1 + np.exp(d).sum())
            p = c + 1 / (ALPHA_TRUE * (1 - s))
        d = BETA_TRUE * x - ALPHA_TRUE * p + xi
        s = np.exp(d) / (1 + np.exp(d).sum())
        for j in range(J):
            rows.append(dict(m=m, j=j, s=s[j], p=p[j], x=x[j], w=w[j], dueno=[0, 0, 1, 2][j]))
    df = pd.DataFrame(rows)
    df["s0"] = 1 - df.groupby("m").s.transform("sum")
    df["y"] = np.log(df.s) - np.log(df.s0)
    # instrumentos tipo BLP: suma de w de los rivales en el mercado
    df["w_riv"] = df.groupby("m").w.transform("sum") - df.w
    return df

# ------------------------------------------------------------ 3. HHI
def hhi(df, dueno_col="dueno"):
    """HHI con participaciones entre las empresas (sin bien externo), en puntos 0-10000."""
    out = []
    for m, g in df.groupby("m"):
        sh = g.groupby(dueno_col).s.sum(); sh = sh / sh.sum()
        out.append((sh ** 2).sum() * 1e4)
    return np.array(out)

def hhi_post(df, a=1, b=2):
    d2 = df.copy(); d2.loc[d2.dueno == b, "dueno"] = a
    return hhi(d2)

# ------------------------------------------------------------ 4. 2SLS manual
def tsls(y, X, Z):
    Pz = Z @ np.linalg.solve(Z.T @ Z, Z.T @ X)
    b = np.linalg.solve(Pz.T @ X, Pz.T @ y)
    u = y - X @ b
    V = np.linalg.inv(Pz.T @ X) @ (Pz.T * u ** 2) @ Pz @ np.linalg.inv(X.T @ Pz)   # robusta a heteroscedasticidad
    return b, np.sqrt(np.diag(V)), u

def estimar(df):
    y = df.y.values; one = np.ones(len(df))
    X = np.c_[one, df.x.values, df.p.values]
    b_ols = np.linalg.lstsq(X, y, rcond=None)[0]
    Z = np.c_[one, df.x.values, df.w.values, df.w_riv.values]
    b_iv, se_iv, u = tsls(y, X, Z)
    # primera etapa: F de instrumentos excluidos
    Zr = np.c_[one, df.x.values]; p = df.p.values
    rss_r = ((p - Zr @ np.linalg.lstsq(Zr, p, rcond=None)[0]) ** 2).sum()
    rss_u = ((p - Z @ np.linalg.lstsq(Z, p, rcond=None)[0]) ** 2).sum()
    F = ((rss_r - rss_u) / 2) / (rss_u / (len(p) - Z.shape[1]))
    return b_ols, b_iv, se_iv, u, F

# ------------------------------------------------------------ 5-6. Elasticidades, desvío, GUPPI y fusión
def markup_bertrand(s, alpha, own):
    Om = (own[:, None] == own[None, :]).astype(float)
    A = alpha * np.outer(s, s); np.fill_diagonal(A, -alpha * s * (1 - s))     # ds_j/dp_k
    return -np.linalg.solve(Om * A, s)

def simular_fusion(df, b_iv, u, a=1, b=2):
    alpha = -b_iv[2]; bx = b_iv[1]; c0 = b_iv[0]
    res = []
    for m, g in df.groupby("m"):
        x, p0, s0v, own = g.x.values, g.p.values, g.s.values, g.dueno.values
        xi = u[g.index.values]                     # xi estimado (residuo estructural)
        mk0 = markup_bertrand(s0v, alpha, own); c = p0 - mk0
        own1 = own.copy(); own1[own1 == b] = a
        p = p0.copy()
        for _ in range(500):
            d = c0 + bx * x - alpha * p + xi
            s = np.exp(d) / (1 + np.exp(d).sum())
            p_new = c + markup_bertrand(s, alpha, own1)
            if np.max(np.abs(p_new - p)) < 1e-10: break
            p = 0.5 * p + 0.5 * p_new
        ia, ib = np.where(own == a)[0][0], np.where(own == b)[0][0]
        D_ab = s0v[ib] / (1 - s0v[ia])                                          # razón de desvío a -> b
        guppi = D_ab * (p0[ib] - c[ib]) / p0[ia]
        res.append(dict(m=m, dp=(p[ia] / p0[ia] - 1), guppi=guppi, D_ab=D_ab))
    return pd.DataFrame(res)

if __name__ == "__main__":
    df = simular()
    print(f"Mercados: {df.m.nunique()}, observaciones: {len(df)}")
    h0, h1 = hhi(df), hhi_post(df)
    print(f"HHI pre medio {h0.mean():.0f}, post {h1.mean():.0f}, delta medio {(h1 - h0).mean():.0f}  (filtro, no veredicto)")
    b_ols, b_iv, se_iv, u, F = estimar(df)
    print(f"\nCoeficiente de precio (verdad = -{ALPHA_TRUE}):  OLS {b_ols[2]:.3f}  |  2SLS {b_iv[2]:.3f} (ee {se_iv[2]:.3f})")
    print(f"F de primera etapa (instrumentos excluidos): {F:.1f}  (regla práctica >10; mejor >20-100)")
    r = simular_fusion(df, b_iv, u)
    print(f"\nFusión de los dueños 1 y 2 (productos 2 y 3): variación de precio simulada del producto 2: mediana {r.dp.median():.2%}, "
          f"media {r.dp.mean():.2%}, p10-p90 {r.dp.quantile(.1):.2%} a {r.dp.quantile(.9):.2%}")
    print(f"Razón de desvío media {r.D_ab.mean():.3f}; GUPPI medio {r.guppi.mean():.3f}")
    print("Nota: con logit simple los desvíos son proporcionales a participaciones (IIA); usa nested logit o BLP (pyblp) para patrones realistas.")
