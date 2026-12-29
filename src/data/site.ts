export const SITE_DESCRIPTION =
  "GCC Leadership Summit 2027: Leading What's Next, Together. Bringing together founders, industry voices, partners and GCC leaders in Udaipur, India from 19–21 February 2027.";

export const SUMMIT_EMAIL = "leadershipsummit@botconsulting.io ";

const compose = (subject: string, body = "") =>
  `mailto:${SUMMIT_EMAIL}?subject=${encodeURIComponent(subject)}` +
  (body ? `&body=${encodeURIComponent(body)}` : "");

/** Opens a pre-filled mail draft. Swap for a form URL when one exists. */
export const UPDATES_HREF = compose("Odyssey 2026 — Send me updates");

/** 2025 highlights reel. Thumbnail is the video's own poster frame, saved locally. */
export const HIGHLIGHTS_HREF = "https://youtu.be/syTyRfLr084";
export const HIGHLIGHTS_THUMB = "/assets/highlights-thumb.webp";

/**
 * The concrete facts, stated once. A page that never says anything specific reads as
 * generated no matter how it is styled — these are the specifics.
 *
 * Every entry here is verifiable from the FAQ copy. Attendance figures from 2025
 * (how many partners, how many countries) would be stronger still, but they are not
 * recorded anywhere in this repo and are not something to guess at on a partner-facing
 * page — add them here once confirmed and they render automatically.
 */
export const SUMMIT_FACTS = [
  { label: "Dates", value: "19–21 Feb 2027" },
  { label: "Duration", value: "Three days" },
  { label: "Venue", value: "Yaan, Udaipur, India" },
];

/**
 * The scale of the thing, in four numbers. This is the answer to the question the rest
 * of the home page talks around — the copy is all atmosphere, and atmosphere without a
 * figure attached reads as brochure filler.
 *
 * `accent` alternates cyan/orange down the row; it is a rhythm, not a meaning, so a fifth
 * entry should carry on the alternation rather than pick a colour.
 */
export const SUMMIT_STATS = [
  {
    value: "5",
    note: "Leadership tracks",
    accent: "cyan",
  },
  {
    value: "30/60/90",
    note: "Day leadership development follow-through",
    accent: "orange",
  },
  {
    value: "10+",
    note: "Guests",
    accent: "cyan",
  },
  {
    value: "50+",
    note: "Senior Leaders",
    accent: "orange",
  },
] as const;

/**
 * TODO: point at the real registration form once one exists. Every other CTA on the site
 * is either a route or a mailto; this is deliberately neither until the flow is decided,
 * so the button ships styled and positioned without pretending to work.
 */
export const REGISTER_HREF = "#";
