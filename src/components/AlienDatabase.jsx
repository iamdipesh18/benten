import { useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AlienPortrait from "./AlienPortrait";
import aliens from "../data/aliens";
import series, { seriesById } from "../data/series";
import "./AlienDatabase.css";

const FILTERS = [{ id: "all", short: "All" }, ...series, { id: "ultimates", short: "Ultimate Forms" }];
const SORTS = [
  { id: "order", label: "Series order" },
  { id: "name", label: "Name A–Z" },
  { id: "power", label: "Power" },
  { id: "strength", label: "Strength" },
  { id: "speed", label: "Speed" },
  { id: "intelligence", label: "Intellect" },
];

function tilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
  el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
  el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
}

function untilt(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export default function AlienDatabase({ onTransform }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("order");
  const q = useDeferredValue(query.trim().toLowerCase());

  const list = useMemo(() => {
    let out = aliens.filter((a) => {
      if (filter === "ultimates") return a.baseForm;
      if (filter !== "all") return a.series === filter;
      return true;
    });
    if (q) {
      out = out.filter((a) =>
        [a.name, a.species, a.homeworld, a.power, ...a.abilities].some((t) => t.toLowerCase().includes(q))
      );
    }
    if (sort === "name") out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    else if (sort !== "order") out = [...out].sort((a, b) => b.stats[sort] - a.stats[sort]);
    return out;
  }, [filter, q, sort]);

  return (
    <section id="aliens" className="section db">
      <header className="section-head">
        <span className="eyebrow">Plumber archive</span>
        <h2 className="section-title">Alien Database</h2>
        <p className="section-sub">
          {aliens.length} DNA samples across four series. Search by name, species, planet or power, then tap a card
          to transform.
        </p>
      </header>

      <div className="db__toolbar">
        <div className="db__filters" role="tablist" aria-label="Filter by series">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`db__chip ${filter === f.id ? "is-active" : ""}`}
              style={f.theme ? { "--chip": f.theme.accent } : undefined}
              onClick={() => setFilter(f.id)}
            >
              {filter === f.id && <motion.span layoutId="db-chip" className="db__chip-bg" />}
              <span>{f.short}</span>
            </button>
          ))}
        </div>

        <div className="db__search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            type="search"
            placeholder="Search aliens, species, powers…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search aliens"
          />
        </div>

        <label className="db__sort">
          <span className="sr-only">Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                Sort: {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="db__count">
        <b>{list.length}</b> result{list.length === 1 ? "" : "s"}
      </p>

      <motion.ul className="db__grid" layout>
        <AnimatePresence mode="popLayout">
          {list.map((a, i) => (
            <motion.li
              key={a.id}
              layout
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.35, delay: Math.min(i, 12) * 0.025, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                className="acard"
                style={{ "--c": a.color }}
                onPointerMove={tilt}
                onPointerLeave={untilt}
                onClick={() => onTransform(a, list)}
                aria-label={`${a.name} — ${a.species}. Open details.`}
              >
                <span className="acard__series">{seriesById[a.series].short}</span>
                {a.baseForm && <span className="acard__ult">ULT</span>}
                <AlienPortrait alien={a} className="acard__portrait" />
                <span className="acard__name">{a.name}</span>
                <span className="acard__species">{a.species}</span>
                <span className="acard__power">{a.power}</span>
                <span className="acard__bar">
                  <i style={{ width: `${a.stats.power}%` }} />
                </span>
                <span className="acard__shine" aria-hidden="true" />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {list.length === 0 && (
        <div className="db__empty">
          <p>No DNA match found.</p>
          <span>Azmuth hasn't added that one yet. Try another search.</span>
        </div>
      )}
    </section>
  );
}
