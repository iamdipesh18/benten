import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import OmnitrixFace from "./OmnitrixFace";
import AlienPortrait from "./AlienPortrait";
import StatBars from "./StatBars";
import { play } from "../lib/sound";
import "./OmnitrixDial.css";

const RING_RADIUS = 42; // % of the stage

const mod = (n, m) => ((n % m) + m) % m;

export default function OmnitrixDial({ era, roster, onTransform }) {
  const n = roster.length;
  const step = 360 / n;
  const [pos, setPos] = useState(0); // unbounded so the ring always spins the short way
  const [armed, setArmed] = useState(false);
  const stageRef = useRef(null);
  const drag = useRef(null);
  const lastWheel = useRef(0);

  const index = mod(pos, n);
  const current = roster[index];

  const rotate = useCallback(
    (dir) => {
      setPos((p) => p + dir);
      play("tick");
    },
    []
  );

  const arm = () => {
    setArmed(true);
    play("arm");
  };

  const disarm = () => {
    setArmed(false);
    play("disarm");
  };

  const slam = () => {
    if (!armed) return arm();
    onTransform(current, roster);
  };

  const goTo = (i) => {
    let d = mod(i - index, n);
    if (d > n / 2) d -= n;
    if (d) {
      setPos((p) => p + d);
      play("tick");
    }
  };

  // Mouse-wheel rotation (non-passive so we can stop the page from scrolling)
  useEffect(() => {
    const el = stageRef.current;
    const onWheel = (e) => {
      if (!armed) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheel.current < 110) return;
      lastWheel.current = now;
      rotate(e.deltaY > 0 || e.deltaX > 0 ? 1 : -1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [armed, rotate]);

  // Circular drag: twist the bezel like the real thing
  const angleAt = (e) => {
    const r = stageRef.current.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };

  const onPointerDown = (e) => {
    if (!armed || e.button > 0) return;
    drag.current = { last: angleAt(e), acc: 0, total: 0, moved: false };

    const move = (ev) => {
      const d = drag.current;
      if (!d) return;
      const a = angleAt(ev);
      let delta = a - d.last;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      d.last = a;
      d.acc += delta;
      d.total += Math.abs(delta);
      if (d.total > 6) d.moved = true;
      while (Math.abs(d.acc) >= step * 0.7) {
        const dir = d.acc > 0 ? -1 : 1; // clockwise twist brings the previous alien to the top
        rotate(dir);
        d.acc += dir * step;
      }
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      setTimeout(() => (drag.current = null), 0);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const wasDrag = () => drag.current?.moved;

  const onKeyDown = (e) => {
    if (["ArrowRight", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      armed ? rotate(1) : arm();
    } else if (["ArrowLeft", "ArrowUp"].includes(e.key)) {
      e.preventDefault();
      armed ? rotate(-1) : arm();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      slam();
    } else if (e.key === "Escape" && armed) {
      disarm();
    }
  };

  const iconSize = Math.min(12, ((2 * Math.PI * RING_RADIUS) / n) * 0.78);

  return (
    <section id="omnitrix" className="section dial">
      <header className="section-head">
        <span className="eyebrow">{era.device} · {era.short}</span>
        <h2 className="section-title">Select Your Alien</h2>
        <p className="section-sub">
          Press the core to activate. Twist the dial (drag, scroll or use the arrow keys) and slam the core to go hero.
        </p>
      </header>

      <div className="dial__layout">
        <div
          ref={stageRef}
          className={`dial__stage ${armed ? "is-armed" : ""}`}
          style={{ "--c": armed ? current.color : era.theme.accent }}
          tabIndex={0}
          role="listbox"
          aria-label={`${era.device} dial — ${armed ? current.name + " selected" : "inactive"}`}
          aria-activedescendant={armed ? `dial-opt-${current.id}` : undefined}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
        >
          {/* bezel track */}
          <motion.div
            className="dial__bezel"
            animate={{ rotate: -pos * step }}
            transition={{ type: "spring", stiffness: 160, damping: 22 }}
          >
            {roster.map((a, i) => (
              <i key={a.id} style={{ transform: `rotate(${i * step}deg)` }} className={i === index ? "is-on" : ""} />
            ))}
          </motion.div>

          <span className="dial__pointer" aria-hidden="true" />

          {/* orbiting alien icons */}
          <motion.div
            className="dial__ring"
            animate={{ rotate: -pos * step }}
            transition={{ type: "spring", stiffness: 160, damping: 22 }}
          >
            {roster.map((a, i) => {
              const theta = (i * step * Math.PI) / 180;
              const dist = Math.min(mod(i - index, n), mod(index - i, n));
              return (
                <motion.button
                  key={a.id}
                  id={`dial-opt-${a.id}`}
                  role="option"
                  aria-selected={i === index}
                  tabIndex={-1}
                  className={`dial__icon ${i === index ? "is-current" : ""}`}
                  style={{
                    left: `${50 + RING_RADIUS * Math.sin(theta)}%`,
                    top: `${50 - RING_RADIUS * Math.cos(theta)}%`,
                    width: `${iconSize}%`,
                  }}
                  initial={false}
                  animate={{
                    rotate: pos * step,
                    scale: armed ? (i === index ? 1.25 : Math.max(0.62, 1 - dist * 0.07)) : 0,
                    opacity: armed ? (i === index ? 1 : Math.max(0.35, 1 - dist * 0.12)) : 0,
                  }}
                  transition={{
                    rotate: { type: "spring", stiffness: 160, damping: 22 },
                    default: { type: "spring", stiffness: 260, damping: 20, delay: armed ? 0.02 * dist : 0 },
                  }}
                  onClick={() => !wasDrag() && goTo(i)}
                  aria-label={a.name}
                >
                  <AlienPortrait alien={a} />
                </motion.button>
              );
            })}
          </motion.div>

          {/* the core */}
          <motion.button
            className="dial__core"
            onClick={() => !wasDrag() && slam()}
            animate={{ scale: armed ? 1.06 : 1, y: armed ? -6 : 0 }}
            whileTap={{ scale: 0.93 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            aria-label={armed ? `Transform into ${current.name}` : `Activate ${era.device}`}
            tabIndex={-1}
          >
            <OmnitrixFace variant={era.id} color={era.theme.accent} glow={armed ? 1.6 : 1} title={era.device} />
            <AnimatePresence mode="popLayout">
              {armed && (
                <motion.div
                  key={current.id}
                  className="dial__holo"
                  initial={{ opacity: 0, scaleY: 0.1, filter: "brightness(3)" }}
                  animate={{ opacity: 1, scaleY: 1, filter: "brightness(1)" }}
                  exit={{ opacity: 0, scaleY: 0.1 }}
                  transition={{ duration: 0.22 }}
                >
                  <AlienPortrait alien={current} hologram eager />
                </motion.div>
              )}
            </AnimatePresence>
            {armed && <span className="dial__core-pulse" />}
          </motion.button>

          {!armed && (
            <motion.span
              className="dial__prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Press to activate
            </motion.span>
          )}
        </div>

        {/* readout */}
        <div className="dial__readout" aria-live="polite">
          <AnimatePresence mode="wait">
            {armed ? (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25 }}
                style={{ "--c": current.color }}
              >
                <span className="dial__sample">
                  DNA sample {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                  {current.baseForm && <em> · Ultimate</em>}
                </span>
                <h3 className="dial__name">{current.name}</h3>
                <p className="dial__species">
                  {current.species} <span>·</span> {current.homeworld}
                </p>
                <p className="dial__power">{current.power}</p>
                <StatBars stats={current.stats} color={current.color} compact />
              </motion.div>
            ) : (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <span className="dial__sample">Standby</span>
                <h3 className="dial__name dial__name--idle">{era.device}</h3>
                <p className="dial__species">{n} DNA samples loaded for {era.name}.</p>
                <ul className="dial__help">
                  <li><kbd>Click</kbd> the core to pop the dial</li>
                  <li><kbd>Drag</kbd> / <kbd>Scroll</kbd> / <kbd>←</kbd><kbd>→</kbd> to rotate</li>
                  <li><kbd>Enter</kbd> or slam the core to transform</li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="dial__controls">
            <button className="btn btn--ghost" onClick={() => (armed ? rotate(-1) : arm())} aria-label="Previous alien">
              ◀
            </button>
            <button className="btn" onClick={slam}>
              {armed ? "Transform" : "Activate"}
            </button>
            <button className="btn btn--ghost" onClick={() => (armed ? rotate(1) : arm())} aria-label="Next alien">
              ▶
            </button>
          </div>
          <div className="dial__extras">
            <button
              className="dial__cancel dial__glitch"
              onClick={() => {
                // classic Omnitrix gag: you never get the alien you picked
                const others = roster.filter((a) => a.id !== current.id);
                onTransform(others[Math.floor(Math.random() * others.length)], roster, { malfunction: true });
              }}
              title="Slam it like Ben does in a panic"
            >
              ⚠ Random slam
            </button>
            {armed && (
              <button className="dial__cancel" onClick={disarm}>
                Retract dial
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
