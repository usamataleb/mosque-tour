export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? "text-gold-400" : "text-clove-600"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 text-balance font-serif text-3xl font-semibold sm:text-4xl ${
          light ? "text-sand-50" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-balance text-base leading-relaxed ${
            light ? "text-sand-100/80" : "text-ink-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
