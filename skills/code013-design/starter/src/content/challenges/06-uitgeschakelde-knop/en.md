---
number: 6
title: One click
summary: One click and you have the answer. If only that button worked...
difficulty: 3
answer: fd5b396c4c1877ab875884fa183f469f87bcc136bf2cc76a4c97c4c7cd48a7b8
answerCheck: sha256
scripts:
  - knop.js
hints:
  - The button isn't broken. It was switched off on purpose. What your browser shows is on your own computer, and there you're the boss.
  - Right-click the button and choose <strong>Inspect</strong>. Look at the button's HTML.
  - Do you see the word <code>disabled</code>? Double-click it, delete it, then click the button.
---

The answer is behind this button. Too bad it does nothing when you click it.

<div class="widget" id="knop" data-reveal="Well done! The answer is:">
  <p class="widget__title">The answer</p>
  <button class="button button--primary" type="button" disabled>Show the answer</button>
  <p class="widget__output" aria-live="polite"></p>
</div>
