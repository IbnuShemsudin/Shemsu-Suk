const Order = require('../models/orderModel');
const asyncHandler = require('express-async-handler'); // Recommended for cleaner errors

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('Neural payload empty: No order items found.');
  }

  // Final check: Is Order actually a function/constructor?
  if (typeof Order !== 'function') {
    console.error("DEBUG: Order model loaded as:", typeof Order, Order);
    res.status(500);
    throw new Error('Server configuration error: Order model is not a constructor.');
  }

  const order = new Order({
    orderItems: orderItems.map((x) => ({
      ...x,
      product: x.product || x._id, // Support both mappings just in case
      _id: undefined, 
    })),
    user: req.user._id,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  });

  const createdOrder = await order.save();
  
  // Note: If you want to trigger Telebirr here, 
  // you would call the Chapa API before sending the response.
  res.status(201).json(createdOrder);
});

module.exports = { addOrderItems };