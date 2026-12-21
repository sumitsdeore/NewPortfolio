"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Layered pointer parallax.
 *
 * Every layer listens to the same pointer and moves by its own `strength`, so
 * the photo, the wordmark and the grid drift at different rates and the hero
 * reads as depth rather than a flat image. Transform only, one write per frame.
 *
 * Disabled on touch and under prefers-reduced-motion, where the layer stays
 * exactly where the layout put it.
 */
export function PointerParallax({
  children,
  className,
  strength = 10,
  rotate = 0,
  scale = 1,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  rotate?: number;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    let rx = 0;
    let ry = 0;

    const apply = () => {
      frame = 0;
      const move = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      const turn =
        rotate === 0
          ? ""
          : ` rotateX(${ry.toFixed(2)}deg) rotateY(${rx.toFixed(2)}deg)`;
      el.style.transform = `${move}${turn}${scale === 1 ? "" : ` scale(${scale})`}`;
    };

    const onMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      tx = -nx * strength;
      ty = -ny * strength;
      rx = nx * rotate;
      ry = -ny * rotate;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = "";
    };
  }, [strength, rotate, scale]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        willChange: "transform",
        transformStyle: rotate === 0 ? undefined : "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}
