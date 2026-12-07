# 06 · Nested logit por 2SLS (forma lineal de Berry) en R base. Equivalente simplificado de code/06_nested_logit_blp_pyblp.py
# ln(s_j) - ln(s_0) = x'b - a*p + rho*ln(s_{j|g}) + xi        (s_{j|g} = participación de j dentro de su nido g)
# Referencias: Berry (1994), Cardell (1997). BLP completo en R: paquete `BLPestimatoR` (menos pulido que pyblp);
# para BLP serio con oferta, micro-momentos y optimización robusta, se recomienda pyblp (Python) y exportar resultados.
# ORDEN: 1 logit OLS vs 2SLS | 2 nested: instrumentar ln(s_{j|g}) con tamaño y características del nido | 3 elasticidades y desvíos | 4 robustez
set.seed(21); ALPHA <- 2; RHO <- .5
simular <- function(M = 600) {
  do.call(rbind, lapply(1:M, function(m) {
    n1 <- sample(1:3, 1); n2 <- sample(1:3, 1); J <- n1 + n2; nest <- c(rep(1, n1), rep(2, n2))     # tamaño de nido varía: identifica rho
    x <- rnorm(J); w <- rnorm(J); xi <- rnorm(J, 0, .6); c <- 1 + .5 * w + rnorm(J, 0, .3); p <- c + .6 + .3 * xi
    delta <- .5 + x - ALPHA * p + xi; e <- exp(delta / (1 - RHO)); Dg <- tapply(e, nest, sum)
    s <- e / Dg[nest]^RHO / (1 + sum(Dg^(1 - RHO))); s0 <- 1 - sum(s)
    data.frame(m = m, nest = nest, s = s, s0 = s0, p = p, x = x, w = w, sg = s / ave(s, nest, FUN = sum))
  }))
}
df <- simular(); df$y <- log(df$s) - log(df$s0); df$lsg <- log(df$sg)
df$key <- paste(df$m, df$nest); df$n_nido <- ave(df$s, df$key, FUN = length)
df$x_riv <- ave(df$x, df$m, FUN = sum) - df$x; df$w_riv <- ave(df$w, df$m, FUN = sum) - df$w
df$x_nido <- ave(df$x, df$key, FUN = sum) - df$x; df$w_nido <- ave(df$w, df$key, FUN = sum) - df$w
tsls <- function(y, X, Z) { Pz <- Z %*% solve(crossprod(Z), crossprod(Z, X)); b <- solve(crossprod(Pz, X), crossprod(Pz, y)); u <- y - X %*% b
  V <- solve(crossprod(Pz, X)) %*% crossprod(Pz * drop(u), Pz * drop(u)) %*% solve(crossprod(X, Pz)); list(b = drop(b), se = sqrt(diag(V))) }
X1 <- cbind(1, df$x, df$p); Z1 <- cbind(1, df$x, df$w, df$w_riv, df$x_riv)
cat(sprintf("[1] Logit OLS: precio %.2f | Logit 2SLS (ignora nidos): %.2f   (verdad -%.1f)\n", solve(crossprod(X1), crossprod(X1, df$y))[3], tsls(df$y, X1, Z1)$b[3], ALPHA))
X2 <- cbind(1, df$x, df$p, df$lsg); Z2 <- cbind(Z1, df$n_nido, df$x_nido, df$w_nido)
nl <- tsls(df$y, X2, Z2)
cat(sprintf("[2] Nested logit 2SLS: precio %.2f (ee %.2f) | rho %.2f (ee %.2f)   (verdad -%.1f y %.1f)\n", nl$b[3], nl$se[3], nl$b[4], nl$se[4], ALPHA, RHO))
# 3. Elasticidad propia: e_jj = alpha*p_j*[ s_j - 1/(1-rho) + rho/(1-rho)*s_{j|g} ]   (alpha = -coef de precio)
a <- -nl$b[3]; r <- nl$b[4]; ej <- a * df$p * (df$s - 1 / (1 - r) + r / (1 - r) * df$sg)
cat(sprintf("[3] Elasticidad propia media: %.2f (debe ser < -1)\n", mean(ej)))
# Desvío de j a k: dentro del nido es mayor que fuera (lo que el logit simple no puede capturar)
cat("[4] Robustez sugerida: instrumentos alternativos, otros nidos (por marca vs. por formato), test de rho en [0,1), comparar con BLP en pyblp.\n")
