---
number: 6
title: Eén klik
summary: Eén klik en je hebt het antwoord. Als die knop het maar deed...
difficulty: 3
answer: f803847354cc39c1c1e15ffec7f4c272aa67fb019ecc82a5bde161b4f8e31961
answerCheck: sha256
scripts:
  - knop.js
hints:
  - De knop is niet kapot. Hij is met opzet uitgezet. Wat je browser laat zien, staat op je eigen computer, en daar ben jij de baas.
  - Klik met je rechtermuisknop op de knop en kies <strong>Inspecteren</strong>. Bekijk de HTML van de knop.
  - Zie je het woord <code>disabled</code>? Dubbelklik erop, haal het weg en klik dan op de knop.
---

Achter deze knop zit het antwoord. Jammer genoeg doet hij niets als je erop klikt.

<div class="widget" id="knop" data-reveal="Goed gedaan! Het antwoord is:">
  <p class="widget__title">Het antwoord</p>
  <button class="button button--primary" type="button" disabled>Toon het antwoord</button>
  <p class="widget__output" aria-live="polite"></p>
</div>
