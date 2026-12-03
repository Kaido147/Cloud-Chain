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
  tilt: "left" | "right" | "subtle";
  downloadHref?: string;
  linkedSessionId?: string;
}

export interface SpeakerSession {
  id: string;
  orderLabel: string;
  timeSlot: string;
  wordmark: string;
  stageTheme: "obsidian" | "terracotta";
  speaker: string;
  speakerRole: string;
  topicTitle: string;
  scriptEyebrow: string;
  summary: string;
  pullQuote?: {
    quote: string;
    context: string;
    cloudVariant: "violet" | "ember" | "emerald";
  };
  coreNotes: string[];
  spotlightBadge?: {
    title: string;
    subtitle: string;
    detail: string;
  };
  linkedEvidenceId?: string;
}

export type TakeawayCategory =
  | "Crypto & Bitcoin"
  | "Web3 & Stablecoins"
  | "Cloud & Discipline";

export interface TakeawayItem {
  number: string;
  category: TakeawayCategory;
  title: string;
  description: string;
}

export interface EcosystemLayer {
  layer: string;
  title: string;
  speakers: string;
  accent: "ember" | "violet" | "emerald" | "saffron";
  description: string;
}

export interface IasPillar {
  principle: string;
  badge: string;
  title: string;
  sessionRef: string;
  analysis: string;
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
  duration: "3 Hours",
  organizers: [
    "Amazon Web Services Student Builder Group – QCU",
    "AWS Student User Groups Philippines",
  ],
  heroTuckedBlurb:
    "HELD SEPT 23, 2026 AT QCU AUDITORIUM — FOUR INDUSTRY KEYNOTES CONNECTING CRYPTO, WEB3 PAYMENT RAILS, BITCOIN DISCIPLINE & AWS CLOUD.",
  horizonRibbonText:
    "CLOUDCHAIN SUMMIT 2026 — BLOCKCHAIN & WEB3 IN AWS — CARL V. ARBOLADO · SBIT-4F — VERIFIED SEMINAR PORTFOLIO —",
  stats: [
    {
      value: "3 Hours",
      label: "1:00 PM – 4:00 PM",
      stamp: "DURATION",
      tone: "ember" as const,
    },
    {
      value: "4 Speakers",
      label: "Crypto · Web3 · BTC · Cloud",
      stamp: "KEYNOTES",
      tone: "violet" as const,
    },
    {
      value: "10 Insights",
      label: "+ IAS Security Triad",
      stamp: "TAKEAWAYS",
      tone: "saffron" as const,
    },
    {
      value: "Verified",
      label: "Signed Cert + 2 Live Photos",
      stamp: "ATTENDANCE",
      tone: "emerald" as const,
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
    eyebrow: "Signed & Authenticated Proof",
    caption:
      "Presented to Carl V. Arbolado for actively participating in CloudChain Summit: Blockchain and Web3 in AWS on September 23, 2026 at the QCU University Auditorium.",
    src: "/media/certificate-preview.png",
    width: 2147,
    height: 1519,
    badgeText: "OFFICIAL SIGNED CERTIFICATE",
    tilt: "subtle",
    downloadHref: "/media/ARBOLADO-CERTIFICATE.pdf",
  },
  {
    id: "auditorium-selfie",
    title: "In-Person Attendance at QCU Auditorium",
    eyebrow: "Carl V. Arbolado (Left) with SBIT-4F Classmates",
    caption:
      "On-site attendance photograph inside the Quezon City University Auditorium seated alongside fellow SBIT-4F classmates during the afternoon CloudChain Summit program.",
    src: "/media/attendance-auditorium.jpg",
    width: 2048,
    height: 1536,
    badgeText: "AUDITORIUM ATTENDANCE",
    tilt: "left",
  },
  {
    id: "live-stage",
    title: "Live Auditorium Stage Session Capture",
    eyebrow: "Speaker 3: Gilbert “Tito G” Lazaro — Live Slide",
    caption:
      "Live photograph of the QCU Auditorium stage projector during Session 03 (“Bitcoin Beyond the Hype: Understanding the Asset, the Opportunity & the Risk” by Gilbert Lazaro, Founder of Bullish TitoVlogs Charting System).",
    src: "/media/live-stage-session.jpg",
    width: 1536,
    height: 2048,
    badgeText: "LIVE KEYNOTE PROOF",
    tilt: "right",
    linkedSessionId: "session-bitcoin",
  },
];

export const OPENING_PROGRAM = {
  timeSlot: "1:00 PM · Opening Ceremonies",
  title: "Ceremonial Kickoff & University Welcome",
  summary:
    "The summit opened with university formalities, an inspirational talk grounding students on emerging cloud and blockchain innovations, speaker introductions, and community engagement.",
  milestones: [
    "Invocation and singing of the Philippine National Anthem",
    "Inspirational Talk delivered by Dr. Rhonnel S. Paculanan (Adviser, AWS Student Builder Group – QCU)",
    "Introduction of Sir Redentor Bucaling to set the afternoon's technical direction",
    "Community Giveaway Announcement energizing student builders prior to the four keynote talks",
  ],
};

export const SPEAKER_SESSIONS: SpeakerSession[] = [
  {
    id: "session-crypto",
    orderLabel: "1st Speaker · Session 01",
    timeSlot: "1:30 PM",
    wordmark: "CRYPTO",
    stageTheme: "obsidian",
    speaker: "Jiro Reyes",
    speakerRole: "Cryptocurrency Educator · Bitskwela",
    topicTitle: "Cryptocurrency Fundamentals & Career Pathways",
    scriptEyebrow: "Peer-to-Peer Value",
    summary:
      "Established a practical, demystified foundation on what cryptocurrency actually is—a digital asset enabling direct peer-to-peer value transfer over blockchain networks—while spotlighting student career pathways.",
    pullQuote: {
      quote: "Bitskwela Internship: Hands-On Entry Into Web3",
      context:
        "Highlighted real-world student internship opportunities for aspiring builders entering the Philippine blockchain and crypto industry.",
      cloudVariant: "emerald",
    },
    coreNotes: [
      "Defined cryptocurrency as a digital asset engineered to transfer value directly across blockchain-based networks without relying solely on legacy intermediaries.",
      "Walked through core cryptocurrency fundamentals and everyday real-world digital asset applications.",
      "Introduced Bitskwela as an educational platform making blockchain literacy approachable for Filipinos.",
      "Spotlighted the Bitskwela Internship Program—giving students hands-on industry exposure in cryptocurrency education, research, and operations.",
    ],
    spotlightBadge: {
      title: "BITSKWELA SPOTLIGHT",
      subtitle: "Student Internship Pathway",
      detail: "Bridging classroom IT knowledge with practical Philippine blockchain industry experience.",
    },
  },
  {
    id: "session-web3",
    orderLabel: "2nd Speaker · Session 02",
    timeSlot: "2:10 PM",
    wordmark: "WEB3",
    stageTheme: "terracotta",
    speaker: "Emmanuel Ignacio",
    speakerRole: "Web3 & Digital Assets · Coins.ph Spotlight",
    topicTitle: "Building the Future of Web3, Payment Rails & Stablecoins",
    scriptEyebrow: "Modern Settlement Rails",
    summary:
      "Explored how Web3 reshapes the internet around verifiable digital ownership and active user participation, demonstrating why blockchain and stablecoins operate as faster, programmable payment infrastructure.",
    pullQuote: {
      quote: "“Traditional payments can be slow and expensive.”",
      context:
        "Why blockchain settlement rails and stablecoins matter whenever speed, borderless accessibility, and lower transaction costs are essential.",
      cloudVariant: "ember",
    },
    coreNotes: [
      "Unpacked the 4 Pillars shaping Web3: Digital Ownership, Decentralization, Active User Participation, and Blockchain-Based Applications.",
      "Spotlighted Coins.ph (established in 2014) and its mission to make digital-asset transactions and Web3 products accessible and intuitive in the Philippines.",
      "Positioned Blockchain as Modern Payment Infrastructure supporting faster settlement, asset tokenization, and verifiable ownership.",
      "Detailed Stablecoins—digital currencies pegged to fiat reserves or tangible commodities to combine blockchain speed with everyday price stability.",
    ],
    spotlightBadge: {
      title: "COINS.PH · EST. 2014",
      subtitle: "Philippine Web3 Pioneer",
      detail: "Lowering barriers to digital-asset transactions, wallets, and Web3 financial rails.",
    },
  },
  {
    id: "session-bitcoin",
    orderLabel: "3rd Speaker · Session 03",
    timeSlot: "2:55 PM",
    wordmark: "BITCOIN",
    stageTheme: "obsidian",
    speaker: "Gilbert “Tito G” Lazaro",
    speakerRole: "Founder, Bullish TitoVlogs Charting System",
    topicTitle: "Bitcoin Beyond the Hype: Inflation, Spot ETFs & Discipline",
    scriptEyebrow: "Inflation Is a Silent Tax",
    summary:
      "Reframed Bitcoin beyond price speculation—examining it simultaneously as a digital asset (BTC) and a decentralized validator network with no central operator, alongside purchasing power erosion, Spot ETFs, and market psychology.",
    pullQuote: {
      quote: "“Bitcoin is not magic. Discipline is the edge.”",
      context:
        "Bitcoin alone guarantees nothing—understanding the asset, managing risk, and resisting emotional crowd FOMO separate informed participants from hype chasers.",
      cloudVariant: "violet",
    },
    coreNotes: [
      "Presented Bitcoin's dual nature: both a scarce digital asset (BTC) and a decentralized network for storing and moving value run solely by users and validators—with zero central authority.",
      "Posed the critical question: “What if your money can lose value even if you save it?”—illustrating inflation as a silent tax where 100 Today ≠ 100 Future in real purchasing power.",
      "Explained Spot Bitcoin ETFs (Exchange-Traded Funds) as regulated, familiar market structures expanding Bitcoin access to traditional investors.",
      "Stressed Buying & Selling Discipline: the best time to buy is when fewer purchasers are paying attention; the worst time is when crowd euphoria peaks.",
    ],
    linkedEvidenceId: "live-stage",
  },
  {
    id: "session-cloud",
    orderLabel: "4th Speaker · Session 04",
    timeSlot: "3:30 PM",
    wordmark: "CLOUD",
    stageTheme: "terracotta",
    speaker: "Gerald Berongoy",
    speakerRole: "Cloud & Web3 Infrastructure",
    topicTitle: "Cloud and Web3: Scaling the Decentralized Ideal",
    scriptEyebrow: "Backbone of Decentralization",
    summary:
      "Anchored the entire summit back to cloud engineering—demonstrating how AWS cloud compute, storage, and networking supply the resilient operational backbone required to develop, run, and scale Web3 applications.",
    pullQuote: {
      quote: "No Single Point of Control",
      context:
        "Cloud infrastructure powers high-availability nodes and APIs while Web3 protocols distribute ownership and eliminate single-authority lock-in.",
      cloudVariant: "emerald",
    },
    coreNotes: [
      "Explained how cloud infrastructure provides the core computing power, storage, networking, and managed services needed by modern digital and Web3 workloads.",
      "Defined “The Decentralized Ideal”: no single point of control, distributed network participation, and reduced dependence on a lone central authority.",
      "Mapped the end-to-end synergy: Cloud Infrastructure → Supports Applications & Services → Web3 Enables Decentralized Digital Ownership & Participation.",
    ],
  },
];

export const STABLECOIN_MATRIX = {
  pillarsOfWeb3: [
    "Digital Ownership",
    "Decentralization",
    "User Participation",
    "Blockchain Applications",
  ],
  features: [
    {
      title: "Accessibility",
      detail: "Transferred digitally 24/7 by anyone with a connected wallet or app.",
    },
    {
      title: "Fast Transactions",
      detail: "Rapid value settlement across blockchain rails without multi-day clearing.",
    },
    {
      title: "Price Stability",
      detail: "Pegged to reference assets to curb volatility common in unpegged crypto.",
    },
    {
      title: "Programmability",
      detail: "Integrates directly into smart contracts and automated Web3 workflows.",
    },
  ],
  collateralModels: [
    {
      name: "1. Fiat-Collateralized / Fiat-Backed",
      detail: "Price stability is backed by audited reserves of fiat currency (such as USD or PHP).",
    },
    {
      name: "2. Commodity-Backed",
      detail: "Anchored by tangible physical commodities such as gold or silver reserves.",
    },
  ],
  useCases: [
    "Store value without extreme price swings",
    "Trade digital assets efficiently",
    "Transfer money peer-to-peer",
    "Potentially lower transaction & settlement costs",
    "Send money internationally (remittances)",
  ],
};

export const CLOUD_WEB3_FLOW = [
  {
    step: "01 · FOUNDATION",
    title: "Cloud Infrastructure (AWS)",
    detail: "Resilient compute, storage, networking & managed node uptime.",
  },
  {
    step: "02 · EXECUTION",
    title: "Applications & Services",
    detail: "Scalable APIs, indexers, wallets & smart-contract frontends.",
  },
  {
    step: "03 · OUTCOME",
    title: "Web3 Ownership & Participation",
    detail: "Distributed validation, user asset custody & no single point of control.",
  },
];

export const ECOSYSTEM_LAYERS: EcosystemLayer[] = [
  {
    layer: "LAYER 04 · HUMAN & OWNERSHIP",
    title: "Web3 Participation, Careers & Market Discipline",
    speakers: "All 4 Keynote Speakers",
    accent: "saffron",
    description:
      "Empowers users with verifiable digital ownership, student career pathways (Bitskwela), and disciplined risk management over crowd hype.",
  },
  {
    layer: "LAYER 03 · ASSETS & MONETARY VALUE",
    title: "Cryptocurrency, Bitcoin Network & Spot ETFs",
    speakers: "Jiro Reyes & Gilbert Lazaro",
    accent: "violet",
    description:
      "Peer-to-peer digital assets and decentralized validator networks protecting purchasing power and bridging to traditional finance via Spot ETFs.",
  },
  {
    layer: "LAYER 02 · SETTLEMENT & PAYMENT RAILS",
    title: "Blockchain Infrastructure & Stablecoins",
    speakers: "Emmanuel Ignacio",
    accent: "emerald",
    description:
      "Replaces slow, costly legacy transfers with programmable payment rails, Coins.ph accessibility, and fiat/commodity-backed stablecoins.",
  },
  {
    layer: "LAYER 01 · COMPUTE & NETWORK BACKBONE",
    title: "Cloud Infrastructure (AWS)",
    speakers: "Gerald Berongoy",
    accent: "ember",
    description:
      "Delivers elastic compute, storage, and multi-zone networking required to build, host, and scale decentralized Web3 applications reliably.",
  },
];

export const TAKEAWAYS: TakeawayItem[] = [
  {
    number: "01",
    category: "Crypto & Bitcoin",
    title: "Peer-to-Peer Digital Value",
    description:
      "Cryptocurrency introduces modern mechanisms for storing and transferring digital value directly across blockchain networks.",
  },
  {
    number: "02",
    category: "Crypto & Bitcoin",
    title: "Bitcoin as Asset + Decentralized Network",
    description:
      "Bitcoin operates simultaneously as a digital asset (BTC) and a validator-run network with no single central operator.",
  },
  {
    number: "03",
    category: "Web3 & Stablecoins",
    title: "Web3 Shifts Ownership to Users",
    description:
      "Web3 centers on verifiable digital ownership, decentralized applications, and active user participation rather than platform lock-in.",
  },
  {
    number: "04",
    category: "Web3 & Stablecoins",
    title: "Blockchain as Modern Payment Rail",
    description:
      "Blockchain functions as payment infrastructure capable of faster transfer and settlement compared to slow, expensive traditional rails.",
  },
  {
    number: "05",
    category: "Web3 & Stablecoins",
    title: "Stablecoins Bridge Volatility & Utility",
    description:
      "Pegged to fiat reserves or commodities like gold/silver, stablecoins enable everyday transfers, trading, and international remittances.",
  },
  {
    number: "06",
    category: "Crypto & Bitcoin",
    title: "Inflation Erodes Purchasing Power",
    description:
      "“100 Today ≠ 100 Future”—inflation acts as a silent tax, meaning static cash savings can lose real-world buying power over time.",
  },
  {
    number: "07",
    category: "Crypto & Bitcoin",
    title: "Spot Bitcoin ETFs Broaden Access",
    description:
      "Exchange-Traded Funds (ETFs) give traditional investors a regulated, familiar investment-market structure to gain Bitcoin exposure.",
  },
  {
    number: "08",
    category: "Cloud & Discipline",
    title: "Cloud Infrastructure Powers Web3 Scale",
    description:
      "Cloud computing provides the compute, storage, and networking foundation Web3 services need while reducing single-authority control.",
  },
  {
    number: "09",
    category: "Cloud & Discipline",
    title: "Discipline Over Crowd Hype",
    description:
      "“Bitcoin is not magic. Discipline is the edge.” Sustainable participation demands risk management and resisting crowd-driven FOMO.",
  },
  {
    number: "10",
    category: "Cloud & Discipline",
    title: "One Connected Digital Ecosystem",
    description:
      "Cryptocurrency, Bitcoin, stablecoins, Web3, and cloud infrastructure interlock as complementary layers of one evolving ecosystem.",
  },
];

export const IAS_SECURITY_PILLARS: IasPillar[] = [
  {
    principle: "INTEGRITY",
    badge: "CIA Triad · Consensus",
    title: "Cryptographic Ledger Verification",
    sessionRef: "Sessions 01 & 03 — Peer-to-Peer & Validator Consensus",
    analysis:
      "Instead of trusting a single mutable central database, blockchain networks enforce transaction integrity through distributed validator consensus and cryptographic hashing—preventing unauthorized silent tampering of value transfers.",
  },
  {
    principle: "AVAILABILITY & RESILIENCE",
    badge: "CIA Triad · Uptime",
    title: "Eliminating Single Points of Failure",
    sessionRef: "Session 04 — The Decentralized Ideal + AWS Backbone",
    analysis:
      "Combining distributed protocol participation (“no single point of control”) with multi-zone AWS cloud compute, storage, and networking mitigates both single-operator censorship and infrastructure downtime.",
  },
  {
    principle: "ACCOUNTABILITY & HUMAN FACTOR",
    badge: "IAS Governance · Self-Custody",
    title: "Key Hygiene & Informed Discipline",
    sessionRef: "Sessions 02 & 03 — Digital Ownership & “Discipline is the Edge”",
    analysis:
      "True Web3 digital ownership shifts security responsibility closer to the individual user—requiring strict private-key protection, collateral verification, and rational discipline against social engineering and market hype.",
  },
];

export const STUDENT_REFLECTION = {
  eyebrow: "Student Synthesis · Information Assurance & Security",
  headline: "Connecting Cloud Infrastructure, Web3 Ownership & Security Discipline",
  paragraphs: [
    "Attending the CloudChain Summit at the QCU University Auditorium reshaped how I view blockchain and Web3 as a 4th-year IT student. Before the seminar, it was easy to treat cryptocurrency, cloud engineering, and cybersecurity as separate silos. Hearing Jiro Reyes, Emmanuel Ignacio, Gilbert Lazaro, and Gerald Berongoy back-to-back revealed how tightly they interlock: AWS cloud infrastructure supplies elastic reliability, blockchain rails deliver transparent peer-to-peer settlement without a single point of failure, and Web3 empowers users with verifiable digital ownership.",
    "Through an Information Assurance and Security (IAS) lens, the most lasting takeaway was that architecture alone is never a silver bullet. Just as Gilbert Lazaro reminded everyone that “Bitcoin is not magic—discipline is the edge,” decentralized systems still depend on sound human judgment, rigorous risk management, and resilient underlying infrastructure.",
  ],
  signOff: "Carl V. Arbolado · SBIT-4F · Quezon City University",
};
