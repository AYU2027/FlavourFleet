// server/models/CustomerModel.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const CustomerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email',
    ],
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number'],
  },
  // --- THIS IS THE UPDATED SECTION ---
  role: {
    type: String,
    enum: ['user', 'admin'], // Defines the allowed values
    default: 'user',       // Sets the default value for new documents
  },
  // ------------------------------------
  addresses: [
    {
      street: String,
      city: String,
      state: String,
      zipCode: String,
    },
  ],
}, { timestamps: true }); // Automatically adds createdAt and updatedAt fields

// Mongoose Middleware to hash password before saving (no changes here)
CustomerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare entered password with the hashed password (no changes here)
CustomerSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const Customer = mongoose.model('Customer', CustomerSchema);

module.exports = Customer;