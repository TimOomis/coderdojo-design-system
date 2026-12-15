---
number: 6
title: Disabled button
summary: One click and you have the answer. If only that button worked...
difficulty: hard
answer: fd5b396c4c1877ab875884fa183f469f87bcc136bf2cc76a4c97c4c7cd48a7b8
answerCheck: sha256
opensOn: 2026-12-24
scripts:
  - knop.js
hints:
  - The button isn't broken. It was turned off on purpose. Look at the HTML to see how.
  - Right-click the button and choose <strong>Inspect</strong>.
  - Do you see the word <code>disabled</code>? Double-click it, delete it, then click the button.
---

The answer is behind this button. Too bad you can't click it: someone switched it off.

But what you see in your browser is also on your own computer. And on your own computer,
you're the boss...

<div class="widget" id="knop" data-reveal="Well done! The answer is:">
  <p class="widget__title">The answer</p>
  <button class="button button--primary" type="button" disabled>Show the answer</button>
  <p class="widget__output" aria-live="polite"></p>
</div>
