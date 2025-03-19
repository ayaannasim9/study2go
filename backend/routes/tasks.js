const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// ✅ Create Task

// ✅ Create Task
router.post("/add", async (req, res) => {
  try {
    console.log("Received task data:", req.body); // Debugging log

    const { title, userId } = req.body;
    if (!title || !userId) {
      console.error("Missing title or userId"); // Debugging log
      return res.status(400).json({ message: "Missing title or userId" });
    }

    const newTask = new Task({ userId, title });
    await newTask.save();
    res.json(newTask);
  } catch (err) {
    console.error("Error in /tasks/add:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;


// 📌 Get User's Tasks
router.get("/", async (req, res) => {
  try {
    const userId = req.query.userId; // ✅ Get userId from query params
    if (!userId) return res.status(400).json({ message: "Missing userId" });

    const tasks = await Task.find({ userId });
    res.json(tasks);
  } catch (err) {
    console.error("Error in /tasks:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Mark Task as Completed
router.put("/complete/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    task.completed = true;
    await task.save();
    res.json(task);
  } catch (err) {
    console.error("Error in /tasks/complete:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Delete Task Route
router.delete("/delete/:id", async (req, res) => {
  try {
      const task = await Task.findByIdAndDelete(req.params.id);
      if (!task) {
          return res.status(404).json({ message: "Task not found" });
      }
      res.json({ message: "Task deleted successfully" });
  } catch (err) {
      console.error("Error deleting task:", err);
      res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
