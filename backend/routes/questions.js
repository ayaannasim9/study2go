const express = require("express");
const router = express.Router();
const Question = require("../models/Question");
const Answer = require("../models/Answer");

// ✅ 1. Get all questions
router.get("/", async (req, res) => {
    try {
        const questions = await Question.find()
            .populate({
                path: "answers",
                populate: { path: "userId", model: "User", select: "username" } // ✅ Ensure correct population
            })
            .populate({ path: "userId", model: "User", select: "username" }); // ✅ Ensure correct population

        res.json(questions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

// ✅ 2. Post a new question
router.post("/", async (req, res) => {
    const { userId, title, description } = req.body;

    if (!userId || !title || !description) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const newQuestion = new Question({ userId, title, description });
        await newQuestion.save();
        res.status(201).json({ message: "Question posted successfully", question: newQuestion });
    } catch (err) {
        res.status(500).json({ message: "Error posting question" });
    }
});

// ✅ 3. Get a single question by ID
router.get("/:id", async (req, res) => {
    try {
        const question = await Question.findById(req.params.id)
            .populate({
                path: "answers",
                populate: { path: "userId", model: "User", select: "username" } // ✅ Ensure correct population
            })
            .populate({ path: "userId", model: "User", select: "username" }); // ✅ Ensure correct population

        if (!question) {
            return res.status(404).json({ message: "Question not found" });
        }
        res.json(question);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Error fetching question" });
    }
});

// ✅ 4. Answer a question
router.post("/:id/answer", async (req, res) => {
    const { userId, text } = req.body;
    const questionId = req.params.id;

    if (!userId || !text) {
        return res.status(400).json({ message: "User ID and answer text are required" });
    }

    try {
        const answer = new Answer({ questionId, userId, text });
        await answer.save();

        // Update the question with the new answer
        await Question.findByIdAndUpdate(questionId, { $push: { answers: answer._id } });

        res.status(201).json({ message: "Answer added successfully", answer });
    } catch (err) {
        res.status(500).json({ message: "Error adding answer" });
    }
});

module.exports = router;
