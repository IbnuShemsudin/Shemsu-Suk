const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Give Atlas 60 seconds to find the server (standard is 30)
      serverSelectionTimeoutMS: 60000, 
      // Give the initial connection 30 seconds to complete
      connectTimeoutMS: 30000,
      // Helps avoid issues with modern IPv6/IPv4 dual-stack networks
      family: 4, 
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline);
  } catch (error) {
    console.error(`Error: ${error.message}`.red.bold);
    
    // Log a helpful hint if the error is still about IP whitelisting
    if (error.message.includes('IP')) {
      console.log('HINT: Check if your VPN IP has changed again in the terminal!'.yellow);
    }
    
    process.exit(1);
  }
};

module.exports = connectDB;