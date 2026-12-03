"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ring that trails the native cursor with a delay.
 * Green in dark mode, black in light mode.
 * Disabled on touch/coarse pointers and for reduced-motion users.
 */
export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!finePointer || reducedMotion) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const node = ringRef.current;
    if (!node) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let visible = false;
    let frame = 0;

    const render = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      node.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      frame = window.requestAnimationFrame(render);
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        node.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        node.classList.add("is-visible");
      }
    };

    const handleDown = () => node.classList.add("is-active");
    const handleUp = () => node.classList.remove("is-active");

    const handleLeave = () => {
      visible = false;
      node.classList.remove("is-visible", "is-active");
    };

    document.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("blur", handleLeave);
    document.addEventListener("pointerleave", handleLeave);

    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("blur", handleLeave);
      document.removeEventListener("pointerleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ringRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor-ring" />
    </div>
  );
}
