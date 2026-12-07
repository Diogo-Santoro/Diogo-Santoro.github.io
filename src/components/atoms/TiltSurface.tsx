"use client";

import type { ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface TiltSurfaceProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export default function TiltSurface({ children, className = "", maxTilt = 3.2 }: TiltSurfaceProps) {
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const glareX = useMotionValue(0);
  const glareY = useMotionValue(0);
  const glareOpacity = useMotionValue(0);

  const springX = useSpring(pointerX, { stiffness: 260, damping: 26 });
  const springY = useSpring(pointerY, { stiffness: 260, damping: 26 });
  const smoothGlareOpacity = useSpring(glareOpacity, {
    stiffness: 260,
    damping: 26,
  });

  const rotateX = useTransform(springY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [0, 1], [-maxTilt, maxTilt]);

  const glareBackground = useMotionTemplate`radial-gradient(440px circle at ${glareX}px ${glareY}px, rgba(255, 77, 28, 0.11), rgba(244, 243, 239, 0.035) 40%, transparent 72%)`;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    pointerX.set(Math.min(1, Math.max(0, x / rect.width)));
    pointerY.set(Math.min(1, Math.max(0, y / rect.height)));
    glareX.set(x);
    glareY.set(y);
    glareOpacity.set(1);
  }

  function handlePointerLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
    glareOpacity.set(0);
  }

  return (
    <motion.div
      className={`tilt-surface ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transformPerspective: 1200,
        rotateX,
        rotateY,
      }}
    >
      <motion.div
        className="tilt-surface__glare"
        style={{
          background: glareBackground,
          opacity: smoothGlareOpacity,
        }}
        aria-hidden="true"
      />
      {children}
    </motion.div>
  );
}
