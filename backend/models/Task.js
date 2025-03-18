const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" }, // ✅ Ensure userId is ObjectId
  title: { type: String, required: true },
  completed: { type: Boolean, default: false }
});

module.exports = mongoose.model("Task", TaskSchema);
