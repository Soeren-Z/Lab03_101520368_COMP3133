const express = require('express');
const Restaurant = require('../models/Restaurant');
const router = express.Router();

router.use(express.json())

router.get('/', async (req, res) => {
    try {
        const sortParam = req.query.sortBy;

        if (sortParam) {
            const sortOrder = sortParam === 'DESC' ? -1 : 1;

            const restaurants = await Restaurant.find(
                {},
                '_id cuisine name city restaurant_id'
            ).sort({ restaurant_id: sortOrder });

            return res.json(restaurants);
        }
        const restaurants = await Restaurant.find();
        res.json(restaurants);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/cuisine/:cuisine', async (req, res) => {
    try {
        const cuisineParam = req.params.cuisine;
        const restaurants = await Restaurant.find({ cuisine: cuisineParam });
        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/Delicatessen', async (req, res) => {
    try {
        const restaurants = await Restaurant.find(
            { cuisine: 'Delicatessen', city: { $ne: 'Brooklyn' } },
            'cuisine name city -_id'
        ).sort({ name: 1 });
        res.json(restaurants);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;