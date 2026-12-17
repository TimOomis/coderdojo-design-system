---
number: 3
title: Secret code
summary: An old message, in letters that make no sense.
difficulty: 1
answer: 124c279931d346a69cb12bcd88d406db1d90613180b9b0fb31acd2468b9cd10a
answerCheck: sha256
scripts:
  - caesar.js
hints:
  - The letters aren't random. Every letter was moved the same number of places along the alphabet.
  - Move the slider slowly and watch for the moment the text turns into real words.
  - The right number is between 5 and 10.
---

We found this note in an old Roman box. Something is written on it, but nobody can read it.
Luckily someone built a machine to go with it.

<div class="widget" id="caesar" data-message="aol huzdly pz qbspbz">
  <p class="widget__title">Decoder</p>
  <div class="field">
    <label class="field__label" for="caesar-shift">Shift: <span data-shift>0</span></label>
    <input class="range" id="caesar-shift" type="range" min="0" max="25" value="0">
  </div>
  <p class="widget__output" aria-live="polite"></p>
</div>
