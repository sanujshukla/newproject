const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createProduct, getProducts, getProduct,deleteproduct ,getProductsByCategory} = require('../controllers/productController');


router.get('/get', getProducts);
router.get("/category/:category", getProductsByCategory);
router.get('/:id', getProduct);
router.post('/', auth, createProduct); // seller only ideally; simple example
router.delete('/delete/:id',auth,deleteproduct);

module.exports = router;
