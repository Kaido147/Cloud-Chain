export interface Signatory {
  name: string;
  role: string;
  organization: string;
}

export interface EvidenceMedia {
  id: string;
  title: string;
  eyebrow: string;
  caption: string;
  src: string;
  width: number;
  height: number;
  badgeText: string;
  downloadHref?: string;
}

export type SlideVisualKind =
  | { type: "photo"; evidenceId: string; secondaryEvidenceId?: string; stampTop?: string; stampBottom?: string }
  | { type: "web3-pillars" }
  | { type: "payment-rails" }
  | { type: "stablecoins" }
  | { type: "inflation-meter" }
  | { type: "discipline-etf" }
  | { type: "decentralized-ideal" }
  | { type: "cloud-flow" };

export interface PresentationSlide {
  id: string;
  slideBadge: string;
  scriptEyebrow: string;
  headline: string;
  keyTakeaway: string;
  bullets: string[];
  calloutCloud?: {
    label: string;
    sublabel?: string;
    variant: "violet" | "ember" | "emerald";
  };
  visual: SlideVisualKind;
}

export interface PresentationChapter {
  id: string;
  tabNumber: string;
  tabLabel: string;
  timeSlot: string;
  wordmark: string;
  stageTheme: "obsidian" | "terracotta";
  speaker: string;
  speakerRole: string;
  slides: PresentationSlide[];
}

export type TakeawayCategory =
  | "Crypto & Bitcoin"
  | "Web3 & Stablecoins"
  | "Cloud & Discipline";

export interface TakeawayItem {
  number: string;
  category: TakeawayCategory;
  shortTitle: string;
  posterHeadline: string;
  oneLiner: string;
  speakerTag: string;
  wordmark: string;
  evidenceId?: string;
}

export interface EcosystemLayer {
  layer: string;
  title: string;
  speakers: string;
  accent: "ember" | "violet" | "emerald" | "saffron";
  summary: string;
}

export interface IasPillar {
  principle: string;
  title: string;
  sessionRef: string;
  summary: string;
}

export const SUMMIT_META = {
  brandMark: "CLOUDCHAIN '26",
  title: "CloudChain Summit: Blockchain and Web3 in AWS",
  shortTitle: "CloudChain Summit",
  participant: "Carl V. Arbolado",
  section: "SBIT-4F",
  course: "Information Assurance & Security (IAS)",
  university: "Quezon City University (QCU)",
  venue: "University Auditorium, Quezon City University",
  date: "September 23, 2026",
  time: "1:00 PM – 4:00 PM",
  organizers: [
    "Amazon Web Services Student Builder Group – QCU",
    "AWS Student User Groups Philippines",
  ],
  heroTuckedBlurb:
    "HELD SEPT 23, 2026 AT QCU AUDITORIUM — AN INTERACTIVE SLIDE-DECK SHOWCASE OF CRYPTO, WEB3 RAILS, BITCOIN & AWS CLOUD.",
  horizonRibbonText:
    "CLOUDCHAIN SUMMIT 2026 — BLOCKCHAIN & WEB3 IN AWS — CARL V. ARBOLADO · SBIT-4F — INTERACTIVE PRESENTATION DECK —",
  stats: [
    {
      value: "3 Hours",
      label: "1:00 PM – 4:00 PM Live",
      stamp: "DURATION",
      tone: "ember" as const,
    },
    {
      value: "4 Keynotes",
      label: "13 Interactive Deck Slides",
      stamp: "PRESENTATION",
      tone: "violet" as const,
    },
    {
      value: "9 Photos",
      label: "+ Signed Certificate",
      stamp: "LIVE PROOF",
      tone: "emerald" as const,
    },
    {
      value: "10 Insights",
      label: "+ IAS Security Triad",
      stamp: "TAKEAWAYS",
      tone: "saffron" as const,
    },
  ],
  signatories: [
    {
      name: "John Benedict M. Badilla",
      role: "University Leader",
      organization: "AWS Student Builder Group – QCU",
    },
    {
      name: "Dr. Rhonnel S. Paculanan",
      role: "Adviser",
      organization: "AWS Student Builder Group – QCU",
    },
    {
      name: "Gaile C. Espinosa",
      role: "Regional Leader",
      organization: "AWS Student User Groups Philippines",
    },
  ] satisfies Signatory[],
};

export const EVIDENCE_ITEMS: EvidenceMedia[] = [
  {
    id: "certificate",
    title: "Official Certificate of Appreciation",
    eyebrow: "Signed Proof · Carl V. Arbolado (SBIT-4F)",
    caption:
      "Official signed certificate awarded to Carl V. Arbolado for active participation in CloudChain Summit: Blockchain and Web3 in AWS at QCU Auditorium.",
    src: "/media/certificate-preview.png",
    width: 2147,
    height: 1519,
    badgeText: "SIGNED CERTIFICATE",
    downloadHref: "/media/ARBOLADO-CERTIFICATE.pdf",
  },
  {
    id: "photo-1",
    title: "In-Person Attendance at QCU Auditorium",
    eyebrow: "Carl V. Arbolado (Left) & SBIT-4F Classmates",
    caption:
      "Seated inside the Quezon City University Auditorium with SBIT-4F classmates before the afternoon keynote talks.",
    src: "/media/photo-1-attendance.jpg",
    width: 2048,
    height: 1536,
    badgeText: "ATTENDANCE SELFIE",
  },
  {
    id: "photo-9",
    title: "CloudChain Summit Master Stage Backdrop",
    eyebrow: "Official Event Title Slide · QCU Projector",
    caption:
      "Live auditorium capture of the official CloudChain Summit: Blockchain and Web3 in AWS master presentation cover slide.",
    src: "/media/photo-9-master-cover.jpg",
    width: 1536,
    height: 2048,
    badgeText: "SUMMIT BACKDROP",
  },
  {
    id: "photo-8",
    title: "Opening Inspirational Talk on Stage",
    eyebrow: "Dr. Rhonnel S. Paculanan · Adviser, AWS SBG – QCU",
    caption:
      "Opening program stage projection featuring Dr. Rhonnel S. Paculanan's Inspirational Talk welcoming QCU student builders.",
    src: "/media/photo-8-paculanan-opening.jpg",
    width: 1536,
    height: 2048,
    badgeText: "OPENING TALK",
  },
  {
    id: "photo-7",
    title: "Speaker 01 Profile: Jiro Reyes (Bitskwela CEO)",
    eyebrow: "Session 01 Introduction · QCU Stage",
    caption:
      "Introduction slide for 1st Speaker Jiro Reyes—Co-Founder & CEO of Bitskwela, designer at heart, and crypto educator.",
    src: "/media/photo-7-jiro-intro.jpg",
    width: 2048,
    height: 1536,
    badgeText: "SPEAKER 01 INTRO",
  },
  {
    id: "photo-4",
    title: "“The Blockchain Is Tamper-Proof” Slide",
    eyebrow: "Session 01 · Cryptographic Ledger Integrity",
    caption:
      "Live lecture slide illustrating how distributed participants verify shared ledger state so records remain tamper-proof.",
    src: "/media/photo-4-tamper-proof.jpg",
    width: 2048,
    height: 1536,
    badgeText: "TAMPER-PROOF LEDGER",
  },
  {
    id: "photo-5",
    title: "Jiro Reyes Live at Podium — Senate Blockchain Act",
    eyebrow: "Session 01 · S. No. 1330 National Budget Blockchain Act",
    caption:
      "Jiro Reyes speaking live at the QCU podium alongside footage from the Senate Committee on Science & Technology hearing.",
    src: "/media/photo-5-jiro-senate.jpg",
    width: 2048,
    height: 1536,
    badgeText: "LIVE PODIUM + SENATE",
  },
  {
    id: "photo-6",
    title: "Bitskwela Nationwide Campus Onboarding Tour",
    eyebrow: "Session 01 · Student Community & Internships",
    caption:
      "Slide showcasing Bitskwela's grassroots Web3 education sessions across UC, USeP, MCU, Tangos NHS, FEU, and UP.",
    src: "/media/photo-6-bitskwela-campuses.jpg",
    width: 2048,
    height: 1536,
    badgeText: "CAMPUS OUTREACH",
  },
  {
    id: "photo-3",
    title: "Blockchain 101 Stage Awarding Ceremony",
    eyebrow: "Session 01 · Certificate Presentation to Jiro Reyes",
    caption:
      "AWS Student Builder Group – QCU officers and advisers presenting the token of appreciation onstage after Blockchain 101.",
    src: "/media/photo-3-jiro-awarding.jpg",
    width: 2048,
    height: 1536,
    badgeText: "STAGE AWARDING",
  },
  {
    id: "photo-2",
    title: "Speaker 03 Live Slide: “Bitcoin Beyond the Hype”",
    eyebrow: "Gilbert “Tito G” Lazaro · Bullish TitoVlogs",
    caption:
      "Live auditorium capture of Session 03 (“Bitcoin Beyond the Hype: Understanding the Asset, the Opportunity & the Risk”).",
    src: "/media/photo-2-bitcoin-stage.jpg",
    width: 1536,
    height: 2048,
    badgeText: "SPEAKER 03 STAGE",
  },
];

export function getEvidenceById(id: string): EvidenceMedia {
  return EVIDENCE_ITEMS.find((item) => item.id === id) ?? EVIDENCE_ITEMS[0];
}

export const PRESENTATION_CHAPTERS: PresentationChapter[] = [
  {
    id: "chapter-opening",
    tabNumber: "00",
    tabLabel: "Opening Program",
    timeSlot: "1:00 PM",
    wordmark: "WELCOME",
    stageTheme: "obsidian",
    speaker: "Dr. Rhonnel S. Paculanan & Organizers",
    speakerRole: "AWS Student Builder Group – QCU",
    slides: [
      {
        id: "open-1",
        slideBadge: "SLIDE 01 / 02 · KICKOFF",
        scriptEyebrow: "1:00 PM at QCU Auditorium",
        headline: "Ceremonial Opening & Summit Kickoff",
        keyTakeaway:
          "Set the afternoon stage for 4th-year IT students to explore how Cloud, Blockchain, and Web3 converge in real industry systems.",
        bullets: [
          "Invocation and singing of the Philippine National Anthem",
          "Introduction of Sir Redentor Bucaling & community giveaway announcement",
        ],
        calloutCloud: {
          label: "SEPT 23 · LIVE",
          sublabel: "QCU AUDITORIUM",
          variant: "ember",
        },
        visual: {
          type: "photo",
          evidenceId: "photo-9",
          secondaryEvidenceId: "photo-1",
          stampTop: "1:00",
          stampBottom: "PM",
        },
      },
      {
        id: "open-2",
        slideBadge: "SLIDE 02 / 02 · WELCOME TALK",
        scriptEyebrow: "Adviser's Message",
        headline: "Inspirational Talk — Dr. Rhonnel S. Paculanan",
        keyTakeaway:
          "Challenged QCU student builders to look past tech buzzwords and understand the real engineering behind cloud and Web3.",
        bullets: [
          "Delivered by Dr. Rhonnel S. Paculanan (Adviser, AWS SBG – QCU)",
          "Energized SBIT-4F and fellow computing students before the 4 keynotes",
        ],
        calloutCloud: {
          label: "IT'S ALWAYS DAY ONE",
          sublabel: "AWS BUILDER MINDSET",
          variant: "violet",
        },
        visual: {
          type: "photo",
          evidenceId: "photo-8",
          stampTop: "AWS",
          stampBottom: "QCU",
        },
      },
    ],
  },
  {
    id: "chapter-crypto",
    tabNumber: "01",
    tabLabel: "Jiro Reyes · Crypto",
    timeSlot: "1:30 PM",
    wordmark: "CRYPTO",
    stageTheme: "terracotta",
    speaker: "Jiro Reyes",
    speakerRole: "Co-Founder & CEO, Bitskwela",
    slides: [
      {
        id: "crypto-1",
        slideBadge: "SLIDE 01 / 03 · BLOCKCHAIN 101",
        scriptEyebrow: "Peer-to-Peer Digital Value",
        headline: "Why the Blockchain Is Tamper-Proof",
        keyTakeaway:
          "Cryptocurrency is a digital asset that transfers value directly across distributed blockchain networks—without relying on a single intermediary.",
        bullets: [
          "Shared ledger verified by distributed network participants",
          "Tamper-resistant design prevents silent alteration of records",
        ],
        calloutCloud: {
          label: "TAMPER-PROOF",
          sublabel: "SHARED LEDGER",
          variant: "emerald",
        },
        visual: {
          type: "photo",
          evidenceId: "photo-4",
          secondaryEvidenceId: "photo-7",
          stampTop: "P2P",
          stampBottom: "101",
        },
      },
      {
        id: "crypto-2",
        slideBadge: "SLIDE 02 / 03 · REAL-WORLD IMPACT",
        scriptEyebrow: "Beyond Speculation",
        headline: "Public-Sector Transparency & Real Applications",
        keyTakeaway:
          "Blockchain applications extend beyond trading into transparent public governance, national budget tracking, and everyday digital transfers.",
        bullets: [
          "Showcased Senate testimony on the Philippine National Budget Blockchain Act (S. No. 1330)",
          "Demonstrated how public & private sectors collaborate on Web3 literacy",
        ],
        calloutCloud: {
          label: "REAL UTILITY",
          sublabel: "CIVIC & INDUSTRY",
          variant: "violet",
        },
        visual: {
          type: "photo",
          evidenceId: "photo-5",
          secondaryEvidenceId: "photo-3",
        },
      },
      {
        id: "crypto-3",
        slideBadge: "SLIDE 03 / 03 · STUDENT PATHWAYS",
        scriptEyebrow: "Breaking Into Web3",
        headline: "Bitskwela & Student Internship Opportunities",
        keyTakeaway:
          "Bitskwela bridges classroom learning and industry careers—onboarding students nationwide and offering hands-on blockchain internships.",
        bullets: [
          "Leading Philippine Web3 education platform onboarding schools nationwide",
          "Bitskwela Internship Program opens practical crypto roles for students",
        ],
        calloutCloud: {
          label: "INTERNSHIPS OPEN",
          sublabel: "BITSKWELA CAREERS",
          variant: "emerald",
        },
        visual: {
          type: "photo",
          evidenceId: "photo-6",
          stampTop: "CAREER",
          stampBottom: "PATH",
        },
      },
    ],
  },
  {
    id: "chapter-web3",
    tabNumber: "02",
    tabLabel: "E. Ignacio · Web3",
    timeSlot: "2:10 PM",
    wordmark: "WEB3",
    stageTheme: "obsidian",
    speaker: "Emmanuel Ignacio",
    speakerRole: "Web3 & Payment Infrastructure · Coins.ph Spotlight",
    slides: [
      {
        id: "web3-1",
        slideBadge: "SLIDE 01 / 03 · FUTURE OF THE INTERNET",
        scriptEyebrow: "Ownership & Participation",
        headline: "The 4 Core Pillars Reshaping Web3",
        keyTakeaway:
          "Web3 shifts users from passive platform renters to active participants with verifiable digital ownership—championed locally by Coins.ph since 2014.",
        bullets: [
          "Coins.ph (Est. 2014) lowers barriers to digital assets & Web3 wallets in PH",
          "Combines user ownership with decentralized, programmable apps",
        ],
        visual: { type: "web3-pillars" },
      },
      {
        id: "web3-2",
        slideBadge: "SLIDE 02 / 03 · MODERN SETTLEMENT",
        scriptEyebrow: "Why Payment Rails Matter",
        headline: "Blockchain as Modern Payment Infrastructure",
        keyTakeaway:
          "“Traditional payments can be slow and expensive.” Blockchain provides faster, borderless value settlement and asset tokenization.",
        bullets: [
          "Eliminates multi-day cross-border settlement delays",
          "Supports programmable tokenization and direct digital ownership",
        ],
        calloutCloud: {
          label: "FAST SETTLEMENT",
          sublabel: "MODERN RAILS",
          variant: "ember",
        },
        visual: { type: "payment-rails" },
      },
      {
        id: "web3-3",
        slideBadge: "SLIDE 03 / 03 · PRICE STABILITY",
        scriptEyebrow: "Bridging Volatility & Utility",
        headline: "Stablecoins: Backing Models & 5 Real Uses",
        keyTakeaway:
          "Pegged to fiat reserves or commodities like gold/silver, stablecoins pair crypto speed with stable everyday value.",
        bullets: [
          "4 Features: Accessibility · Fast Transfers · Stability · Programmability",
          "Used for remittances, trading, saving value, and lower transfer fees",
        ],
        visual: { type: "stablecoins" },
      },
    ],
  },
  {
    id: "chapter-bitcoin",
    tabNumber: "03",
    tabLabel: "G. Lazaro · Bitcoin",
    timeSlot: "2:55 PM",
    wordmark: "BITCOIN",
    stageTheme: "terracotta",
    speaker: "Gilbert “Tito G” Lazaro",
    speakerRole: "Founder, Bullish TitoVlogs Charting System",
    slides: [
      {
        id: "btc-1",
        slideBadge: "SLIDE 01 / 03 · DUAL NATURE",
        scriptEyebrow: "Asset + Network",
        headline: "Bitcoin Beyond the Hype",
        keyTakeaway:
          "Bitcoin is simultaneously a scarce digital asset (BTC) and a decentralized transfer network operated solely by users and validators—with zero central boss.",
        bullets: [
          "No single central operator controls or halts the Bitcoin network",
          "Validators and users maintain consensus across a global open ledger",
        ],
        calloutCloud: {
          label: "NO CENTRAL BOSS",
          sublabel: "USER + VALIDATOR RUN",
          variant: "violet",
        },
        visual: {
          type: "photo",
          evidenceId: "photo-2",
          stampTop: "BTC",
          stampBottom: "LIVE",
        },
      },
      {
        id: "btc-2",
        slideBadge: "SLIDE 02 / 03 · PURCHASING POWER",
        scriptEyebrow: "Inflation Is Like a Silent Tax",
        headline: "100 Today ≠ 100 Future",
        keyTakeaway:
          "“What if your money can lose value even if you save it?” Inflation quietly erodes what the exact same cash bill can buy over time.",
        bullets: [
          "Same nominal figure does not guarantee the same future buying power",
          "Highlights why monetary literacy and alternative assets matter",
        ],
        visual: { type: "inflation-meter" },
      },
      {
        id: "btc-3",
        slideBadge: "SLIDE 03 / 03 · MARKET PSYCHOLOGY",
        scriptEyebrow: "Spot ETFs & Risk Control",
        headline: "“Bitcoin Is Not Magic. Discipline Is the Edge.”",
        keyTakeaway:
          "Spot Bitcoin ETFs open regulated market access for traditional investors—but sustainable results always require emotional discipline over crowd FOMO.",
        bullets: [
          "Spot ETF = Exchange-Traded Fund structure for familiar Bitcoin exposure",
          "Avoid decisions driven purely by euphoric crowd behavior",
        ],
        visual: { type: "discipline-etf" },
      },
    ],
  },
  {
    id: "chapter-cloud",
    tabNumber: "04",
    tabLabel: "G. Berongoy · Cloud",
    timeSlot: "3:30 PM",
    wordmark: "CLOUD",
    stageTheme: "obsidian",
    speaker: "Gerald Berongoy",
    speakerRole: "Cloud & Web3 Infrastructure",
    slides: [
      {
        id: "cloud-1",
        slideBadge: "SLIDE 01 / 02 · INFRASTRUCTURE",
        scriptEyebrow: "Resilient Compute & Network",
        headline: "AWS Cloud & The Decentralized Ideal",
        keyTakeaway:
          "Cloud computing provides the compute, storage, and networking muscle required to build and run decentralized Web3 services reliably.",
        bullets: [
          "Eliminates single points of control through distributed participation",
          "Cloud + Web3 work as complementary layers, not opposing forces",
        ],
        visual: { type: "decentralized-ideal" },
      },
      {
        id: "cloud-2",
        slideBadge: "SLIDE 02 / 02 · ARCHITECTURE FLOW",
        scriptEyebrow: "End-to-End Synergy",
        headline: "From Cloud Backbone to User Ownership",
        keyTakeaway:
          "Cloud infrastructure powers reliable applications and APIs, which in turn unlock Web3 decentralized ownership for everyday users.",
        bullets: [
          "Managed cloud compute keeps blockchain nodes & dApps highly available",
          "Completes the summit bridge from AWS engineering to Web3 utility",
        ],
        visual: { type: "cloud-flow" },
      },
    ],
  },
];

export const ECOSYSTEM_LAYERS: EcosystemLayer[] = [
  {
    layer: "04 · HUMAN LAYER",
    title: "Ownership, Careers & Discipline",
    speakers: "All 4 Speakers",
    accent: "saffron",
    summary: "User self-custody, Bitskwela internships & anti-FOMO market discipline.",
  },
  {
    layer: "03 · VALUE LAYER",
    title: "Crypto, Bitcoin & Spot ETFs",
    speakers: "Jiro Reyes · Gilbert Lazaro",
    accent: "violet",
    summary: "Tamper-proof P2P digital assets & regulated ETF market bridges.",
  },
  {
    layer: "02 · RAILS LAYER",
    title: "Blockchain & Stablecoin Settlement",
    speakers: "Emmanuel Ignacio",
    accent: "emerald",
    summary: "Fast programmable payment rails, Coins.ph & fiat/gold-backed stablecoins.",
  },
  {
    layer: "01 · CLOUD LAYER",
    title: "AWS Compute, Storage & Network",
    speakers: "Gerald Berongoy",
    accent: "ember",
    summary: "Elastic cloud infrastructure keeping Web3 nodes and apps resilient.",
  },
];

export const TAKEAWAYS: TakeawayItem[] = [
  {
    number: "01",
    category: "Crypto & Bitcoin",
    shortTitle: "Peer-to-Peer Digital Value",
    posterHeadline: "Direct Value Without Middlemen",
    oneLiner:
      "Cryptocurrency transfers digital value peer-to-peer across tamper-proof blockchain networks without relying solely on traditional intermediaries.",
    speakerTag: "Session 01 · Jiro Reyes",
    wordmark: "VALUE",
    evidenceId: "photo-4",
  },
  {
    number: "02",
    category: "Crypto & Bitcoin",
    shortTitle: "Bitcoin = Asset + Network",
    posterHeadline: "Scarce Asset, Leaderless Network",
    oneLiner:
      "Bitcoin operates as both a digital asset (BTC) and a decentralized validator network with zero central operator.",
    speakerTag: "Session 03 · Gilbert Lazaro",
    wordmark: "BTC",
    evidenceId: "photo-2",
  },
  {
    number: "03",
    category: "Web3 & Stablecoins",
    shortTitle: "Web3 Shifts Ownership",
    posterHeadline: "Users Own Their Digital Assets",
    oneLiner:
      "Web3 reshapes the internet around digital ownership, decentralization, and active user participation rather than platform lock-in.",
    speakerTag: "Session 02 · Emmanuel Ignacio",
    wordmark: "OWN",
  },
  {
    number: "04",
    category: "Web3 & Stablecoins",
    shortTitle: "Faster Payment Rails",
    posterHeadline: "Replacing Slow, Costly Transfers",
    oneLiner:
      "Blockchain acts as modern payment infrastructure—delivering faster settlement and asset tokenization when legacy rails lag.",
    speakerTag: "Session 02 · Emmanuel Ignacio",
    wordmark: "RAILS",
  },
  {
    number: "05",
    category: "Web3 & Stablecoins",
    shortTitle: "Stablecoins Tame Volatility",
    posterHeadline: "Crypto Speed Meets Stable Value",
    oneLiner:
      "Backed by fiat reserves or commodities like gold/silver, stablecoins power everyday transfers, trading, and global remittances.",
    speakerTag: "Session 02 · Emmanuel Ignacio",
    wordmark: "STABLE",
  },
  {
    number: "06",
    category: "Crypto & Bitcoin",
    shortTitle: "100 Today ≠ 100 Future",
    posterHeadline: "Inflation Is a Silent Tax",
    oneLiner:
      "Static cash loses purchasing power over time—meaning the same bill buys noticeably less in the future.",
    speakerTag: "Session 03 · Gilbert Lazaro",
    wordmark: "POWER",
  },
  {
    number: "07",
    category: "Crypto & Bitcoin",
    shortTitle: "Spot ETFs Broaden Access",
    posterHeadline: "Traditional Market Bridge to BTC",
    oneLiner:
      "Spot Bitcoin Exchange-Traded Funds let conventional investors gain regulated Bitcoin exposure through familiar brokerage accounts.",
    speakerTag: "Session 03 · Gilbert Lazaro",
    wordmark: "ETFS",
  },
  {
    number: "08",
    category: "Cloud & Discipline",
    shortTitle: "Cloud Scales Web3",
    posterHeadline: "AWS Powers Decentralized Apps",
    oneLiner:
      "Elastic cloud compute, storage, and networking sustain Web3 workloads while reducing reliance on any single point of control.",
    speakerTag: "Session 04 · Gerald Berongoy",
    wordmark: "SCALE",
  },
  {
    number: "09",
    category: "Cloud & Discipline",
    shortTitle: "Discipline Is the Edge",
    posterHeadline: "Bitcoin Is Not Magic",
    oneLiner:
      "Profit is never automatic—informed risk management and avoiding crowd-driven FOMO separate disciplined builders from hype.",
    speakerTag: "Session 03 · Gilbert Lazaro",
    wordmark: "EDGE",
  },
  {
    number: "10",
    category: "Cloud & Discipline",
    shortTitle: "One Connected Ecosystem",
    posterHeadline: "Cloud, Rails & Ownership Unite",
    oneLiner:
      "Crypto, Bitcoin, stablecoins, Web3, and AWS cloud interlock as layers of one modern digital-asset architecture.",
    speakerTag: "Full Summit Synthesis",
    wordmark: "UNITE",
    evidenceId: "photo-9",
  },
];

export const IAS_SECURITY_PILLARS: IasPillar[] = [
  {
    principle: "INTEGRITY",
    title: "Tamper-Proof Consensus",
    sessionRef: "Sessions 01 & 03",
    summary:
      "Cryptographic hashing and distributed validator consensus prevent silent, unauthorized modification of ledger records.",
  },
  {
    principle: "AVAILABILITY",
    title: "Zero Single Point of Failure",
    sessionRef: "Session 04 · Cloud + Web3",
    summary:
      "Pairing decentralized nodes with multi-zone AWS compute and networking keeps services resilient against outages.",
  },
  {
    principle: "ACCOUNTABILITY",
    title: "Self-Custody Discipline",
    sessionRef: "Sessions 02 & 03",
    summary:
      "Digital ownership shifts key hygiene and verification to the user—making human discipline the ultimate security edge.",
  },
];

export const STUDENT_REFLECTION = {
  eyebrow: "Student Synthesis · SBIT-4F",
  headline: "Where Cloud Engineering, Web3 & Security Meet",
  quote:
    "“Cloud provides resilient scale, blockchain provides tamper-proof settlement, and human discipline protects the user at the edge.”",
  body: "Hearing Jiro Reyes, Emmanuel Ignacio, Gilbert Lazaro, and Gerald Berongoy back-to-back connected three tracks I used to view separately: AWS cloud infrastructure keeps distributed apps reliable, blockchain and stablecoins modernize value settlement, and IAS security principles remind us that no technology replaces disciplined human judgment.",
  signOff: "Carl V. Arbolado · SBIT-4F · Quezon City University",
};
