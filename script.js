// script.js

// ================================
// FORM VALIDATION
// ================================
const form = document.getElementById("signup-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // stop form from submitting by default

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Custom validation logic
  if (username.length < 3) {
    message.textContent = "Username must be at least 3 characters long.";
    message.style.color = "red";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    message.textContent = "Please enter a valid email address.";
    message.style.color = "red";
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters long.";
    message.style.color = "red";
    return;
  }

  // If all validations pass
  message.textContent = "Form submitted successfully!";
  message.style.color = "green";
});


// ================================
// INTERACTIVE FEATURE 1: COUNTER
// ================================
let count = 0;
const counterBtn = document.getElementById("counter-btn");
const counterDisplay = document.getElementById("counter");

counterBtn.addEventListener("click", function() {
  count++;
  counterDisplay.textContent = count;
});


// ================================
// INTERACTIVE FEATURE 2: THEME TOGGLE
// ================================
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "Switch to Light Mode";
  } else {
    themeToggle.textContent = "Switch to Dark Mode";
  }
});
