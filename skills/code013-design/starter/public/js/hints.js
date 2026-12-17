/*
 * hints.js v1.4.0
 * Locked hints.
 * Every hint has data-unlock-after="n": it opens after n different wrong answers.
 * Wrong answers come from the "code013:wrong" event in code013.js, and are remembered
 * in localStorage per challenge ("wrong:<challenge>"), so a reload keeps your progress.
 * Once the challenge is solved, all hints open.
 */
(function () {
  "use strict";

  var box = document.querySelector("[data-hints]");
  if (!box || !window.code013) return;

  var challenge = box.dataset.challenge;
  var wrongKey = window.code013.storageKey("wrong:" + challenge);
  var solvedKey = window.code013.storageKey("solved:" + challenge);
  var hints = box.querySelectorAll("details.hint[data-unlock-after]");

  // The list of different wrong answers given so far
  function wrongAnswers() {
    try {
      return JSON.parse(localStorage.getItem(wrongKey) || "[]");
    } catch (error) {
      return [];
    }
  }

  function update() {
    var solved = Boolean(localStorage.getItem(solvedKey));
    var count = wrongAnswers().length;

    hints.forEach(function (hint) {
      var stillNeeded = Number(hint.dataset.unlockAfter) - count;
      var locked = !solved && stillNeeded > 0;
      var summary = hint.querySelector("summary");
      var status = hint.querySelector("[data-hint-status]");

      hint.toggleAttribute("data-locked", locked);
      summary.setAttribute("aria-disabled", String(locked));
      // On purpose, the page doesn't say how many wrong answers are still needed
      status.textContent = locked ? box.dataset.lockedText : "";
      if (locked) hint.open = false;
    });
  }

  // A locked hint doesn't open when you click it (or press Enter on it)
  hints.forEach(function (hint) {
    hint.querySelector("summary").addEventListener("click", function (event) {
      if (hint.hasAttribute("data-locked")) event.preventDefault();
    });
  });

  // Only a new wrong answer counts: typing the same thing again doesn't help
  document.addEventListener("code013:wrong", function (event) {
    if (event.detail.challenge !== challenge) return;
    var list = wrongAnswers();
    if (list.indexOf(event.detail.answer) === -1) {
      list.push(event.detail.answer);
      localStorage.setItem(wrongKey, JSON.stringify(list));
    }
    update();
  });

  document.addEventListener("code013:solved", update);
  update();
})();
