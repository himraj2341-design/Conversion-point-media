import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { MediaBuyingSchematic } from "@/components/ui/GeometricGraphic";
import { Reveal } from "@/components/ui/Reveal";

export function MediaBuyingSection() {
  const { mediaBuying } = SITE_CONFIG;

  return (
    <section
      id="media-buying"
      className="border-b border-brand-navy/12 bg-brand-offwhite py-20 text-brand-black md:py-28 scroll-mt-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Custom Schematic Column */}
          <div className="order-2 lg:sticky lg:top-28 lg:order-1 lg:col-span-5">
            <Reveal>
              <MediaBuyingSchematic />
            </Reveal>
          </div>

          {/* Right Editorial & Pillars Column */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-brand-red" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.16em] text-brand-navy/70 uppercase">
                  {mediaBuying.eyebrow}
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.025em] text-brand-black md:text-4xl lg:leading-[1.14]">
                {mediaBuying.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-navy/75 md:text-lg">
                {mediaBuying.description}
              </p>
            </Reveal>

            <div className="mt-10 divide-y divide-brand-navy/12 border-y border-brand-navy/12">
              {mediaBuying.pillars.map((pillar, idx) => (
                <Reveal key={pillar.index} delay={0.05 * idx}>
                  <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-2">
                      <span className="font-mono text-xs font-medium tracking-[0.14em] text-brand-red">
                        {pillar.index}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-brand-black">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-brand-navy/75">
                        {pillar.description}
                      </p>
                    </div>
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
