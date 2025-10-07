// src/routes/authRoutes.js
const express = require("express");
const {
  signup,
  login,
  getProfile,
  updateProfile,
  deleteProfile,
  logout,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.delete("/profile", protect, deleteProfile);
router.post("/logout", protect, logout); // <-- new route

module.exports = router;
