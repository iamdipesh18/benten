// The four eras of the original Ben 10 continuity.
// `theme` drives the CSS variables for the whole site when an era is selected.
const series = [
  {
    id: "classic",
    name: "Ben 10",
    short: "Classic",
    years: "2005 – 2008",
    age: 10,
    device: "Omnitrix",
    partners: "Gwen & Grandpa Max",
    seasons: 4,
    episodes: 52,
    tagline: "It started when an alien device did what it did…",
    description:
      "On a summer road trip in Grandpa Max's RV, ten-year-old Ben Tennyson finds a mysterious pod that crashed to Earth. Inside is the Omnitrix — a watch-like device that locks onto his wrist and lets him turn into ten different alien heroes.",
    villains: ["Vilgax", "Kevin 11", "Dr. Animo", "Hex", "Zs'Skayr"],
    theme: { accent: "#7CFF3A", accent2: "#E9F5E4", ring: "#9aa0ad", bg: "#030a03" },
  },
  {
    id: "alienforce",
    name: "Ben 10: Alien Force",
    short: "Alien Force",
    years: "2008 – 2010",
    age: 15,
    device: "Omnitrix (Recalibrated)",
    partners: "Gwen & Kevin",
    seasons: 3,
    episodes: 46,
    tagline: "Five years later, the watch is back.",
    description:
      "Grandpa Max goes missing and the Highbreed begin their plan to wipe out every other species. Fifteen-year-old Ben puts the Omnitrix back on. It has recalibrated, giving him a whole new set of aliens, and he teams up with Gwen and a reformed Kevin Levin.",
    villains: ["Highbreed", "DNAliens", "Vilgax", "Albedo"],
    theme: { accent: "#22FF8A", accent2: "#C9D6D0", ring: "#2b2f33", bg: "#020806" },
  },
  {
    id: "ultimate",
    name: "Ben 10: Ultimate Alien",
    short: "Ultimate Alien",
    years: "2010 – 2012",
    age: 16,
    device: "Ultimatrix",
    partners: "Gwen & Kevin",
    seasons: 3,
    episodes: 52,
    tagline: "Secret identity? Not anymore.",
    description:
      "After the Omnitrix self-destructs, Ben uses Albedo's Ultimatrix. It can evolve some of his aliens into Ultimate forms — what each species would become after a million years of survival. Now the whole world knows who Ben is.",
    villains: ["Aggregor", "Vilgax", "Dagon", "Albedo"],
    theme: { accent: "#A6FF00", accent2: "#D7DCCB", ring: "#3a3d36", bg: "#060802" },
  },
  {
    id: "omniverse",
    name: "Ben 10: Omniverse",
    short: "Omniverse",
    years: "2012 – 2014",
    age: 16,
    device: "Omnitrix (Azmuth's new model)",
    partners: "Rook Blonko",
    seasons: 8,
    episodes: 80,
    tagline: "New partner. New Omnitrix. Whole new universe.",
    description:
      "With a brand-new Omnitrix and Plumber rookie Rook Blonko as his partner, Ben patrols Undertown — a hidden alien city beneath Bellwood. Flashbacks also follow eleven-year-old Ben's first meeting with Malware.",
    villains: ["Malware", "Khyber", "Vilgax", "Albedo", "Maltruant"],
    theme: { accent: "#8CFF1A", accent2: "#F2FFF0", ring: "#e8efe6", bg: "#040902" },
  },
];

export const seriesById = Object.fromEntries(series.map((s) => [s.id, s]));
export default series;
