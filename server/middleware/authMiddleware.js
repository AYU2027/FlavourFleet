// server/middleware/authMiddleware.js

const jwt = require('jsonwebtoken');
const Customer = require('../models/CustomerModel');

const protect = async (req, res, next) => {
  let token;

  // 1. Check if the request headers have an authorization token
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // 2. Get token from header (it's in the format "Bearer <token>")
      token = req.headers.authorization.split(' ')[1];

      // 3. Verify the token using our secret
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4. Get the user's data from the DB using the ID in the token's payload
      // and attach it to the request object. We exclude the password.
      req.customer = await Customer.findById(decoded.customer.id).select('-password');

      // 5. Move on to the next step (the actual route handler)
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ msg: 'Not authorized, token failed' });
    }
  }

  // If there's no token at all
  if (!token) {
    res.status(401).json({ msg: 'Not authorized, no token' });
  }
};

module.exports = { protect };