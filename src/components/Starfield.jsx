import { useEffect, useRef } from "react";

// One fixed canvas for the whole site: drifting energy motes + occasional meteors.
// Pauses when the tab is hidden and renders a single static frame for reduced-motion users.
export default function Starfield({ color = "#7CFF3A" }) {
  const ref = useRef(null);
  const colorRef = useRef(color);
  colorRef.current = color;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, dpr, raf, motes, meteors = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, (w * h) / 14000));
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vy: -(Math.random() * 0.25 + 0.05),
        vx: (Math.random() - 0.5) * 0.08,
        a: Math.random() * 0.5 + 0.15,
        t: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = colorRef.current;
      ctx.shadowColor = colorRef.current;
      ctx.shadowBlur = 6;
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        m.t += 0.02;
        if (m.y < -5) { m.y = h + 5; m.x = Math.random() * w; }
        ctx.globalAlpha = m.a * (0.6 + 0.4 * Math.sin(m.t));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduce && Math.random() < 0.004 && meteors.length < 2) {
        meteors.push({ x: Math.random() * w * 0.8 + w * 0.2, y: -20, life: 1, v: Math.random() * 6 + 8 });
      }
      ctx.shadowBlur = 0;
      meteors = meteors.filter((m) => m.life > 0);
      for (const m of meteors) {
        m.x -= m.v * 0.7;
        m.y += m.v * 0.5;
        m.life -= 0.012;
        const grad = ctx.createLinearGradient(m.x, m.y, m.x + 110, m.y - 78);
        grad.addColorStop(0, colorRef.current);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = Math.max(0, m.life);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x + 110, m.y - 78);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) loop();
    };

    resize();
    if (reduce) draw();
    else loop();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
