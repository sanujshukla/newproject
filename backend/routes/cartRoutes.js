const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const { addToCart, getCart,removeItem } = require("../controllers/cartController");

// Add product to cart
router.post("/add", auth, addToCart);

// Get user cart
router.get("/", auth, getCart);

//remove item
router.delete("/remove/:id", auth, removeItem);

module.exports = router;
