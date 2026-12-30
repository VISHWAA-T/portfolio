export function notFoundHandler(_req, res) {
  res.status(404).json({ ok: false, error: "API route not found." });
}

export function errorHandler(err, _req, res, _next) {
  console.error("[server] Error:", err.message);
  res.status(err.status || 500).json({
    ok: false,
    error: err.message || "Internal server error.",
  });
}
