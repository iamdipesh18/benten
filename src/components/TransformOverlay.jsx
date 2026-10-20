import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import OmnitrixFace from "./OmnitrixFace";
import "./TransformOverlay.css";

// Full-screen transformation sequences modelled on the show:
//  transform – dial slams, hourglass splits, green energy floods the screen
//  evolve    – Ultimatrix spikes erupt before the flood
//  timeout   – Omnitrix flashes red and beeps as Ben reverts
// `onPeak` fires while the screen is fully covered so content can swap invisibly.
const TIMING = {
  transform: { peak: 900, total: 1550 },
  evolve: { peak: 1050, total: 1750 },
  timeout: { peak: 950, total: 1500 },
};

export default function TransformOverlay({ run, variant, onDone }) {
  const { mode, color, onPeak } = run;
  const t = TIMING[mode];
  const tint = mode === "timeout" ? "#ff2b2b" : color;

  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let raf;
    const p = setTimeout(() => {
      onPeak?.();
      // only start revealing once the swapped-in content has actually painted
      raf = requestAnimationFrame(() => (raf = requestAnimationFrame(() => setLeaving(true))));
    }, t.peak);
    const failsafe = setTimeout(onDone, t.total + 1200);
    return () => {
      clearTimeout(p);
      clearTimeout(failsafe);
      cancelAnimationFrame(raf);
    };
    // run identity changes per sequence
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  const dur = t.total / 1000;
  const peakAt = t.peak / t.total;

  return (
    <motion.div
      className={`tfx tfx--${mode}`}
      style={{ "--tint": tint }}
      initial={{ opacity: 0 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={leaving ? { duration: (t.total - t.peak) / 1000, ease: "easeOut" } : { duration: 0.1 }}
      onAnimationComplete={() => leaving && onDone()}
      aria-hidden="true"
    >
      <div className="tfx__vignette" />

      {/* rotating energy rays */}
      <motion.div
        className="tfx__rays"
        initial={{ opacity: 0, rotate: 0, scale: 0.6 }}
        animate={{ opacity: [0, 0.9, 0], rotate: 120, scale: 1.4 }}
        transition={{ duration: dur * peakAt, ease: "easeIn" }}
      />

      {/* concentric shock rings */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="tfx__ring"
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: [0.2, 2.6], opacity: [0, 0.9, 0] }}
          transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: "easeOut" }}
        />
      ))}

      {mode === "evolve" && (
        <div className="tfx__spikes">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.span
              key={i}
              style={{ rotate: i * 45 }}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: [0, 1, 1.4], opacity: [0, 1, 0] }}
              transition={{ duration: 0.75, delay: 0.25 + (i % 2) * 0.08, ease: "easeOut" }}
            />
          ))}
        </div>
      )}

      {/* the dial itself */}
      <motion.div
        className="tfx__dial"
        initial={{ scale: 0.35, rotate: -90, opacity: 0 }}
        animate={
          mode === "timeout"
            ? { scale: [0.35, 1, 0.92, 1, 0.92, 1.2], rotate: 0, opacity: [0, 1, 1, 1, 1, 0] }
            : { scale: [0.35, 1, 1.05, 3.2], rotate: [-90, 0, 0, 0], opacity: [0, 1, 1, 0] }
        }
        transition={{ duration: dur * peakAt, times: mode === "timeout" ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 0.4, 0.6, 1], ease: "easeInOut" }}
      >
        <OmnitrixFace variant={variant} color={tint} split={mode === "timeout" ? 0 : 14} glow={2} />
      </motion.div>

      {/* energy flood */}
      <motion.div
        className="tfx__flood"
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={{ clipPath: ["circle(0% at 50% 50%)", "circle(0% at 50% 50%)", "circle(150% at 50% 50%)"] }}
        transition={{ duration: dur * peakAt, times: [0, 0.55, 1], ease: [0.7, 0, 0.84, 0] }}
      />
      <motion.div
        className="tfx__flash"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 0, 0] }}
        transition={{ duration: dur, times: [0, peakAt - 0.08, peakAt, Math.min(0.99, peakAt + 0.25), 1] }}
      />

      {mode === "timeout" && (
        <motion.div
          className="tfx__label"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0, 1, 0, 1, 0] }}
          transition={{ duration: dur * peakAt }}
        >
          OMNITRIX TIMEOUT
        </motion.div>
      )}
      {mode === "evolve" && (
        <motion.div
          className="tfx__label"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 1, 0], scale: [0.8, 1.1, 1.3] }}
          transition={{ duration: dur * peakAt, delay: 0.1 }}
        >
          EVOLUTION ACTIVATED
        </motion.div>
      )}
    </motion.div>
  );
}
