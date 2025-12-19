const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  console.log("Submitting login:", username, password);

  fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then(res => res.json())
  .then(data => {
    console.log("Response from server:", data);
    if (data.success) {
      alert("Login successful! Role: " + data.role);
      window.location.href = "dashboard.html";
    } else {
      alert(data.message);
    }
  })
  .catch(err => {
    console.error("Fetch error:", err);
    alert("Server error. Try again later.");
  });
});
