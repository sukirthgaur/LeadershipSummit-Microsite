import type { ItineraryAudience, ItineraryCategory, ItineraryDay } from "@/types";

export const ITINERARY_CATEGORIES: Record<
  ItineraryCategory,
  { label: string; tile: string }
> = {
  sessions: { label: "Sessions", tile: "bg-panel-cyan text-teal-base" },
  meals: { label: "Meals", tile: "bg-gold/15 text-gold" },
  social: { label: "Social", tile: "bg-panel-orange text-orange-deep" },
  wellness: { label: "Wellness", tile: "bg-teal-mid/12 text-teal-mid" },
  community: { label: "Giving back", tile: "bg-panel-orange text-orange-deep" },
  travel: { label: "Travel & stay", tile: "bg-teal-dark/8 text-teal-dark" },
  break: { label: "Break", tile: "bg-teal-dark/6 text-muted" },
};

export const ITINERARY_AUDIENCES: Record<ItineraryAudience, string> = {
  everyone: "Everyone",
  "bot-team": "BOT Team & Partners",
  "kids-families": "Kids & Families",
};

export const itineraryDays: ItineraryDay[] = [
  {
    label: "Day 1",
    date: "Friday, 19 February 2027",
    entries: [
      {
        time: "6:00 AM – 1:00 PM",
        label: "Travel to Udaipur",
        category: "travel",
        audience: "everyone",
        location: "YAAN Wellness Retreat Resort",
        icon: "pin",
      },
      {
        time: "1:00 – 2:00 PM",
        label: "Lunch & Check in",
        category: "meals",
        audience: "everyone",
        location: "YAAN Wellness Retreat Resort",
        icon: "meal",
      },
      {
        time: "3:00 – 3:45 PM",
        label: "Keynote",
        category: "sessions",
        audience: "everyone",
        location: "Udaipur",
        icon: "session",
      },
      {
        time: "3:45 – 4:30 PM",
        label: "Fireside",
        category: "sessions",
        audience: "everyone",
        location: "Udaipur",
        icon: "session",
      },
      {
        time: "4:30 – 5:00 PM",
        label: "Tea & Coffee",
        category: "break",
        audience: "everyone",
        location: "Udaipur",
        icon: "clock",
      },
      {
        time: "5:00 – 7:00 PM",
        label: "Situational Leadership with Partners",
        category: "sessions",
        audience: "everyone",
        location: "Udaipur",
        icon: "session",
      },
      {
        time: "7:00 – 10:00 PM",
        label: "Karaoke Night",
        category: "social",
        audience: "everyone",
        location: "Udaipur",
        icon: "users",
      },
    ],
  },
  {
    label: "Day 2",
    date: "Saturday, 20 February 2027",
    entries: [
      {
        time: "9:00 – 10:30 AM",
        label: "V2MOM 2027–28",
        category: "sessions",
        audience: "everyone",
        location: "Udaipur",
        icon: "session",
      },
      {
        time: "11:00 AM – 1:00 PM",
        label: "CliftonStrengths Showcase",
        category: "sessions",
        audience: "everyone",
        location: "Udaipur",
        icon: "session",
      },
      {
        time: "1:00 – 2:00 PM",
        label: "Lunch",
        category: "meals",
        audience: "everyone",
        location: "Udaipur",
        icon: "meal",
      },
      {
        time: "2:00 – 4:00 PM",
        label: "Odyssey Demo + Immersion",
        category: "sessions",
        audience: "everyone",
        location: "Udaipur",
        icon: "session",
      },
      {
        time: "Break",
        label: "Tea & Coffee",
        category: "break",
        audience: "everyone",
        location: "Udaipur",
        icon: "clock",
      },
      {
        time: "4:15 – 5:00 PM",
        label: "Fireside",
        category: "sessions",
        audience: "everyone",
        location: "Udaipur",
        icon: "session",
      },
      {
        time: "5:00 – 7:00 PM",
        label: "Innovation, Accountability & Proactiveness",
        category: "sessions",
        audience: "everyone",
        location: "Udaipur",
        icon: "session",
      },
      {
        time: "7:00 – 10:00 PM",
        label: "Culture Night",
        category: "social",
        audience: "everyone",
        location: "Udaipur",
        icon: "users",
      },
    ],
  },
  {
    label: "Day 3",
    date: "Sunday, 21 February 2027",
    entries: [
      {
        time: "10:00 AM – 12:00 PM",
        label: "Activity – Śrī",
        category: "community",
        audience: "everyone",
        location: "Udaipur",
        icon: "heart",
      },
    ],
  },
];
