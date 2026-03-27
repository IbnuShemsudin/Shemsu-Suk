const express = require('express');
const router = express.Router();
const { addOrderItems } = require('../controllers/orderController'); // Must use { }
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, addOrderItems);

module.exports = router;