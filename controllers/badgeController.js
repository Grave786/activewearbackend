// src/controllers/badgeController.js
const Badge = require("../models/Badge");
const UserBadge = require("../models/UserBadge");
const User = require("../models/User");

// -------------------- Create Badge (Admin) --------------------
exports.createBadge = async (req, res) => {
  try {
    const { name, description, icon } = req.body;

    const badge = new Badge({ name, description, icon });
    await badge.save();

    res.status(201).json({ message: "Badge created successfully", badge });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Get All Badges --------------------
exports.getBadges = async (req, res) => {
  try {
    const badges = await Badge.find();
    res.json({ badges });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Assign Badge to User (Admin) --------------------
exports.assignBadge = async (req, res) => {
  try {
    const { userId, badgeId } = req.body;

    // Check if badge exists
    const badge = await Badge.findById(badgeId);
    if (!badge) return res.status(404).json({ message: "Badge not found" });

    // Check if already assigned
    const alreadyEarned = await UserBadge.findOne({ userId, badgeId });
    if (alreadyEarned) {
      return res.status(400).json({ message: "User already has this badge" });
    }

    const userBadge = new UserBadge({ userId, badgeId });
    await userBadge.save();

    // Optionally, push badgeId into User model badges array
    await User.findByIdAndUpdate(userId, { $push: { badges: badgeId } });

    res.status(201).json({ message: "Badge assigned successfully", userBadge });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Get User Badges --------------------
exports.getUserBadges = async (req, res) => {
  try {
    const badges = await UserBadge.find({ userId: req.user._id })
      .populate("badgeId", "name description icon");
    res.json({ badges });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Remove Badge from User (Admin) --------------------
exports.removeBadgeFromUser = async (req, res) => {
  try {
    const { userId, badgeId } = req.body;

    const badge = await UserBadge.findOneAndDelete({ userId, badgeId });
    if (!badge) return res.status(404).json({ message: "Badge not found for user" });

    // Also remove from User badges array
    await User.findByIdAndUpdate(userId, { $pull: { badges: badgeId } });

    res.json({ message: "Badge removed from user" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
