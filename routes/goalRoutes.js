// src/routes/goalRoutes.js
const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  createGoal,
  getUserGoals,
  logActivity,
  getGoalDetails
} = require("../controllers/goalController");

const router = express.Router();

// User goals
router.post("/", protect, createGoal);
router.get("/", protect, getUserGoals);
router.post("/log", protect, logActivity);
router.get("/:id", protect, getGoalDetails);

module.exports = router;
