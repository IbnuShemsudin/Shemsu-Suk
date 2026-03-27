const Order = require('../models/orderModel'); // The Constructor
const asyncHandler = require('express-async-handler');

const addOrderItems = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }

  // Create NEW instance using the Constructor
  const order = new Order({
    orderItems: orderItems.map((x) => ({
      ...x,
      product: x.product || x._id, // Map frontend ID to backend 'product'
      _id: undefined,
    })),
    user: req.user._id,
    shippingAddress,
    paymentMethod,
    totalPrice,
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});

module.exports = { addOrderItems }; // Export as an object