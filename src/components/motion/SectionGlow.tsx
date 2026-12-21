"use client";

import { Parallax } from "./Parallax";

/**
 * The hero's ember glow, continued down the page as a section background that
 * drifts at its own rate while you scroll. Sits behind the section content and
 * never takes pointer events.
 */
export function SectionGlow({
  align = "left",
  size = 0.1,
}: {
  align?: "left" | "right" | "center";
  size?: number;
}) {
  const at = align === "right" ? "82% 0%" : align === "center" ? "50% 0%" : "14% 0%";

  return (
    <Parallax
      className="pointer-events-none absolute inset-x-0 -top-40 -z-10 h-[560px]"
      distance={70}
    >
      <div
        aria-hidden="true"
        className="h-full w-full"
        style={{
          background: `radial-gradient(44% 60% at ${at}, rgba(255, 138, 61, ${size}) 0%, rgba(247, 168, 51, ${(
            size * 0.45
          ).toFixed(3)}) 34%, rgba(0, 0, 0, 0) 72%)`,
        }}
      />
    </Parallax>
  );
}
