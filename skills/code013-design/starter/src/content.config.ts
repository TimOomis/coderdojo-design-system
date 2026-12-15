// Challenges: one Markdown file per challenge per language, with the same file name in
// src/content/challenges/nl/ and src/content/challenges/en/.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const challenges = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/challenges' }),
  schema: z.object({
    /** Position in the grid: 1, 2, 3, ... */
    number: z.number().int().positive(),
    title: z.string(),
    /** One sentence for the overview. */
    summary: z.string(),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    /** The answer (plain) or its SHA-256 hash (sha256; make one with: npm run hash -- "answer"). */
    answer: z.string(),
    answerCheck: z.enum(['plain', 'sha256']).default('sha256'),
    hints: z.array(z.string()).default([]),
    /** Optional: tile is locked before this date (YYYY-MM-DD), advent-calendar style. */
    opensOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  }),
});

export const collections = { challenges };
