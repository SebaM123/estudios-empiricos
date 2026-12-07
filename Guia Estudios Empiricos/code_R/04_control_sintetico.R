# 04 · Control sintético (R base). Ver code/04_control_sintetico.py
# Referencias: Abadie-Diamond-Hainmueller (2010), Abadie (2021). Paquetes de referencia: Synth, augsynth, synthdid, tidysynth.
# ORDEN: 1 unidad tratada y T0 | 2 donantes | 3 pesos (>=0, suma 1) | 4 ajuste pre (RMSPE) | 5 brecha | 6 placebos en el espacio | 7 robustez
set.seed(11)
simular <- function(J = 30, T = 30, T0 = 20, efecto = 3) {
  f1 <- cumsum(rnorm(T, 0, .3)); f2 <- sin((1:T) / 3); l1 <- runif(J + 1, 0, 2); l2 <- runif(J + 1, -1, 1)
  Y <- 10 + outer(l1, f1) + outer(l2, f2) + matrix(rnorm((J + 1) * T, 0, .15), J + 1, T)
  Y[1, ] <- 10 + f1 + .5 * f2 + rnorm(T, 0, .15); Y[1, (T0 + 1):T] <- Y[1, (T0 + 1):T] + efecto * (1 - exp(-.4 * (1:(T - T0)))); list(Y = Y, T0 = T0)
}
pesos <- function(y1, Y0) {                       # softmax garantiza w >= 0 y suma 1; BFGS
  J <- nrow(Y0); f <- function(th) { w <- exp(th - max(th)); w <- w / sum(w); sum((y1 - t(Y0) %*% w)^2) }
  th <- optim(rep(0, J), f, method = "BFGS", control = list(maxit = 2000, reltol = 1e-12))$par; w <- exp(th - max(th)); w / sum(w)
}
sintetico <- function(Y, T0, tr = 1, don = setdiff(seq_len(nrow(Y)), tr)) {
  w <- pesos(Y[tr, 1:T0], Y[don, 1:T0, drop = FALSE]); list(w = w, br = Y[tr, ] - drop(t(Y[don, ]) %*% w))
}
rmspe <- function(x) sqrt(mean(x^2))
s <- simular(); Y <- s$Y; T0 <- s$T0; T <- ncol(Y)
m <- sintetico(Y, T0); br <- m$br
cat(sprintf("RMSPE pre = %.3f | donantes con peso > 5%%: %d de %d\n", rmspe(br[1:T0]), sum(m$w > .05), length(m$w)))
cat("Efecto estimado en el post (verdad llega a 3):", round(br[T0 + c(1, 5, T - T0)], 2), "\n")
ratio <- sapply(1:nrow(Y), function(j) { b <- sintetico(Y, T0, j, setdiff(2:nrow(Y), j))$br; rmspe(b[(T0 + 1):T]) / rmspe(b[1:T0]) })
cat(sprintf("Razón RMSPE post/pre: tratada %.1f; mediana donantes %.1f; p exacto = %.3f (mínimo 1/%d)\n", ratio[1], median(ratio[-1]), mean(ratio >= ratio[1]), nrow(Y)))
top <- order(m$w, decreasing = TRUE)[1:3]
loo <- sapply(top, function(k) mean(sintetico(Y, T0, 1, setdiff(2:nrow(Y), k + 1))$br[(T0 + 1):T]))
cat("Leave-one-out (sacando los 3 donantes principales):", round(loo, 2), "vs base", round(mean(br[(T0 + 1):T]), 2), "\n")
Tf <- T0 - 6; gf <- sintetico(Y[, 1:T0], Tf)$br; cat("Placebo en el tiempo (T0 falso):", round(mean(gf[(Tf + 1):T0]), 3), "(debería ser ~0)\n")
# ---- BLOQUE OPCIONAL con el paquete de referencia Synth (se omite si no está instalado)
if (requireNamespace("Synth", quietly = TRUE)) {
  library(Synth)
  pan <- data.frame(id = rep(1:nrow(Y), each = T), t = rep(1:T, nrow(Y)), y = as.vector(t(Y)), nom = paste0("u", rep(1:nrow(Y), each = T)))
  # predictores especiales: resultados pre rezagados (equivale a ajustar la trayectoria pre)
  dp <- dataprep(foo = pan, predictors = NULL, special.predictors = lapply(c(1, 5, 10, 15, 20), function(k) list("y", k, "mean")),
                 dependent = "y", unit.variable = "id", time.variable = "t", treatment.identifier = 1,
                 controls.identifier = 2:nrow(Y), time.predictors.prior = 1:T0, time.optimize.ssr = 1:T0,
                 time.plot = 1:T, unit.names.variable = "nom")
  sy <- synth(dp, verbose = FALSE)
  gap <- dp$Y1plot - dp$Y0plot %*% sy$solution.w
  cat(sprintf("\nSynth (paquete): RMSPE pre %.3f | efecto en el post (1º, 5º, último): %s\n", rmspe(gap[1:T0]), paste(round(gap[T0 + c(1, 5, T - T0)], 2), collapse = " ")))
} else cat("(Synth no instalado: install.packages('Synth'))\n")
