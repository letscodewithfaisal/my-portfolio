
import { useEffect, useRef } from "react";

export const ContourLines = ({
  children,
  className = "",
  color = "#a78bfa",
  backgroundColor = "transparent",
  spacing = 14,
  speed = 0.00012,
  interactive = true,
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!container || !canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let animationId;
    let visible = true;
    let startedAt = 0;
    let lastFrame = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const pointer = {
      x: -1000,
      y: -1000,
      active: false,
      pressTime: -10000,
      pressX: 0,
      pressY: 0,
    };

    const hash = (x, y) => {
      const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return value - Math.floor(value);
    };

    const smooth = (v) => v * v * (3 - 2 * v);

    const noise = (x, y, scale, offset) => {
      const px = x / scale + offset;
      const py = y / scale + offset * 0.7;

      const x0 = Math.floor(px);
      const y0 = Math.floor(py);
      const fx = smooth(px - x0);
      const fy = smooth(py - y0);

      const a = hash(x0, y0);
      const b = hash(x0 + 1, y0);
      const c = hash(x0, y0 + 1);
      const d = hash(x0 + 1, y0 + 1);

      const top = a + (b - a) * fx;
      const bottom = c + (d - c) * fx;

      return top + (bottom - top) * fy;
    };

    const fieldValue = (x, y, now) => {
      let value =
        noise(x, y, 170, now * speed) * 0.68 +
        noise(x, y, 75, -now * speed * 1.45) * 0.32;

      if (pointer.active && interactive) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);

        value += 0.23 * Math.exp(-(distance * distance) / 18000);
      }

      const pressAge = now - pointer.pressTime;

      if (pressAge >= 0 && pressAge < 2600) {
        const dx = x - pointer.pressX;
        const dy = y - pointer.pressY;
        const distance = Math.hypot(dx, dy);
        const radius = pressAge * 0.18;
        const ring = Math.exp(-Math.pow((distance - radius) / 28, 2));

        value += ring * 0.13 * (1 - pressAge / 2600);
      }

      if (!pointer.active) {
        const waveAge = (now % 6500) / 6500;
        const waveX = width * (0.35 + 0.3 * waveAge);
        const waveY = height * 0.5;
        const distance = Math.hypot(x - waveX, y - waveY);
        const radius = waveAge * Math.max(width, height) * 0.9;

        value +=
          Math.exp(-Math.pow((distance - radius) / 35, 2)) *
          0.07;
      }

      return value;
    };

    const interpolate = (a, b, level) => {
      const difference = b.v - a.v;
      const t = difference === 0 ? 0.5 : (level - a.v) / difference;

      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = container.clientWidth;
      height = container.clientHeight;

      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      if (!width || !height) return;

      ctx.clearRect(0, 0, width, height);

      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);
      }

      const step = Math.max(8, spacing);
      const cols = Math.ceil(width / step) + 1;
      const rows = Math.ceil(height / step) + 1;

      const values = Array.from({ length: rows }, (_, row) =>
        Array.from({ length: cols }, (_, col) =>
          fieldValue(col * step, row * step, now)
        )
      );

      const normalPath = new Path2D();
      const indexPath = new Path2D();

      for (let levelIndex = 0; levelIndex < 13; levelIndex++) {
        const level = 0.2 + levelIndex * 0.045;
        const path = levelIndex % 4 === 0 ? indexPath : normalPath;

        for (let row = 0; row < rows - 1; row++) {
          for (let col = 0; col < cols - 1; col++) {
            const x = col * step;
            const y = row * step;

            const corners = [
              { x, y, v: values[row][col] },
              { x: x + step, y, v: values[row][col + 1] },
              {
                x: x + step,
                y: y + step,
                v: values[row + 1][col + 1],
              },
              { x, y: y + step, v: values[row + 1][col] },
            ];

            const edges = [
              [0, 1],
              [1, 2],
              [2, 3],
              [3, 0],
            ];

            const intersections = [];

            for (const [a, b] of edges) {
              const va = corners[a].v;
              const vb = corners[b].v;

              if (
                (va < level && vb >= level) ||
                (vb < level && va >= level)
              ) {
                intersections.push(
                  interpolate(corners[a], corners[b], level)
                );
              }
            }

            for (let i = 0; i + 1 < intersections.length; i += 2) {
              path.moveTo(intersections[i].x, intersections[i].y);
              path.lineTo(intersections[i + 1].x, intersections[i + 1].y);
            }
          }
        }
      }

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = color;

      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 0.8;
      ctx.stroke(normalPath);

      ctx.globalAlpha = 0.58;
      ctx.lineWidth = 1.5;
      ctx.stroke(indexPath);

      if (pointer.active && interactive) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          190
        );

        glow.addColorStop(0, `${color}00`);
        glow.addColorStop(0.55, color);
        glow.addColorStop(1, `${color}00`);

        ctx.strokeStyle = glow;
        ctx.globalAlpha = 0.7;
        ctx.lineWidth = 1.5;
        ctx.stroke(normalPath);
        ctx.stroke(indexPath);
      }

      ctx.globalAlpha = 1;

      const progress = Math.min(1, (now - startedAt) / 1500);
      const revealRadius =
        Math.sqrt(width * width + height * height) * progress;

      ctx.save();
      ctx.globalCompositeOperation = "destination-in";
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, revealRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const animate = (now) => {
      if (!visible) return;

      if (!startedAt) startedAt = now;

      if (!lastFrame || now - lastFrame >= 32) {
        draw(reducedMotion ? startedAt + 1500 : now);
        lastFrame = now;
      }

      if (!reducedMotion) {
        animationId = requestAnimationFrame(animate);
      }
    };

    const onPointerMove = (event) => {
      if (!interactive) return;

      const rect = container.getBoundingClientRect();

      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -1000;
      pointer.y = -1000;
    };

    const onPointerDown = (event) => {
      if (!interactive) return;

      const rect = container.getBoundingClientRect();

      pointer.pressX = event.clientX - rect.left;
      pointer.pressY = event.clientY - rect.top;
      pointer.pressTime = performance.now();
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;

      cancelAnimationFrame(animationId);

      if (visible) {
        lastFrame = 0;
        animationId = requestAnimationFrame(animate);
      }
    });

    observer.observe(container);

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointerdown", onPointerDown);

    if (visible) {
      animationId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      observer.disconnect();

      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerdown", onPointerDown);
    };
  }, [backgroundColor, color, interactive, spacing, speed]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate w-full ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default ContourLines;
