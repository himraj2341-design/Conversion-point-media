"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Custom architectural SVG matrix for the Home hero.
 * Depicts the 4 core acquisition channels converging through qualification
 * governance into the 3 target consumer verticals without invented metrics.
 */
export function HeroSignalMatrix() {
  const shouldReduceMotion = useReducedMotion();

  const channels = [
    { y: 64, label: "FIRST-PARTY EMAIL" },
    { y: 128, label: "NATIVE ADVERTISING" },
    { y: 192, label: "MEDIA BUYING" },
    { y: 256, label: "LEAD GENERATION" },
  ];

  const verticals = [
    { y: 92, label: "PERSONAL LOANS" },
    { y: 160, label: "AUTO INSURANCE" },
    { y: 228, label: "FINANCIAL SERVICES" },
  ];

  return (
    <div className="relative border border-white/15 bg-gradient-to-b from-brand-navy to-brand-black p-6 shadow-2xl shadow-black/40 md:p-8">
      {/* Corner registration marks */}
      <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-brand-red" aria-hidden="true" />
      <span className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r border-b border-brand-red" aria-hidden="true" />

      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="font-mono text-[11px] tracking-[0.16em] text-white/60 uppercase">
          ACQUISITION ARCHITECTURE
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-brand-white uppercase">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {!shouldReduceMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping bg-brand-red opacity-60" />
            )}
            <span className="relative inline-flex h-2 w-2 bg-brand-red" />
          </span>
          DIRECT ROUTING
        </span>
      </div>

      <div className="mt-5">
        <svg
          viewBox="0 0 460 320"
          className="h-auto w-full"
          role="img"
          aria-label="Diagram illustrating four acquisition channels routing through qualification control into three consumer financial verticals"
        >
          <defs>
            <pattern
              id="hero-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="rgba(255,255,255,0.045)"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="hero-node-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D62832" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#D62832" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="460" height="320" fill="url(#hero-grid)" />
          <circle cx="230" cy="160" r="64" fill="url(#hero-node-glow)" />

          {/* Structural axes */}
          <line
            x1="230"
            y1="20"
            x2="230"
            y2="300"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle
            cx="230"
            cy="160"
            r="38"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />

          {/* Connector paths from left channels to central hub */}
          {channels.map((ch, idx) => (
            <g key={ch.label}>
              <motion.path
                d={`M 142 ${ch.y} C 185 ${ch.y}, 190 160, 222 160`}
                fill="none"
                stroke="rgba(255,255,255,0.24)"
                strokeWidth="1.25"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.1 * idx, ease: [0.22, 1, 0.36, 1] }}
              />
              <rect
                x="14"
                y={ch.y - 16}
                width="128"
                height="32"
                fill="#08090B"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />
              <rect x="14" y={ch.y - 16} width="3" height="32" fill="#D62832" />
              <text
                x="26"
                y={ch.y + 3.5}
                fill="#FFFFFF"
                fontSize="9.2"
                fontFamily="var(--font-mono)"
                letterSpacing="0.08em"
              >
                {ch.label}
              </text>
            </g>
          ))}

          {/* Connector paths from central hub to right verticals */}
          {verticals.map((vt, idx) => (
            <g key={vt.label}>
              <motion.path
                d={`M 238 160 C 270 160, 275 ${vt.y}, 312 ${vt.y}`}
                fill="none"
                stroke="#D62832"
                strokeOpacity="0.78"
                strokeWidth="1.35"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.3 + 0.1 * idx, ease: [0.22, 1, 0.36, 1] }}
              />
              <rect
                x="312"
                y={vt.y - 18}
                width="134"
                height="36"
                fill="#08090B"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              <circle cx="323" cy={vt.y} r="2.5" fill="#D62832" />
              <text
                x="333"
                y={vt.y + 3.5}
                fill="#F5F5F2"
                fontSize="9.2"
                fontFamily="var(--font-mono)"
                letterSpacing="0.07em"
              >
                {vt.label}
              </text>
            </g>
          ))}

          {/* Central Qualification Node */}
          <rect
            x="210"
            y="140"
            width="40"
            height="40"
            fill="#08090B"
            stroke="#D62832"
            strokeWidth="1.5"
          />
          <rect x="223" y="153" width="14" height="14" fill="#D62832" />
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-xs">
        <div>
          <span className="block font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
            INPUT CHANNELS
          </span>
          <span className="mt-1 block text-white/85">
            First-Party &amp; Editorial Media
          </span>
        </div>
        <div className="border-l border-white/10 pl-4">
          <span className="block font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase">
            VERTICAL ALIGNMENT
          </span>
          <span className="mt-1 block text-white/85">
            US Consumer Finance &amp; Insurance
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Compact abstract signal-matrix graphic for featured asymmetric Service blocks.
 */
export function ServiceChannelGraphic({ variant }: { variant: "email" | "leadgen" }) {
  if (variant === "email") {
    return (
      <svg
        viewBox="0 0 220 110"
        className="h-auto w-full max-w-[220px]"
        aria-hidden="true"
      >
        <rect x="0" y="0" width="220" height="110" fill="none" stroke="rgba(16,24,39,0.12)" />
        {/* Layered segmented stream bars representing audience cohort cadence */}
        {[18, 42, 66, 90].map((y, i) => (
          <g key={y}>
            <line x1="14" y1={y} x2="206" y2={y} stroke="rgba(16,24,39,0.08)" strokeWidth="1" />
            <rect x="14" y={y - 5} width={44 + i * 24} height="10" fill={i === 1 ? "#D62832" : "#101827"} fillOpacity={i === 1 ? 0.9 : 0.85 - i * 0.14} />
            <rect x={68 + i * 24} y={y - 5} width="18" height="10" fill="none" stroke="#101827" strokeOpacity="0.28" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 110"
      className="h-auto w-full max-w-[220px]"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="220" height="110" fill="none" stroke="rgba(16,24,39,0.12)" />
      <path d="M 18 28 L 88 28 L 116 55 L 88 82 L 18 82" fill="none" stroke="#101827" strokeOpacity="0.24" strokeWidth="1.2" />
      <path d="M 18 55 L 198 55" fill="none" stroke="#D62832" strokeWidth="1.4" />
      <rect x="106" y="45" width="20" height="20" fill="#08090B" stroke="#D62832" strokeWidth="1.2" />
      <rect x="113" y="52" width="6" height="6" fill="#D62832" />
      <rect x="164" y="24" width="38" height="14" fill="#101827" />
      <rect x="164" y="48" width="38" height="14" fill="#D62832" />
      <rect x="164" y="72" width="38" height="14" fill="#101827" fillOpacity="0.6" />
    </svg>
  );
}

/**
 * Minimal geometric motif per industry vertical.
 */
export function IndustryVerticalMotif({ id }: { id: string }) {
  if (id === "personal-loans") {
    return (
      <svg viewBox="0 0 64 24" className="h-6 w-16" aria-hidden="true">
        <line x1="0" y1="12" x2="64" y2="12" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <rect x="4" y="6" width="12" height="12" fill="none" stroke="rgba(255,255,255,0.35)" />
        <rect x="26" y="4" width="12" height="16" fill="#D62832" fillOpacity="0.85" />
        <rect x="48" y="8" width="12" height="8" fill="none" stroke="rgba(255,255,255,0.35)" />
      </svg>
    );
  }
  if (id === "auto-insurance") {
    return (
      <svg viewBox="0 0 64 24" className="h-6 w-16" aria-hidden="true">
        <path d="M 2 20 L 24 4 L 44 16 L 62 6" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <circle cx="24" cy="4" r="2.5" fill="#D62832" />
        <circle cx="44" cy="16" r="2.5" fill="rgba(255,255,255,0.65)" />
        <circle cx="62" cy="6" r="2.5" fill="#D62832" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 24" className="h-6 w-16" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" fill="none" stroke="rgba(255,255,255,0.22)" />
      <rect x="22" y="2" width="20" height="20" fill="none" stroke="rgba(255,255,255,0.35)" />
      <rect x="42" y="2" width="20" height="20" fill="none" stroke="#D62832" strokeOpacity="0.8" />
      <rect x="49" y="9" width="6" height="6" fill="#D62832" />
    </svg>
  );
}

/**
 * Custom architectural schematic for the Media Buying section.
 */
export function MediaBuyingSchematic() {
  const layers = [
    { index: "01", title: "Media Planning", detail: "Direct & programmatic publisher selection" },
    { index: "02", title: "Audience Targeting", detail: "Intent-aligned segmentation & pacing rules" },
    { index: "03", title: "Optimization", detail: "Structured headline, creative & funnel testing" },
    { index: "04", title: "Performance Acquisition", detail: "Bid calibration to advertiser qualification" },
  ];

  return (
    <div className="border border-brand-navy/15 bg-brand-white p-6 md:p-8">
      <div className="flex items-center justify-between border-b border-brand-navy/12 pb-4">
        <span className="font-mono text-[11px] tracking-[0.16em] text-brand-navy/65 uppercase">
          MEDIA DESK FRAMEWORK
        </span>
        <span className="h-2 w-2 bg-brand-red" aria-hidden="true" />
      </div>

      <div className="mt-6 space-y-3">
        {layers.map((layer) => (
          <div
            key={layer.index}
            className="group relative flex items-start gap-4 border border-brand-navy/12 bg-brand-offwhite/60 p-4 transition-all duration-200 hover:border-brand-red/60 hover:bg-brand-white"
          >
            <span className="font-mono text-xs font-medium text-brand-red">
              {layer.index}
            </span>
            <div className="flex-1">
              <p className="font-display text-sm font-semibold tracking-tight text-brand-black">
                {layer.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-brand-navy/70">
                {layer.detail}
              </p>
            </div>
            <span
              className="mt-2 h-[1px] w-6 bg-brand-navy/25 transition-all duration-200 group-hover:w-9 group-hover:bg-brand-red"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-brand-navy/12 pt-4">
        <svg
          viewBox="0 0 380 48"
          className="h-10 w-full"
          aria-hidden="true"
        >
          <line x1="0" y1="24" x2="380" y2="24" stroke="#101827" strokeOpacity="0.18" strokeWidth="1" />
          <rect x="0" y="20" width="8" height="8" fill="#101827" />
          <rect x="124" y="20" width="8" height="8" fill="#101827" />
          <rect x="248" y="20" width="8" height="8" fill="#101827" />
          <rect x="372" y="20" width="8" height="8" fill="#D62832" />
          <line x1="256" y1="24" x2="372" y2="24" stroke="#D62832" strokeWidth="1.5" />
        </svg>
        <p className="font-mono text-[11px] tracking-[0.12em] text-brand-navy/60 uppercase">
          CONTINUOUS PLACEMENT AUDIT &rarr; ADVERTISER QUALITY FEEDBACK
        </p>
      </div>
    </div>
  );
}
