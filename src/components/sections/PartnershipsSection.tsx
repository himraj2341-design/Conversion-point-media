import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function PartnershipsSection() {
  const { partnerships } = SITE_CONFIG;

  return (
    <section
      id="partnerships"
      className="bg-architectural-dark border-b border-white/12 py-20 text-brand-white md:py-28 scroll-mt-20"
    >
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow={partnerships.eyebrow}
            headline={partnerships.headline}
            description={partnerships.description}
            theme="dark"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {partnerships.models.map((model, idx) => (
            <Reveal key={model.index} delay={0.07 * idx}>
              <article className="flex h-full flex-col justify-between border border-white/12 bg-brand-navy p-8">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-mono text-xs font-medium tracking-[0.14em] text-brand-red">
                      {model.index}
                    </span>
                    <span className="h-1.5 w-1.5 bg-white/30" aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-brand-white">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {model.summary}
                  </p>
                </div>

                <ul className="mt-8 space-y-2.5 border-t border-white/10 pt-6">
                  {model.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm text-white/85"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-red"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom Enterprise Callout Bar */}
        <Reveal delay={0.14}>
          <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-white/12 bg-brand-navy/60 p-8 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-brand-red uppercase">
                DIRECT ADVERTISER ENGAGEMENT
              </p>
              <p className="mt-2 text-base text-white/85 md:text-lg">
                Structured onboarding for major US advertisers and direct brands across our target verticals.
              </p>
            </div>
            <Button href={partnerships.ctaHref} variant="primary" size="lg" className="shrink-0">
              <span>{partnerships.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
