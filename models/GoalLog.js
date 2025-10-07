const mongoose = require("mongoose");
const goalLogSchema = new mongoose.Schema({
  goalId: { type: mongoose.Schema.Types.ObjectId, ref: "Goal", required: true },
  activity: { type: String, required: true },
  value: { type: Number, required: true },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("GoalLog", goalLogSchema)