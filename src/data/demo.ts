/**
 * Demo booking. Calendly takes the booking, and this page only shows the calendar in our own style.
 * Calendly does not let other sites read its open times, so these hours must match the ones set there.
 */
export const eventUrl = (import.meta.env.PUBLIC_CALENDLY_URL?.trim() || "https://calendly.com/michael-alipatosolutions/30min").replace(/\/$/, "");

/** First and last start time in minutes after midnight, Philippine time. 0 is Sunday; a day left out is closed. */
export const hours: Record<number, [first: number, last: number]> = {
  1: [480, 1110], 2: [480, 1110], 3: [480, 1110], 4: [480, 1110], 5: [480, 1110],
  6: [540, 990],
};
export const every = 30;

/** Days off, such as "2026-12-25". Block them in Calendly too. */
export const daysOff: string[] = [];
