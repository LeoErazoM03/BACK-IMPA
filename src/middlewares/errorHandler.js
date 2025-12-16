export default function errorHandler(err, req, res, next) {
  console.error("🔥 Error capturado por middleware:", err);

  // Si el error viene con código, usarlo. Si no, default 500.
  const status = err.status || 500;

  res.status(status).json({
    ok: false,
    message: err.message || "Error interno del servidor",
    // Solo en desarrollo mostramos el stack
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
}
