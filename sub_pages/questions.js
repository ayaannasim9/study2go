document.getElementById("postQuestion").addEventListener("click", async () => {
    const userId = localStorage.getItem("userId");
    const title = document.getElementById("questionTitle").value;
    const description = document.getElementById("questionDescription").value;

    if (!title || !description) return alert("Please fill in all fields!");

    const response = await fetch("/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, title, description }),
    });

    const data = await response.json();
    if (response.ok) {
        loadQuestions();
        document.getElementById("questionTitle").value = "";
        document.getElementById("questionDescription").value = "";
    } else {
        alert("Error: " + data.message);
    }
});

async function loadQuestions() {
    const response = await fetch("/questions");
    const questions = await response.json();

    const questionsList = document.getElementById("questions");
    questionsList.innerHTML = ""; // Clear list

    questions.forEach(q => {
        const li = document.createElement("li");
        li.innerHTML = `
            <div class="header-container">
                <strong>${q.title}</strong>
                <em>Asked by: ${q.userId && q.userId.username ? q.userId.username : "Unknown User"}</em>
            </div>
            <p>${q.description}</p>
            <button onclick="showAnswerBox('${q._id}')">Answer</button>
            <div id="answer-box-${q._id}" style="display: none; margin-top: 10px;">
                <textarea id="answer-text-${q._id}" rows="3" cols="50" placeholder="Write your answer..."></textarea>
                <button onclick="submitAnswer('${q._id}')">Submit</button>
            </div>
            <ul id="answers-${q._id}">
                ${q.answers.map(answer => `
                    <li>
                        <div class="answer-username">${answer.userId && answer.userId.username ? answer.userId.username : "Unknown User"}</div>
                        <div class="answer-text">${answer.text}</div>
                    </li>
                `).join('')}
            </ul>
        `;
        questionsList.appendChild(li);
    });
}

function showAnswerBox(questionId) {
    const answerBox = document.getElementById(`answer-box-${questionId}`);
    answerBox.style.display = answerBox.style.display === "none" ? "block" : "none";
}

async function submitAnswer(questionId) {
    const text = document.getElementById(`answer-text-${questionId}`).value.trim();
    if (!text) return alert("Answer cannot be empty!");

    const userId = localStorage.getItem("userId");

    await fetch(`/questions/${questionId}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, text }),
    });

    loadQuestions(); // Refresh questions list
}

loadQuestions(); // Load questions when page loads