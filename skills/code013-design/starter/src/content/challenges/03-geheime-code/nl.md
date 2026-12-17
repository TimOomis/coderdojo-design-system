---
number: 3
title: Geheime code
summary: Een oud bericht, in letters die nergens op slaan.
difficulty: 1
answer: 124c279931d346a69cb12bcd88d406db1d90613180b9b0fb31acd2468b9cd10a
answerCheck: sha256
scripts:
  - caesar.js
hints:
  - De letters zijn niet willekeurig. Elke letter is een vast aantal plekken in het alfabet opgeschoven.
  - Schuif rustig met de schuifregelaar en kijk wanneer de tekst echte woorden worden.
  - Het juiste getal ligt tussen 5 en 10.
---

In een oude Romeinse doos vonden we dit briefje. Er staat iets op, maar niemand kan het lezen.
Gelukkig heeft iemand er een machine bij gebouwd.

<div class="widget" id="caesar" data-message="ola huadvvyk pz qbspbz">
  <p class="widget__title">Ontcijfermachine</p>
  <div class="field">
    <label class="field__label" for="caesar-shift">Verschuiving: <span data-shift>0</span></label>
    <input class="range" id="caesar-shift" type="range" min="0" max="25" value="0">
  </div>
  <p class="widget__output" aria-live="polite"></p>
</div>
