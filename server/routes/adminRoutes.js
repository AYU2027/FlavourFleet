// server/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// Import all the controller functions that will handle the logic for these routes
const { 
  getPlatformStats, 
  onboardRestaurant,
  getAllUsers,
  getAllRestaurants,
  getAllOrders,
  getPartnershipRequests, // <-- Newly added controller function
} = require('../controllers/adminController');

// --- Main Dashboard Routes ---
router.get('/stats', protectAdmin, getPlatformStats);
router.post('/restaurants', protectAdmin, onboardRestaurant);

// --- Data Table / Detailed View Routes ---
router.get('/users', protectAdmin, getAllUsers);
router.get('/restaurants', protectAdmin, getAllRestaurants);
router.get('/orders', protectAdmin, getAllOrders);
router.get('/partner-requests', protectAdmin, getPartnershipRequests); // <-- Newly added route

module.exports = router;