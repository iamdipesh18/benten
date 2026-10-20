import AlienGlyph from "./AlienGlyph";
import "./AlienPortrait.css";

// Shows the alien's artwork when available, otherwise an Omnitrix-style diamond hologram
// (dark silhouette glyph on a glowing green diamond — same look as the show's dial icons).
export default function AlienPortrait({ alien, className = "", hologram = false, eager = false }) {
  const isUltimate = Boolean(alien.baseForm);
  const cls = `portrait ${hologram ? "portrait--holo" : ""} ${isUltimate ? "portrait--ultimate" : ""} ${className}`;

  if (alien.image) {
    return (
      <div className={cls} style={{ "--c": alien.color }}>
        <img
          src={alien.image}
          alt={alien.name}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable="false"
        />
      </div>
    );
  }

  return (
    <div className={cls} style={{ "--c": alien.color }} role="img" aria-label={alien.name}>
      <svg viewBox="0 0 100 100" className="portrait__diamond" aria-hidden="true">
        <defs>
          <radialGradient id="pd-fill" cx="50%" cy="45%" r="60%">
            <stop offset="0" stopColor="#e9ff7a" />
            <stop offset="0.7" stopColor="#8ff21c" />
            <stop offset="1" stopColor="#3f9e00" />
          </radialGradient>
        </defs>
        {isUltimate && (
          <path
            className="portrait__spikes"
            d="M50 2 L56 14 L44 14Z M98 50 L86 56 L86 44Z M50 98 L44 86 L56 86Z M2 50 L14 44 L14 56Z"
          />
        )}
        <path d="M50 10 L90 50 L50 90 L10 50 Z" fill="url(#pd-fill)" className="portrait__shape" />
        <path d="M50 16 L84 50 L50 84 L16 50 Z" fill="none" className="portrait__inner" />
      </svg>
      <AlienGlyph element={alien.element} className="portrait__glyph" />
    </div>
  );
}
