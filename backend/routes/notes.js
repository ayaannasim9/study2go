const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const User = require("../models/User");

// Route to create a new note
router.post("/create", async (req, res) => {
    const { userId, title, content } = req.body;

    if (!userId || !title || !content) {
        return res.status(400).json({ message: "All fields are required." });
    }

    try {
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        const newNote = new Note({ userId, title, content });
        await newNote.save();

        res.status(201).json({ message: "Note saved successfully.", note: newNote });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error saving note." });
    }
});

// Route to fetch user-specific notes
router.get("/:userId", async (req, res) => {
    const { userId } = req.params;

    try {
        const notes = await Note.find({ userId }).sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error fetching notes." });
    }
});

// Route to delete a note
router.delete("/:noteId", async (req, res) => {
    const { noteId } = req.params;

    try {
        const deletedNote = await Note.findByIdAndDelete(noteId);
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found." });
        }

        res.status(200).json({ message: "Note deleted successfully." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error deleting note." });
    }
});

module.exports = router;
