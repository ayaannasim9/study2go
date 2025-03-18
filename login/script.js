document.getElementById('login-form').addEventListener('submit', async function (e) {
  e.preventDefault(); // Prevent form submission

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (response.ok) {
      console.log("User logged in or auto-registered successfully!");
      console.log(data); // Check the data returned from the server

      // Clear the input fields after successful login
      document.getElementById('username').value = '';
      document.getElementById('password').value = '';
      window.location.href = "/home";
    } else {
      console.error("Error:", data.message);
      document.getElementById('error-message').innerText = data.message || 'An error occurred.';
    }
  } catch (err) {
    console.error("Request failed", err);
    document.getElementById('error-message').innerText = 'Request failed. Please try again.';
  }
});
