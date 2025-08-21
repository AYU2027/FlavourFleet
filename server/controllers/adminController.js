// server/controllers/adminController.js
const Customer = require('../models/CustomerModel');
const Restaurant = require('../models/RestaurantModel');
const Order = require('../models/OrderModel');
const RestaurantAccount = require('../models/RestaurantAccountModel');
const PartnershipRequest = require('../models/PartnershipRequestModel'); // <-- Newly added model

// @desc    Get platform-wide statistics
const getPlatformStats = async (req, res) => {
  try {
    const userCount = await Customer.countDocuments({ role: 'user' });
    const restaurantCount = await Restaurant.countDocuments();
    const orderCount = await Order.countDocuments();
    res.json({ users: userCount, restaurants: restaurantCount, orders: orderCount });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Onboard a new restaurant and create its manager account
const onboardRestaurant = async (req, res) => {
  const { 
    name, description, cuisine, address, contactNumber, imageUrl, 
    managerEmail, managerPassword 
  } = req.body;
  try {
    const restaurantExists = await Restaurant.findOne({ name });
    if (restaurantExists) {
      return res.status(400).json({ msg: 'Restaurant with this name already exists' });
    }
    const accountExists = await RestaurantAccount.findOne({ email: managerEmail });
    if (accountExists) {
      return res.status(400).json({ msg: 'An account with this email already exists' });
    }
    const newRestaurant = new Restaurant({ name, description, cuisine, address, contactNumber, imageUrl });
    const savedRestaurant = await newRestaurant.save();
    const newAccount = new RestaurantAccount({
      email: managerEmail,
      password: managerPassword,
      restaurant: savedRestaurant._id,
      role: 'manager',
    });
    await newAccount.save();
    res.status(201).json({ msg: 'Restaurant onboarded successfully', restaurant: savedRestaurant });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get a list of all users (customers)
const getAllUsers = async (req, res) => {
  try {
    const users = await Customer.find({ role: 'user' }).select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get a list of all restaurants
const getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({});
    res.json(restaurants);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get a list of all orders on the platform
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
                              .populate('customer', 'name email')
                              .populate('restaurant', 'name')
                              .sort({ createdAt: -1 });
    res.json(orders);

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all pending partnership requests
// @access  Private (Admin)
const getPartnershipRequests = async (req, res) => {
  try {
    // Find requests that are still 'Pending' and show the newest first
    const requests = await PartnershipRequest.find({ status: 'Pending' }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Export all functions to be used in the routes file
module.exports = { 
  getPlatformStats, 
  onboardRestaurant,
  getAllUsers,
  getAllRestaurants,
  getAllOrders,
  getPartnershipRequests, // <-- Newly added function
};