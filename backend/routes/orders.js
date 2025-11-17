const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/order');
const Product = require('../models/product');


router.post('/', auth, async (req, res) => {
try {
const { items, address } = req.body; // items: [{product, qty}]
let total = 0;
const detailed = [];
for (const it of items) {
const p = await Product.findById(it.product);
if (!p) return res.status(400).json({ msg: 'Product not found' });
detailed.push({ product: p._id, qty: it.qty, price: p.price });
total += p.price * it.qty;
}
const order = new Order({ buyer: req.user._id, items: detailed, total, address });
await order.save();
res.json(order);
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
});


module.exports = router;