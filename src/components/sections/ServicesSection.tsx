import { Crosshair, GitBranch, Mail, Newspaper, type LucideIcon } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { ServiceChannelGraphic } from "@/components/ui/GeometricGraphic";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const serviceIcons: Record<string, LucideIcon> = {
  "first-party-email": Mail,
  "native-advertising": Newspaper,
  "performance-media-buying": Crosshair,
  "consumer-lead-generation": GitBranch,
};

export function ServicesSection() {
  const { servicesSection } = SITE_CONFIG;

  return (
    <section
      id="services"
      className="border-b border-brand-navy/12 bg-brand-white py-20 text-brand-black md:py-28 scroll-mt-20"
    >
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow={servicesSection.eyebrow}
            headline={servicesSection.headline}
            description={servicesSection.description}
            theme="light"
          />
        </Reveal>

        {/* Asymmetric 12-Column Architectural Grid (7/5 + 5/7) */}
        <div className="mt-12 grid grid-cols-1 border-t border-l border-brand-navy/15 lg:grid-cols-12">
          {servicesSection.items.map((service, idx) => {
            const Icon = serviceIcons[service.id] ?? Crosshair;
            const isWide = Boolean(service.featured);
            const graphicVariant =
              service.id === "first-party-email"
                ? "email"
                : service.id === "consumer-lead-generation"
                  ? "leadgen"
                  : null;

            return (
              <Reveal
                key={service.id}
                delay={0.06 * idx}
                className={cn(isWide ? "lg:col-span-7" : "lg:col-span-5")}
              >
                <article
                  className={cn(
                    "group relative flex h-full flex-col justify-between border-r border-b border-brand-navy/15 p-8 transition-colors duration-200 md:p-10",
                    isWide
                      ? "bg-brand-white hover:bg-brand-offwhite/45"
                      : "bg-brand-offwhite/55 hover:bg-brand-white"
                  )}
                >
                  {/* Subtle top hover accent */}
                  <span
                    className="absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-brand-red transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-center justify-between border-b border-brand-navy/10 pb-5">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-medium tracking-[0.14em] text-brand-red">
                          {service.index}
                        </span>
                        <span className="font-mono text-[11px] tracking-[0.14em] text-brand-navy/55 uppercase">
                          {service.category}
                        </span>
                      </div>
                      <Icon
                        className="h-5 w-5 text-brand-navy/60 transition-colors duration-200 group-hover:text-brand-red"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      className={cn(
                        "mt-6",
                        graphicVariant && "grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-start"
                      )}
                    >
                      <div className={cn(graphicVariant && "sm:col-span-8")}>
                        <h3 className="font-display text-2xl font-semibold tracking-tight text-brand-black">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-brand-navy/75 md:text-base">
                          {service.summary}
                        </p>
                      </div>

                      {graphicVariant && (
                        <div className="sm:col-span-4 sm:flex sm:justify-end">
                          <ServiceChannelGraphic variant={graphicVariant} />
                        </div>
                      )}
                    </div>
                  </div>

                  <ul className="mt-8 space-y-2.5 border-t border-brand-navy/10 pt-6">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-3 text-sm text-brand-navy/85"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-red"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
