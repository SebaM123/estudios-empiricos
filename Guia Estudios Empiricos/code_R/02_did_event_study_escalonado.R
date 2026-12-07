# 02 · DiD / event study con adopción escalonada (R). Misma lógica que code/02_did_event_study_escalonado.py
# Referencias: Roth-Sant'Anna-Bilinski-Poe (2023), Callaway-Sant'Anna (2021), Sun-Abraham (2021), Goodman-Bacon (2021),
# Rambachan-Roth (2023). Paquetes de referencia: did, fixest, HonestDiD, bacondecomp (bloque opcional al final).
# ORDEN: 1 unidad y frecuencia | 2 tratados (cohorte g) | 3 controles | 4 estimar (TWFE solo para ver el sesgo; CS robusto)
#        5 pre-tendencias (con cautela) | 6 robustez (placebo, otro control, leave-one-cohort-out)
set.seed(7)
simular <- function(N = 400, T = 12) {
  G <- sample(c(5, 7, 9, Inf), N, TRUE, prob = c(.2, .2, .2, .4)); mult <- c(`5` = 1, `7` = 1.5, `9` = 2)
  Y <- matrix(rnorm(N, 0, 1), N, T) + matrix(seq(0, 1, length.out = T) * 1.5, N, T, byrow = TRUE) + matrix(rnorm(N * T), N, T)
  tau <- matrix(0, N, T)
  for (i in which(is.finite(G))) for (t in 1:T) { e <- (t - 1) - G[i]; if (e >= 0) tau[i, t] <- (.5 + .25 * e) * mult[as.character(G[i])] }
  list(Y = Y + tau, G = G, tau = tau)
}
# t se indexa 0..T-1 como en Python
demean2 <- function(M) M - rowMeans(M) - matrix(colMeans(M), nrow(M), ncol(M), byrow = TRUE) + mean(M)
ols_cl <- function(X, y, cl) {
  XtXi <- solve(crossprod(X)); b <- XtXi %*% crossprod(X, y); u <- y - X %*% b
  meat <- Reduce(`+`, lapply(unique(cl), function(c) { s <- crossprod(X[cl == c, , drop = FALSE], u[cl == c]); s %*% t(s) }))
  list(b = drop(b), se = sqrt(diag(XtXi %*% meat %*% XtXi)))
}
twfe_estatico <- function(Y, G) {
  N <- nrow(Y); T <- ncol(Y); D <- outer(G, 0:(T - 1), function(g, t) as.numeric(t >= g))
  r <- ols_cl(matrix(as.vector(demean2(D))), as.vector(demean2(Y)), rep(1:N, T)); c(b = r$b, se = r$se)
}
# ATT(g,t): cambio de la cohorte g entre g-1 y t, menos el de los controles
cs_att <- function(Y, G, control = "nunca") {
  T <- ncol(Y); out <- NULL
  for (g in sort(unique(G[is.finite(G)]))) { base <- g; tr <- G == g   # base = columna del período g-1 (índice g en 1-based)
    for (t in 0:(T - 1)) { if (t == g - 1) next
      ct <- if (control == "nunca") !is.finite(G) else (G > max(t, g - 1)) & (G != g)
      if (sum(ct) < 5) next
      att <- mean(Y[tr, t + 1] - Y[tr, base]) - mean(Y[ct, t + 1] - Y[ct, base])
      out <- rbind(out, data.frame(g = g, t = t, e = t - g, att = att, n = sum(tr))) } }
  out
}
agregar_event <- function(df) sapply(split(df, df$e), function(d) weighted.mean(d$att, d$n))
cs_boot <- function(Y, G, control = "nunca", B = 150) {
  base <- agregar_event(cs_att(Y, G, control)); N <- length(G)
  D <- sapply(1:B, function(b) { ix <- sample(N, N, TRUE); a <- agregar_event(cs_att(Y[ix, ], G[ix], control)); a[names(base)] })
  data.frame(e = as.numeric(names(base)), b = base, se = apply(D, 1, sd, na.rm = TRUE))
}
placebo_perm <- function(Y, G, B = 150) {
  f <- function(G) { a <- agregar_event(cs_att(Y, G)); mean(a[as.numeric(names(a)) >= 0]) }
  obs <- f(G); nul <- replicate(B, f(sample(G))); c(obs = obs, sd_nulo = sd(nul), p = mean(abs(nul) >= abs(obs)))
}
s <- simular(); Y <- s$Y; G <- s$G; T <- ncol(Y)
ee <- outer(G, 0:(T - 1), function(g, t) t - g)
cat(sprintf("TWFE estático: %.3f (ee %.3f) | ATT verdadero promedio post: %.3f <- sesgado por comparaciones 'prohibidas'\n",
            twfe_estatico(Y, G)["b"], twfe_estatico(Y, G)["se"], mean(s$tau[ee >= 0 & is.finite(ee)])))
cs <- cs_boot(Y, G); verdad <- sapply(0:4, function(e) mean(s$tau[is.finite(ee) & ee == e]))
cat("\nCallaway-Sant'Anna (nunca tratados) vs verdad:\n"); print(round(cbind(cs[cs$e %in% -4:4, ], verdad = c(rep(0, 3), verdad)[seq_len(sum(cs$e %in% -4:4))]), 3), row.names = FALSE)
cat("\nPlacebo por permutación:", round(placebo_perm(Y, G), 3), "\n")
a2 <- agregar_event(cs_att(Y, G, "no_aun")); cat("Control 'aún no tratados', ATT en e=0..2:", round(a2[as.character(0:2)], 3), "\n")
loco <- sapply(c(5, 7, 9), function(g) { k <- G != g; a <- agregar_event(cs_att(Y[k, ], G[k])); mean(a[as.numeric(names(a)) >= 0]) })
cat("Leave-one-cohort-out (cohortes 5, 7, 9):", round(loco, 3), "\n")

# ---- BLOQUE OPCIONAL con los paquetes de referencia (se omite si no están instalados)
if (requireNamespace("did", quietly = TRUE) && requireNamespace("fixest", quietly = TRUE)) {
  library(did); library(fixest)
  N <- nrow(Y); pan <- data.frame(id = rep(1:N, T), t = rep(1:T, each = N), y = as.vector(Y), g = ifelse(is.finite(rep(G, T)), rep(G, T) + 1, 0))
  cs_pkg <- att_gt(yname = "y", tname = "t", idname = "id", gname = "g", data = pan, control_group = "nevertreated")
  print(aggte(cs_pkg, type = "dynamic"))                       # event study robusto
  fit <- feols(y ~ sunab(g, t) | id + t, pan, cluster = ~id)
  print(summary(fit))   # Sun-Abraham
  # ---- Sensibilidad de Rambachan-Roth (HonestDiD): ¿cuánto puede violarse la tendencia paralela antes de perder la conclusión?
  if (requireNamespace("HonestDiD", quietly = TRUE)) {
    e <- as.numeric(sub("t::", "", names(coef(fit)))); k <- which(e >= -4 & e <= 4)       # 3 pre (-4,-3,-2) y 5 post (0..4); e = -1 es la referencia
    bh <- coef(fit)[k]; sg <- vcov(fit)[k, k]
    rm <- HonestDiD::createSensitivityResults_relativeMagnitudes(betahat = bh, sigma = sg, numPrePeriods = 3, numPostPeriods = 5,
            Mbarvec = c(0, .5, 1, 1.5, 2), l_vec = HonestDiD::basisVector(1, 5))                  # efecto en e = 0
    cat("\nHonestDiD, magnitudes relativas (efecto en e = 0; Mbar = violación máxima como múltiplo de la mayor pre-tendencia):\n"); print(rm)
  } else cat("(HonestDiD no instalado: install.packages('HonestDiD'))\n")
} else cat("\n(did/fixest no instalados: install.packages(c('did','fixest','HonestDiD')) para el bloque con paquetes)\n")
