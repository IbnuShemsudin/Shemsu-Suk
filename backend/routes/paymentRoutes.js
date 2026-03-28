const express = require('express');
const router = express.Router();
const axios = require('axios');

router.post('/telebirr', async (req, res) => {
  try {
    const { amount, email, firstName, lastName } = req.body;

    // Initialize Chapa transaction
    const response = await axios.post(
      'https://api.chapa.co/v1/transaction/initialize',
      {
        amount: amount,             // amount in ETB
        currency: "ETB",
        email: email,
        first_name: firstName,
        last_name: lastName,
        tx_ref: "tx-" + Date.now(), // unique transaction reference
        callback_url: "http://localhost:5173/payment-success",
        return_url: "http://localhost:5173/payment-success",
        payment_method: "telebirr"  // specify Telebirr
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`
        }
      }
    );

    res.json(response.data); // contains checkout_url
  } catch (error) {
    console.error("Telebirr Init Error:", error.response?.data || error.message);
    res.status(500).json({ message: "Payment Initialization Failed" });
  }
});

module.exports = router;