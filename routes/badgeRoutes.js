// src/routes/badgeRoutes.js
const express = require("express");
const { protect, admin } = require("../middleware/authMiddleware");
const {
  createBadge,
  getBadges,
  assignBadge,
  getUserBadges,
  removeBadgeFromUser
} = require("../controllers/badgeController");

const router = express.Router();

// Admin routes
router.post("/", protect, admin, createBadge); // create new badge
router.post("/assign", protect, admin, assignBadge); // assign badge to user
router.delete("/remove", protect, admin, removeBadgeFromUser); // remove badge from user

// Public / user routes
router.get("/", protect, getBadges); // list all available badges
router.get("/mybadges", protect, getUserBadges); // get logged-in user's badges

module.exports = router;
