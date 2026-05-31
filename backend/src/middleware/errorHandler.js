function notFound(_req, res) {
  res.status(404).json({ message: "接口不存在" });
}

function errorHandler(err, _req, res, _next) {
  console.error("[SERVER_ERROR]", err);
  res.status(500).json({ message: "服务器内部错误" });
}

module.exports = {
  notFound,
  errorHandler
};
