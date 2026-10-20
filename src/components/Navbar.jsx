import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import OmnitrixFace from "./OmnitrixFace";
import { setSoundEnabled, useSoundEnabled } from "../lib/sound";
import "./Navbar.css";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "series", label: "Series" },
  { id: "omnitrix", label: "Omnitrix" },
  { id: "aliens", label: "Aliens" },
];

export default function Navbar({ era }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const sound = useSoundEnabled();

  useEffect(() => {
    // Sections can remount (the dial re-keys per era), so look them up on each scroll
    // instead of holding IntersectionObserver references.
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 40);
      const mid = window.innerHeight * 0.45;
      let current = LINKS[0].id;
      for (const { id } of LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className={`nav ${scrolled || open ? "nav--solid" : ""}`}>
      <a href="#home" className="nav__logo" aria-label="Ben 10 — back to top">
        <OmnitrixFace variant={era.id} color={era.theme.accent} className="nav__omni" />
        <span>BEN</span>
        <b>10</b>
      </a>

      <nav className={`nav__links ${open ? "is-open" : ""}`} aria-label="Primary">
        {LINKS.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={active === l.id ? "is-active" : ""}
            aria-current={active === l.id ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            {l.label}
            {active === l.id && <motion.i layoutId="nav-underline" className="nav__underline" />}
          </a>
        ))}
      </nav>

      <div className="nav__tools">
        <AnimatePresence mode="wait">
          <motion.a
            href="#series"
            key={era.id}
            className="nav__era"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            title="Change series"
          >
            {era.device}
          </motion.a>
        </AnimatePresence>
        <button
          className={`nav__sound ${sound ? "is-on" : ""}`}
          onClick={() => setSoundEnabled(!sound)}
          aria-pressed={sound}
          aria-label={sound ? "Mute sound effects" : "Enable sound effects"}
          title={sound ? "Sound on" : "Sound off"}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
            {sound ? <path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}
          </svg>
        </button>
        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Menu"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
