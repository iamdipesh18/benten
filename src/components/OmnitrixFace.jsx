import { motion } from "framer-motion";

// Ring styling per device. Classic = grey bezel, Alien Force = black with green trim,
// Ultimatrix = gunmetal with prongs, Omniverse = white bezel with green band.
const VARIANTS = {
  classic: { ring: ["#e3e6ee", "#6b6f7d"], trim: null, prongs: false },
  alienforce: { ring: ["#3a3f44", "#121416"], trim: "accent", prongs: false },
  ultimate: { ring: ["#4a4e45", "#181a16"], trim: "accent", prongs: true },
  omniverse: { ring: ["#ffffff", "#c7cfc4"], trim: "accent", prongs: false },
};

const TOP = "M100 95 L61 43 A66 66 0 0 1 139 43 Z";
const BOTTOM = "M100 105 L61 157 A66 66 0 0 0 139 157 Z";

export default function OmnitrixFace({
  variant = "classic",
  color = "#7CFF3A",
  split = 0,
  glow = 1,
  className,
  style,
  title = "Omnitrix",
}) {
  const v = VARIANTS[variant] || VARIANTS.classic;
  const id = `omx-${variant}`;
  const trim = v.trim === "accent" ? color : null;

  return (
    <svg viewBox="0 0 200 200" className={className} style={style} role="img" aria-label={title}>
      <defs>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={v.ring[0]} />
          <stop offset="1" stopColor={v.ring[1]} />
        </linearGradient>
        <radialGradient id={`${id}-core`} cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#1b1f1b" />
          <stop offset="1" stopColor="#020302" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={3 * glow} result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {v.prongs &&
        [45, 135, 225, 315].map((a) => (
          <path
            key={a}
            d="M92 16 L100 0 L108 16 Z"
            fill={`url(#${id}-ring)`}
            stroke={color}
            strokeOpacity="0.5"
            strokeWidth="1"
            transform={`rotate(${a} 100 100)`}
          />
        ))}

      <circle cx="100" cy="100" r="94" fill={`url(#${id}-ring)`} stroke="#000" strokeOpacity="0.6" strokeWidth="2" />
      {/* bezel highlight */}
      <path d="M30 70 A76 76 0 0 1 150 38" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
      {trim && <circle cx="100" cy="100" r="84" fill="none" stroke={trim} strokeWidth="2" strokeOpacity="0.7" />}
      {variant === "omniverse" && (
        <circle cx="100" cy="100" r="80" fill="none" stroke={color} strokeWidth="6" />
      )}
      <circle cx="100" cy="100" r="76" fill={`url(#${id}-core)`} />

      <g filter={`url(#${id}-glow)`}>
        <motion.path d={TOP} fill={color} animate={{ y: -split }} transition={{ type: "spring", stiffness: 260, damping: 18 }} />
        <motion.path d={BOTTOM} fill={color} animate={{ y: split }} transition={{ type: "spring", stiffness: 260, damping: 18 }} />
      </g>
      {/* glass sheen */}
      <ellipse cx="80" cy="62" rx="34" ry="14" fill="#fff" opacity="0.07" transform="rotate(-25 80 62)" />
    </svg>
  );
}
