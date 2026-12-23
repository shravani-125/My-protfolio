// ========================================
// WEEK 3: ADD JAVASCRIPT
// Portfolio: Shravani Kalekar
// ========================================


// 1. DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const darkModeEnabled =
      document.body.classList.contains("dark-mode");

    if (darkModeEnabled) {
      themeToggle.textContent = "☀️ Light Mode";
      themeToggle.setAttribute(
        "aria-label",
        "Switch to light mode"
      );
    } else {
      themeToggle.textContent = "🌙 Dark Mode";
      themeToggle.setAttribute(
        "aria-label",
        "Switch to dark mode"
      );
    }

  });
}


// 2. CONTACT FORM EMAIL VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const emailInput = document.getElementById("email");
    const emailError = document.getElementById("emailError");
    const successMessage =
      document.getElementById("successMessage");

    const email = emailInput.value.trim();

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    emailError.textContent = "";
    successMessage.textContent = "";

    if (email === "") {

      emailError.textContent =
        "Please enter your email address.";

      emailInput.focus();

    } else if (!emailPattern.test(email)) {

      emailError.textContent =
        "Please enter a valid email address.";

      emailInput.focus();

    } else {

      successMessage.textContent =
        "Your email address is valid! (Demo only — no message was sent.)";

      contactForm.reset();

    }

  });

}


// 3. BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {

  window.addEventListener("scroll", function () {

    if (window.scrollY > 200) {

      backToTop.style.display = "block";

    } else {

      backToTop.style.display = "none";

    }

  });


  backToTop.addEventListener("click", function () {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}