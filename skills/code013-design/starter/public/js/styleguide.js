/*
 * Demo for the widget on /styleguide/: shows how a widget script works.
 * Texts come from data-* attributes in the HTML, so this script works in every language.
 */
(function () {
  "use strict";

  var widget = document.getElementById("styleguide-widget");
  if (!widget) return;

  var nameInput = widget.querySelector("#sg-name");
  var numberInput = widget.querySelector("#sg-number");
  var numberLabel = widget.querySelector("[data-number]");
  var template = widget.querySelector("[data-template]").dataset.template;
  var output = widget.querySelector(".widget__output");

  numberInput.addEventListener("input", function () {
    numberLabel.textContent = numberInput.value;
  });

  widget.querySelector("[data-show]").addEventListener("click", function () {
    output.textContent = template
      .replace("{name}", nameInput.value || "?")
      .replace("{number}", numberInput.value);
    widget.classList.add("is-correct");
  });

  widget.querySelector("[data-confetti]").addEventListener("click", function (event) {
    window.code013.celebrate(event.currentTarget);
  });
})();
