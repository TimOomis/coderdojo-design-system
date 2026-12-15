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

  numberInput.addEventListener("input", function () {
    numberLabel.textContent = numberInput.value;
  });

  widget.querySelector("[data-show]").addEventListener("click", function () {
    var text = template
      .replace("{name}", nameInput.value || "?")
      .replace("{number}", numberInput.value);
    // Shows the text, makes the widget green and fires the confetti
    window.code013.solve(widget, true, text);
  });

  widget.querySelector("[data-celebrate]").addEventListener("click", function (event) {
    window.code013.celebrate(event.currentTarget);
  });

  // The season previews: each button fires the confetti of its own season
  document.querySelectorAll("[data-season-preview] [data-celebrate]").forEach(function (button) {
    button.addEventListener("click", function () {
      window.code013.celebrate(button);
    });
  });
})();
