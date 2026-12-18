import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  const { about } = SITE_CONFIG;

  return (
    <section
      id="about"
      className="border-b border-brand-navy/12 bg-brand-offwhite py-20 text-brand-black md:py-28 scroll-mt-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Asymmetric Editorial Heading & Mission Callout */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-brand-red" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-brand-navy/70 uppercase">
                  {about.eyebrow}
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.025em] text-brand-black md:text-4xl lg:leading-[1.14]">
                {about.headline}
              </h2>

              <div className="mt-10 border-l-2 border-brand-red bg-brand-white/80 p-6">
                <p className="font-mono text-[11px] tracking-[0.16em] text-brand-red uppercase">
                  {about.missionLabel}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed font-medium text-brand-black md:text-base">
                  {about.missionStatement}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Prose & Hairline Principles Grid */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="text-lg font-medium leading-relaxed text-brand-black md:text-xl">
                {about.leadParagraph}
              </p>
              <p className="mt-4 text-base leading-relaxed text-brand-navy/75">
                {about.bodyParagraph}
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 border-t border-l border-brand-navy/12 sm:grid-cols-2">
              {about.principles.map((principle, idx) => (
                <Reveal key={principle.index} delay={0.05 * idx}>
                  <div className="group h-full border-r border-b border-brand-navy/12 bg-brand-white/75 p-6 transition-colors duration-200 hover:bg-brand-white md:p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium tracking-[0.14em] text-brand-red">
                        {principle.index}
                      </span>
                      <span
                        className="h-[1px] w-5 bg-brand-navy/20 transition-all duration-200 group-hover:w-8 group-hover:bg-brand-red"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-brand-black">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                      {principle.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
