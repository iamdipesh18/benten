import { motion } from "framer-motion";
import OmnitrixFace from "./OmnitrixFace";
import series from "../data/series";
import { aliensBySeries } from "../data/aliens";
import "./SeriesSection.css";

export default function SeriesSection({ era, onSelect }) {
  return (
    <section id="series" className="section series">
      <header className="section-head">
        <span className="eyebrow">Four eras · One hero</span>
        <h2 className="section-title">Choose Your Timeline</h2>
        <p className="section-sub">
          Every series comes with a different device, a different Ben and a new roster of aliens. Pick an
          era to recalibrate the Omnitrix.
        </p>
      </header>

      <div className="series__grid">
        {series.map((s, i) => {
          const isActive = s.id === era.id;
          const count = aliensBySeries(s.id).length;
          return (
            <motion.article
              key={s.id}
              className={`scard ${isActive ? "is-active" : ""}`}
              style={{ "--sc": s.theme.accent }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="scard__top">
                <OmnitrixFace variant={s.id} color={s.theme.accent} className="scard__omni" title={s.device} />
                <div>
                  <span className="scard__years">{s.years}</span>
                  <h3 className="scard__name">{s.name}</h3>
                </div>
              </div>

              <p className="scard__tagline">{s.tagline}</p>
              <p className="scard__desc">{s.description}</p>

              <dl className="scard__facts">
                <div><dt>Ben's age</dt><dd>{s.age}</dd></div>
                <div><dt>Device</dt><dd>{s.device}</dd></div>
                <div><dt>Team</dt><dd>{s.partners}</dd></div>
                <div><dt>Episodes</dt><dd>{s.episodes} · {s.seasons} seasons</dd></div>
              </dl>

              <div className="scard__villains" aria-label="Major villains">
                {s.villains.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>

              <button
                className={`btn ${isActive ? "" : "btn--ghost"} scard__cta`}
                onClick={() => onSelect(s.id)}
                aria-pressed={isActive}
              >
                {isActive ? "Selected" : "Recalibrate"} · {count} aliens
              </button>
              <span className="scard__sweep" aria-hidden="true" />
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
