/**
 * Demo booking. Our calendar picks the day and time, then Calendly takes the booking.
 * Calendly does not let other sites read its open times, so everything here must match the settings there.
 */
export const eventUrl = (import.meta.env.PUBLIC_CALENDLY_URL?.trim() || "https://calendly.com/michael-alipatosolutions/30min").replace(/\/$/, "");

/** First and last start time in minutes after midnight, Philippine time. 0 is Sunday; a day left out is closed. */
export const hours: Record<number, [first: number, last: number]> = {
  1: [480, 1110], 2: [480, 1110], 3: [480, 1110], 4: [480, 1110], 5: [480, 1110],
  6: [540, 990],
};
export const every = 30;
/** Minutes of notice before the first time offered today, and how many days ahead people can book. */
export const notice = 420;
export const daysAhead = 60;

/** Days off, such as "2026-12-25". Block them in Calendly too. */
export const daysOff: string[] = [];
