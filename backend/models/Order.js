const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userEmail: String,
    products: [
        { name: String, price: Number, quantity: Number }
    ],
    totalPrice: Number
});

module.exports = mongoose.model('Order', orderSchema);