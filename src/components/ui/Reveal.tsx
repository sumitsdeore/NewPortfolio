import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. Stagger siblings with 0.05 - 0.12 steps. */
  delay?: number;
  /** How far the element rises, in px. */
  y?: number;
  /** Start slightly scaled down, for cards that should come forward. */
  scale?: number;
  /** Mask reveal: the child rises out of its own clipped box. Use for headings. */
  mask?: boolean;
  as?: ElementType;
};

/**
 * The site's reveal primitive.
 *
 * It renders a plain element marked `data-reveal="out"`; the CSS in globals.css
 * only hides that element while <html data-reveal="on"> is set, and the head
 * script sets that only when JavaScript is running, the browser can observe
 * intersections, and the visitor has not asked for reduced motion. So a failed
 * reveal, a blocked script or a reduced-motion visitor all end with the content
 * simply visible - never stuck at opacity 0.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  scale,
  mask = false,
  as: Tag = "div",
}: RevealProps) {
  const delayMs = `${Math.round(delay * 1000)}ms`;

  const Component = Tag as "div";

  if (mask) {
    return (
      <Component className={`reveal-mask ${className ?? ""}`}>
        <div
          data-reveal="out"
          style={
            {
              "--reveal-y": "105%",
              "--reveal-delay": delayMs,
            } as CSSProperties
          }
        >
          {children}
        </div>
      </Component>
    );
  }

  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-delay": delayMs,
    ...(scale === undefined ? {} : { "--reveal-scale": String(scale) }),
  } as CSSProperties;

  return (
    <Component data-reveal="out" style={style} className={className}>
      {children}
    </Component>
  );
}
