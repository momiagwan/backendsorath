import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  const auth = req.headers["authorization"];
  if (!auth) return res.status(403).json({ message: "Token required" });

  const token = auth.startsWith("Bearer ") ? auth.split(" ")[1] : auth;
  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.admin = decoded;
    next();
  } catch {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
export default adminAuth;