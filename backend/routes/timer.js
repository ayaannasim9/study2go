const express = require("express");
const router = express.Router();
const Timer = require("../models/Timer"); // Import the Timer model
const User = require("../models/User"); // Import the User model to validate user existence

// Route to save time data (when user presses reset or finishes a session)
router.post("/save-time", async (req, res) => {
  const { userId, timeData } = req.body; // timeData should be an array of time durations (in seconds)

  if (!userId || !timeData) {
    return res.status(400).json({ message: "User ID and time data are required." });
  }

  try {
    // Check if the user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // Create a new Timer entry for the user
    const newTimer = new Timer({
      userId,
      times: timeData,
    });

    // Save the new timer data to the database
    await newTimer.save();

    return res.status(201).json({ message: "Timer data saved successfully.", data: newTimer });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "An error occurred while saving timer data." });
  }
});

module.exports = router;
