import { useState } from "react";
import { motion } from "framer-motion";
import OmnitrixFace from "./OmnitrixFace";
import heatblast from "../assets/aliens/heatblast.webp";
import diamondhead from "../assets/aliens/diamondhead.webp";
import fourarms from "../assets/aliens/fourarms.webp";
import ghostfreak from "../assets/aliens/ghostfreak.webp";
import xlr8 from "../assets/aliens/xlr8.webp";
import "./HeroSection.css";

const SILHOUETTES = [
  { img: heatblast, x: "8%", y: "22%", size: 150, delay: 0 },
  { img: diamondhead, x: "80%", y: "16%", size: 130, delay: 2 },
  { img: fourarms, x: "5%", y: "64%", size: 170, delay: 4 },
  { img: ghostfreak, x: "82%", y: "60%", size: 150, delay: 6 },
  { img: xlr8, x: "62%", y: "78%", size: 110, delay: 8 },
];

const BOLTS = [
  { x: "24%", y: "14%", r: 25, d: "M2 0 L12 30 L5 32 L15 66 L7 69 L19 100" },
  { x: "73%", y: "20%", r: -20, d: "M2 0 L10 25 L4 27 L13 55 L6 58 L16 85" },
  { x: "19%", y: "54%", r: 35, d: "M2 0 L8 20 L3 22 L11 45 L5 48 L13 70" },
  { x: "79%", y: "50%", r: -30, d: "M2 0 L12 30 L5 32 L15 66 L7 69 L19 100" },
];

const TAGLINE = "IT'S HERO TIME";

export default function HeroSection({ era, onActivate }) {
  const [hover, setHover] = useState(false);
  const [pressing, setPressing] = useState(false);

  const activate = () => {
    if (pressing) return;
    setPressing(true);
    onActivate();
    setTimeout(() => setPressing(false), 1600);
  };

  return (
    <section id="home" className="hero">
      {SILHOUETTES.map((s, i) => (
        <motion.img
          key={i}
          src={s.img}
          alt=""
          aria-hidden="true"
          className="hero__ghost"
          style={{ left: s.x, top: s.y, width: s.size }}
          animate={{ opacity: [0.05, 0.13, 0.05], y: [0, -14, 0], x: [0, 8, 0] }}
          transition={{ duration: 12 + i * 2, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {BOLTS.map((b, i) => (
        <svg
          key={i}
          className="hero__bolt"
          style={{ left: b.x, top: b.y, transform: `rotate(${b.r}deg)`, animationDelay: `${i * 0.7}s` }}
          viewBox="-2 0 24 104"
          aria-hidden="true"
        >
          <path d={b.d} />
        </svg>
      ))}

      <motion.p
        className="hero__kicker"
        initial={{ opacity: 0, letterSpacing: "0.9em" }}
        animate={{ opacity: 1, letterSpacing: "0.45em" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        Plumber Alien Database
      </motion.p>

      <motion.h1
        className="hero__title"
        initial={{ opacity: 0, y: -30, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="hero__ben">BEN</span>
        <span className="hero__ten">
          <motion.i
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <b>10</b>
        </span>
      </motion.h1>

      <motion.button
        className={`hero__omni ${hover ? "is-hover" : ""}`}
        onClick={activate}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 110, damping: 14 }}
        aria-label={`Activate the ${era.device}`}
      >
        {[0, 1, 2].map((r) => (
          <span key={r} className="hero__pulse" style={{ animationDelay: `${r * 0.8}s` }} />
        ))}
        <motion.div
          className="hero__face"
          animate={{
            y: hover ? -16 : 0,
            scale: pressing ? 1.15 : hover ? 1.06 : 1,
            rotate: hover ? 15 : 0,
          }}
          transition={{ type: "spring", stiffness: 220, damping: 15 }}
        >
          <OmnitrixFace variant={era.id} color={era.theme.accent} split={hover ? 5 : 0} glow={hover ? 2 : 1} title={era.device} />
        </motion.div>
        <motion.span className="hero__shadow" animate={{ opacity: hover ? 0.7 : 0.25, scale: hover ? 0.85 : 1 }} />
      </motion.button>

      <motion.p
        className="hero__tag"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 1 } } }}
        aria-label={TAGLINE}
      >
        {TAGLINE.split("").map((c, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
          >
            {c === " " ? " " : c}
          </motion.span>
        ))}
      </motion.p>

      <motion.p
        className="hero__hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        Slam the {era.device} to begin
      </motion.p>

      <a href="#series" className="hero__scroll" aria-label="Scroll to series">
        <span />
      </a>
    </section>
  );
}
