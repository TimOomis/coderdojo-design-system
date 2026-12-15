/*
 * Challenge "Geheime code": a Caesar cipher decoder.
 * Every letter of the secret message was moved a number of places in the alphabet.
 * Move the slider to move the letters back. At the right number you can read it!
 */
(function () {
  "use strict";

  var widget = document.getElementById("caesar");
  if (!widget) return;

  var slider = widget.querySelector("input[type=range]");
  var shownNumber = widget.querySelector("[data-shift]");
  var output = widget.querySelector(".widget__output");
  var secretMessage = widget.dataset.message;

  // Moves every letter "shift" places back in the alphabet: with shift 1, b becomes a.
  function decode(text, shift) {
    return text.replace(/[a-z]/g, function (letter) {
      var position = letter.charCodeAt(0) - 97; // a = 0, b = 1, ... z = 25
      var newPosition = (position - shift + 26) % 26;
      return String.fromCharCode(newPosition + 97);
    });
  }

  function update() {
    var shift = Number(slider.value);
    shownNumber.textContent = shift;
    output.textContent = decode(secretMessage, shift);
  }

  slider.addEventListener("input", update);
  update();
})();
