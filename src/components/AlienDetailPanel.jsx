import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import AlienPortrait from "./AlienPortrait";
import ElementParticles from "./ElementParticles";
import StatBars from "./StatBars";
import { aliensById } from "../data/aliens";
import { seriesById } from "../data/series";
import "./AlienDetailPanel.css";

const MALFUNCTION_LINES = [
  "Aw man! This isn't who I picked!",
  "Stupid watch… I wanted the other one!",
  "Not the alien I wanted… but I'll make it work.",
];

export default function AlienDetailPanel({ alien, list, malfunction, onNavigate, onEvolve, onClose }) {
  const closeRef = useRef(null);
  const idx = list.findIndex((a) => a.id === alien.id);
  const prev = list.length > 1 ? list[(idx - 1 + list.length) % list.length] : null;
  const next = list.length > 1 ? list[(idx + 1) % list.length] : null;
  const evolved = alien.ultimate ? aliensById[alien.ultimate] : null;
  const base = alien.baseForm ? aliensById[alien.baseForm] : null;
  const era = seriesById[alien.series];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && next) onNavigate(next);
      else if (e.key === "ArrowLeft" && prev) onNavigate(prev);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, onClose, onNavigate]);

  return (
    <motion.div
      className="detail"
      style={{ "--c": alien.color }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-name"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <ElementParticles element={alien.element} color={alien.color} />
      <div className="detail__watermark" aria-hidden="true">{alien.name}</div>

      <div className="detail__bar">
        <span className="detail__badge">
          <i /> {era.name}
          {alien.baseForm && <b>Ultimate form</b>}
        </span>
        <button ref={closeRef} className="detail__close" onClick={onClose}>
          <span>Revert</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>

      {malfunction && (
        <motion.p
          className="detail__malfunction"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: [0, 1, 1, 0], y: 0 }}
          transition={{ duration: 3.4, times: [0, 0.1, 0.85, 1] }}
        >
          ⚠ {MALFUNCTION_LINES[alien.name.length % MALFUNCTION_LINES.length]}
        </motion.p>
      )}

      <div className="detail__body">
        <motion.div
          className="detail__visual"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.1 }}
        >
          <span className="detail__orbit detail__orbit--a" />
          <span className="detail__orbit detail__orbit--b" />
          <span className="detail__hex" />
          <AlienPortrait alien={alien} className="detail__portrait" eager />
        </motion.div>

        <div className="detail__info">
          <h2
            id="detail-name"
            className="detail__name"
            aria-label={alien.name}
            style={{ "--len": Math.max(...alien.name.split(" ").map((w) => w.length)) }}
          >
            {alien.name.split(" ").map((word, w, words) => {
              const offset = words.slice(0, w).join(" ").length + (w ? 1 : 0);
              return (
                <span key={w} className="detail__word" aria-hidden="true">
                  {word.split("").map((ch, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: -40, scale: 1.6, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                      transition={{ delay: 0.15 + (offset + i) * 0.035, type: "spring", stiffness: 380, damping: 20 }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
              );
            })}
          </h2>

          <motion.div
            initial="h"
            animate="s"
            variants={{ s: { transition: { staggerChildren: 0.06, delayChildren: 0.35 } } }}
          >
            <motion.dl className="detail__facts" variants={fade}>
              <div><dt>Species</dt><dd>{alien.species}</dd></div>
              <div><dt>Homeworld</dt><dd>{alien.homeworld}</dd></div>
              <div><dt>Primary power</dt><dd>{alien.power}</dd></div>
              {alien.debut && <div><dt>First seen</dt><dd>“{alien.debut}”</dd></div>}
            </motion.dl>

            <motion.p className="detail__desc" variants={fade}>{alien.description}</motion.p>

            <motion.h3 className="detail__h" variants={fade}>Abilities</motion.h3>
            <motion.ul className="detail__abilities" variants={fade}>
              {alien.abilities.map((ab, i) => (
                <li key={ab}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {ab}
                </li>
              ))}
            </motion.ul>

            <motion.p className="detail__weak" variants={fade}>
              <b>Weakness</b> {alien.weakness}
            </motion.p>

            <motion.h3 className="detail__h" variants={fade}>Combat profile</motion.h3>
            <motion.div variants={fade}>
              <StatBars stats={alien.stats} color={alien.color} delay={0.5} />
            </motion.div>

            {alien.quote && (
              <motion.blockquote className="detail__quote" variants={fade}>
                “{alien.quote}”
              </motion.blockquote>
            )}
          </motion.div>
        </div>
      </div>

      <nav className="detail__nav" aria-label="Alien navigation">
        {prev ? (
          <button className="detail__step" onClick={() => onNavigate(prev)} style={{ "--sc": prev.color }}>
            <span>◀ Prev</span>
            <b>{prev.name}</b>
          </button>
        ) : <span />}

        {evolved && (
          <button className="btn detail__evolve" onClick={() => onEvolve(evolved)}>
            ⬢ Go Ultimate
          </button>
        )}
        {base && (
          <button className="btn btn--ghost detail__evolve" onClick={() => onEvolve(base, true)}>
            ⬡ Devolve to {base.name}
          </button>
        )}

        {next ? (
          <button className="detail__step detail__step--next" onClick={() => onNavigate(next)} style={{ "--sc": next.color }}>
            <span>Next ▶</span>
            <b>{next.name}</b>
          </button>
        ) : <span />}
      </nav>
    </motion.div>
  );
}

const fade = {
  h: { opacity: 0, y: 14 },
  s: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};
