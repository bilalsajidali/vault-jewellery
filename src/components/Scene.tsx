"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Wraps a block in the bench lamp. Moving the pointer moves the light; the
 * position is written to --lx/--ly and read by .scene-lamp, so nothing
 * re-renders. On touch the lamp simply sits where it was left.
 */
export default function Scene({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || frame.current) return;
    const { clientX, clientY } = e;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--lx", `${((clientX - box.left) / box.width) * 100}%`);
      el.style.setProperty("--ly", `${((clientY - box.top) / box.height) * 100}%`);
    });
  }

  return (
    <div ref={ref} className={`scene ${className}`} onPointerMove={onMove}>
      {children}
      <span className="scene-lamp" aria-hidden="true" />
    </div>
  );
}
