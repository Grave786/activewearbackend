// src/models/Cart.js
const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    qty: { type: Number, required: true, default: 1 },
    price: { type: Number, required: true }
  }],
  total: { type: Number, required: true, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Cart", cartSchema);
