const mongoose = require('mongoose');
const OrderSchema = new mongoose.Schema({
buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, qty: Number, price: Number }],
total: Number,
address: String,
status: { type: String, default: 'pending' },
createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Order', OrderSchema);