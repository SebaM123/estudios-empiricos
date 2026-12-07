# 05 · Regresión discontinua (R base). Ver code/05_regresion_discontinua.py
# Referencias: Lee-Lemieux (2010), Calonico-Cattaneo-Titiunik (2014), Cattaneo-Idrobo-Titiunik (2020).
# Paquetes de referencia: rdrobust (estimación y ancho de banda óptimo), rddensity (manipulación), rdmulti.
# ORDEN: 1 regla D=1{X>=c} | 2 validez: densidad y balance | 3 gráfico por tramos | 4 local lineal | 5 sensibilidad | 6 placebos | 7 efecto LOCAL
set.seed(5)
simular <- function(n = 3000, tau = 2, manip = FALSE) {
  x <- rnorm(n); if (manip) { m <- x < 0 & x > -.15 & runif(n) < .5; x[m] <- runif(sum(m), 0, .05) }
  data.frame(x = x, cov = 1 + .5 * x + rnorm(n), y = 3 + 1.2 * x + .4 * x^2 + tau * (x >= 0) + rnorm(n))
}
local_lineal <- function(df, y = "y", h = .5, donut = 0, poly = 1) {
  d <- df[abs(df$x) <= h & abs(df$x) >= donut, ]; d$D <- as.numeric(d$x >= 0); w <- 1 - abs(d$x) / h
  fm <- as.formula(paste(y, "~ D + poly(x, poly, raw=TRUE):D + poly(x, poly, raw=TRUE)")); f <- lm(fm, d, weights = w)
  Xm <- model.matrix(f); u <- resid(f); bread <- solve(crossprod(Xm * sqrt(w))); V <- bread %*% crossprod(Xm * w * u) %*% bread   # EE robustos
  c(b = unname(coef(f)["D"]), se = sqrt(V["D", "D"]), n = nrow(d))
}
df <- simular(); h <- 1.84 * sd(df$x) * nrow(df)^(-1/5)
r <- local_lineal(df, h = h); cat(sprintf("h (regla simple) = %.2f | efecto en el corte (verdad 2): %.2f (ee %.2f), IC95 [%.2f, %.2f], n = %d\n", h, r["b"], r["se"], r["b"] - 1.96 * r["se"], r["b"] + 1.96 * r["se"], r["n"]))
cat("Sensibilidad (h, grado, efecto, ee):\n"); for (mu in c(.5, 1, 1.5, 2)) for (p in 1:2) { z <- local_lineal(df, h = h * mu, poly = p); cat(sprintf("  h=%.2f grado %d: %.2f (%.2f)\n", h * mu, p, z["b"], z["se"])) }
z <- local_lineal(df, h = h, donut = .05); cat(sprintf("Donut 0.05: %.2f (%.2f)\n", z["b"], z["se"]))
z <- local_lineal(df, "cov", h); cat(sprintf("Balance de covariable pre: %.2f (ee %.2f)  [debe ser ~0]\n", z["b"], z["se"]))
for (cf in c(-1, -.5, .5, 1)) { d2 <- df[if (cf < 0) df$x < 0 else df$x >= 0, ]; d2$x <- d2$x - cf; z <- local_lineal(d2, h = h); cat(sprintf("Placebo corte %+.1f: %.2f (ee %.2f)\n", cf, z["b"], z["se"])) }
dens <- function(d, h = .15) { a <- sum(d$x >= 0 & d$x <= h); b <- sum(d$x < 0 & d$x >= -h); c(a = a, b = b, p = binom.test(a, a + b)$p.value) }
cat("Densidad (limpio):", round(dens(df), 3), "| con manipulación:", round(dens(simular(manip = TRUE)), 4), "\n")
# ---- BLOQUE OPCIONAL con los paquetes de referencia (se omite si no están instalados)
if (requireNamespace("rdrobust", quietly = TRUE) && requireNamespace("rddensity", quietly = TRUE)) {
  library(rdrobust); library(rddensity)
  cat("\n--- rdrobust (ancho de banda óptimo CCT, IC robusto con sesgo corregido) ---\n"); print(summary(rdrobust(df$y, df$x, c = 0)))
  cat("--- rddensity (manipulación), datos limpios ---\n"); summary(rddensity(df$x, c = 0))
  cat("--- rddensity con manipulación simulada ---\n"); summary(rddensity(simular(manip = TRUE)$x, c = 0))
} else cat("(rdrobust/rddensity no instalados: install.packages(c('rdrobust','rddensity')))\n")
