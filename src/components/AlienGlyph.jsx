// Stylised "DNA signature" glyphs — used as the hologram for aliens that don't have artwork yet.
// Every glyph is drawn on a 48×48 grid with currentColor strokes.
const G = {
  fire: <path d="M24 5c4 8 12 12 12 23a12 12 0 0 1-24 0c0-6 4-10 6-15 1 4 3 6 5 7-1-6 0-10 1-15z" />,
  beast: <path d="M13 8c-2 10-2 22 3 32M24 6c-2 12-2 24 0 36M35 8c2 10 2 22-3 32" />,
  crystal: <path d="M24 4l14 14-14 26L10 18zM10 18h28M24 4l-6 14 6 26 6-26z" />,
  speed: <path d="M6 12l12 12L6 36M18 12l12 12-12 12M30 12l12 12-12 12" />,
  brain: <path d="M24 10c-4-4-12-2-12 4-5 1-6 8-2 10-3 4 0 10 5 10 1 4 7 5 9 2 2 3 8 2 9-2 5 0 8-6 5-10 4-2 3-9-2-10 0-6-8-8-12-4zM24 10v28M17 20c2 1 4 1 7 0M24 28c3 1 5 1 7 0" />,
  strength: <path d="M12 21h24v11a8 8 0 0 1-8 8h-8a8 8 0 0 1-8-8zM12 21v-6a3 3 0 0 1 6 0v6M18 15v-4a3 3 0 0 1 6 0v10M24 13a3 3 0 0 1 6 0v8M30 15a3 3 0 0 1 6 0v6" />,
  wing: <path d="M24 30C16 14 6 12 3 14c4 6 6 14 21 16 15-2 17-10 21-16-3-2-13 0-21 16zM24 30v12" />,
  bat: <path d="M24 20c-6-8-16-10-21-8 4 3 5 8 4 13 4-2 7-1 9 2 2-3 5-3 8-1 3-2 6-2 8 1 2-3 5-4 9-2-1-5 0-10 4-13-5-2-15 0-21 8zM21 20l-2-5M27 20l2-5" />,
  water: <path d="M24 5c6 10 12 16 12 25a12 12 0 0 1-24 0c0-9 6-15 12-25zM18 31a6 6 0 0 0 6 6" />,
  goo: <path d="M10 30c0-9 6-16 14-16s14 7 14 16c0 3-2 5-4 5-1 4-4 6-6 3-2 4-6 4-8 0-3 3-6 1-6-3-2 0-4-2-4-5zM19 24h.1M29 24h.1" />,
  tech: <><rect x="14" y="14" width="20" height="20" rx="2" /><path d="M19 14V8M24 14V8M29 14V8M19 34v6M24 34v6M29 34v6M14 19H8M14 24H8M14 29H8M34 19h6M34 24h6M34 29h6M20 20h8v8h-8z" /></>,
  ghost: <><path d="M12 40V22a12 12 0 0 1 24 0v18l-4-4-4 4-4-4-4 4-4-4z" /><circle cx="19" cy="22" r="2.5" /><circle cx="29" cy="22" r="2.5" /></>,
  plant: <path d="M10 38C10 18 22 8 40 8c0 18-10 30-30 30zM10 38l18-18M20 28h-6M26 22v-6" />,
  electric: <path d="M28 3L11 26h11l-4 19 19-25H26z" />,
  ice: <path d="M24 5v38M7.5 14.5l33 19M7.5 33.5l33-19M19 9l5 5 5-5M19 39l5-5 5 5M8 21l7 2-2 7M40 27l-7-2 2-7M8 27l7-2-2-7M40 21l-7 2 2 7" />,
  sound: <path d="M21 24a3 3 0 1 0 6 0 3 3 0 1 0-6 0M16 16a11 11 0 0 0 0 16M32 16a11 11 0 0 1 0 16M10 10a19 19 0 0 0 0 28M38 10a19 19 0 0 1 0 28" />,
  gravity: <><circle cx="24" cy="24" r="8" /><ellipse cx="24" cy="24" rx="20" ry="7" transform="rotate(-25 24 24)" /><circle cx="41" cy="16" r="2.5" /><circle cx="8" cy="31" r="1.8" /></>,
  cosmic: <path d="M24 3l5 16 16 5-16 5-5 16-5-16-16-5 16-5zM38 6l1 4 4 1-4 1-1 4-1-4-4-1 4-1z" />,
  toxic: <><circle cx="24" cy="14" r="7" /><circle cx="15" cy="30" r="7" /><circle cx="33" cy="30" r="7" /><circle cx="24" cy="25" r="2.5" /></>,
  time: <><circle cx="24" cy="24" r="17" /><path d="M24 12v12l8 5M24 4v3M24 41v3M4 24h3M41 24h3" /></>,
  magnet: <path d="M12 8v18a12 12 0 0 0 24 0V8h-8v18a4 4 0 0 1-8 0V8zM12 15h8M28 15h8" />,
  ball: <><circle cx="24" cy="24" r="17" /><path d="M7 24h34M24 7a24 24 0 0 1 0 34M24 7a24 24 0 0 0 0 34" /></>,
  eye: <><path d="M4 24c8-12 32-12 40 0-8 12-32 12-40 0z" /><circle cx="24" cy="24" r="6" /><circle cx="24" cy="24" r="1.5" /></>,
  atom: <><circle cx="24" cy="24" r="3" /><ellipse cx="24" cy="24" rx="19" ry="7" /><ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(60 24 24)" /><ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(-60 24 24)" /></>,
  chomp: <><path d="M24 24l17-10A19 19 0 1 0 41 34z" /><circle cx="22" cy="14" r="2" /></>,
  clone: <><circle cx="17" cy="24" r="11" /><circle cx="31" cy="24" r="11" /><circle cx="24" cy="24" r="4" /></>,
  giant: <path d="M24 4v36M14 14L24 4l10 10M8 44h32M16 30h16" />,
  drill: <path d="M24 44L12 12h24zM14 18h20M16 25h16M19 32h10M20 6l4-4 4 4" />,
  wind: <path d="M6 18h22a6 6 0 1 0-6-6M6 26h32a6 6 0 1 1-6 6M6 34h14" />,
  block: <path d="M8 8h14v14H8zM26 8h14v14H26zM8 26h14v14H8zM26 26h14v14H26zM13 13h4M31 13h4M13 31h4M31 31h4" />,
};

export default function AlienGlyph({ element, className, style }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      style={style}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {G[element] || G.cosmic}
    </svg>
  );
}
