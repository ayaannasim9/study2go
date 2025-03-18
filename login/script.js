document.getElementById('login-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    console.log("Login response:", data); // Debugging log

    if (response.ok) {
      if (data.user && data.user.id) {
        localStorage.setItem('userId', data.user.id);  // ✅ Store userId
        localStorage.setItem('token', data.token);     // ✅ Store JWT token
        console.log("Stored userId:", localStorage.getItem("userId")); // Debugging log
      } else {
        console.error("No userId returned from server");
      }

      window.location.href = "/home"; // Redirect to home page
    } else {
      document.getElementById('error-message').innerText = data.message || 'Login failed.';
    }
  } catch (err) {
    console.error("Request failed", err);
    document.getElementById('error-message').innerText = 'Request failed. Please try again.';
  }
});
