/** Demo booking runs on Calendly. Open hours, days off and notice are all set there. */
export const eventUrl = (import.meta.env.PUBLIC_CALENDLY_URL?.trim() || "https://calendly.com/michael-alipatosolutions/30min").replace(/\/$/, "");

/** The same calendar inside our page, in Philippine time. Calendly ignores our green on the current account and shows its own blue (2026-12-28). */
export const embedUrl = `${eventUrl}?${new URLSearchParams({ embed_type: "Inline", hide_event_type_details: "1", timezone: "Asia/Manila", primary_color: "047857" })}`;
