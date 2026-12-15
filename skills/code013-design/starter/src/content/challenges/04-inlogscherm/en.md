---
number: 4
title: Login screen
summary: This secret page has a password. But how secret is it really?
difficulty: medium
answer: a7ac18a2797a76026356495fb27973fcd478c333e471932651f22845a2b546d8
answerCheck: sha256
scripts:
  - inloggen.js
hints:
  - The login screen doesn't check your password on a server, but in your own browser.
  - A bit of JavaScript does that. Look in the page source to see which script this page loads.
  - Look for <code>inloggen.js</code> in the page source, click that link and read what's inside.
---

Someone built a super secret login screen. Only people who know the username and password
can get in. Or can they?

Log in. The **password** is the answer to this challenge.

<div class="widget" id="inloggen" data-welcome="Welcome, admin! You're in. Enter the password below as your answer." data-wrong="Access denied. Wrong name or password.">
  <p class="widget__title">Secret page: log in</p>
  <form class="field-row">
    <div class="field">
      <label class="field__label" for="login-name">Username</label>
      <input class="field__input" id="login-name" name="username" type="text" autocomplete="off">
    </div>
    <div class="field">
      <label class="field__label" for="login-password">Password</label>
      <input class="field__input" id="login-password" name="password" type="password" autocomplete="off">
    </div>
    <button class="button button--primary" type="submit">Log in</button>
  </form>
  <p class="widget__output" aria-live="polite"></p>
</div>
