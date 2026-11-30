/* Country Girl City Guide - contact form interaction */
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const message = document.getElementById("form-message");

  if (!form || !message) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = document.getElementById("name").value.trim();
    message.dataset.submittedName = name;
    message.textContent = window.countryGirlFormMessage ? window.countryGirlFormMessage(name) : "Thanks, " + name + "! Your message is ready. This demo form does not send data to a server.";
    form.reset();
  });
});


/* Module 5: persistent light/dark theme interaction */
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector("[data-theme-toggle]");
  if (!toggle) return;

  const icon = toggle.querySelector("i");
  const label = toggle.querySelector("[data-theme-label]");
  const savedTheme = localStorage.getItem("cg-theme");

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    if (label) label.textContent = isDark ? "Light mode" : "Dark mode";
    if (icon) icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }

  applyTheme(savedTheme === "dark");
  toggle.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark-theme");
    applyTheme(isDark);
    try { localStorage.setItem("cg-theme", isDark ? "dark" : "light"); } catch (error) { /* Theme still works for this page. */ }
  });
});
