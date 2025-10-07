// src/models/User.js
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  phone: { type: String },
  avatar: { type: String, default: "" },
  referralCode: { type: String, unique: true },
  role: { type: String, enum: ["customer", "admin"], default: "customer" },
  badges: [{ type: mongoose.Schema.Types.ObjectId, ref: "Badge" }],
  goals: [{ type: mongoose.Schema.Types.ObjectId, ref: "Goal" }],
  orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Post" }],
  addresses: [{
    line1: { type: String, required: true },
    line2: { type: String },
    city: { type: String, required: true },
    state: { type: String },
    country: { type: String, required: true },
    postalCode: { type: String, required: true }
  }]
}, { timestamps: true });

// Hash password before save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model("User", userSchema);
