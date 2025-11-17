const Cart = require("../models/Cart");
const Product = require("../models/product");

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const userId = req.user.id;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ msg: "Product not found" });

    let existing = await Cart.findOne({ user: userId, cropId: productId });

    if (existing) {
      existing.quantity += quantity;
      await existing.save();
      return res.json({ msg: "Cart updated successfully" });
    }

    const cartItem = new Cart({
      user: userId,
      cropId: product._id,
      cropName: product.title,
      cropPrice: product.price,
      quantity
    });

    await cartItem.save();
    res.json({ msg: "Added to cart" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error while adding to cart" });
  }
};

// Get cart items
exports.getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.find({ user: userId });
    res.json({ cart });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Failed to fetch cart" });
  }
};

// Remove item from cart
exports.removeItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const itemId = req.params.id;

    // Validate ObjectId
    if (!itemId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ msg: "Invalid cart item ID" });
    }

    const result = await Cart.deleteOne({ _id: itemId, user: userId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ msg: "Item not found in cart" });
    }

    res.json({ msg: "Item removed from cart" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Failed to remove item from cart" });
  }
};
