
"use strict";

// ========================================
// 1. DARK / LIGHT MODE
// ========================================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");

    themeToggle.textContent = isDark
      ? "☀️ Light Mode"
      : "🌙 Dark Mode";

    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  });
}


// ========================================
// 2. CONTACT FORM VALIDATION
// ========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const emailInput = document.getElementById("email");
  const emailError = document.getElementById("emailError");
  const successMessage = document.getElementById("successMessage");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    emailError.textContent = "";
    successMessage.textContent = "";

    emailInput.removeAttribute("aria-invalid");

    const email = emailInput.value.trim();

    if (email === "") {
      emailError.textContent = "Please enter your email address.";

      emailInput.setAttribute("aria-invalid", "true");
      emailInput.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      emailError.textContent = "Please enter a valid email address.";

      emailInput.setAttribute("aria-invalid", "true");
      emailInput.focus();
      return;
    }

    emailInput.removeAttribute("aria-invalid");

    successMessage.textContent =
      "Your email address is valid! (Demo only — no message was sent.)";

    contactForm.reset();
  });

  emailInput.addEventListener("input", () => {
    emailError.textContent = "";
    emailInput.removeAttribute("aria-invalid");
  });
}


// ========================================
// 3. BACK TO TOP BUTTON
// ========================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  const updateBackToTop = () => {
    backToTop.style.display =
      window.scrollY > 200 ? "block" : "none";
  };

  window.addEventListener("scroll", updateBackToTop, {
    passive: true
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth"
    });
  });

  updateBackToTop();
}


// ========================================
// 4. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");

if (menuToggle) {
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.checked = false;
    });
  });
}
