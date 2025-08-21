// server/controllers/menuController.js
const FoodItem = require('../models/FoodItemModel');
const Restaurant = require('../models/RestaurantModel');
const axios = require('axios'); // Required for making HTTP requests to external APIs

// @desc    Add a new food item to the menu
// @access  Private (Restaurant Manager)
const addMenuItem = async (req, res) => {
  const { name, description, price, category, imageUrl } = req.body;
  // The restaurant ID is securely attached to the request by our middleware
  const restaurantId = req.account.restaurantId;

  try {
    const newFoodItem = new FoodItem({
      name,
      description,
      price,
      category,
      imageUrl,
      restaurant: restaurantId,
    });

    const savedItem = await newFoodItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Update an existing food item
// @access  Private (Restaurant Manager)
const updateMenuItem = async (req, res) => {
  const { name, description, price, category, imageUrl } = req.body;
  const { itemId } = req.params;
  const restaurantId = req.account.restaurantId;

  try {
    const item = await FoodItem.findById(itemId);

    if (!item) {
      return res.status(404).json({ msg: 'Menu item not found' });
    }

    // Security check: ensure the item belongs to the manager's restaurant
    if (item.restaurant.toString() !== restaurantId) {
      return res.status(401).json({ msg: 'Not authorized to update this item' });
    }

    // Update fields only if they are provided in the request
    item.name = name || item.name;
    item.description = description || item.description;
    item.price = price || item.price;
    item.category = category || item.category;
    item.imageUrl = imageUrl || item.imageUrl;

    const updatedItem = await item.save();
    res.json(updatedItem);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete a food item from the menu
// @access  Private (Restaurant Manager)
const deleteMenuItem = async (req, res) => {
  const { itemId } = req.params;
  const restaurantId = req.account.restaurantId;

  try {
    const item = await FoodItem.findById(itemId);

    if (!item) {
      return res.status(404).json({ msg: 'Menu item not found' });
    }

    // Security check
    if (item.restaurant.toString() !== restaurantId) {
      return res.status(401).json({ msg: 'Not authorized to delete this item' });
    }

    await item.deleteOne();
    res.json({ msg: 'Menu item removed successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Fetch dish ideas from Spoonacular API
// @access  Private (Restaurant Manager)
const getDishIdeas = async (req, res) => {
  const { query } = req.query; // e.g., /ideas?query=pizza

  if (!query) {
    return res.status(400).json({ msg: 'A search query is required' });
  }

  try {
    const response = await axios.get(`https://api.spoonacular.com/recipes/complexSearch`, {
      params: {
        query: query,
        number: 12, // Get a nice grid of 12 results
        addRecipeInformation: true, // Include details like summary and image
        apiKey: process.env.SPOONACULAR_API_KEY,
      }
    });

    // Transform the complex data from Spoonacular into a simple format our frontend needs
    const ideas = response.data.results.map(recipe => ({
      id: recipe.id,
      name: recipe.title,
      // Clean up the summary by removing HTML tags and trimming it
      description: recipe.summary.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...',
      imageUrl: recipe.image,
    }));
    
    res.json(ideas);
  } catch (err) {
    // Log the detailed error from the Spoonacular API for easier debugging
    console.error("Spoonacular API error:", err.response?.data || err.message);
    res.status(500).send('Failed to fetch dish ideas from external service');
  }
};

// Export all functions to be used by the router
module.exports = { 
  addMenuItem, 
  updateMenuItem, 
  deleteMenuItem,
  getDishIdeas,
};