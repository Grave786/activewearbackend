// src/routes/wishlistRoutes.js
const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { getWishlist, addToWishlist, removeFromWishlist } = require("../controllers/wishlistController");

const router = express.Router();

// Get user's wishlist
router.get("/", protect, getWishlist);

// Add a product to wishlist
router.post("/add", protect, addToWishlist);

// Remove a product from wishlist
router.post("/remove", protect, removeFromWishlist);

module.exports = router;
