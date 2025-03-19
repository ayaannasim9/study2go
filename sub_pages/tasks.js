loadTasks()
document.getElementById("addTask").addEventListener("click", async () => {
    const taskTitle = document.getElementById("taskInput").value;
    const userId = localStorage.getItem("userId"); // ✅ Get userId

    if (!taskTitle) return alert("Task cannot be empty!");
    if (!userId || userId === "undefined") {
      alert("User ID is missing! Please log in again.");
      console.error("Missing userId in localStorage");
      return;
    }

    console.log("Sending task data:", { title: taskTitle, userId }); // Debugging

    const response = await fetch("/tasks/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: taskTitle, userId }) // ✅ Send userId
    });

    const data = await response.json();
    console.log("Task added response:", data); // Debugging

    if (response.ok) {
      loadTasks(); // Refresh task list
      document.getElementById("taskInput").value = ""; // Clear the input field
    } else {
      alert("Error adding task: " + data.message);
    }
});




  
async function loadTasks() {
    const userId = localStorage.getItem("userId"); // Get logged-in userId

    if (!userId) {
      alert("User not identified!");
      return;
    }

    const response = await fetch(`/tasks?userId=${userId}`); // Pass userId as a query param
    const tasks = await response.json();

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = ""; // Clear old tasks

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${task.title} ${task.completed ? "(Completed)" : ""}
        ${!task.completed ? `<button class="complete-btn" onclick="completeTask('${task._id}')">Complete</button>` : ""}
        <button class="delete-btn" onclick="deleteTask('${task._id}')">Delete</button>
      `;
      taskList.appendChild(li);
    });
}

async function deleteTask(taskId) {
  const response = await fetch(`/tasks/delete/${taskId}`, { method: "DELETE" });

  if (response.ok) {
      loadTasks(); // Refresh task list
  } else {
      alert("Error deleting task.");
  }
}
  
async function completeTask(taskId) {
    const userId = localStorage.getItem("userId");

    await fetch(`/tasks/complete/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }), // Send userId to verify ownership
    });

    loadTasks(); // Refresh task list
}

