import jwt from "jsonwebtoken";

export const adminAuth = async (req, res, next) => {
  try {
    const { token } = req.headers;
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Not Authorized Login Again" });
    }

    // Verify the token and decode its payload
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);

    // Check if the decoded token has admin privileges
    if (token_decode.role !== "admin") {
      return res
        .status(403)
        .json({ success: false, message: "Not Authorized Login Again" });
    }

    // Attach user info to the request object for further use if needed
    req.user = token_decode; // Pass user info down the line
    next();
  } catch (error) {
    console.error(error);
    return res.status(403).json({ success: false, message: "Invalid Token" });
  }
};
