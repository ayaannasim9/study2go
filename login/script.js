document.getElementById('login-form').addEventListener('submit', async function(e) {
  e.preventDefault(); // Prevent form submission

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('/auth/login', {  // Ensure this matches your backend route
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();  // Get the response as JSON

    console.log("Server Response:", data);  // Debug the server response

    if (response.ok) {
      console.log("User logged in or auto-registered successfully!");
      console.log(data);  // Check the data returned from the server
    } else {
      console.error("Error:", data.message);
    }
  } catch (err) {
    console.error("Request failed", err);
  }
});
