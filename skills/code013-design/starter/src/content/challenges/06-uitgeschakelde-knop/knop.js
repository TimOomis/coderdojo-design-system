/*
 * Challenge "Uitgeschakelde knop": the button shows the answer when you click it...
 * but it has the "disabled" attribute, so you can't click it. Or can you?
 */
(function () {
  "use strict";

  var widget = document.getElementById("knop");
  if (!widget) return;

  // The answer, disguised with base64 so it's not right there in plain text
  var secrets = {
    nl: atob("b250Z3JlbmRlbGQ="),
    en: atob("dW5sb2NrZWQ=")
  };
  var lang = document.documentElement.lang === "en" ? "en" : "nl";

  var button = widget.querySelector("button");

  button.addEventListener("click", function () {
    window.code013.solve(widget, true, widget.dataset.reveal + " " + secrets[lang]);
  });
})();
