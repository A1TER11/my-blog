const { verifyAdminToken } = require("../utils/token");

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!token) {
    return res.status(401).json({ message: "请先登录" });
  }

  try {
    req.user = verifyAdminToken(token);
    next();
  } catch (_err) {
    return res.status(401).json({ message: "登录已过期，请重新登录" });
  }
}

module.exports = {
  requireAuth
};
