const jwt = require("jsonwebtoken");
const UserModel = require("../models/user");

const protectedRoute = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: "Not authorized, token missing",success: false });
    }

    const decoded =await jwt.verify(token, process.env.JWT_KEY); // Verify the token using the secret key
    if (!decoded) {
      return res.status(401).json({ message: "Not authorized, token invalid",success: false });
    }
    req.user = await UserModel.findById(decoded.userId).select("-password"); // Attach user to req
    req.id = decoded.userId; // ✅ So you can use req.id too
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token", error: err.message });
  }
};

module.exports = { protectedRoute };
// This middleware checks for a valid JWT token in the cookies, verifies it, and attaches the user to the request object.
// If the token is missing or invalid, it responds with an error message.