import { useEffect, useRef } from "react";

// Lightweight canvas particles themed by an alien's element.
const MODES = {
  fire: "rise", atom: "rise", wind: "streak", speed: "streak",
  electric: "spark", ice: "fall", water: "bubble", goo: "bubble",
  crystal: "twinkle", cosmic: "twinkle", time: "twinkle", gravity: "orbit", magnet: "orbit",
};

export default function ElementParticles({ element, color }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const mode = MODES[element] || "drift";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, raf;

    const spawn = (initial) => {
      const p = {
        x: Math.random() * w,
        y: initial ? Math.random() * h : mode === "fall" ? -10 : h + 10,
        r: Math.random() * 2.4 + 0.6,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 1.2 + 0.4),
        life: Math.random(),
        a: Math.random() * Math.PI * 2,
        d: Math.random() * Math.min(w, h) * 0.45 + 40,
      };
      if (mode === "fall") p.vy = Math.random() * 0.9 + 0.3;
      if (mode === "streak") { p.vx = -(Math.random() * 10 + 6); p.vy = 0; p.x = initial ? p.x : w + 50; p.y = Math.random() * h; }
      if (mode === "bubble") { p.r = Math.random() * 6 + 2; p.vy = -(Math.random() * 0.8 + 0.3); }
      return p;
    };

    let parts = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = mode === "streak" ? 26 : mode === "spark" ? 30 : 55;
      parts = Array.from({ length: count }, () => spawn(true));
    };

    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      parts.forEach((p, i) => {
        p.life += 0.01;
        switch (mode) {
          case "rise":
            p.x += p.vx + Math.sin(p.life * 6) * 0.3;
            p.y += p.vy;
            break;
          case "fall":
            p.x += Math.sin(p.life * 3) * 0.5;
            p.y += p.vy;
            break;
          case "bubble":
            p.x += Math.sin(p.life * 4) * 0.4;
            p.y += p.vy;
            break;
          case "streak":
            p.x += p.vx;
            break;
          case "orbit":
            p.a += 0.004 + 0.6 / p.d;
            p.x = w / 2 + Math.cos(p.a) * p.d;
            p.y = h / 2 + Math.sin(p.a) * p.d * 0.45;
            break;
          case "spark":
            if (Math.random() < 0.08) { p.x = Math.random() * w; p.y = Math.random() * h; }
            break;
          default:
            p.x += p.vx;
            p.y += p.vy * 0.3;
        }

        if (mode === "streak") {
          ctx.globalAlpha = 0.5;
          ctx.lineWidth = p.r * 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + 60 + p.r * 20, p.y);
          ctx.stroke();
        } else if (mode === "spark") {
          ctx.globalAlpha = Math.random() * 0.8;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          let x = p.x, y = p.y;
          ctx.moveTo(x, y);
          for (let k = 0; k < 4; k++) {
            x += (Math.random() - 0.5) * 22;
            y += (Math.random() - 0.5) * 22;
            ctx.lineTo(x, y);
          }
          ctx.stroke();
        } else if (mode === "bubble") {
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.globalAlpha = mode === "twinkle" ? Math.abs(Math.sin(p.life * 4)) * 0.9 : 0.35 + 0.35 * Math.sin(p.life * 5);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        if (p.y < -20 || p.y > h + 20 || p.x < -150 || p.x > w + 150) parts[i] = spawn(false);
      });
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    resize();
    frame();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [element, color]);

  return <canvas ref={ref} className="detail__particles" aria-hidden="true" />;
}
