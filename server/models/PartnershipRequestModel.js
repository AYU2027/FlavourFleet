// server/models/PartnershipRequestModel.js
const mongoose = require('mongoose');

const PartnershipRequestSchema = new mongoose.Schema({
  restaurantName: {
    type: String,
    required: true,
  },
  ownerName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'Reviewed', 'Onboarded'],
    default: 'Pending',
  },
}, { timestamps: true });

const PartnershipRequest = mongoose.model('PartnershipRequest', PartnershipRequestSchema);
module.exports = PartnershipRequest;