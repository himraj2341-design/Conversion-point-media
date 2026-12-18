import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroSignalMatrix } from "@/components/ui/GeometricGraphic";
import { Reveal } from "@/components/ui/Reveal";

export function HomeSection() {
  const { hero } = SITE_CONFIG;

  return (
    <section
      id="home"
      className="bg-architectural-dark relative overflow-hidden border-b border-white/12 py-20 text-brand-white md:py-28 lg:py-32 scroll-mt-20"
    >
      {/* Subtle architectural grid and vertical hairline frame */}
      <div
        className="bg-architectural-grid-dark pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-7xl border-x border-white/[0.05]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-brand-red" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.18em] text-white/70 uppercase">
                  {hero.eyebrow}
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold tracking-[-0.03em] text-brand-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {hero.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                {hero.subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href={hero.primaryCta.href} variant="primary" size="lg">
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href={hero.secondaryCta.href} variant="outline-dark" size="lg">
                  {hero.secondaryCta.label}
                </Button>
              </div>
            </Reveal>

            {/* Hairline Scope Strip */}
            <Reveal delay={0.12}>
              <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/12 pt-8 sm:grid-cols-3">
                {hero.scopeItems.map((item) => (
                  <div key={item.label} className="border-l border-white/12 pl-4 first:border-l-0 first:pl-0 sm:first:border-l-0">
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-white/50 uppercase">
                      {item.label}
                    </span>
                    <span className="mt-1.5 block text-sm font-medium leading-snug text-brand-white">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Custom Architectural SVG Matrix */}
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <HeroSignalMatrix />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
