// server/middleware/restaurantAuthMiddleware.js
const jwt = require('jsonwebtoken');
const RestaurantAccount = require('../models/RestaurantAccountModel');

const protectRestaurant = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Attach the payload from the token to the request object
      // This payload contains the account ID, restaurant ID, and role
      req.account = decoded.account; 
      
      next();
    } catch (error) {
      res.status(401).json({ msg: 'Not authorized, token failed' });
    }
  }
  if (!token) {
    res.status(401).json({ msg: 'Not authorized, no token' });
  }
};

module.exports = { protectRestaurant };