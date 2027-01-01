const jwt = require("jsonwebtoken");

const auth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided! " });
  }
  const token = authHeader.split(" ")[1];
  console.log(token);
  try {
    const tokenData = jwt.verify(token, process.env.CrewKey);
    req.user = tokenData;
    next();
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { auth };
