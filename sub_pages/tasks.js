loadTasks()
document.getElementById("addTask").addEventListener("click", async () => {
  const taskTitle = document.getElementById("taskInput").value;
  const dueDateRaw = document.getElementById("dueDateInput").value; // Get date input
  const userId = localStorage.getItem("userId");

  if (!taskTitle) return alert("Task cannot be empty!");

  // Convert YYYY-MM-DD to DD/MM/YYYY
  let dueDateFormatted = "";
  if (dueDateRaw) {
      const dateObj = new Date(dueDateRaw);
      const day = String(dateObj.getDate()).padStart(2, "0");
      const month = String(dateObj.getMonth() + 1).padStart(2, "0"); 
      const year = dateObj.getFullYear();
      dueDateFormatted = `${day}/${month}/${year}`;
  }

  const response = await fetch("/tasks/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: taskTitle, userId, dueDate: dueDateRaw }), // Store raw date
  });

  const data = await response.json();

  if (response.ok) {
      const taskList = document.getElementById("taskList");

      // ✅ Display Due Date BELOW the task
      const li = document.createElement("li");
      li.innerHTML = `
        <div class="task-content">
            <div class="task-text">${data.title}</div>
            ${dueDateRaw ? `<div class="due-date">${dueDateFormatted}</div>` : ""}
        </div>
        <div class="task-buttons">
            <button class="complete-btn" onclick="completeTask('${data._id}')">Complete</button>
            <button class="delete-btn" onclick="deleteTask('${data._id}')">Delete</button>
        </div>
    `;
      taskList.appendChild(li);

      // ✅ Clear inputs after adding task
      document.getElementById("taskInput").value = "";
      document.getElementById("dueDateInput").value = "";
  } else {
      alert("Error adding task.");
  }
});


  
async function loadTasks() {
  const userId = localStorage.getItem("userId");
  if (!userId) return alert("User not identified!");

  const response = await fetch(`/tasks?userId=${userId}`);
  const tasks = await response.json();

  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task) => {
      const dueDate = task.dueDate ? new Date(task.dueDate) : null;
      let dueDateText = "";

      if (dueDate) {
          const day = String(dueDate.getDate()).padStart(2, "0");
          const month = String(dueDate.getMonth() + 1).padStart(2, "0");
          const year = dueDate.getFullYear();
          dueDateText = `<div class="due-date">${day}/${month}/${year}</div>`; // Subtle styling below task
      }

      const li = document.createElement("li");
      li.innerHTML = `
      <div class="task-content">
          <div class="task-text">${task.title} ${task.completed ? "(Completed)" : ""}</div>
          ${dueDateText}
      </div>
      <div class="task-buttons">
          ${!task.completed ? `<button class="complete-btn" onclick="completeTask('${task._id}')">Complete</button>` : ""}
          <button class="delete-btn" onclick="deleteTask('${task._id}')">Delete</button>
      </div>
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

  // Mark the task as completed in the backend
  const response = await fetch(`/tasks/complete/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }), // Send userId to verify ownership
  });

  if (response.ok) {
      // After completing the task, load and update the task list
      loadTasks(); // Refresh task list to show updated status
  } else {
      alert("Error completing task.");
  }
}


