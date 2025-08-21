// server/models/RestaurantAccountModel.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const RestaurantAccountSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['manager', 'staff'],
    default: 'staff',
  },
  // This is the crucial link to the restaurant they manage
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true,
  },
}, { timestamps: true });

// Hash password before saving (just like with Customers)
RestaurantAccountSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare passwords for login
RestaurantAccountSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const RestaurantAccount = mongoose.model('RestaurantAccount', RestaurantAccountSchema);
module.exports = RestaurantAccount;