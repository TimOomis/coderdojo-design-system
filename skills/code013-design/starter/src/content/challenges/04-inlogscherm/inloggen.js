/*
 * Challenge "Inlogscherm": a login form that checks the password in the browser.
 * That's not safe at all: everyone can read this file... like you're doing right now!
 */
(function () {
  "use strict";

  var widget = document.getElementById("inloggen");
  if (!widget) return;

  // The "secret" login details
  var gebruikersnaam = "admin";
  var wachtwoord = "superkat42";

  var form = widget.querySelector("form");
  var output = widget.querySelector(".widget__output");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.elements.username.value.trim();
    var password = form.elements.password.value;
    var ok = name === gebruikersnaam && password === wachtwoord;

    widget.classList.toggle("is-correct", ok);
    widget.classList.toggle("is-wrong", !ok);
    output.textContent = ok ? widget.dataset.welcome : widget.dataset.wrong;
  });
})();
