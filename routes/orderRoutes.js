// src/routes/orderRoutes.js
const express = require("express");
const { protect, admin } = require("../middleware/authMiddleware");
const {
  createOrder,
  getUserOrders,
  updateOrderStatus,
  getAllOrders // <-- new
} = require("../controllers/orderController");

const router = express.Router();

// Create new order (user)
router.post("/", protect, createOrder);

// Get orders of logged-in user
router.get("/myorders", protect, getUserOrders);

// Admin: update order status
router.put("/:id/status", protect, admin, updateOrderStatus);

// Admin: view all received orders
router.get("/", protect, admin, getAllOrders);

module.exports = router;
