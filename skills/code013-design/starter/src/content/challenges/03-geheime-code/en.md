---
number: 3
title: Secret code
summary: Julius Caesar hid his messages with a clever trick. Can you crack it?
difficulty: easy
answer: 124c279931d346a69cb12bcd88d406db1d90613180b9b0fb31acd2468b9cd10a
answerCheck: sha256
scripts:
  - caesar.js
hints:
  - Move the slider slowly and watch for the moment the text turns into real words.
  - With a shift of 1, <code>b</code> becomes <code>a</code>. How many places was each letter moved?
  - The right number is between 5 and 10.
---

More than 2000 years ago, the Roman emperor **Julius Caesar** sent secret messages to his
generals. He moved every letter a few places along the alphabet. With 3 places, `a` becomes
`d`, and `b` becomes `e`.

We encrypted a message the same way. Use the decoder below to find out what it says.

<div class="widget" id="caesar" data-message="aol huzdly pz qbspbz">
  <p class="widget__title">Decoder</p>
  <div class="field">
    <label class="field__label" for="caesar-shift">Shift: <span data-shift>0</span></label>
    <input class="range" id="caesar-shift" type="range" min="0" max="25" value="0">
  </div>
  <p class="widget__output" aria-live="polite"></p>
</div>
