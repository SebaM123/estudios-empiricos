# 03 · HHI, demanda logit con instrumentos y simulación de fusión (R base). Ver code/03_demanda_hhi_fusion.py
# Referencias: Nevo (2000), Berry (1994), Farrell-Shapiro (2010), Miller-Weinberg (2017).
# Paquetes de referencia: AER::ivreg o fixest::feols (2SLS), `BLPestimatoR` (BLP en R). Aquí: base R.
# ORDEN: 1 mercado y unidad | 2 datos mínimos | 3 HHI | 4 demanda (Berry, 2SLS) | 5 desvíos y márgenes | 6 GUPPI y fusión | 7 robustez
set.seed(3); ALPHA <- 2; BETA <- 1
simular <- function(M = 400, J = 4) {
  do.call(rbind, lapply(1:M, function(m) {
    x <- rnorm(J); w <- rnorm(J); xi <- rnorm(J, 0, 1.2); c <- 1 + .4 * w + .3 * x + rnorm(J, 0, .5); p <- c + .5 + .3 * xi
    for (k in 1:60) { d <- BETA * x - ALPHA * p + xi; s <- exp(d) / (1 + sum(exp(d))); p <- c + 1 / (ALPHA * (1 - s)) }
    d <- BETA * x - ALPHA * p + xi; s <- exp(d) / (1 + sum(exp(d)))
    data.frame(m = m, j = 1:J, s = s, p = p, x = x, w = w, dueno = c(0, 0, 1, 2), s0 = 1 - sum(s))
  }))
}
df <- simular(); df$y <- log(df$s) - log(df$s0)
df$w_riv <- ave(df$w, df$m, FUN = sum) - df$w
hhi <- function(df, own = "dueno") mean(sapply(split(df, df$m), function(g) { sh <- tapply(g$s, g[[own]], sum); sh <- sh / sum(sh); sum(sh^2) * 1e4 }))
h0 <- hhi(df); d2 <- df; d2$dueno[d2$dueno == 2] <- 1; h1 <- hhi(d2)
cat(sprintf("HHI pre medio %.0f, post %.0f, delta %.0f  (filtro, no veredicto)\n", h0, h1, h1 - h0))

tsls <- function(y, X, Z) { Pz <- Z %*% solve(crossprod(Z), crossprod(Z, X)); b <- solve(crossprod(Pz, X), crossprod(Pz, y))
  u <- y - X %*% b; V <- solve(crossprod(Pz, X)) %*% crossprod(Pz * drop(u), Pz * drop(u)) %*% solve(crossprod(X, Pz)); list(b = drop(b), se = sqrt(diag(V)), u = drop(u)) }
X <- cbind(1, df$x, df$p); Z <- cbind(1, df$x, df$w, df$w_riv)
b_ols <- solve(crossprod(X), crossprod(X, df$y)); iv <- tsls(df$y, X, Z)
Zr <- Z[, 1:2]; rss <- function(Zm) sum(lm.fit(Zm, df$p)$residuals^2); F <- ((rss(Zr) - rss(Z)) / 2) / (rss(Z) / (nrow(df) - 4))
cat(sprintf("Precio (verdad -%.1f): OLS %.3f | 2SLS %.3f (ee %.3f) | F primera etapa %.0f\n", ALPHA, b_ols[3], iv$b[3], iv$se[3], F))

markup <- function(s, alpha, own) { Om <- outer(own, own, "=="); A <- alpha * outer(s, s); diag(A) <- -alpha * s * (1 - s); -solve(Om * A, s) }
fusion <- function(df, iv, a = 1, b = 2) {
  alpha <- -iv$b[3]; bx <- iv$b[2]; c0 <- iv$b[1]
  do.call(rbind, lapply(split(seq_len(nrow(df)), df$m), function(ix) {
    g <- df[ix, ]; xi <- iv$u[ix]; own <- g$dueno; mk0 <- markup(g$s, alpha, own); cc <- g$p - mk0
    own1 <- own; own1[own1 == b] <- a; p <- g$p
    ok <- tryCatch({ for (k in 1:500) { d <- c0 + bx * g$x - alpha * p + xi; s <- exp(d) / (1 + sum(exp(d))); pn <- cc + markup(s, alpha, own1)
      if (max(abs(pn - p)) < 1e-10) break; p <- .5 * p + .5 * pn }; TRUE }, error = function(e) FALSE)
    if (!ok || any(!is.finite(p))) return(data.frame(dp = NA, guppi = NA))     # el equilibrio no convergió en este mercado
    ia <- which(own == a)[1]; ib <- which(own == b)[1]
    data.frame(dp = p[ia] / g$p[ia] - 1, guppi = g$s[ib] / (1 - g$s[ia]) * (g$p[ib] - cc[ib]) / g$p[ia])
  }))
}
r <- fusion(df, iv)
cat(sprintf("Fusión dueños 1 y 2: mercados sin convergencia: %d de %d. Precio del producto 3: mediana %.2f%%, media %.2f%%; GUPPI medio %.3f\n",
            sum(is.na(r$dp)), nrow(r), 100 * median(r$dp, na.rm = TRUE), 100 * mean(r$dp, na.rm = TRUE), mean(r$guppi, na.rm = TRUE)))
cat("Nota: logit simple impone IIA; para desvíos realistas usa nested logit (06) o BLP (pyblp / BLPestimatoR).\n")
