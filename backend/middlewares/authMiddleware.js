const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// Middleware pour clients
const protectClient = (req, res, next) => {
  if (req.user.role !== "client") {
    return res.status(403).json({ message: "Access denied: Clients only" });
  }
  next();
};

// Middleware pour freelancers
const protectFreelancer = (req, res, next) => {
  if (req.user.role !== "freelancer") {
    return res.status(403).json({ message: "Access denied: Freelancers only" });
  }
  next();
};

module.exports = { protect, protectClient, protectFreelancer };
