const userId = localStorage.getItem("userId"); // Get logged-in user's ID

if (!userId) {
    alert("Please log in first.");
    window.location.href = "/login"; // Redirect if not logged in
}

// Function to fetch and display notes
async function fetchNotes() {
    const response = await fetch(`/notes/${userId}`);
    const notes = await response.json();

    const notesContainer = document.getElementById("notes-container");
    notesContainer.innerHTML = "";

    notes.forEach(note => {
        const noteElement = document.createElement("div");
        noteElement.classList.add("note");
        noteElement.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button class="delete-btn" onclick="deleteNote('${note._id}')">Delete</button>
        `;
        notesContainer.appendChild(noteElement);
    });
}

// Function to save a new note
async function saveNote() {
    const title = document.getElementById("note-title").value;
    const content = document.getElementById("note-content").value;

    if (!title || !content) {
        alert("Title and content cannot be empty!");
        return;
    }

    const response = await fetch("/notes/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, title, content }),
    });

    const result = await response.json();
    if (response.ok) {
        fetchNotes();
        document.querySelector("#note-title").value="";
        document.querySelector("#note-content").value="";
    } else {
        alert("Error saving note: " + result.message);
    }
}

// Function to delete a note
async function deleteNote(noteId) {
    const response = await fetch(`/notes/${noteId}`, { method: "DELETE" });

    if (response.ok) {
        fetchNotes();
    } else {
        alert("Error deleting note.");
    }
}

// Fetch notes when the page loads
fetchNotes();
