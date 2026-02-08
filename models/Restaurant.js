const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
    building: {
        type: String,
        required: true
    },
    street: {
        type: String,
        required: true
    },
    zipcode: {
        type: String,
        required: true
    }
});

const restaurantSchema = new mongoose.Schema({
    address: {
        type: addressSchema,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    cuisine: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    restaurant_id: {
        type: String,
        required: true,
        unique: true
    }
});

module.exports = mongoose.model('Restaurant', restaurantSchema);