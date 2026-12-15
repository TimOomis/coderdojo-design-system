---
number: 6
title: Uitgeschakelde knop
summary: Eén klik en je hebt het antwoord. Als die knop het maar deed...
difficulty: hard
answer: f803847354cc39c1c1e15ffec7f4c272aa67fb019ecc82a5bde161b4f8e31961
answerCheck: sha256
opensOn: 2026-12-24
scripts:
  - knop.js
hints:
  - De knop is niet kapot. Hij is met opzet uitgezet. Kijk in de HTML hoe.
  - Klik met je rechtermuisknop op de knop en kies <strong>Inspecteren</strong>.
  - Zie je het woord <code>disabled</code>? Dubbelklik erop, haal het weg en klik dan op de knop.
---

Achter deze knop zit het antwoord. Jammer genoeg kun je er niet op klikken: iemand heeft hem
uitgeschakeld.

Maar wat je in je browser ziet, staat ook op je eigen computer. En op je eigen computer mag jij
de baas zijn...

<div class="widget" id="knop" data-reveal="Goed gedaan! Het antwoord is:">
  <p class="widget__title">Het antwoord</p>
  <button class="button button--primary" type="button" disabled>Toon het antwoord</button>
  <p class="widget__output" aria-live="polite"></p>
</div>
