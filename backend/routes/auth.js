const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Login or Auto-Register
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    let user = await User.findOne({ username });

    if (!user) {
      // If user does not exist, create a new one
      const hashedPassword = await bcrypt.hash(password, 10);
      user = new User({ username, password: hashedPassword });
      await user.save();  // Save user to database
      console.log("New user created:", user);  // Log for debugging
    } else {
      // If user exists, check password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid password" });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    // Send back user data and token
    res.json({ token, user: { id: user._id, username: user.username } });

  } catch (err) {
    console.error("Error during login:", err);  // Log error for debugging
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
