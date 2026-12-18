import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { IndustryVerticalMotif } from "@/components/ui/GeometricGraphic";
import { Reveal } from "@/components/ui/Reveal";

export function IndustriesSection() {
  const { industriesSection } = SITE_CONFIG;

  return (
    <section
      id="industries"
      className="bg-architectural-navy border-b border-white/12 py-20 text-brand-white md:py-28 scroll-mt-20"
    >
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow={industriesSection.eyebrow}
            headline={industriesSection.headline}
            description={industriesSection.description}
            theme="dark"
          />
        </Reveal>

        {/* Strict 3-Industry Architectural Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {industriesSection.items.map((industry, idx) => (
            <Reveal key={industry.id} delay={0.07 * idx}>
              <article className="group relative flex h-full flex-col justify-between border border-white/12 bg-brand-black p-8 transition-colors duration-200 hover:border-white/25">
                {/* Top subtle red accent bar */}
                <span
                  className="absolute top-0 right-0 left-0 h-[2px] bg-white/10 transition-colors duration-200 group-hover:bg-brand-red"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                      <span className="block font-mono text-xs font-medium tracking-[0.14em] text-brand-red">
                        {industry.index}
                      </span>
                      <span className="mt-1 block font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
                        {industry.classification}
                      </span>
                    </div>
                    <IndustryVerticalMotif id={industry.id} />
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-brand-white">
                    {industry.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-white/75 md:text-base">
                    {industry.summary}
                  </p>
                </div>

                <ul className="mt-8 space-y-2.5 border-t border-white/10 pt-6">
                  {industry.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-3 text-sm text-white/80"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-red"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
