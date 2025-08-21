// server/models/FoodItemModel.js

const mongoose = require('mongoose');

const FoodItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  imageUrl: { type: String, required: true },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant', // This creates the link to the Restaurant model
    required: true,
  },
});

const FoodItem = mongoose.model('FoodItem', FoodItemSchema);
module.exports = FoodItem;