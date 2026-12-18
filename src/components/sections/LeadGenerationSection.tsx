"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/data/content";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function LeadGenerationSection() {
  const { leadGeneration } = SITE_CONFIG;
  const [activeKey, setActiveKey] = useState(leadGeneration.stages[0].key);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  const activeStage =
    leadGeneration.stages.find((stage) => stage.key === activeKey) ??
    leadGeneration.stages[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = leadGeneration.stages.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetStage = leadGeneration.stages[nextIndex];
      setActiveKey(targetStage.key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="lead-generation"
      className="border-b border-brand-navy/12 bg-brand-white py-20 text-brand-black md:py-28 scroll-mt-20"
    >
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow={leadGeneration.eyebrow}
            headline={leadGeneration.headline}
            description={leadGeneration.description}
            theme="light"
          />
        </Reveal>

        {/* Interactive 4-Stage Lifecycle Selector */}
        <div className="mt-12 border border-brand-navy/15 bg-brand-offwhite/45">
          <div
            role="tablist"
            aria-label="Consumer lead generation lifecycle stages"
            className="grid grid-cols-1 divide-y divide-brand-navy/12 border-b border-brand-navy/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
          >
            {leadGeneration.stages.map((stage, index) => {
              const isSelected = stage.key === activeKey;
              return (
                <button
                  key={stage.key}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${stage.key}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${stage.key}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveKey(stage.key)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={cn(
                    "relative cursor-pointer px-6 py-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-red",
                    isSelected
                      ? "bg-brand-white text-brand-black"
                      : "bg-transparent text-brand-navy/65 hover:bg-brand-white/60 hover:text-brand-black"
                  )}
                >
                  {isSelected &&
                    (shouldReduceMotion ? (
                      <span
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-brand-red"
                        aria-hidden="true"
                      />
                    ) : (
                      <motion.span
                        layoutId="leadgen-active-bar"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-brand-red"
                        aria-hidden="true"
                      />
                    ))}
                  <span className="block font-mono text-xs font-medium tracking-[0.14em] text-brand-red">
                    {stage.index}
                  </span>
                  <span className="mt-2 block font-display text-base font-semibold tracking-tight">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Panel */}
          <div
            role="tabpanel"
            id={`panel-${activeStage.key}`}
            aria-labelledby={`tab-${activeStage.key}`}
            tabIndex={0}
            className="grid grid-cols-1 gap-8 bg-brand-white p-8 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-red md:p-12 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-medium tracking-[0.16em] text-brand-red uppercase">
                  STAGE {activeStage.index}
                </span>
                <span className="h-[1px] w-6 bg-brand-navy/20" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.14em] text-brand-navy/55 uppercase">
                  {activeStage.subtitle}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-brand-black md:text-3xl">
                {activeStage.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-brand-navy/75">
                {activeStage.description}
              </p>
            </div>

            <div className="border-t border-brand-navy/12 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="font-mono text-[11px] tracking-[0.16em] text-brand-navy/55 uppercase">
                OPERATIONAL CONTROLS
              </p>
              <ul className="mt-5 space-y-3.5">
                {activeStage.controls.map((control) => (
                  <li
                    key={control}
                    className="flex items-start gap-3 text-sm leading-relaxed text-brand-navy/85"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand-red"
                      aria-hidden="true"
                    />
                    <span>{control}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Architectural Sequence Bar */}
          <div className="hidden items-center justify-between border-t border-brand-navy/12 bg-brand-offwhite px-8 py-4 md:flex">
            {leadGeneration.stages.map((stage, idx) => {
              const isCurrent = stage.key === activeKey;
              return (
                <div key={stage.key} className="flex flex-1 items-center">
                  <button
                    type="button"
                    onClick={() => setActiveKey(stage.key)}
                    className="flex cursor-pointer items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
                  >
                    <span
                      className={cn(
                        "h-2 w-2 transition-colors",
                        isCurrent ? "bg-brand-red" : "bg-brand-navy/25"
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        "font-mono text-[11px] tracking-[0.1em] uppercase transition-colors",
                        isCurrent
                          ? "font-medium text-brand-black"
                          : "text-brand-navy/55 hover:text-brand-black"
                      )}
                    >
                      {stage.index} &middot; {stage.title}
                    </span>
                  </button>
                  {idx < leadGeneration.stages.length - 1 && (
                    <span className="mx-4 h-[1px] flex-1 bg-brand-navy/15" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
