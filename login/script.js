console.log("hello")
document.getElementById('loginForm').addEventListener('submit', async function(e) {
  e.preventDefault(); // Prevent form submission

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  console.log("Form submitted with:", { username, password });  // Log the data

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (response.ok) {
      console.log("User logged in or auto-registered successfully!");
      console.log("Response data:", data);  // Log the response data
    } else {
      console.error("Error:", data.message);
    }
  } catch (err) {
    console.error("Request failed", err);
  }
});
