// server/routes/restaurantRoutes.js

const express = require('express');
const router = express.Router();
const {
  getRestaurants,
  getRestaurantById,
} = require('../controllers/restaurantController');

// Define the routes and link them to the controller functions
router.route('/').get(getRestaurants);
router.route('/:id').get(getRestaurantById);

module.exports = router;