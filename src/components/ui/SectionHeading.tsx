import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";

  return (
    <div className={centered ? "flex flex-col items-center text-center" : "text-left"}>
      <Reveal>
        <span className="eyebrow hero-eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08} mask className="mt-4">
        <h2 className="frost-title text-balance">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-4 max-w-xl text-[13px] leading-relaxed text-[var(--hero-ink-dim)] sm:text-[13.5px] ${
              centered ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
