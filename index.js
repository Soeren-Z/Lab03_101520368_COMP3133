const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const restaurantRouter = require('./routes/RestaurantRoutes');

const app = express();
dotenv.config();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "";

mongoose.connect(MONGO_URI);

mongoose.connection.on('connected', () => {
    console.log('MongoDB connected');
});

mongoose.connection.on('error', err => {
    console.error('MongoDB connection error:', err);
});

app.use('/restaurants', restaurantRouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:3000`)
    console.log(`Press Ctrl+c to stop`);
});