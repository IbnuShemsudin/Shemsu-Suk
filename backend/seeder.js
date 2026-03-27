const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const User = require('./models/userModel');
const Product = require('./models/productModel'); // Ensure this model exists!
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // 1. Wipe everything clean first
    await User.deleteMany();
    await Product.deleteMany();

    // 2. Create the Admin User
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      isAdmin: true,
    });

    // 3. Seed Sample Products (Fixes your 404 error)
    const sampleProducts = [
      {
        user: adminUser._id,
        name: 'Neural Link Gen-1',
        image: '/images/neural-link.jpg',
        description: 'Advanced brain-computer interface for seamless data transfer.',
        brand: 'Shemsu',
        category: 'Electronics',
        price: 1200.00,
        countInStock: 5,
        rating: 5,
        numReviews: 12,
      },
      {
        user: adminUser._id,
        name: 'Ether-Shift Hoodie',
        image: '/images/hoodie.jpg',
        description: 'Smart-fabric apparel with integrated haptic feedback.',
        brand: 'EthioAesthetics',
        category: 'Apparel',
        price: 85.00,
        countInStock: 20,
        rating: 4.5,
        numReviews: 8,
      }
    ];

    await Product.create(sampleProducts);

    console.log('🚀 Neural System Primed: Users & Products Imported!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`🔥 Seeding Failed: ${error.message}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();
    console.log('🗑️ Neural Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`🔥 Destruction Failed: ${error.message}`.red.inverse);
    process.exit(1);
  }
};

// Allows you to run 'node seeder -d' to wipe the DB
if (process.argv === '-d') {
  destroyData();
} else {
  importData();
}