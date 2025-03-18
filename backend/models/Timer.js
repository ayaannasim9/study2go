const mongoose = require("mongoose");

const TimerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  times: [{ type: Number }] // Array of time durations (in seconds)
});

// Define the Timer model
module.exports = mongoose.model("Timer", TimerSchema);
