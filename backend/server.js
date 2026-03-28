// 1. DNS FIX
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); 

// 2. REQUIRED IMPORTS
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const connectDB = require('./config/db');
const axios = require('axios'); 
require('colors');

// Load env vars
dotenv.config();

// 3. Connect to Database
connectDB();

// 4. Initialize Express
const app = express();

// ✅ CORS: Explicitly allow Vite
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 5. Routes (MOUNTED BEFORE 404 HANDLER)
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');
const chatRoutes = require('./routes/chatRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

app.use('/api/products', productRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/upload', uploadRoutes);

// 6. Static Folder for Uploads
const __dirnamePath = path.resolve();
const uploadDir = path.join(__dirnamePath, 'uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir, { recursive: true });
}
app.use('/uploads', express.static(uploadDir));

// 7. Health Check
app.get('/', (req, res) => {
    res.send('Shemsu Neural API is running...');
});

// 8. Error & 404 Handlers (CRITICAL: MUST BE LAST)
app.use((req, res, next) => {
    if (req.originalUrl.startsWith('/api')) {
        console.log(`❌ 404: Route ${req.method} ${req.originalUrl} not found`.red);
        return res.status(404).json({ message: `Neural Route ${req.originalUrl} not found` });
    }
    next();
});

app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    console.error(`🔥 Neural System Error: ${err.message}`.red);
    res.status(statusCode).json({ 
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack 
    });
});

// 9. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', async () => {
    console.log(`🚀 Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold);
    try {
        const { data } = await axios.get('https://api.ipify.org?format=json');
        console.log(`Your Public IP is: ${data.ip}`.magenta.bold);
    } catch (error) {
        console.log('Public IP lookup skipped.'.red);
    }
});