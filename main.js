// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("show");
    });
  });
}

// Footer year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Auth tabs
const tabs = document.querySelectorAll(".auth-tab");
const forms = document.querySelectorAll(".auth-form");

if (tabs.length && forms.length) {
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-target");
      tabs.forEach(t => t.classList.remove("active"));
      forms.forEach(f => f.classList.remove("active"));

      tab.classList.add("active");
      document.getElementById(targetId).classList.add("active");
    });
  });
}

// ========== SIMPLE LOGIN (ALERT + REDIRECT) ==========
const loginForm = document.getElementById("loginForm");
const loginNote = document.getElementById("loginNote");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailInput = document.getElementById("loginEmail");
    const email = emailInput ? emailInput.value.trim() : "";

    const msg = email
      ? "Login successful! Welcome " + email
      : "Login successful!";

    // Show alert
    alert(msg);

    // Optional note under form
    if (loginNote) {
      loginNote.textContent = msg + " (demo mode)";
      loginNote.style.color = "#9ca3af";
    }

    // Redirect to main website (overview)
    setTimeout(() => {
      window.location.href = "home.html";   // main page after login
    }, 500);
  });
}




// Fake register handler
const regForm = document.getElementById("registerForm");
const regNote = document.getElementById("regNote");

if (regForm && regNote) {
  regForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("regName")?.value.trim();
    const email = document.getElementById("regEmail")?.value.trim();
    const pass1 = document.getElementById("regPassword")?.value;
    const pass2 = document.getElementById("regPassword2")?.value;

    if (pass1 !== pass2) {
      regNote.style.color = "var(--danger)";
      regNote.textContent = "Passwords do not match.";
      return;
    }

    if (!name || !email) {
      regNote.style.color = "var(--danger)";
      regNote.textContent = "Please fill all required fields.";
      return;
    }

    regNote.style.color = "#9ca3af";
    regNote.textContent = `Account created for ${name}! (Demo only, connect to your API.)`;
    regForm.reset();
  });
}

// Simple animated demo metrics (landing + dashboard cards)
function animateMetric(id, base, variation, suffix = "") {
  const el = document.getElementById(id);
  if (!el) return;

  let current = base;
  setInterval(() => {
    const delta = (Math.random() - 0.5) * variation;
    current = Math.max(0, base + delta);
    el.textContent = suffix
      ? `${current.toFixed(0)}${suffix}`
      : current.toFixed(0);
  }, 2400);
}

// Landing hero metrics
animateMetric("metricCo2", 142, 6);
animateMetric("metricFuel", 18, 3, "%");
animateMetric("metricRoutes", 32, 4);

// Dashboard cards
animateMetric("dashCo2", 128, 4);
animateMetric("dashFuel", 22, 3, "%");
animateMetric("dashRoutes", 58, 5);
animateMetric("dashVehicles", 84, 2);
