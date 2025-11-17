const Product = require('../models/product');

exports.createProduct = async (req, res) => {
  try {
    console.log("👉 Incoming Product Data:", req.body);
    console.log("👉 User from Token:", req.user);

    const { title, description, price, quantity, unit, location,category } = req.body;

    if (!req.user) {
      console.log("❌ No user found in req.user");
      return res.status(401).json({ message: "Unauthorized - user not found" });
    }

    const product = new Product({
      title,
      description,
      price,
      quantity,
      unit,
      farmer: req.user._id,
      category,
      location,
    });

    await product.save();
    console.log("✅ Product saved successfully:", product);
    res.status(201).json(product);

  } catch (err) {
    console.error("🔥 Error creating product:", err.message);
    res.status(500).json({ message: err.message });
  }
};



exports.getProducts =async (req, res) =>  {
  try {
    // Create filter object
    const filter = {};

    // If category exists in query, add to filter
    if (req.query.category) {
      filter.category = req.query.category;
    }

    // Fetch filtered or all products
    const products = await Product.find(filter);
    res.json(products);

  } catch (err) {
    console.error("Filter Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};


exports.getProduct =  async (req, res) => {
try {
const product = await Product.findById(req.params.id).populate('farmer', 'name email');
if (!product) return res.status(404).json({ msg: 'Product not found' });
res.json(product);
} catch (err) {
console.error(err);
res.status(500).send('Server error');
}
};

exports.deleteproduct=async (req, res) => {
  try {
    console.log('Deleting product with ID:', req.params.id);

    const deleteProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deleteProduct) return res.status(404).json({ msg: 'Crop not found' });
    res.json({ msg: 'Crop deleted successfully' });
  } catch (err) {
    console.error('Delete error:', err.message);
    res.status(500).json({ msg: 'Server error'+ err.message });
  }
};

exports.getProductsByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const products = await Product.find({ category });

    if (!products.length) {
      return res.status(404).json({ msg: "No crops found in this category" });
    }

    res.json(products);
  } catch (err) {
    console.error("Category fetch error:", err.message);
    res.status(500).json({ msg: "Server error" });
  }
};