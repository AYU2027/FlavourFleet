// server/controllers/restaurantController.js

const Restaurant = require('../models/RestaurantModel');
const FoodItem = require('../models/FoodItemModel');

// @desc    Fetch all restaurants
// @route   GET /api/restaurants
// @access  Public
const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({}); // Find all restaurants
    res.json(restaurants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Fetch a single restaurant and its menu
// @route   GET /api/restaurants/:id
// @access  Public
const getRestaurantById = async (req, res) => {
  try {
    // First, find the restaurant by its ID from the URL parameter
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    // Second, find all food items that belong to this restaurant
    const menu = await FoodItem.find({ restaurant: req.params.id });

    // Combine them into a single response object
    res.json({
      restaurant,
      menu,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getRestaurants, getRestaurantById };