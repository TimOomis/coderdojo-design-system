---
number: 4
title: Inlogscherm
summary: Deze geheime pagina heeft een wachtwoord. Maar hoe geheim is het echt?
difficulty: medium
answer: a7ac18a2797a76026356495fb27973fcd478c333e471932651f22845a2b546d8
answerCheck: sha256
scripts:
  - inloggen.js
hints:
  - Het inlogscherm controleert je wachtwoord niet op een server, maar in je eigen browser.
  - Dat doet een stukje JavaScript. Kijk in de broncode welk script deze pagina laadt.
  - Zoek in de broncode naar <code>inloggen.js</code>, klik op die link en lees wat erin staat.
---

Iemand heeft een supergeheim inlogscherm gemaakt. Alleen wie de gebruikersnaam en het
wachtwoord weet, komt binnen. Of toch niet?

Log in. Het **wachtwoord** is het antwoord op deze challenge.

<div class="widget" id="inloggen" data-welcome="Welkom, admin! Je bent binnen. Vul het wachtwoord hieronder in als antwoord." data-wrong="Toegang geweigerd. Verkeerde naam of wachtwoord.">
  <p class="widget__title">Geheime pagina: inloggen</p>
  <form class="field-row">
    <div class="field">
      <label class="field__label" for="login-name">Gebruikersnaam</label>
      <input class="field__input" id="login-name" name="username" type="text" autocomplete="off">
    </div>
    <div class="field">
      <label class="field__label" for="login-password">Wachtwoord</label>
      <input class="field__input" id="login-password" name="password" type="password" autocomplete="off">
    </div>
    <button class="button button--primary" type="submit">Inloggen</button>
  </form>
  <p class="widget__output" aria-live="polite"></p>
</div>
