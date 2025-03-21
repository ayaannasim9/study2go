document.addEventListener("DOMContentLoaded", async function () {
    const userId = localStorage.getItem("userId"); // Get logged-in user ID
    if (!userId) return alert("User not identified!");

    try {
        // Fetch tasks from backend
        const response = await fetch(`/tasks?userId=${userId}`);
        if (!response.ok) throw new Error("Failed to fetch tasks");

        const tasks = await response.json();

        // Convert tasks into calendar events
        const events = tasks
            .filter(task => task.dueDate) // Only include tasks with due dates
            .map(task => ({
                title: task.title,
                start: new Date(task.dueDate).toISOString().split("T")[0], // Format date properly
                id: task._id
            }));

        // Initialize FullCalendar
        let calendarEl = document.getElementById("calendar");
        let calendar = new FullCalendar.Calendar(calendarEl, {
            initialView: "dayGridMonth", // Monthly view
            events: events,
            eventClick: function (info) {
                alert(`Task: ${info.event.title}\nDue Date: ${info.event.start.toLocaleDateString()}`);
            }
        });

        calendar.render(); // Render the calendar
    } catch (error) {
        console.error("Error loading calendar:", error);
        alert("Failed to load calendar events.");
    }
});
