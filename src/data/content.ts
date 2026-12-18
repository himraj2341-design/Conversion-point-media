export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface OperatingPrinciple {
  index: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  index: string;
  id: string;
  title: string;
  category: string;
  summary: string;
  capabilities: readonly string[];
  featured?: boolean;
}

export interface IndustryItem {
  index: string;
  id: string;
  title: string;
  classification: string;
  summary: string;
  focusAreas: readonly string[];
}

export interface MediaBuyingPillar {
  index: string;
  title: string;
  description: string;
}

export interface LeadGenStage {
  index: string;
  key: string;
  title: string;
  subtitle: string;
  description: string;
  controls: readonly string[];
}

export interface PartnershipModel {
  index: string;
  title: string;
  summary: string;
  highlights: readonly string[];
}

export interface SiteConfig {
  companyName: string;
  shortWordmark: string;
  tagline: string;
  description: string;
  navigation: NavItem[];
  services: readonly string[];
  industries: readonly string[];
  inquiryTypes: readonly string[];
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: `#${string}` };
    secondaryCta: { label: string; href: `#${string}` };
    scopeItems: readonly { label: string; value: string }[];
  };
  about: {
    eyebrow: string;
    headline: string;
    missionLabel: string;
    missionStatement: string;
    leadParagraph: string;
    bodyParagraph: string;
    principles: OperatingPrinciple[];
  };
  servicesSection: {
    eyebrow: string;
    headline: string;
    description: string;
    items: ServiceItem[];
  };
  industriesSection: {
    eyebrow: string;
    headline: string;
    description: string;
    items: IndustryItem[];
  };
  mediaBuying: {
    eyebrow: string;
    headline: string;
    description: string;
    pillars: MediaBuyingPillar[];
  };
  leadGeneration: {
    eyebrow: string;
    headline: string;
    description: string;
    stages: LeadGenStage[];
  };
  partnerships: {
    eyebrow: string;
    headline: string;
    description: string;
    models: PartnershipModel[];
    ctaLabel: string;
    ctaHref: `#${string}`;
  };
  contact: {
    eyebrow: string;
    headline: string;
    description: string;
    guidelines: readonly string[];
    formNote: string;
  };
  footer: {
    positioning: string;
    address: string;
    legalNotice: string;
  };
}

/**
 * Centralized brand and editorial content store.
 * Update `companyName` and `shortWordmark` here to rebrand globally.
 */
export const SITE_CONFIG: SiteConfig = {
  companyName: "Conversion Point Media",
  shortWordmark: "CONVERSION POINT MEDIA",
  tagline: "International Performance Marketing & Consumer Lead Generation",
  description:
    "International performance marketing and consumer lead generation partner serving major US advertisers and direct brands across Personal Loans, Auto Insurance, and Financial Services.",
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Media Buying", href: "#media-buying" },
    { label: "Lead Generation", href: "#lead-generation" },
    { label: "Partnerships", href: "#partnerships" },
    { label: "Contact Us", href: "#contact" },
  ],
  services: [
    "First-party Email Marketing",
    "Native Advertising",
    "Performance Media Buying",
    "Consumer Lead Generation",
  ],
  industries: [
    "Personal Loans",
    "Auto Insurance",
    "Financial Services",
  ],
  inquiryTypes: [
    "Advertiser Partnership",
    "Performance Media Buying",
    "First-party Email Marketing",
    "Native Advertising",
    "Consumer Lead Generation",
    "General Business Inquiry",
  ],
  hero: {
    eyebrow: "INTERNATIONAL PERFORMANCE MARKETING",
    headline: "Disciplined Consumer Acquisition for Major US Advertisers.",
    subheadline:
      "Conversion Point Media operates structured first-party email, native advertising, and performance media buying programs engineered to deliver qualified consumer demand across regulated US verticals.",
    primaryCta: { label: "Let's Talk", href: "#contact" },
    secondaryCta: { label: "Explore Our Capabilities", href: "#services" },
    scopeItems: [
      { label: "PRIMARY FOCUS", value: "US Advertisers & Direct Brands" },
      { label: "ACQUISITION MODEL", value: "Outcome-Aligned Media & Lead Delivery" },
      { label: "CORE VERTICALS", value: "Personal Loans · Auto Insurance · Financial Services" },
    ],
  },
  about: {
    eyebrow: "01 / ABOUT US",
    headline: "Engineered for Performance, Transparency, and Long-Term Scale.",
    missionLabel: "OUR MISSION",
    missionStatement:
      "To bridge international digital acquisition capabilities with US enterprise advertisers through accountable unit economics, transparent traffic governance, and durable commercial partnerships.",
    leadParagraph:
      "Conversion Point Media is an international corporate performance marketing organization built to connect established US advertisers and direct consumer brands with qualified, high-intent audiences.",
    bodyParagraph:
      "Rather than operating as a generalist creative agency, our teams specialize exclusively in measurable customer acquisition—combining first-party distribution, editorial native placements, and precision media buying under rigorous brand-safety and compliance-conscious standards.",
    principles: [
      {
        index: "01 / PERFORMANCE",
        title: "Accountable Acquisition Economics",
        description:
          "Every campaign architecture is structured around downstream qualification rates, sustainable cost-per-acquisition, and measurable commercial outcomes aligned with direct brand objectives.",
      },
      {
        index: "02 / TRANSPARENCY",
        title: "Clear Provenance & Reporting",
        description:
          "Advertiser partners receive direct visibility into traffic sourcing, placement environments, creative approvals, and delivery pacing—free from opaque intermediary layers.",
      },
      {
        index: "03 / SCALABILITY",
        title: "Multi-Channel Growth Capacity",
        description:
          "Diversified operations across first-party email, native discovery, and programmatic media buying allow volume to expand steadily alongside partner underwriting capacity.",
      },
      {
        index: "04 / PARTNERSHIPS",
        title: "Enduring Direct-Brand Alignment",
        description:
          "We prioritize multi-year relationships with US lenders, insurers, and financial institutions built on shared compliance discipline and responsive operational stewardship.",
      },
    ],
  },
  servicesSection: {
    eyebrow: "02 / OUR SERVICES",
    headline: "Four Specialized Acquisition Disciplines.",
    description:
      "Integrated performance channels designed to capture, qualify, and distribute consumer demand directly to enterprise advertisers and direct-response brands.",
    items: [
      {
        index: "01",
        id: "first-party-email",
        title: "First-party Email Marketing",
        category: "DIRECT AUDIENCE DISTRIBUTION",
        featured: true,
        summary:
          "Permission-based email acquisition programs leveraging segmented first-party audiences, disciplined send cadence, and direct-response creative calibrated for regulated consumer finance offers.",
        capabilities: [
          "Intent-driven audience segmentation across owned properties",
          "Strict deliverability governance and sender-reputation controls",
          "Compliance-reviewed opt-in messaging and structured A/B testing",
        ],
      },
      {
        index: "02",
        id: "native-advertising",
        title: "Native Advertising",
        category: "EDITORIAL DISCOVERY",
        summary:
          "Contextual and editorial-style native placements across reputable publisher environments designed to inform consumers prior to advertiser handoff.",
        capabilities: [
          "Pre-qualification advertorial and comparison flows",
          "Iterative headline, visual, and engagement optimization",
          "Publisher whitelisting and strict brand-safety enforcement",
        ],
      },
      {
        index: "03",
        id: "performance-media-buying",
        title: "Performance Media Buying",
        category: "CROSS-CHANNEL ACQUISITION",
        summary:
          "Systematic media procurement across biddable and direct digital inventory focused on capturing high-intent consumer traffic with granular budget and placement control.",
        capabilities: [
          "Structured media planning and bid-strategy calibration",
          "Continuous creative testing and funnel diagnostics",
          "Placement auditing and margin-aligned yield management",
        ],
      },
      {
        index: "04",
        id: "consumer-lead-generation",
        title: "Consumer Lead Generation",
        category: "QUALIFIED DEMAND CAPTURE",
        featured: true,
        summary:
          "End-to-end consumer acquisition, qualification, and real-time distribution workflows built to connect verified prospective borrowers and policyholders directly with advertiser programs.",
        capabilities: [
          "Progressive multi-step consumer intent and eligibility capture",
          "Deterministic validation, deduplication, and quality screening",
          "Direct API-ready lead routing aligned to partner volume caps",
        ],
      },
    ],
  },
  industriesSection: {
    eyebrow: "03 / INDUSTRIES WE SERVE",
    headline: "Deep Vertical Focus Across Core US Consumer Categories.",
    description:
      "We concentrate exclusively on three high-consideration consumer verticals where messaging precision, regulatory awareness, and lead quality define sustainable partner value.",
    items: [
      {
        index: "01",
        id: "personal-loans",
        title: "Personal Loans",
        classification: "CONSUMER LENDING",
        summary:
          "Structured consumer acquisition connecting prospective borrowers seeking debt consolidation, major-expense financing, or personal credit options with established US lending partners.",
        focusAreas: [
          "Accurate rate, term, and product-framing compliance",
          "Intent-segmented borrower qualification funnels",
          "Lender-aligned filtering and daily volume pacing",
        ],
      },
      {
        index: "02",
        id: "auto-insurance",
        title: "Auto Insurance",
        classification: "PROPERTY & CASUALTY",
        summary:
          "High-intent policy shopping and quote-initiation programs engineered for national carriers, regional underwriters, and direct-to-consumer auto insurance brands.",
        focusAreas: [
          "Coverage-comparison and driver-profile intake flows",
          "State- and DMA-calibrated media allocation",
          "Quote-ready consumer handoff architecture",
        ],
      },
      {
        index: "03",
        id: "financial-services",
        title: "Financial Services",
        classification: "CONSUMER FINANCE",
        summary:
          "Scalable customer acquisition supporting consumer banking, credit products, and financial solutions that demand rigorous editorial governance and brand protection.",
        focusAreas: [
          "Brand-safe publisher and native placement curation",
          "Educational pre-conversion consumer journeys",
          "Clear consumer disclosure and consent alignment",
        ],
      },
    ],
  },
  mediaBuying: {
    eyebrow: "04 / MEDIA BUYING",
    headline: "Disciplined Capital Allocation Across Paid & Direct Inventory.",
    description:
      "Our media buying desk operates paid acquisition as a quantitative allocation discipline—uniting strategic media planning, granular audience targeting, continuous optimization, and performance acquisition.",
    pillars: [
      {
        index: "M1",
        title: "Media Planning & Inventory Curation",
        description:
          "Structured channel roadmaps, inclusion-list enforcement, and contextual publisher selection ensure advertiser messaging runs exclusively within reputable, brand-safe environments.",
      },
      {
        index: "M2",
        title: "Precision Audience Targeting",
        description:
          "Geo-demographic calibration, intent-signal layering, and daypart segmentation align impressions with the exact consumer profiles sought by US lenders and insurers.",
      },
      {
        index: "M3",
        title: "Continuous Funnel Optimization",
        description:
          "Media buyers test headlines, educational framing, and landing flows systematically—evaluating performance against downstream qualification rather than surface click volume.",
      },
      {
        index: "M4",
        title: "Scalable Performance Acquisition",
        description:
          "Dynamic budget pacing reallocates capital smoothly across channels and regions in real time to match advertiser underwriting capacity and acquisition cost targets.",
      },
    ],
  },
  leadGeneration: {
    eyebrow: "05 / LEAD GENERATION",
    headline: "Structured Consumer Intent From Acquisition to Verified Delivery.",
    description:
      "Every lead generation program follows a four-stage lifecycle engineered around consumer acquisition, multi-layer qualification, controlled lead distribution, and uncompromising quality.",
    stages: [
      {
        index: "01",
        key: "acquisition",
        title: "Consumer Acquisition",
        subtitle: "Channel & Intent Alignment",
        description:
          "Prospective consumers enter through permission-based first-party email, editorial native placements, and targeted media buys tailored to their specific lending or coverage objectives.",
        controls: [
          "Pre-approved creative and compliance-reviewed copy",
          "Granular channel and placement attribution tagging",
          "Geographic and vertical-intent alignment",
        ],
      },
      {
        index: "02",
        key: "qualification",
        title: "Qualification",
        subtitle: "Guided Intake & Screening",
        description:
          "Friction-calibrated intake experiences gather relevant consumer parameters with transparent disclosures while deterministic checks verify completeness, formatting, and advertiser eligibility.",
        controls: [
          "Progressive multi-step consumer intent questionnaires",
          "Explicit consent language and disclosure presentation",
          "Automated duplicate-entry and anomaly filtering",
        ],
      },
      {
        index: "03",
        key: "distribution",
        title: "Lead Distribution",
        subtitle: "Paced Partner Routing",
        description:
          "Qualified consumer inquiries are routed directly into advertiser acquisition systems in accordance with agreed volume caps, geographic rules, and operational schedule windows.",
        controls: [
          "Real-time or scheduled delivery architecture",
          "Capacity-aware daily caps and daypart pacing",
          "Vertical-specific routing rules and fallback handling",
        ],
      },
      {
        index: "04",
        key: "quality",
        title: "Quality Governance",
        subtitle: "Downstream Feedback Loop",
        description:
          "Ongoing quality governance reconciles source-level performance against advertiser acceptance and conversion feedback—continuously refining upstream bidding and intake criteria.",
        controls: [
          "Source-to-outcome quality auditing across channels",
          "Proactive suppression of underperforming placements",
          "Regular alignment reviews with partner analytics teams",
        ],
      },
    ],
  },
  partnerships: {
    eyebrow: "06 / ADVERTISER PARTNERSHIPS",
    headline: "Built for US Advertisers and Direct Consumer Brands.",
    description:
      "We structure durable commercial relationships around scalable acquisition, operational transparency, verified lead quality, and compliance-conscious execution.",
    models: [
      {
        index: "P1",
        title: "Scalable Acquisition Frameworks",
        summary:
          "Flexible commercial structures—spanning cost-per-lead, cost-per-acquisition, and managed performance buying—designed to scale predictably alongside US advertiser growth targets.",
        highlights: [
          "Qualification definitions aligned before launch",
          "Volume pacing calibrated to partner underwriting capacity",
        ],
      },
      {
        index: "P2",
        title: "Radical Operational Transparency",
        summary:
          "Clear visibility into channel mix, audience acquisition methods, and delivery diagnostics so direct brands understand exactly how consumer demand is generated.",
        highlights: [
          "Direct source-level reporting and pacing cadence",
          "Zero opaque brokering or unvetted traffic networks",
        ],
      },
      {
        index: "P3",
        title: "Quality & Compliance-Conscious Execution",
        summary:
          "Rigorous pre-launch creative review, version-controlled disclosures, and ongoing quality feedback loops protect brand equity across regulated financial and insurance categories.",
        highlights: [
          "Mandatory creative and funnel sign-off workflows",
          "Audit-ready consent and disclosure documentation",
        ],
      },
    ],
    ctaLabel: "Let's Talk",
    ctaHref: "#contact",
  },
  contact: {
    eyebrow: "07 / CONTACT US",
    headline: "Initiate an Advertiser Partnership Discussion.",
    description:
      "Share your business details, inquiry type, and acquisition objectives. Our partnerships team will review your message and coordinate an introductory alignment conversation.",
    guidelines: [
      "Direct brands and major US advertisers across Personal Loans, Auto Insurance, and Financial Services",
      "Programs spanning First-party Email Marketing, Native Advertising, Performance Media Buying, and Consumer Lead Generation",
      "Compliance-conscious creative review and transparent commercial alignment prior to launch",
    ],
    formNote:
      "Static Frontend Demonstration: Form validation and submission preview execute locally in your browser. No email is dispatched and no data is transmitted to a backend server.",
  },
  footer: {
    positioning:
      "International corporate performance marketing and consumer lead generation serving major US advertisers and direct brands.",
    address: "6565 S Dayton Street, Suite 3650, Greenwood Village, CO 80111, USA.",
    legalNotice:
      "Static demonstration interface. All copy and architectural visuals are structured for corporate presentation without external data transmission.",
  },
};
