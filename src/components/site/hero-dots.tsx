import { useEffect, useRef } from "react";

// Trace endpoints sit on the 22px dot grid. The second stroke is a single moving dot.
const traces = [
  { position: "intro", path: "M0 11 H99 L143 55 H231", bend: [99, 11], end: [231, 55] },
  { position: "center", path: "M11 176 V143 L77 77 H165 L231 11", bend: [77, 77], end: [231, 11] },
  { position: "edge", path: "M264 11 H209 L121 99 H55", bend: [209, 11], end: [55, 99] },
];

const spacing = 22;
const radius = spacing * 6;
const size = 2 * (radius + spacing);

// Draw only the small patch around the mouse. The static CSS grid handles the rest.
function InteractiveGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest<HTMLElement>(".automation-hero");
    if (!canvas || !hero) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const context = canvas.getContext("2d");
    if (!context) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(size * scale);
    context.scale(canvas.width / size, canvas.height / size);
    context.fillStyle = getComputedStyle(canvas).color;

    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    let strength = 0,
      active = false;
    let frame = 0,
      lastTime = 0;

    const draw = (time: number) => {
      frame = 0;
      const dt = Math.min(64, time - lastTime);
      lastTime = time;
      const ease = 1 - Math.exp(-dt / 48);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      strength += (Number(active) - strength) * (1 - Math.exp(-dt / (active ? 65 : 105)));
      if (!active && strength < 0.01) {
        strength = 0;
        canvas.hidden = true;
        return;
      }

      // Keep the patch aligned with the original grid even as its center moves.
      const left = Math.round(x / spacing) * spacing - size / 2;
      const top = Math.round(y / spacing) * spacing - size / 2;
      canvas.style.transform = `translate(${left}px, ${top}px)`;
      canvas.hidden = false;
      context.clearRect(0, 0, size, size);
      for (let i = spacing / 2; i < size; i += spacing) {
        for (let j = spacing / 2; j < size; j += spacing) {
          const dx = i + left - x;
          const dy = j + top - y;
          const distance = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - distance / radius) ** 2 * strength;
          const push = (28 * influence) / Math.max(distance, 12);
          context.globalAlpha = 0.27 + influence * 0.73;
          context.beginPath();
          context.arc(i + dx * push, j + dy * push, 1.25 + influence * 2.25, 0, Math.PI * 2);
          context.fill();
        }
      }
      if (!active || strength < 0.995 || Math.hypot(x - targetX, y - targetY) > 0.1) {
        frame = requestAnimationFrame(draw);
      }
    };

    const schedule = () => {
      if (frame) return;
      lastTime = performance.now() - 16;
      frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || motion.matches) return;
      const bounds = hero.getBoundingClientRect();
      targetX = event.clientX - bounds.left;
      targetY = event.clientY - bounds.top;
      if (!strength) {
        x = targetX;
        y = targetY;
      }
      active = true;
      schedule();
    };
    const leave = () => {
      if (!active) return;
      active = false;
      schedule();
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      active = false;
      frame = strength = 0;
      canvas.hidden = true;
    };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    hero.addEventListener("pointercancel", leave);
    window.addEventListener("scroll", leave, { passive: true });
    window.addEventListener("blur", leave);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("pointercancel", leave);
      window.removeEventListener("scroll", leave);
      window.removeEventListener("blur", leave);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div className="hero-dot-grid">
      <canvas ref={ref} hidden style={{ width: size, height: size }} />
    </div>
  );
}

export function HeroDots() {
  return (
    <div className="hero-dots" aria-hidden="true">
      <InteractiveGrid />
      {traces.map(({ position, path, bend, end }) => (
        <svg
          key={position}
          className={`hero-trace trace-${position}`}
          width="264"
          height="176"
          fill="currentColor"
          stroke="currentColor"
        >
          <path d={path} fill="none" strokeOpacity=".26" />
          <path
            className="trace-signal"
            d={path}
            fill="none"
            pathLength="100"
            strokeWidth="5"
            strokeDasharray="0 110"
            strokeLinecap="round"
          />
          <circle cx={bend[0]} cy={bend[1]} r="2.8" stroke="none" />
          <circle cx={end[0]} cy={end[1]} r="5.5" strokeWidth="1.5" />
        </svg>
      ))}
    </div>
  );
}
