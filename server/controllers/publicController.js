// server/controllers/publicController.js
const PartnershipRequest = require('../models/PartnershipRequestModel');

const submitPartnershipRequest = async (req, res) => {
  const { restaurantName, ownerName, email, phone } = req.body;
  try {
    const newRequest = new PartnershipRequest({
      restaurantName,
      ownerName,
      email,
      phone,
    });
    await newRequest.save();
    res.status(201).json({ msg: 'Your request has been submitted successfully.' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

module.exports = { submitPartnershipRequest };