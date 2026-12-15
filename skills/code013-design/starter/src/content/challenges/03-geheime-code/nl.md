---
number: 3
title: Geheime code
summary: Julius Caesar verstopte zijn berichten met een slim trucje. Kun jij het kraken?
difficulty: easy
answer: 124c279931d346a69cb12bcd88d406db1d90613180b9b0fb31acd2468b9cd10a
answerCheck: sha256
scripts:
  - caesar.js
hints:
  - Schuif rustig met de schuifregelaar en kijk wanneer de tekst echte woorden worden.
  - Bij een verschuiving van 1 wordt de <code>b</code> een <code>a</code>. Hoeveel plekken is elke letter verschoven?
  - Het juiste getal ligt tussen 5 en 10.
---

Meer dan 2000 jaar geleden stuurde de Romeinse keizer **Julius Caesar** geheime berichten naar
zijn generaals. Hij schoof elke letter een paar plekken op in het alfabet. Met 3 plekken wordt
`a` dan `d`, en `b` wordt `e`.

Wij hebben een bericht op dezelfde manier versleuteld. Gebruik de ontcijfermachine hieronder
om erachter te komen wat er staat.

<div class="widget" id="caesar" data-message="ola huadvvyk pz qbspbz">
  <p class="widget__title">Ontcijfermachine</p>
  <div class="field">
    <label class="field__label" for="caesar-shift">Verschuiving: <span data-shift>0</span></label>
    <input class="range" id="caesar-shift" type="range" min="0" max="25" value="0">
  </div>
  <p class="widget__output" aria-live="polite"></p>
</div>
