const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  cropId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  cropName: { type: String, required: true },
  cropPrice: { type: Number, required: true },
  quantity: { type: Number, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model("Cart", CartSchema);
