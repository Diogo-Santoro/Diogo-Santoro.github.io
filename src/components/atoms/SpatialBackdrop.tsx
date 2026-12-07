"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

interface DatumTick {
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  len: number;
  isAccent: boolean;
}

const DATUM_TICKS: DatumTick[] = [
  { nx: 0.12, ny: 0.18, vx: 0.004, vy: -0.003, len: 6, isAccent: false },
  { nx: 0.28, ny: 0.72, vx: -0.003, vy: 0.004, len: 8, isAccent: true },
  { nx: 0.44, ny: 0.34, vx: 0.005, vy: 0.002, len: 5, isAccent: false },
  { nx: 0.61, ny: 0.82, vx: -0.004, vy: -0.003, len: 7, isAccent: false },
  { nx: 0.76, ny: 0.24, vx: 0.003, vy: 0.005, len: 8, isAccent: true },
  { nx: 0.88, ny: 0.58, vx: -0.005, vy: -0.002, len: 6, isAccent: false },
  { nx: 0.19, ny: 0.51, vx: 0.002, vy: 0.004, len: 5, isAccent: false },
  { nx: 0.53, ny: 0.14, vx: -0.003, vy: 0.003, len: 7, isAccent: false },
  { nx: 0.69, ny: 0.47, vx: 0.004, vy: -0.004, len: 6, isAccent: true },
  { nx: 0.36, ny: 0.89, vx: -0.002, vy: -0.005, len: 5, isAccent: false },
  { nx: 0.84, ny: 0.12, vx: -0.004, vy: 0.003, len: 6, isAccent: false },
  { nx: 0.07, ny: 0.84, vx: 0.005, vy: -0.002, len: 7, isAccent: false },
];

export default function SpatialBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scrollY = window.scrollY;

    let hasPointerMoved = false;
    let targetPtrX = width * 0.65;
    let targetPtrY = height * 0.35;
    let curPtrX = targetPtrX;
    let curPtrY = targetPtrY;

    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      hasPointerMoved = true;
      targetPtrX = e.clientX;
      targetPtrY = e.clientY;
    };

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!hasPointerMoved) {
        const t = now * 0.00025;
        targetPtrX = width * (0.5 + 0.26 * Math.cos(t));
        targetPtrY = height * (0.42 + 0.22 * Math.sin(t * 1.3));
      }

      const lerpFactor = prefersReducedMotion ? 1 : 0.08;
      curPtrX += (targetPtrX - curPtrX) * lerpFactor;
      curPtrY += (targetPtrY - curPtrY) * lerpFactor;

      const normX = width > 0 ? (curPtrX / width - 0.5) * 2 : 0;
      const normY = height > 0 ? (curPtrY / height - 0.5) * 2 : 0;

      ctx.clearRect(0, 0, width, height);

      // ------------------------------------------------------------------
      // PLANE 1 (FAR): 64px fine coordinate grid (0.14x scroll, -10px ptr)
      // ------------------------------------------------------------------
      const farSize = 64;
      const farOffX = (((-normX * 10) % farSize) + farSize) % farSize;
      const farOffY = (((-scrollY * 0.14 - normY * 10) % farSize) + farSize) % farSize;

      ctx.beginPath();
      ctx.strokeStyle = "rgba(244, 243, 239, 0.024)";
      ctx.lineWidth = 1;
      for (let x = farOffX; x < width; x += farSize) {
        const sx = Math.round(x) + 0.5;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, height);
      }
      for (let y = farOffY; y < height; y += farSize) {
        const sy = Math.round(y) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(width, sy);
      }
      ctx.stroke();

      // ------------------------------------------------------------------
      // PLANE 2 (MID): 192px structural intersections + Drafting Lens
      // (0.32x scroll, -24px pointer parallax)
      // ------------------------------------------------------------------
      const midSize = 192;
      const midOffX = (((-normX * 24) % midSize) + midSize) % midSize;
      const midOffY = (((-scrollY * 0.32 - normY * 24) % midSize) + midSize) % midSize;
      const lensRadius = 320;

      for (let x = midOffX; x < width + midSize; x += midSize) {
        for (let y = midOffY; y < height + midSize; y += midSize) {
          const dx = x - curPtrX;
          const dy = y - curPtrY;
          const dist = Math.hypot(dx, dy);
          const proximity = Math.max(0, 1 - dist / lensRadius);

          // Subtle base crosshair
          const baseAlpha = 0.09 + proximity * 0.35;
          ctx.strokeStyle =
            proximity > 0.2
              ? `rgba(255, 77, 28, ${Math.min(0.42, proximity * 0.45)})`
              : `rgba(244, 243, 239, ${baseAlpha})`;
          ctx.lineWidth = 1;

          const arm = 4 + proximity * 4;
          const sx = Math.round(x) + 0.5;
          const sy = Math.round(y) + 0.5;

          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();

          // Schematic vector connecting toward drafting lens
          if (proximity > 0.35) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 77, 28, ${(proximity - 0.35) * 0.24})`;
            ctx.moveTo(sx, sy);
            ctx.lineTo(curPtrX, curPtrY);
            ctx.stroke();
          }
        }
      }

      // Subtle drafting lens ring
      if (!prefersReducedMotion) {
        const lensGrad = ctx.createRadialGradient(
          curPtrX,
          curPtrY,
          0,
          curPtrX,
          curPtrY,
          lensRadius
        );
        lensGrad.addColorStop(0, "rgba(255, 77, 28, 0.045)");
        lensGrad.addColorStop(0.5, "rgba(244, 243, 239, 0.015)");
        lensGrad.addColorStop(1, "rgba(9, 9, 11, 0)");
        ctx.fillStyle = lensGrad;
        ctx.beginPath();
        ctx.arc(curPtrX, curPtrY, lensRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // ------------------------------------------------------------------
      // PLANE 3 (NEAR): Sparse crisp 2px datum ticks (0.52x scroll, -42px ptr)
      // ------------------------------------------------------------------
      const tSec = now * 0.001;
      for (let i = 0; i < DATUM_TICKS.length; i++) {
        const tick = DATUM_TICKS[i];
        const driftX = prefersReducedMotion ? 0 : Math.sin(tSec * 0.4 + i) * 14;
        const driftY = prefersReducedMotion ? 0 : Math.cos(tSec * 0.35 + i) * 14;

        const rawX = tick.nx * width - normX * 42 + driftX;
        const rawY = tick.ny * height - scrollY * 0.52 - normY * 42 + driftY;

        const px = ((rawX % width) + width) % width;
        const py = ((rawY % height) + height) % height;

        ctx.fillStyle = tick.isAccent ? "rgba(255, 77, 28, 0.32)" : "rgba(244, 243, 239, 0.14)";
        ctx.fillRect(Math.round(px), Math.round(py), 2, tick.len);
        ctx.fillRect(Math.round(px) - 2, Math.round(py) + Math.floor(tick.len / 2), 6, 1);
      }

      void dt;
    };

    resize();

    if (prefersReducedMotion) {
      drawFrame(performance.now());
      window.addEventListener("resize", resize);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("scroll", onScroll);
      };
    }

    const tick = (now: number) => {
      if (!document.hidden) {
        drawFrame(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [prefersReducedMotion]);

  return (
    <>
      <div className="spatial-backdrop" aria-hidden="true">
        <canvas
          ref={canvasRef}
          data-testid="spatial-backdrop-canvas"
          className="spatial-backdrop__canvas"
        />
        <div className="spatial-backdrop__vignette" />
      </div>

      {!prefersReducedMotion ? (
        <motion.div
          className="scroll-depth-bar"
          style={{ scaleX: smoothProgress }}
          aria-hidden="true"
        />
      ) : null}
    </>
  );
}
