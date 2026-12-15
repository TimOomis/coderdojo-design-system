/*
 * code013.js v1.1.0
 * Small helpers for code013 challenge sites.
 *   1. Theme toggle (light/dark), remembered in localStorage
 *   2. Confetti: celebrate() uses canvas-confetti (/js/vendor/canvas-confetti.js) if it's loaded
 *   3. Answer forms: check an answer, remember which challenges are solved,
 *      and send a "code013:solved" event
 *   4. Challenge tiles: show "solved" and "locked" states, and the progress bar
 * Challenge scripts can use window.code013.celebrate() and window.code013.sha256().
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

  /* ---------- 2. Confetti ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // The confetti uses the colours of the design system, so it fits the theme.
  function themeColours() {
    var style = getComputedStyle(root);
    return ["--color-primary", "--color-primary-subtle", "--color-success", "--color-warning"]
      .map(function (name) { return style.getPropertyValue(name).trim(); })
      .concat("#ffffff");
  }

  // Shoots confetti from an element (or the middle of the screen).
  function celebrate(element) {
    if (typeof window.confetti !== "function" || reduceMotion.matches) return;
    var box = element ? element.getBoundingClientRect() : null;
    var origin = box
      ? { x: (box.left + box.width / 2) / window.innerWidth, y: (box.top + box.height / 2) / window.innerHeight }
      : { x: 0.5, y: 0.6 };
    var colours = themeColours();
    window.confetti({ particleCount: 80, spread: 70, startVelocity: 40, origin: origin, colors: colours });
    setTimeout(function () {
      window.confetti({ particleCount: 60, spread: 110, startVelocity: 30, origin: origin, colors: colours });
    }, 200);
  }

  /* ---------- 3. Answer forms ---------- */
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
      if (correct) {
        localStorage.setItem(solvedKey(form.dataset.challenge), "yes");
        celebrate(form);
        // Other scripts can listen for this, e.g. form.addEventListener("code013:solved", ...)
        form.dispatchEvent(new CustomEvent("code013:solved", {
          bubbles: true,
          detail: { challenge: form.dataset.challenge }
        }));
      }
    });
  });

  /* ---------- 4. Challenge tiles and progress ---------- */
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

  /* ---------- Helpers for challenge scripts ---------- */
  window.code013 = {
    celebrate: celebrate,
    sha256: sha256,
    normalise: normalise
  };
})();
