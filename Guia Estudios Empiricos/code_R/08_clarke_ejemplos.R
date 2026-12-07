# 08 · Ejemplos al estilo de Clarke, "Applied Microeconometrics" (R base + quantreg). Ver code/08_clarke_ejemplos.py
# Datos simulados con verdad conocida; reproduce la ESTRUCTURA de los cap. 2, 3, 5, 6, 7, 8 y 9, no sus resultados.
# Para IV real usa AER::ivreg o fixest::feols(y ~ 1 | d ~ z); aquí se hace a mano (Wald) para ver la lógica.
set.seed(8)
hc <- function(f) { X <- model.matrix(f); u <- resid(f); b <- solve(crossprod(X)); sqrt(diag(b %*% crossprod(X * u) %*% b)) }

# A. Experimento: diferencia de medias, inferencia por aleatorización, bootstrap -----------------------
n <- 400; tau <- 1
w <- sample(rep(0:1, n / 2)); y <- 2 + tau * w + rnorm(n, 0, 3)
d <- mean(y[w == 1]) - mean(y[w == 0]); se <- sqrt(var(y[w == 1]) / (n / 2) + var(y[w == 0]) / (n / 2))
perm <- replicate(2000, { wp <- sample(w); mean(y[wp == 1]) - mean(y[wp == 0]) })
bs <- replicate(2000, { i <- sample(n, n, TRUE); mean(y[i][w[i] == 1]) - mean(y[i][w[i] == 0]) })
cat("A. Experimento: diferencia =", round(d, 2), "(ee", round(se, 2), ") verdad", tau, "\n")
cat("   Aleatorización p =", mean(abs(perm) >= abs(d)), "| bootstrap IC95% = [", round(quantile(bs, .025), 2), ",", round(quantile(bs, .975), 2), "]\n\n")

# B. Observables: IPW, regresión, ajuste por regresión, AIPW, recorte, score mal especificado -----------
n <- 2000; X <- matrix(rnorm(n * 3), n, 3); colnames(X) <- c("x1", "x2", "x3")
p <- plogis(-1 + 1 * X[, 1] + .8 * X[, 2] - .3 * X[, 3]); w <- as.numeric(runif(n) < p)
y0 <- .5 * X[, 1] + .2 * X[, 2] - .1 * X[, 3] + rnorm(n); y1 <- 2 + 2 * X[, 1] + 1.5 * X[, 2] - .1 * X[, 3] + rnorm(n)
y <- ifelse(w == 1, y1, y0); ate <- mean(y1 - y0); df <- data.frame(y, w, X)
ipw <- function(y, w, e) mean(w * y / e) - mean((1 - w) * y / (1 - e))
e <- fitted(glm(w ~ x1 + x2 + x3, binomial, df)); e2 <- fitted(glm(w ~ x1 + x3, binomial, df))
m1 <- lm(y ~ x1 + x2 + x3, df, subset = w == 1); m0 <- lm(y ~ x1 + x2 + x3, df, subset = w == 0)
mu1 <- predict(m1, df); mu0 <- predict(m0, df)
aipw <- mean(mu1 - mu0 + w * (y - mu1) / e - (1 - w) * (y - mu0) / (1 - e)); k <- e > .02 & e < .98
cat("B. Observables: ATE verdadero =", round(ate, 2), "\n")
cat("   Ingenua", round(mean(y[w == 1]) - mean(y[w == 0]), 2), "| regresión y~w+X", round(coef(lm(y ~ w + x1 + x2 + x3, df))["w"], 2),
    "| ajuste por regresión", round(mean(mu1 - mu0), 2), "| IPW", round(ipw(y, w, e), 2), "| AIPW", round(aipw, 2), "\n")
cat("   IPW recortado [.02,.98]", round(ipw(y[k], w[k], e[k]), 2), "(n =", sum(k), ") | IPW sin X2 en el score", round(ipw(y, w, e2), 2), "\n\n")

# C. IV / LATE ---------------------------------------------------------------------------------------
n <- 6000; tipo <- sample(c("complidor", "siempre", "nunca"), n, TRUE, c(.5, .2, .3)); z <- rbinom(n, 1, .5)
d <- ifelse(tipo == "siempre", 1, ifelse(tipo == "nunca", 0, z)); u <- rnorm(n) + 1 * (tipo == "siempre") - .5 * (tipo == "nunca")
y <- 1 + ifelse(tipo == "complidor", 2, 1) * d + u
itt <- mean(y[z == 1]) - mean(y[z == 0]); fs <- mean(d[z == 1]) - mean(d[z == 0])
cat("C. IV/LATE: MCO", round(coef(lm(y ~ d))["d"], 2), "| ITT", round(itt, 2), "| primera etapa", round(fs, 2), "| Wald", round(itt / fs, 2), "(verdad 2,0)\n\n")

# D. RDD difuso -------------------------------------------------------------------------------------
n <- 30000; x <- runif(n, -1, 1); d <- as.numeric(runif(n) < .15 + .6 * (x >= 0)); y <- 1 + .8 * x + 1.5 * d + rnorm(n)
h <- .25; k <- abs(x) <= h; wt <- 1 - abs(x[k]) / h; a <- as.numeric(x[k] >= 0); xx <- x[k]
red <- coef(lm(y[k] ~ a * xx, weights = wt))["a"]; pri <- coef(lm(d[k] ~ a * xx, weights = wt))["a"]
cat("D. RDD difuso: forma reducida", round(red, 2), "| primera etapa", round(pri, 2), "| Wald", round(red / pri, 2), "(verdad 1,5)\n\n")

# E. Potencia por simulación y pruebas múltiples --------------------------------------------------
cat("E. Potencia (efecto 0,25 d.e.):\n")
for (n in c(100, 200, 400, 800)) {
  rej <- mean(replicate(1000, { w <- sample(rep(0:1, n / 2)); y <- .25 * w + rnorm(n); t.test(y[w == 1], y[w == 0])$p.value < .05 }))
  cat("   n =", n, ": potencia", round(rej, 2), "\n")
}
m <- 20; n <- 400; w <- sample(rep(0:1, n / 2))
pv <- sapply(1:m, function(j) { y <- rnorm(n) + if (j <= 4) .35 * w else 0; t.test(y[w == 1], y[w == 0])$p.value })
cat("   20 resultados (4 reales): sin corregir", sum(pv < .05), "| Bonferroni", sum(p.adjust(pv, "bonferroni") < .05), "| Holm", sum(p.adjust(pv, "holm") < .05), "\n\n")

# F. Cuantiles ---------------------------------------------------------------------------------------
n <- 4000; w <- sample(rep(0:1, n / 2)); y <- rlnorm(n, 0, .6) * (1 + .5 * w)
cat("F. Efecto medio", round(mean(y[w == 1]) - mean(y[w == 0]), 2), "\n")
for (q in c(.1, .5, .9)) cat("   QTE(", q, ") = ", round(quantile(y[w == 1], q) - quantile(y[w == 0], q), 2),
                              " | regresión por cuantiles (quantreg): ", round(coef(suppressWarnings(quantreg::rq(y ~ w, tau = q)))["w"], 2), "\n", sep = "")
cat("\n")

# G. Double ML con cross-fitting (aquí: regresión polinómica flexible; en trabajo real usa glmnet/ranger/ddml) ----
n <- 6000; p <- 10; X <- matrix(rnorm(n * p), n, p); g <- sin(X[, 1]) + .5 * X[, 2]^2 + .5 * X[, 3]
d <- g + rnorm(n); y <- 1 * d + g + rnorm(n); dfx <- data.frame(X)
ing <- coef(lm(y ~ d + X))["d"]
fold <- sample(rep(1:5, length.out = n)); rd <- ry <- numeric(n)
fm <- function(v) as.formula(paste(v, "~ poly(X1,4)+poly(X2,4)+poly(X3,4)+", paste0("X", 4:p, collapse = "+")))
for (f in 1:5) { tr <- fold != f; te <- !tr; dd <- cbind(dfx, d = d, y = y)
  rd[te] <- d[te] - predict(lm(fm("d"), dd[tr, ]), dd[te, ]); ry[te] <- y[te] - predict(lm(fm("y"), dd[tr, ]), dd[te, ]) }
th <- sum(rd * ry) / sum(rd^2); se <- sqrt(mean((ry - th * rd)^2 * rd^2) / n) / mean(rd^2)
cat("G. Double ML: MCO lineal", round(ing, 2), "| DML (cross-fitting, polinomios)", round(th, 2), "(ee", round(se, 3), ") verdad 1,0\n")
