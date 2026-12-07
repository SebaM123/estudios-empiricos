# 07 · BLP (coeficientes aleatorios) en R base: contracción, GMM, elasticidades, desvíos y fusión.
# Equivalente didáctico de code/06_nested_logit_blp_pyblp.py (el nested logit está en 06_nested_logit.R).
# Referencias: Berry-Levinsohn-Pakes (1995), Nevo (2000), Conlon-Gortmaker (2020). Paquete de referencia en R: BLPestimatoR (no usado aquí).
# AVISO: implementación de enseñanza (solo demanda, un coeficiente aleatorio en x, integración Monte Carlo fija, un óptimo).
# Para trabajo real usa pyblp: óptimos múltiples, oferta, instrumentos óptimos, errores estándar y diagnósticos completos.
# ORDEN: 1 simular con verdad conocida | 2 contracción delta(sigma) | 3 GMM concentrado en sigma | 4 diagnósticos | 5 desvíos y elasticidades | 6 fusión
set.seed(0)
ALPHA <- 2; B0 <- .5; BX <- 1; SIG <- .8; NS <- 200; J <- 6; M <- 100
firma <- c(1, 1, 2, 2, 3, 4); V <- rnorm(NS)                         # nodos de integración (fijos entre mercados)

shares_ind <- function(delta, x, sigma) { u <- outer(delta, rep(1, NS)) + sigma * outer(x, V); e <- exp(u); e / rep(1 + colSums(e), each = length(delta)) }
shares <- function(delta, x, sigma) rowMeans(shares_ind(delta, x, sigma))
matriz_A <- function(S, alpha) -alpha * (diag(rowMeans(S)) - S %*% t(S) / NS)           # A[j,k] = ds_j/dp_k
markup <- function(S, alpha, own) { Om <- outer(own, own, "=="); -solve(Om * matriz_A(S, alpha), rowMeans(S)) }

# ---- 1. Datos con verdad conocida: precios de equilibrio Bertrand
mercados <- lapply(1:M, function(m) {
  x <- rnorm(J); w <- rnorm(J); xi <- rnorm(J, 0, sqrt(.3)); om <- .3 * xi / sqrt(.3) * sqrt(.2) + rnorm(J, 0, sqrt(.2) * sqrt(1 - .09))
  cc <- exp(-.3 + .3 * w + om); p <- cc + 1       # costo log-lineal: siempre positivo
  for (k in 1:500) { d <- B0 + BX * x - ALPHA * p + xi; S <- shares_ind(d, x, SIG); pn <- cc + markup(S, ALPHA, firma)
    if (max(abs(pn - p)) < 1e-11) break; p <- .5 * p + .5 * pn }
  d <- B0 + BX * x - ALPHA * p + xi; list(x = x, w = w, p = p, s = shares(d, x, SIG), cc = cc)
})
cat(sprintf("Datos: %d mercados x %d productos. Verdad: precio = -%.1f, sigma_x = %.1f. Participación externa media %.2f\n", M, J, ALPHA, SIG, mean(sapply(mercados, function(z) 1 - sum(z$s)))))

# ---- 2. Contracción: delta tal que las participaciones predichas igualan las observadas, dado sigma
contraccion <- function(z, sigma, tol = 1e-12) {
  d <- log(z$s) - log(1 - sum(z$s))
  for (k in 1:2000) { dn <- d + log(z$s) - log(shares(d, z$x, sigma)); if (max(abs(dn - d)) < tol) { d <- dn; break }; d <- dn }
  d
}
# ---- 3. GMM concentrado: para cada sigma, (b0, bx, alpha) por 2SLS lineal
dat <- do.call(rbind, lapply(seq_along(mercados), function(m) { z <- mercados[[m]]; data.frame(m = m, j = 1:J, x = z$x, w = z$w, p = z$p, s = z$s) }))
dat$x_riv <- ave(dat$x, dat$m, FUN = sum) - dat$x; dat$w_riv <- ave(dat$w, dat$m, FUN = sum) - dat$w
Zm <- cbind(1, dat$x, dat$w, dat$w_riv, dat$x_riv); X <- cbind(1, dat$x, dat$p); W <- solve(crossprod(Zm))
tsls <- function(delta) { Pz <- Zm %*% W %*% crossprod(Zm, X); th <- solve(crossprod(Pz, X), crossprod(Pz, delta)); list(th = drop(th), xi = drop(delta - X %*% th)) }
objetivo <- function(sigma) { delta <- unlist(lapply(mercados, contraccion, sigma = sigma)); r <- tsls(delta); g <- crossprod(Zm, r$xi); drop(t(g) %*% W %*% g) }
opt <- optimize(objetivo, c(0, 3), tol = 1e-5); sig_hat <- opt$minimum
delta_hat <- unlist(lapply(mercados, contraccion, sigma = sig_hat)); fit <- tsls(delta_hat)
sig0 <- 0; fit0 <- tsls(unlist(lapply(mercados, contraccion, sigma = 0)))
cat(sprintf("[Logit, sigma = 0] precio %.2f\n[BLP]  precio %.2f | sigma_x %.2f  (verdad -%.1f y %.1f)\n", fit0$th[3], fit$th[3], sig_hat, ALPHA, SIG))
# Perfil de la función objetivo: ¿hay un mínimo claro? (chequeo básico de identificación)
g <- seq(0, 2, by = .25); cat("Objetivo GMM por sigma:", paste(sprintf("%.2f:%.3f", g, sapply(g, objetivo)), collapse = "  "), "\n")

# ---- 4-5. Diagnósticos: elasticidades, desvíos, márgenes y costos
alpha_h <- -fit$th[3]; bx_h <- fit$th[2]
res <- lapply(seq_along(mercados), function(m) { z <- mercados[[m]]; ix <- ((m - 1) * J + 1):(m * J); d <- delta_hat[ix]
  S <- shares_ind(d, z$x, sig_hat); A <- matriz_A(S, alpha_h); mk <- markup(S, alpha_h, firma)
  list(own = diag(A) * z$p / z$s, mk = mk, c = z$p - mk, div = A[2, 1] / (-A[1, 1]), div_ext = 1 - sum(z$s) ) })
el <- unlist(lapply(res, function(r) r$own)); cs <- unlist(lapply(res, function(r) r$c))
cat(sprintf("[Diagnóstico] elasticidad propia media %.2f (debe ser < -1) | costo marginal implícito: mínimo %.2f, %% negativos %.1f%%\n", mean(el), min(cs), 100 * mean(cs < 0)))
cat(sprintf("              desvío 1->2 medio %.3f (mismo dueño); desvío al bien externo medio %.3f\n", mean(sapply(res, function(r) r$div)), mean(sapply(res, function(r) r$div_ext))))

# ---- 6. Fusión: empresa 2 absorbe a la 1 (productos 1-2 y 3-4 pasan a ser de un mismo dueño), costos fijos del equilibrio previo
fusion <- function(m, ef = 0) { z <- mercados[[m]]; ix <- ((m - 1) * J + 1):(m * J); d0 <- delta_hat[ix]; cc <- res[[m]]$c
  own1 <- ifelse(firma == 2, 1, firma); if (ef > 0) cc[firma %in% c(1, 2)] <- cc[firma %in% c(1, 2)] * (1 - ef); p <- z$p
  for (k in 1:1000) { d <- d0 - alpha_h * (p - z$p); S <- shares_ind(d, z$x, sig_hat); pn <- cc + markup(S, alpha_h, own1)
    if (max(abs(pn - p)) < 1e-10) break; p <- .5 * p + .5 * pn }
  p / z$p - 1 }
dp <- t(sapply(1:M, fusion)); de <- t(sapply(1:M, fusion, ef = .10))
cat(sprintf("[Fusión empresas 1 y 2] precio de las partes %+.1f%% (mediana %+.1f%%); rivales %+.1f%%\n", 100 * mean(dp[, firma %in% c(1, 2)]), 100 * median(dp[, firma %in% c(1, 2)]), 100 * mean(dp[, !(firma %in% c(1, 2))])))
cat(sprintf("                       con eficiencias de 10%% del costo de las partes: %+.1f%%\n", 100 * mean(de[, firma %in% c(1, 2)])))
