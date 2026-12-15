/*
 * Challenge "De console": this script talks to you through the browser console.
 * Open it with F12 (or Ctrl + Shift + J) and look for the message.
 */
(function () {
  "use strict";

  var clue = document.getElementById("console-clue");
  if (!clue) return;

  // The secret word, a little disguised with base64. atob() turns it back into text.
  var secrets = {
    nl: atob("b250d2lra2VsYWFy"),
    en: atob("ZGV2ZWxvcGVy")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  // %c lets you style a console message with CSS
  console.log("%c" + clue.dataset.message, "color: #642580; font-size: 20px; font-weight: bold;");
  console.log(clue.dataset.instruction);

  // You can call this function yourself by typing geheim() in the console
  window.geheim = function () {
    console.log("%c" + clue.dataset.answerIntro + " " + secrets[lang], "color: #198754; font-size: 18px;");
    return "🎉";
  };
})();
