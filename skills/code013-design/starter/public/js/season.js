/*
 * season.js v1.2.0
 * Picks the seasonal theme (Sinterklaas, Christmas, Carnaval, King's Day) and sets
 * <html data-season="...">. code013.css then changes the accent colours.
 * Loaded in <head>, before the page is drawn, so the colours never flash.
 *
 * Which season wins:
 *   1. ?season=kerst in the URL (handy for testing; not remembered)
 *   2. the visitor's choice in the palette menu (localStorage "season")
 *   3. the date, using the ranges in data-seasons on <html> (from src/seasons.ts)
 * "none" means the standard purple look.
 */
(function () {
  "use strict";

  var root = document.documentElement;
  var seasons = [];
  try {
    seasons = JSON.parse(root.dataset.seasons || "[]");
  } catch (error) {
    seasons = [];
  }

  // Sites in a sub-folder (user.github.io/site/) share localStorage, so they use their own key.
  var base = root.dataset.siteBase || "/";
  var storageKey = base === "/" ? "season" : base + "season";

  function known(id) {
    return id === "auto" || id === "none" || seasons.some(function (s) { return s.id === id; });
  }

  // Easter Sunday (anonymous Gregorian algorithm), as a UTC date.
  function easter(year) {
    var a = year % 19, b = Math.floor(year / 100), c = year % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31);
    var day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(Date.UTC(year, month - 1, day));
  }

  function addDays(date, days) {
    return new Date(date.getTime() + days * 86400000);
  }

  function monthDay(date, utc) {
    var month = utc ? date.getUTCMonth() : date.getMonth();
    var day = utc ? date.getUTCDate() : date.getDate();
    return String(month + 1).padStart(2, "0") + "-" + String(day).padStart(2, "0");
  }

  // Carnival: Ash Wednesday is 46 days before Easter. The season runs from the
  // Friday 12 days before Ash Wednesday up to carnival Tuesday (the day before).
  function carnaval(year) {
    var ashWednesday = addDays(easter(year), -46);
    return { from: monthDay(addDays(ashWednesday, -12), true), to: monthDay(addDays(ashWednesday, -1), true) };
  }

  function inRange(today, from, to) {
    return from <= to ? today >= from && today <= to : today >= from || today <= to;
  }

  // The season for a date, or null.
  function byDate(date) {
    var today = monthDay(date, false);
    for (var i = 0; i < seasons.length; i++) {
      var season = seasons[i];
      if (season.automatic === false) continue;
      var range = season.rule === "carnaval" ? carnaval(date.getFullYear()) : season;
      if (range.from && range.to && inRange(today, range.from, range.to)) return season.id;
    }
    return null;
  }

  function choice() {
    var stored = localStorage.getItem(storageKey);
    return stored && known(stored) ? stored : "auto";
  }

  function apply() {
    var fromUrl = new URLSearchParams(window.location.search).get("season");
    var picked = fromUrl && known(fromUrl) ? fromUrl : choice();
    var season = picked === "auto" ? byDate(new Date()) : picked === "none" ? null : picked;
    if (season) root.dataset.season = season;
    else delete root.dataset.season;
  }

  // Remember a choice ("auto", "none" or a season id) and show it right away.
  function choose(id) {
    if (!known(id)) return;
    localStorage.setItem(storageKey, id);
    var url = new URL(window.location.href);
    if (url.searchParams.has("season")) {
      url.searchParams.delete("season");
      history.replaceState(null, "", url);
    }
    apply();
  }

  apply();

  window.code013Season = { apply: apply, choose: choose, choice: choice, byDate: byDate, carnaval: carnaval };
})();
