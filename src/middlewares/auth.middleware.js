const jwt = require('jsonwebtoken');

// 1. The Security Guard: Checks if you have a valid pass
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"
  
  if (!token) {
    return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
  }

  try {
    // Check if the token is real and not tampered with
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecret');
    
    // Attach the user's core details to the request so the controller can use it
    req.user = decoded; 
    
    next(); // Pass them through to the controller
  } catch (error) {
    res.status(403).json({ success: false, message: 'Invalid or expired token.' });
  }
};

// 2. The Bouncer: Checks if your role allows you inside
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // If the user's role is not in the allowed list, reject them
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: 'Forbidden. You do not have permission to perform this action.' 
      });
    }
    next(); // Pass them through
  };
};

module.exports = { verifyToken, authorizeRoles };
