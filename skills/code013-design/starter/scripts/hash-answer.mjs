// Makes the SHA-256 hash of a challenge answer, for `answer:` in a challenge file
// that uses `answerCheck: sha256`.
// Usage: npm run hash -- "mijn antwoord"
// The answer is normalised the same way as in public/js/code013.js: trimmed and lowercase.
import { createHash } from 'node:crypto';

const answer = process.argv.slice(2).join(' ');
if (!answer) {
  console.error('Usage: npm run hash -- "answer"');
  process.exit(1);
}
const normalised = answer.trim().toLowerCase();
console.log(createHash('sha256').update(normalised, 'utf8').digest('hex'));
