const placeOrderHandler = async (e) => {
  e.preventDefault();
  // ... (validation and loading state)

  try {
    const response = await fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`,
      },
      body: JSON.stringify({
        // THIS MAP IS THE FIX:
        orderItems: cartItems.map((item) => ({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          product: item._id, // Assign the MongoDB ID to the 'product' field
        })),
        shippingAddress: address,
        paymentMethod: 'Telebirr', 
        totalPrice: totalPrice,
      }),
    });

    const data = await response.json();
    // ... (handle response)
  } catch (err) {
    setError("Connection failed. Neural sync interrupted.");
  } finally {
    setLoading(false);
  }
};