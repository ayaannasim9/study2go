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
            <strong>${q.title}</strong> <br>
            <em>Asked by: ${q.userId && q.userId.username ? q.userId.username : "Unknown User"}</em>
            <p>${q.description}</p>
            <button onclick="answerQuestion('${q._id}')">Answer</button>
            <ul id="answers-${q._id}">
                ${q.answers.map(answer => `
                    <li><strong>${answer.userId && answer.userId.username ? answer.userId.username : "Unknown User"}:</strong> ${answer.text}</li>
                `).join('')}
            </ul>
        `;
        questionsList.appendChild(li);
    });
}

async function answerQuestion(questionId) {
    const text = prompt("Enter your answer:");
    if (!text) return;

    const userId = localStorage.getItem("userId");

    await fetch(`/questions/${questionId}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, text }),
    });

    loadQuestions();
}

loadQuestions(); // Load questions when page loads
