/* AC Service Siliguri — tiny script (menu + WhatsApp booking form). */
(function () {
  // CHANGE THIS: your WhatsApp number with country code, digits only.
  var WHATSAPP_NUMBER = "918617513004";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Booking form → opens WhatsApp with the details already typed
  var form = document.getElementById("book-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var lines = [
        "Hi, I want to book an AC service.",
        "Name: " + f.name.value.trim(),
        "Phone: " + f.phone.value.trim(),
        "Area: " + f.area.value.trim(),
        "Service: " + f.service.value
      ];
      if (f.message.value.trim()) lines.push("Problem: " + f.message.value.trim());
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
