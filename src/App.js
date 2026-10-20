import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SeriesSection from "./components/SeriesSection";
import OmnitrixDial from "./components/OmnitrixDial";
import AlienDatabase from "./components/AlienDatabase";
import AlienDetailPanel from "./components/AlienDetailPanel";
import TransformOverlay from "./components/TransformOverlay";
import Starfield from "./components/Starfield";
import Footer from "./components/Footer";
import { seriesById } from "./data/series";
import { aliensById, aliensBySeries } from "./data/aliens";
import { play } from "./lib/sound";

const ERA_KEY = "ben10:era";
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

function initialEra() {
  try {
    const saved = localStorage.getItem(ERA_KEY);
    if (saved && seriesById[saved]) return saved;
  } catch {}
  return "classic";
}

export default function App() {
  const [eraId, setEraId] = useState(initialEra);
  const [detail, setDetail] = useState(null); // { alien, list, malfunction }
  const [run, setRun] = useState(null); // active transformation sequence
  const runningRef = useRef(false);

  const era = seriesById[eraId];
  const roster = useMemo(() => aliensBySeries(eraId), [eraId]);

  // Re-theme the whole site for the selected era
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty("--accent", era.theme.accent);
    root.setProperty("--accent-2", era.theme.accent2);
    root.setProperty("--bg", era.theme.bg);
    root.setProperty("--ring", era.theme.ring);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", era.theme.bg);
    try {
      localStorage.setItem(ERA_KEY, eraId);
    } catch {}
  }, [era, eraId]);

  const sequence = useCallback(
    (mode, onPeak) => {
      if (runningRef.current) return;
      runningRef.current = true;
      play(mode);
      setRun({ mode, color: era.theme.accent, onPeak });
    },
    [era]
  );

  const endSequence = useCallback(() => {
    runningRef.current = false;
    setRun(null);
  }, []);

  const transformTo = useCallback(
    (alien, list, opts = {}) =>
      sequence("transform", () => setDetail({ alien, list, malfunction: Boolean(opts.malfunction) })),
    [sequence]
  );

  const evolve = (target, devolve) =>
    sequence(devolve ? "transform" : "evolve", () => setDetail((d) => ({ ...d, alien: target, malfunction: false })));

  const navigate = (alien) => {
    play("tick");
    setDetail((d) => ({ ...d, alien, malfunction: false }));
  };

  const revert = useCallback(() => sequence("timeout", () => setDetail(null)), [sequence]);

  const activateFromHero = () =>
    sequence("transform", () => document.getElementById("omnitrix")?.scrollIntoView({ behavior: "instant" }));

  const selectEra = (id) => {
    setEraId(id);
    play("arm");
    requestAnimationFrame(() => document.getElementById("omnitrix")?.scrollIntoView({ behavior: "smooth" }));
  };

  // Fan easter egg: the Konami code summons Alien X
  useEffect(() => {
    let i = 0;
    const onKey = (e) => {
      i = e.key === KONAMI[i] ? i + 1 : e.key === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) {
        i = 0;
        const x = aliensById.alienx;
        transformTo(x, [x]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [transformTo]);

  return (
    <MotionConfig reducedMotion="user">
      <Starfield color={era.theme.accent} />
      <div className="app" inert={Boolean(detail)}>
        <Navbar era={era} />
        <main>
          <HeroSection era={era} onActivate={activateFromHero} />
          <SeriesSection era={era} onSelect={selectEra} />
          <OmnitrixDial key={eraId} era={era} roster={roster} onTransform={transformTo} />
          <AlienDatabase onTransform={transformTo} />
        </main>
        <Footer era={era} />
      </div>
      <div className="scanlines" aria-hidden="true" />

      {detail && (
        <AlienDetailPanel
          key={detail.alien.id}
          alien={detail.alien}
          list={detail.list}
          malfunction={detail.malfunction}
          onNavigate={navigate}
          onEvolve={evolve}
          onClose={revert}
        />
      )}

      {run && <TransformOverlay run={run} variant={eraId} onDone={endSequence} />}
    </MotionConfig>
  );
}
