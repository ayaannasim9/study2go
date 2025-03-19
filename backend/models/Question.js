const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    answers: [{ type: mongoose.Schema.Types.ObjectId, ref: "Answer" }],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Question", QuestionSchema);
