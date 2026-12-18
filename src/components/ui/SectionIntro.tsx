import { cn } from "@/lib/utils";

interface SectionIntroProps {
  eyebrow: string;
  headline: string;
  description?: string;
  theme?: "light" | "dark";
  layout?: "split" | "stacked";
  className?: string;
}

export function SectionIntro({
  eyebrow,
  headline,
  description,
  theme = "light",
  layout = "split",
  className,
}: SectionIntroProps) {
  const isDark = theme === "dark";

  if (layout === "stacked") {
    return (
      <div className={cn("max-w-3xl", className)}>
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-6 bg-brand-red" aria-hidden="true" />
          <span
            className={cn(
              "font-mono text-xs tracking-[0.16em] uppercase",
              isDark ? "text-white/70" : "text-brand-navy/70"
            )}
          >
            {eyebrow}
          </span>
        </div>
        <h2
          className={cn(
            "mt-4 font-display text-3xl font-semibold tracking-[-0.025em] md:text-4xl lg:text-[2.65rem] lg:leading-[1.12]",
            isDark ? "text-brand-white" : "text-brand-black"
          )}
        >
          {headline}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-4 text-base leading-relaxed md:text-lg",
              isDark ? "text-white/70" : "text-brand-navy/75"
            )}
          >
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 border-b pb-10 lg:grid-cols-12 lg:items-end lg:gap-12",
        isDark ? "border-white/12" : "border-brand-navy/12",
        className
      )}
    >
      <div className="lg:col-span-7">
        <div className="flex items-center gap-3">
          <span className="h-[1px] w-6 bg-brand-red" aria-hidden="true" />
          <span
            className={cn(
              "font-mono text-xs tracking-[0.16em] uppercase",
              isDark ? "text-white/70" : "text-brand-navy/70"
            )}
          >
            {eyebrow}
          </span>
        </div>
        <h2
          className={cn(
            "mt-4 font-display text-3xl font-semibold tracking-[-0.025em] md:text-4xl lg:text-[2.65rem] lg:leading-[1.12]",
            isDark ? "text-brand-white" : "text-brand-black"
          )}
        >
          {headline}
        </h2>
      </div>
      {description && (
        <div className="lg:col-span-5">
          <p
            className={cn(
              "text-base leading-relaxed",
              isDark ? "text-white/70" : "text-brand-navy/75"
            )}
          >
            {description}
          </p>
        </div>
      )}
    </div>
  );
}
