// Seasonal themes: when each one switches on by itself.
// Visitors can also pick a season by hand in the palette menu in the topbar
// (the choice is remembered), and ?season=kerst in the URL shows one for testing.
//
// - from/to are "MM-DD" and include both days. A range may run past New Year (12-06 to 01-06).
// - rule: 'carnaval' calculates the dates each year: from the Friday a week before
//   carnival up to and including carnival Tuesday (carnival moves with Easter).
// - Remove a line to drop a season from the site; it then also disappears from the menu.
//   Set `automatic: false` to keep it in the menu without switching on by date.
//
// The look of each season (colours, decoration, confetti) is part of the design system:
// public/css/code013.css (section "Seasons") and public/js/code013.js (seasonConfetti).

export type SeasonId = 'sinterklaas' | 'kerst' | 'carnaval' | 'koningsdag';

export interface Season {
  id: SeasonId;
  from?: string;
  to?: string;
  rule?: 'carnaval';
  automatic?: boolean;
}

export const seasons: Season[] = [
  { id: 'carnaval', rule: 'carnaval' },
  { id: 'koningsdag', from: '04-20', to: '04-27' },
  { id: 'sinterklaas', from: '11-14', to: '12-05' },
  { id: 'kerst', from: '12-06', to: '01-06' },
];
