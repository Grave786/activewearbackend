// src/models/Product.js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  images: [{ type: String }],
  sizes: [{ type: String }], // e.g. ["S", "M", "L", "XL"]
  stock: { type: Number, default: 0 },
  category: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
