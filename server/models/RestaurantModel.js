// server/models/RestaurantModel.js

const mongoose = require('mongoose');

const RestaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  cuisine: { type: String, required: true },
  address: { type: String, required: true },
  contactNumber: { type: String, required: true },
  isOpen: { type: Boolean, default: true },
  imageUrl: { type: String, required: true },
}, { timestamps: true });

const Restaurant = mongoose.model('Restaurant', RestaurantSchema);
module.exports = Restaurant;