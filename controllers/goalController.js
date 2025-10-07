// src/controllers/goalController.js
const Goal = require("../models/Goal");
const GoalLog = require("../models/GoalLog");

// -------------------- Create Goal --------------------
exports.createGoal = async (req, res) => {
  try {
    const { title, target } = req.body;

    if (!title || !target) {
      return res.status(400).json({ message: "Title and target are required" });
    }

    const goal = new Goal({
      userId: req.user._id,
      title,
      target,
      progress: 0,
      status: "active",
    });

    await goal.save();
    res.status(201).json({ message: "Goal created successfully", goal });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Get User Goals --------------------
exports.getUserGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ goals });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Log Activity --------------------
exports.logActivity = async (req, res) => {
  try {
    const { goalId, activity, value } = req.body;

    if (!goalId || !activity || value === undefined) {
      return res.status(400).json({ message: "goalId, activity, and value are required" });
    }

    const goal = await Goal.findById(goalId);
    if (!goal) return res.status(404).json({ message: "Goal not found" });

    // Create log
    const log = new GoalLog({
      goalId,
      activity,
      value,
    });
    await log.save();

    // Update goal progress
    goal.progress += value;
    if (goal.progress >= goal.target) {
      goal.progress = goal.target;
      goal.status = "completed";
    }
    await goal.save();

    res.json({ message: "Activity logged", goal, log });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- Get Goal Details --------------------
exports.getGoalDetails = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);
    if (!goal) return res.status(404).json({ message: "Goal not found" });

    const logs = await GoalLog.find({ goalId: goal._id }).sort({ createdAt: -1 });

    res.json({ goal, logs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
