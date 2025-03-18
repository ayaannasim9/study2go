document.getElementById("addTask").addEventListener("click", async () => {
    const taskTitle = document.getElementById("taskInput").value;
  
    if (!taskTitle) {
      alert("Task cannot be empty!");
      return;
    }
  
    const response = await fetch("/tasks/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: taskTitle }),
    });
  
    if (response.ok) {
      loadTasks(); // Refresh task list
      document.getElementById("taskInput").value = ""; // Clear input field
    } else {
      alert("Failed to add task");
    }
});
  
async function loadTasks() {
    const response = await fetch("/tasks");
    const tasks = await response.json();
  
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = ""; // Clear old tasks
  
    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${task.title} ${task.completed ? "(Completed)" : ""}
        ${!task.completed ? `<button onclick="completeTask('${task._id}')">Complete</button>` : ""}
      `;
      taskList.appendChild(li);
    });
}
  
async function completeTask(taskId) {
    await fetch(`/tasks/complete/${taskId}`, {
      method: "PUT",
    });
  
    loadTasks(); // Refresh task list
}

loadTasks(); // Load tasks when page loads
