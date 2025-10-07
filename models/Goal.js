const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  target: { type: Number, required: true }, // e.g. steps, workouts
  progress: { type: Number, default: 0 },
  status: { type: String, enum: ["active", "completed"], default: "active" }
}, { timestamps: true });

module.exports = mongoose.model("Goal", goalSchema);