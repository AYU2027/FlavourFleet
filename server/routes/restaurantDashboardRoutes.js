// server/routes/restaurantDashboardRoutes.js
const express = require('express');
const router = express.Router();
const { protectRestaurant } = require('../middleware/restaurantAuthMiddleware');

// --- Import Controllers ---
// This keeps our route file clean by separating the logic
const { 
  getRestaurantOrders, 
  updateOrderStatus 
} = require('../controllers/restaurantDashboardController');
const { 
  addMenuItem, 
  updateMenuItem, 
  deleteMenuItem,
  getDishIdeas, // <-- Import the new dish idea function
} = require('../controllers/menuController');

// --- Order Management Routes ---
// GET /api/restaurant-dashboard/orders
router.route('/orders').get(protectRestaurant, getRestaurantOrders);

// PUT /api/restaurant-dashboard/orders/:id/status
router.route('/orders/:id/status').put(protectRestaurant, updateOrderStatus);

// --- Menu Management Routes ---
// GET /api/restaurant-dashboard/menu/ideas
router.route('/menu/ideas').get(protectRestaurant, getDishIdeas); // <-- The new route for fetching ideas

// POST /api/restaurant-dashboard/menu
router.route('/menu').post(protectRestaurant, addMenuItem);

// PUT & DELETE /api/restaurant-dashboard/menu/:itemId
router.route('/menu/:itemId')
  .put(protectRestaurant, updateMenuItem)
  .delete(protectRestaurant, deleteMenuItem);

module.exports = router;