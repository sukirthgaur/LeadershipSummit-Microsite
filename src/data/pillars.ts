import type { Pillar } from "@/types";
import type { gallery } from "@/data/gallery";

/**
 * Five, not six, and the count is load-bearing. The mosaic interleaves these with
 * `pillarFillers` below into one flat alternating array, which lands the text tiles on the
 * four corners plus the centre of a 3x3 — so five content tiles against four photos is the
 * only split that fills the checkerboard exactly.
 *
 * `accent` therefore reads as a position: cyan / orange on the corners around a single teal
 * centre, which is Śrī.
 */
export const pillars: Pillar[] = [
  {
    label: "01",
    title: "Situational Leadership®",
    image: "mosaic1",
    accent: "cyan",
    body: "Diagnose what each team member needs to succeed, provide the right mix of direction and support, and adapt your leadership style as individuals grow.",
  },
  {
    label: "02",
    title: "CliftonStrengths® (from Gallup)",
    image: "mosaic3",
    accent: "orange",
    body: "Learn how you can help managers and teams appreciate the unique strengths of others.",
  },
  {
    label: "03",
    title: "Consulting Mindset, Stakeholder Influence & Ownership",
    image: "mosaic5",
    accent: "teal",
    body: "Think like an advisor and own outcomes.",
  },
  {
    label: "04",
    title: "Leading Teams in the AI Era",
    image: "mosaic7",
    accent: "orange",
    body: "Rethink roles and ways of working, keeping human judgement at the centre.",
  },
  {
    label: "05",
    title: "Talent Development & Leadership Pipeline",
    image: "mosaic9",
    accent: "cyan",
    body: "Prepare the leaders your GCC will need tomorrow.",
  },
];

/**
 * The four photo-only tiles of the mosaic, interleaved between the five pillars above.
 * Atmosphere rather than argument: they carry no copy, so they are chosen for what they
 * show of the place. `dancers` sits next to Evenings in Jaipur on purpose.
 */
export const pillarFillers = [
  "mosaic2",
  "mosaic4",
  "mosaic6",
  "mosaic8",
] satisfies (keyof typeof gallery)[];
