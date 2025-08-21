// server/middleware/adminAuthMiddleware.js
const jwt = require('jsonwebtoken');
const Customer = require('../models/CustomerModel');

const protectAdmin = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // 1. Get token from header and verify it
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 2. Get user from the database
      req.customer = await Customer.findById(decoded.customer.id).select('-password');

      // 3. CRUCIAL: Check if the user has the 'admin' role
      if (req.customer && req.customer.role === 'admin') {
        next(); // User is an admin, proceed to the route
      } else {
        res.status(403).json({ msg: 'Not authorized as an admin' }); // 403 Forbidden
      }
    } catch (error) {
      res.status(401).json({ msg: 'Not authorized, token failed' });
    }
  }
  if (!token) {
    res.status(401).json({ msg: 'Not authorized, no token' });
  }
};

module.exports = { protectAdmin };