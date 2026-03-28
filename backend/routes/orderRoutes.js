const express = require("express");
const router = express.Router();
const Order = require("../models/orderModel");
const { protect, admin } = require("../middleware/authMiddleware");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// --- Multer setup ---
const screenshotDir = path.join(__dirname, "../uploads/screenshots");
if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir, { recursive: true });

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, screenshotDir);
  },
  filename(req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname.split(" ").join("-")}`);
  },
});
const upload = multer({ storage });

// --- CREATE ORDER ---
router.post("/", protect, upload.single("screenshot"), async (req, res) => {
  try {
    const orderItems = JSON.parse(req.body.orderItems);
    const shippingAddress = JSON.parse(req.body.shippingAddress);
    const totalPrice = req.body.totalPrice;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: "No order items provided" });
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod: req.body.paymentMethod,
      totalPrice,
      paymentScreenshot: req.file ? `/uploads/screenshots/${req.file.filename}` : null,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- Upload Screenshot (optional) ---
router.put("/:id/pay", protect, upload.single("screenshot"), async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (req.file) {
      order.paymentScreenshot = `/uploads/screenshots/${req.file.filename}`;
      await order.save();
      return res.json(order);
    }

    res.status(400).json({ message: "No screenshot uploaded" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- Admin Approve Payment ---
router.put("/:id/approve", protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.isPaid = true;
    order.paidAt = Date.now();
    const updated = await order.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- Get All Orders (Admin) ---
router.get("/", protect, admin, async (req, res) => {
  const orders = await Order.find({}).populate("user", "name email");
  res.json(orders);
});

module.exports = router;