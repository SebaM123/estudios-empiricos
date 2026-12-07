# 01 · Estudio de eventos financiero (R, base). Misma lógica que code/01_event_study_financiero.py
# Referencias: MacKinlay (1997), Kothari-Warner (2007), Boehmer-Musumeci-Poulsen (1991).
# ORDEN: 1 evento y fecha | 2 ventanas | 3 retorno normal | 4 AR, CAR | 5 inferencia + placebo | 6 robustez
# Paquetes de referencia (opcional): `eventstudies`, `EventStudy`, `fixest`. Aquí todo en R base.
set.seed(1)

# ---- 0. DATOS (contrato): ret = matriz (T x N) de retornos, mkt = vector (T), ev = vector de posiciones del evento por empresa
cargar_datos <- function(N = 40, T = 500, car_true = 0.03) {
  mkt <- rnorm(T, 0.0004, 0.01); ret <- matrix(0, T, N); ev <- integer(N)
  for (i in 1:N) {
    a <- rnorm(1, 0, 3e-4); b <- runif(1, .6, 1.4); s <- runif(1, .01, .02)
    r <- a + b * mkt + rnorm(T, 0, s); e <- sample(280:460, 1)
    r[e] <- r[e] + .6 * car_true; r[e + 1] <- r[e + 1] + .4 * car_true
    ret[, i] <- r; ev[i] <- e
  }
  list(ret = ret, mkt = mkt, ev = ev)
}

# ---- 1-4. AR y CAR por empresa
evento_empresa <- function(r, m, ev, est = c(-250, -31), win = c(-1, 1), modelo = "mercado") {
  idx_est <- (ev + est[1]):(ev + est[2]); y <- r[idx_est]; x <- m[idx_est]
  if (modelo == "mercado") { f <- lm(y ~ x); a <- coef(f)[1]; b <- coef(f)[2]; s2 <- sum(resid(f)^2) / (length(y) - 2) }
  else { a <- mean(y); b <- 0; s2 <- var(y) }
  idx <- (ev + win[1]):(ev + win[2]); ar <- r[idx] - (a + b * m[idx]); L <- length(idx)
  c(car = sum(ar), scar = sum(ar) / sqrt(L * s2))
}
agregar <- function(d, ...) t(sapply(seq_along(d$ev), function(i) evento_empresa(d$ret[, i], d$mkt, d$ev[i], ...)))

# ---- 5. INFERENCIA
inferencia <- function(M) {
  n <- nrow(M); caar <- mean(M[, "car"])
  t_cs <- caar / (sd(M[, "car"]) / sqrt(n)); t_bmp <- mean(M[, "scar"]) / (sd(M[, "scar"]) / sqrt(n))
  c(caar = caar, t_cs = t_cs, t_bmp = t_bmp, p = 2 * (1 - pnorm(abs(t_bmp))))
}
placebo <- function(d, B = 300) {
  T <- length(d$mkt)
  replicate(B, { d2 <- d; d2$ev <- sample(260:(T - 5), length(d$ev), replace = TRUE); mean(agregar(d2)[, "car"]) })
}

# ---- 6. ROBUSTEZ: curva de especificaciones
curva <- function(d) {
  g <- expand.grid(est = c("-250,-31", "-150,-31", "-120,-11"), win = c("0,0", "-1,1", "-2,2", "-5,5", "0,1"),
                   modelo = c("mercado", "media"), stringsAsFactors = FALSE)
  g$caar <- g$t <- NA
  for (k in seq_len(nrow(g))) {
    e <- as.numeric(strsplit(g$est[k], ",")[[1]]); w <- as.numeric(strsplit(g$win[k], ",")[[1]])
    r <- inferencia(agregar(d, est = e, win = w, modelo = g$modelo[k])); g$caar[k] <- r["caar"]; g$t[k] <- r["t_bmp"]
  }
  g
}

d <- cargar_datos(); M <- agregar(d); r <- inferencia(M)
cat(sprintf("CAAR[-1,+1] = %.4f | t cross-section = %.2f | t BMP = %.2f | p = %.4f\n", r["caar"], r["t_cs"], r["t_bmp"], r["p"]))
nulo <- placebo(d); cat(sprintf("Placebo: media nula %.4f, sd %.4f; p empírico = %.3f\n", mean(nulo), sd(nulo), mean(abs(nulo) >= abs(r["caar"]))))
sc <- curva(d); cat(sprintf("Curva de especificaciones: %d variantes; CAAR entre %.4f y %.4f; %.0f%% con |t| > 1.96\n", nrow(sc), min(sc$caar), max(sc$caar), 100 * mean(abs(sc$t) > 1.96)))
