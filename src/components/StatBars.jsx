import { motion } from "framer-motion";
import "./StatBars.css";

const LABELS = {
  strength: "Strength",
  speed: "Speed",
  durability: "Durability",
  intelligence: "Intellect",
  power: "Power",
};

export default function StatBars({ stats, color, compact = false, delay = 0 }) {
  return (
    <ul className={`stats ${compact ? "stats--compact" : ""}`} style={{ "--c": color }}>
      {Object.entries(LABELS).map(([key, label], i) => (
        <li key={key}>
          <span className="stats__label">{label}</span>
          <span className="stats__track">
            <motion.span
              className="stats__fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: stats[key] / 100 }}
              transition={{ duration: 0.9, delay: delay + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            />
          </span>
          <span className="stats__val">{stats[key]}</span>
        </li>
      ))}
    </ul>
  );
}
