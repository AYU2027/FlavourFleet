// server/routes/restaurantAuthRoutes.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const RestaurantAccount = require('../models/RestaurantAccountModel');

// @route   POST /api/restaurant-auth/register
// @desc    Register a new restaurant account (for admins to do)
router.post('/register', async (req, res) => {
  const { email, password, restaurantId, role } = req.body;
  try {
    const accountExists = await RestaurantAccount.findOne({ email });
    if (accountExists) {
      return res.status(400).json({ msg: 'Account already exists' });
    }
    const account = new RestaurantAccount({
      email,
      password,
      restaurant: restaurantId,
      role
    });
    await account.save();
    res.status(201).json({ msg: 'Restaurant account created successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/restaurant-auth/login
// @desc    Login for restaurant staff
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const account = await RestaurantAccount.findOne({ email });
    if (!account || !(await account.matchPassword(password))) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const payload = {
      account: {
        id: account.id,
        restaurantId: account.restaurant,
        role: account.role,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Make sure this line is at the end
module.exports = router; 