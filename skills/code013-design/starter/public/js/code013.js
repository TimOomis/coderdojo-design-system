/*
 * code013.js v1.0.0
 * Small helpers for code013 challenge sites. No libraries needed.
 *   1. Theme toggle (light/dark), remembered in localStorage
 *   2. Answer forms: check an answer and remember which challenges are solved
 *   3. Challenge tiles: show "solved" and "locked" states, and the progress bar
 */
(function () {
  "use strict";

  /* ---------- 1. Theme toggle ---------- */
  var root = document.documentElement;
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return root.dataset.theme || (prefersDark.matches ? "dark" : "light");
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      localStorage.setItem("theme", next);
    });
  });

  /* ---------- 2. Answer forms ---------- */
  // Answers are compared after trimming and making them lowercase.
  function normalise(text) {
    return text.trim().toLowerCase();
  }

  // SHA-256 hash as hex text (needs https or localhost).
  async function sha256(text) {
    var bytes = new TextEncoder().encode(text);
    var hash = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash))
      .map(function (b) { return b.toString(16).padStart(2, "0"); })
      .join("");
  }

  function solvedKey(id) {
    return "solved:" + id;
  }

  document.querySelectorAll("form[data-answer-form]").forEach(function (form) {
    var input = form.querySelector("input");
    var feedback = form.querySelector("[data-feedback]");

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var given = normalise(input.value);
      var expected = form.dataset.answer;
      var correct = form.dataset.check === "plain"
        ? given === normalise(expected)
        : (await sha256(given)) === expected;

      form.classList.toggle("is-correct", correct);
      form.classList.toggle("is-wrong", !correct);
      feedback.textContent = correct ? form.dataset.correctText : form.dataset.wrongText;
      if (correct) localStorage.setItem(solvedKey(form.dataset.challenge), "yes");
    });
  });

  /* ---------- 3. Challenge tiles and progress ---------- */
  var today = new Date().toISOString().slice(0, 10);
  var tiles = document.querySelectorAll("[data-challenge-tile]");
  var solvedCount = 0;

  tiles.forEach(function (tile) {
    var opensOn = tile.dataset.opensOn;
    if (localStorage.getItem(solvedKey(tile.dataset.challengeTile))) {
      tile.classList.replace("challenge-tile--open", "challenge-tile--solved");
      solvedCount++;
    } else if (opensOn && opensOn > today) {
      tile.classList.replace("challenge-tile--open", "challenge-tile--locked");
      tile.setAttribute("aria-disabled", "true");
      tile.setAttribute("tabindex", "-1");
    }
  });

  document.querySelectorAll("[data-progress]").forEach(function (box) {
    box.querySelector("progress").value = solvedCount;
    box.querySelector("[data-progress-count]").textContent = solvedCount;
  });
})();
