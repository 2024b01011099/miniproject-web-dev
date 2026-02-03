// ✅ Greeting message (only shows if <h2 id="greeting"> exists)
window.addEventListener("load", () => {
  const greetEl = document.getElementById("greeting");
  if (greetEl) {
    const hour = new Date().getHours();
    let msg = "Welcome to Club Connect!";
    if (hour < 12) msg = "Good Morning ☀️";
    else if (hour < 18) msg = "Good Afternoon 🌞";
    else msg = "Good Evening 🌙";
    greetEl.textContent = msg + " Welcome to Club Connect!";
  }
});

// ✅ Form Validation (works only if register form has ids)
function validateForm() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const club = document.getElementById("club");

  if (!name || !email || !club) return true; // no form found on this page

  if (name.value.trim() === "" || email.value.trim() === "" || club.value === "") {
    alert("⚠️ Please fill all fields!");
    return false;
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    alert("Please enter a valid email.");
    return false;
  }

  alert("🎉 Registration successful! Welcome to " + club.value + "!");
  return true;
}

// ✅ Dark Mode Toggle (optional)
const toggle = document.getElementById("theme-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    toggle.textContent = document.body.classList.contains("dark-mode")
      ? "☀️ Light"
      : "🌙 Dark";
  });
}

// ✅ Back to Top Button (optional)
const topBtn = document.getElementById("topBtn");
if (topBtn) {
  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 200 ? "block" : "none";
  });
}

function topFunction() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
// 🌤️ Automatic greeting based on current time
window.onload = function() {
  const greeting = document.getElementById("greeting");
  const hour = new Date().getHours();
  let message = "";

  if (hour < 12) {
    message = "☀️ Good Morning! Welcome to Club Connect!";
  } else if (hour < 18) {
    message = "🌞 Good Afternoon! Explore your favorite clubs!";
  } else {
    message = "🌙 Good Evening! Let’s wrap up the day with passion!";
  }

  greeting.textContent = message;
};