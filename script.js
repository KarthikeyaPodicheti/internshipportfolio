// Shared behaviour for every page: mobile nav toggle and contact form validation.
// Wrapped in an IIFE so nothing leaks into the global scope.
(function () {
  // --- Mobile navigation -------------------------------------------------
  // The toggle button only appears on small screens; on wider screens the
  // menu is always visible and the "open" class has no visual effect.
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("primary-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      // classList.toggle returns the new state, which we mirror into aria-expanded.
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Escape closes the menu when focus is inside it, then returns focus to the toggle.
    menu.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // --- Contact form ------------------------------------------------------
  // Only the contact page has a form; every other page stops here.
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");

  // Toggle one field's error text, aria-invalid state and error paragraph.
  function setError(id, message) {
    var input = document.getElementById(id);
    var err = document.getElementById(id + "-error");
    if (message) {
      err.textContent = message;
      err.hidden = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      err.textContent = "";
      err.hidden = true;
      input.removeAttribute("aria-invalid");
    }
  }

  form.addEventListener("submit", function (e) {
    // Stop the browser from submitting so we can validate first.
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var valid = true;

    if (name.length < 2) { setError("name", "Please enter your full name (at least 2 characters)."); valid = false; }
    else setError("name", "");

    // Simple email shape check; the server would still need to verify it.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", "Please enter a valid email address, e.g. name@example.com."); valid = false; }
    else setError("email", "");

    if (message.length < 10) { setError("message", "Please write a message of at least 10 characters."); valid = false; }
    else setError("message", "");

    if (!valid) {
      // Announce the failure and move focus to the first invalid field.
      status.textContent = "Please fix the highlighted errors and try again.";
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    // Valid: greet the visitor and hand off to the mailto submission.
    status.textContent = "Thanks " + name.split(" ")[0] + "! Your message is ready — your email app should open to send it.";
    form.submit();
  });
})();
