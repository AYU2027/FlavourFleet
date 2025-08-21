// server/routes/publicRoutes.js
const express = require('express');
const router = express.Router();
const { submitPartnershipRequest } = require('../controllers/publicController');

// POST /api/public/partner-request
router.post('/partner-request', submitPartnershipRequest);

module.exports = router;