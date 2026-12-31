interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  theme = "light",
  as = "h2",
}: SectionHeadingProps) {
  const Tag = as;
  const centered = align === "center";
  const isDark = theme === "dark";

  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {kicker && (
        <div
          className={`mb-3 flex items-center gap-3 ${centered ? "justify-center" : "justify-start"}`}
        >
          <span
            className={`inline-block h-px w-8 ${isDark ? "bg-gold-500" : "bg-gold-600"}`}
            aria-hidden="true"
          />
          <span
            className={`text-xs font-semibold uppercase tracking-[0.2em] ${
              isDark ? "text-gold-300" : "text-gold-700"
            }`}
          >
            {kicker}
          </span>
          {centered && (
            <span
              className={`inline-block h-px w-8 ${isDark ? "bg-gold-500" : "bg-gold-600"}`}
              aria-hidden="true"
            />
          )}
        </div>
      )}
      <Tag
        className={`font-serif font-semibold tracking-[-0.02em] leading-[1.15] ${
          as === "h1"
            ? "text-4xl sm:text-5xl lg:text-[3.4rem]"
            : "text-3xl sm:text-4xl lg:text-[2.6rem]"
        } ${isDark ? "text-ivory" : "text-navy-950"}`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed ${
            isDark ? "text-ivory/75" : "text-ink-secondary"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
