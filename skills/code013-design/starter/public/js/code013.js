/*
 * code013.js v1.4.0
 * Small helpers for code013 challenge sites.
 *   1. Theme toggle (light/dark) and the season menu, remembered in localStorage
 *   2. Confetti: celebrate() uses canvas-confetti (/js/vendor/canvas-confetti.js) if it's loaded,
 *      with emoji for the active season
 *   3. Answer forms: check an answer, remember which challenges are solved,
 *      and send a "code013:solved" event (or "code013:wrong", used by /js/hints.js)
 *   4. Widgets: solve() shows a result; every widget that becomes .is-correct gets confetti
 *   5. Challenge tiles and challenge nav: "solved" and "locked" states, and the progress bar
 * Challenge scripts can use window.code013.solve(), .celebrate() and .sha256().
 */
(function () {
  "use strict";

  var root = document.documentElement;

  // Sites in a sub-folder (user.github.io/site/) share localStorage with other sites
  // on that domain, so they put their base path in front of every key.
  var base = root.dataset.siteBase || "/";
  function storageKey(name) {
    return base === "/" ? name : base + name;
  }

  /* ---------- 1. Theme toggle and season menu ---------- */
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return root.dataset.theme || (prefersDark.matches ? "dark" : "light");
  }

  document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      localStorage.setItem(storageKey("theme"), next);
    });
  });

  // The season menu (src/components/SeasonPicker.astro); /js/season.js does the work.
  document.querySelectorAll("[data-season-menu]").forEach(function (menu) {
    var items = menu.querySelectorAll("[data-season-choice]");

    function showChoice() {
      var chosen = window.code013Season ? window.code013Season.choice() : "auto";
      items.forEach(function (item) {
        item.setAttribute("aria-pressed", String(item.dataset.seasonChoice === chosen));
      });
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        if (window.code013Season) window.code013Season.choose(item.dataset.seasonChoice);
        showChoice();
        menu.open = false;
        menu.querySelector("summary").focus();
      });
    });

    // Close with Escape or by clicking somewhere else
    menu.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });

    showChoice();
  });

  /* ---------- 2. Confetti ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Extra emoji confetti per season (see the "Seasons" section in code013.css).
  var seasonConfetti = {
    sinterklaas: ["🎁", "🍬", "⭐"],
    kerst: ["❄️", "🎄", "⭐"],
    carnaval: ["🎉", "🎭", "🎊"],
    koningsdag: ["👑", "🧡", "🎈"]
  };
  var emojiShapes = {};

  // The confetti uses the colours of the design system (and the season), so it fits the theme.
  function themeColours(element) {
    var style = getComputedStyle(element || root);
    return ["--color-accent", "--color-accent-2", "--color-primary-subtle", "--color-success", "--color-warning"]
      .map(function (name) { return style.getPropertyValue(name).trim(); })
      .filter(function (colour) { return /^#[0-9a-f]{3,8}$/i.test(colour); })
      .concat("#ffffff");
  }

  function shapesFor(season) {
    var emoji = seasonConfetti[season];
    if (!emoji || typeof window.confetti.shapeFromText !== "function") return null;
    if (!emojiShapes[season]) {
      emojiShapes[season] = emoji.map(function (text) {
        return window.confetti.shapeFromText({ text: text, scalar: 2 });
      });
    }
    return emojiShapes[season];
  }

  // Shoots confetti from an element (or the middle of the screen).
  // The season comes from the nearest data-season (normally on <html>).
  function celebrate(element) {
    if (typeof window.confetti !== "function" || reduceMotion.matches) return;
    var box = element ? element.getBoundingClientRect() : null;
    var origin = box
      ? { x: (box.left + box.width / 2) / window.innerWidth, y: (box.top + box.height / 2) / window.innerHeight }
      : { x: 0.5, y: 0.6 };
    var holder = element && element.closest ? element.closest("[data-season]") : null;
    var season = (holder || root).dataset.season;
    var colours = themeColours(element);
    var shapes = season ? shapesFor(season) : null;

    window.confetti({ particleCount: 80, spread: 70, startVelocity: 40, origin: origin, colors: colours });
    setTimeout(function () {
      if (shapes) {
        window.confetti({ particleCount: 30, spread: 100, startVelocity: 35, origin: origin, shapes: shapes, scalar: 2, flat: true });
      } else {
        window.confetti({ particleCount: 60, spread: 110, startVelocity: 30, origin: origin, colors: colours });
      }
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
    return storageKey("solved:" + id);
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
        // Other scripts can listen for this, e.g. document.addEventListener("code013:solved", ...)
        form.dispatchEvent(new CustomEvent("code013:solved", {
          bubbles: true,
          detail: { challenge: form.dataset.challenge }
        }));
      } else {
        // /js/hints.js counts the different wrong answers to unlock hints
        form.dispatchEvent(new CustomEvent("code013:wrong", {
          bubbles: true,
          detail: { challenge: form.dataset.challenge, answer: given }
        }));
      }
    });
  });

  /* ---------- 4. Widgets ---------- */
  // Every widget that becomes .is-correct gets confetti, also when a script only sets the
  // class. Turn it off for one widget with data-confetti="off".
  var celebrated = new WeakSet();

  function celebrateWidget(widget) {
    if (celebrated.has(widget) || widget.dataset.confetti === "off") return;
    celebrated.add(widget);
    celebrate(widget);
    // Allow confetti again after the next correct try
    setTimeout(function () { celebrated.delete(widget); }, 1500);
  }

  if ("MutationObserver" in window) {
    var observer = new MutationObserver(function (changes) {
      changes.forEach(function (change) {
        var widget = change.target;
        var wasCorrect = /\bis-correct\b/.test(change.oldValue || "");
        if (!wasCorrect && widget.classList.contains("is-correct")) celebrateWidget(widget);
      });
    });
    document.querySelectorAll(".widget").forEach(function (widget) {
      observer.observe(widget, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
    });
  }

  // Show the result of a widget: right (ok = true) or wrong, with an optional text
  // in its .widget__output. A right result gets confetti and a "code013:widget-solved" event.
  function solve(widget, ok, text) {
    if (typeof widget === "string") widget = document.getElementById(widget);
    if (!widget) return;
    var output = widget.querySelector(".widget__output");
    if (output && text !== undefined) output.textContent = text;
    widget.classList.toggle("is-wrong", !ok);
    widget.classList.toggle("is-correct", Boolean(ok));
    if (ok) {
      celebrateWidget(widget);
      widget.dispatchEvent(new CustomEvent("code013:widget-solved", { bubbles: true }));
    }
  }

  /* ---------- 5. Challenge tiles, challenge nav and progress ---------- */
  var today = new Date().toISOString().slice(0, 10);

  // Locks a link to a challenge that hasn't opened yet. Returns true if it's locked.
  function lockIfClosed(link, lockedClass) {
    var opensOn = link.dataset.opensOn;
    if (!opensOn || opensOn <= today) return false;
    link.classList.add(lockedClass);
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("tabindex", "-1");
    return true;
  }

  var solvedCount = 0;
  document.querySelectorAll("[data-challenge-tile]").forEach(function (tile) {
    if (localStorage.getItem(solvedKey(tile.dataset.challengeTile))) {
      tile.classList.replace("challenge-tile--open", "challenge-tile--solved");
      solvedCount++;
    } else if (lockIfClosed(tile, "challenge-tile--locked")) {
      tile.classList.remove("challenge-tile--open");
    }
  });

  document.querySelectorAll("[data-progress]").forEach(function (box) {
    box.querySelector("progress").value = solvedCount;
    box.querySelector("[data-progress-count]").textContent = solvedCount;
  });

  document.querySelectorAll(".challenge-nav__link").forEach(function (link) {
    lockIfClosed(link, "challenge-nav__link--locked");
  });

  // On a challenge page that hasn't opened yet: show the "opens on ..." notice.
  document.querySelectorAll("[data-opens-notice]").forEach(function (notice) {
    if (notice.dataset.opensOn > today) notice.hidden = false;
  });

  // After a correct answer, the link to the next challenge lights up (unless it's locked).
  document.addEventListener("code013:solved", function () {
    document.querySelectorAll("[data-challenge-next]").forEach(function (link) {
      if (!link.classList.contains("challenge-nav__link--locked")) {
        link.classList.add("challenge-nav__link--ready");
      }
    });
  });

  /* ---------- Helpers for challenge scripts ---------- */
  window.code013 = {
    solve: solve,
    celebrate: celebrate,
    sha256: sha256,
    normalise: normalise,
    storageKey: storageKey
  };
})();
