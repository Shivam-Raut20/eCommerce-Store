const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Place order
router.post('/place', async (req, res) => {
    const { userEmail, products, totalPrice } = req.body;
    const order = new Order({ userEmail, products, totalPrice });
    await order.save();
    res.json({ message: 'Order placed' });
});

// Get user orders
router.get('/:email', async (req, res) => {
    const orders = await Order.find({ userEmail: req.params.email });
    res.json(orders);
});

module.exports = router;