# Design System Documentation: CloudChain Poster-Deck System

## 1. System Info

| Field | Value |
| :--- | :--- |
| **Name** | **CloudChain Poster-Deck Design System (`DS-0001`)** |
| **Version** | `1.0.0` |
| **Owner** | Carl V. Arbolado (`SBIT-4F` — Quezon City University) |
| **Status** | Active |
| **Target Mediums** | Creative `16:9` Widescreen PDF Seminar Deck + Interactive Next.js Web Showcase |
| **Last Updated** | `2026-12-03` |
| **Related Specifications** | [PRD-0001: CloudChain Summit Showcase](../prd/0001-cloudchain-summit-showcase.md) · [ADR-0001: Tech Stack & Architecture](../adr/0001-tech-stack-and-architecture.md) |
| **Exported Token Files** | [`design-tokens.json`](./tokens/design-tokens.json) · [`design-tokens.css`](./tokens/design-tokens.css) |

---

## 2. Design Principles

Traditional seminar PDFs fail visually because they stack flat, single-plane rectangular text boxes down portrait pages until content slices awkwardly across page breaks. Inspired by modern **layered editorial poster-slide craft**—while replacing fast-food consumer colors with an authoritative **Cloud, Blockchain & Security** palette—all design decisions in this system follow five core principles:

1. **Three-Plane Depth Over Flat Boxes (*Z-Axis Stagecraft*)** — Every hero section and slide layers a monumental outlined display wordmark *behind* a foreground cutout artifact (certificate, live stage photo, or conceptual totem) and *beneath* floating die-cut stickers so compositions feel dimensional and poster-crafted.
2. **Sculpted Horizon Transitions Over Hard Rules** — Sections and dual-zone slides transition across sweeping convex S-curves and arches crowned by curved SVG `<textPath>` ticker ribbons rather than flat `1px` horizontal borders.
3. **Four-Voice Typographic Choreography** — Pair four distinct font voices (*Monumental Outlined Display*, *Tight Condensed All-Caps*, *Kinetic Script Eyebrow*, and *Clean Editorial Sans*) so visual hierarchy is felt in under three seconds before reading body copy.
4. **Deliberate Negative Space & Tactile Sticker Callouts** — Keep stage copy concise (`≤ 28ch` tucked into negative-space pockets) and surface key seminar quotes, timestamps, and verification stamps inside die-cut stickers, scalloped thought/speech clouds, and starburst badges.
5. **16:9 Slide-Locked Print Integrity & WCAG AA Legibility** — Every creative spread locks cleanly onto a widescreen `16:9` presentation canvas (`1440 × 810 px` / landscape PDF slide) with zero mid-card page splits and verified WCAG 2.1 AA contrast (`≥ 4.5:1` body, `≥ 3.0:1` display).

---

## 3. Spatial Composition & Poster-Slide Mechanics (*"The Designing Way"*)

This section codifies **how** the creative PPT aesthetic works structurally—independent of color—so every slide and web section reproduces the same visual energy systematically.

### 3.1 The 5-Plane Z-Index Sandwich

Instead of placing a title above an image in a vertical flow, poster slides stack elements along the Z-axis so the **foreground subject physically overlaps the middle letters of the giant backdrop word**:

```mermaid
flowchart BT
    L0["Plane 0 (z: 0) — Atmospheric Stage Canvas\nRich dark obsidian or burnt-terracotta stage + subtle radial center spotlight"]
    L1["Plane 1 (z: 10) — Monumental Outlined Wordmark\nSingle 5–8 letter uppercase power word (SUMMIT, PROOF, WEB3, BITCOIN, CLOUD)\nspanning ~88% slide width with thick 5px cream outer stroke"]
    L2["Plane 2 (z: 20) — Foreground Hero Cutout / Artifact\nTilted (-2.5deg) 3D-framed Certificate, Auditorium Photo Polaroid, or Architecture Totem\ncentered directly OVER the middle letters of Plane 1"]
    L25["Plane 2.5 (z: 25) — Curved Horizon Arch & Ribbon Text\nConvex wave divider rising into Warm Parchment lower zone + curved SVG textPath ticker"]
    L3["Plane 3 (z: 30) — Die-Cut Stickers & Scalloped Callout Clouds\n4px cream-bordered vector badges, starburst stamps & speech clouds\nperched on display letter shoulders or flanking the focal cutout"]
    L4["Plane 4 (z: 40) — Corner Chrome & Tucked Micro-Copy\nTop-left chunky mark + top-right pill chips + 3-line condensed blurb tucked left"]

    L0 --> L1 --> L2 --> L25 --> L3 --> L4
```

### 3.2 Asymmetric Anchor Map (Upper Stage Anatomy)

| Zone | Placement | Compositional Role | Seminar Portfolio Application |
| :--- | :--- | :--- | :--- |
| **Top-Left Brand Mark** | `top: 40px; left: 48px` | Short, ultra-bold display wordmark anchoring the slide corner | `CLOUDCHAIN` or `QCU · IAS` |
| **Top-Right Pill Cluster** | `top: 40px; right: 48px` | Two crisp `9999px` pill chips providing slide context & metadata | `[ SBIT-4F ]` + `[ SLIDE 01 / 08 ≡ ]` |
| **Backdrop Power Word** | Upper-center (`y: 18%–46%`) | `140px–176px` all-caps display word with `5px` cream outline; partially occluded in the middle, still gestalt-readable | `SUMMIT`, `PROOF`, `CRYPTO`, `RAILS`, `BITCOIN`, `CLOUD` |
| **Left Negative-Space Blurb** | Mid-left (`left: 48px; max-width: 28ch`) | Tightly leaded (`1.15`), uppercase condensed summary tucked cleanly beneath the first two giant letters | *"HELD SEPT 23, 2026 AT QCU AUDITORIUM — FOUR INDUSTRY TALKS ON WEB3, BITCOIN & AWS CLOUD."* |
| **Center Hero Cutout** | Dead-center (`width: 34%–42%`) | Tilted (`-2deg` to `-3.5deg`) focal proof object breaking across the giant wordmark | Official signed Certificate card, live `2.jpg` stage photo frame, or `100 ≠ 100` visual |
| **Right Shoulder Sticker** | Overlapping penultimate/final giant letter | High-contrast die-cut icon/emblem with `4px` cream stroke perched playfully on the letterform | Verified AWS Builder shield, Bitcoin node badge, or QCU SBIT-4F crest |
| **Lower-Right Callout Cloud** | Overlapping bottom-right edge of focal cutout | Scalloped thought/speech cloud or angled sticker stamp with trailing mini-dots | `"DISCIPLINE IS THE EDGE"`, `"VERIFIED ATTENDANCE"`, or `"4 SPEAKERS · 3 HRS"` |

### 3.3 Curved Horizon Divider & Dual-Surface Reveal

- **The Arch Transition:** At `66%–72%` of slide height on cover/section slides, a smooth single-crest convex SVG arch rises from the bottom corners (`y: 88%`) toward the center crest (`y: 68%`), transitioning into the **Warm Editorial Parchment (`#FAF5EC`)** lower surface.
- **Curved Ticker Ribbon (`<textPath>`):** Riding `14px` above the arch seam inside the dark/saturated upper stage, bold condensed uppercase text follows the exact SVG cubic bezier curve (`CRYPTOCURRENCY · WEB3 OWNERSHIP · STABLECOIN RAILS · CLOUD INFRASTRUCTURE`).
- **Script-to-Condensed Title Lockup:** Directly beneath the arch crest on the Warm Parchment zone, a slanted **Script Eyebrow** (`font-script`, rotated `-3deg`, e.g., *`What Happened & What We Learned`*) overlaps slightly (`margin-bottom: -6px`) onto a bold **Condensed Display Headline** (`CLOUDCHAIN SUMMIT PORTFOLIO`).

---

## 4. Color Palette

> **Palette Independence Rule:** Per system requirements, this design system **strictly excludes** the sky-blue and mustard-yellow fast-food palette of the compositional reference. Instead, it establishes an original **CloudChain Ember, Obsidian Ink, Web3 Royal Violet & Warm Parchment** palette derived algorithmically via `design_token_generator.py` (`--style playful`) and anchored in the official AWS Student Builder Group – QCU certificate.

### 4.1 Brand & Accent Colors

| Token Name | Hex | RGB | Role in Poster-Deck Compositions |
| :--- | :--- | :--- | :--- |
| **Primary (`primary-500`)** | `#EA580C` | `rgb(234, 88, 12)` | **AWS CloudChain Blaze** — Monumental backdrop letter fill on dark stages, primary action pills, active timeline highlights |
| **Primary Deep (`primary-600`)** | `#C2410C` | `rgb(194, 65, 12)` | **Terracotta Action** — High-contrast badge fills with crisp `#FFFFFF` text, hover states |
| **Secondary (`secondary-600`)** | `#6D28D9` | `rgb(109, 40, 217)` | **Web3 Royal Violet** — Scalloped callout clouds, decentralized/IAS security stickers, secondary tags |
| **Accent Emerald (`accent-emerald`)** | `#047857` | `rgb(4, 120, 87)` | **Verified Emerald** — Official certificate verification stamps, positive market-discipline indicators |
| **Accent Saffron (`accent-saffron`)** | `#D97706` | `rgb(217, 119, 6)` | **Saffron Foil** — Starburst stamps (`EST. 2014`, `SEPT 23`), highlight underlines on dark stages |

### 4.2 Poster Stage & Surface Canvases

| Token Name | Hex | Usage |
| :--- | :--- | :--- |
| `surface-stage-obsidian` | `#161412` | Primary dramatic upper-stage canvas (radial warm glow `#292018` at focal center) |
| `surface-stage-terracotta` | `#9A3412` | Alternate vibrant keynote stage canvas (radial `#C2410C` spotlight behind focal cutouts) |
| `surface-parchment` | `#FAF5EC` | Warm cream lower-wave zone & structured editorial reading slides (replaces sterile pure white) |
| `surface-parchment-warm` | `#F3EADF` | Subtle nested bento/card wells inside parchment slides |
| `surface-card` | `#FFFFFF` | Elevated note cards, pill chips, and die-cut sticker outer stroke (`#FAF5EC` / `#FFFFFF`) |

### 4.3 Warm Stone Neutrals

| Token Name | Hex | Usage |
| :--- | :--- | :--- |
| `neutral-900` | `#1C1917` | Primary ink for headings, condensed titles, and hard sticker drop-shadows |
| `neutral-700` | `#44403C` | Default seminar note body copy on parchment and white cards |
| `neutral-500` | `#78716C` | Metadata captions, speaker affiliations, slide counters |
| `neutral-200` | `#E7E5E4` | Subtle card borders and structural hairlines on reading slides |
| `neutral-50` | `#FAFAF9` | Crisp highlight surface inside interactive comparison widgets |

### 4.4 Semantic Colors

| Name | Base Hex | Contrast Text | Usage |
| :--- | :--- | :--- | :--- |
| **Success** | `#047857` | `#FFFFFF` | Verified certificate proof, *"Best Time to Buy"* discipline callouts |
| **Warning** | `#B45309` | `#FFFFFF` | Inflation purchasing-power erosion alerts (`100 Today ≠ 100 Future`) |
| **Error** | `#DC2626` | `#FFFFFF` | *"Worst Time to Buy (Crowd FOMO)"* & single-point-of-failure risk indicators |
| **Info** | `#6D28D9` | `#FFFFFF` | Web3 architecture notes, IAS CIA-Triad security lens badges |

### 4.5 Accessibility & Verified WCAG 2.1 Contrast Matrix

All foreground/background pairings were verified mathematically using relative luminance formulas (`(L1 + 0.05) / (L2 + 0.05)`):

| Pairing | Foreground | Background | Ratio | WCAG Rating |
| :--- | :--- | :--- | :--- | :--- |
| Editorial Body Ink on Warm Parchment | `#1C1917` | `#FAF5EC` | **16.10 : 1** | **AAA** (Normal & Large) |
| Secondary Note Copy on Warm Parchment | `#44403C` | `#FAF5EC` | **9.46 : 1** | **AAA** (Normal & Large) |
| Cream Stage Type / Ribbon on Obsidian Stage | `#FAF5EC` | `#161412` | **16.92 : 1** | **AAA** (Normal & Large) |
| Cream Stage Type / Ribbon on Terracotta Stage | `#FAF5EC` | `#9A3412` | **6.73 : 1** | **AA / AAA Large** |
| CloudChain Blaze Display on Obsidian Stage | `#EA580C` | `#161412` | **5.16 : 1** | **AA** (Large & Monumental Display) |
| White Label on Web3 Royal Violet Callout Cloud | `#FFFFFF` | `#6D28D9` | **7.10 : 1** | **AAA** (Normal & Large) |
| White Label on Verified Emerald Stamp | `#FFFFFF` | `#047857` | **5.48 : 1** | **AA** (Normal & Large) |
| White Label on Terracotta Action Pill | `#FFFFFF` | `#C2410C` | **5.18 : 1** | **AA** (Normal & Large) |

---

## 5. Typography Scale & Multi-Voice Hierarchy

### 5.1 Four-Voice Font Family Stack

- **Voice 1 — Monumental Display (`--font-display`):** `'Archivo Black', 'Syne', sans-serif` — Chunky, ultra-heavy geometric uppercase letterforms used for Plane 1 outlined backdrop words and top-left deck marks.
- **Voice 2 — Condensed Poster Sans (`--font-condensed`):** `'Barlow Condensed', 'Oswald', sans-serif` — Tall, tight-tracking bold uppercase used for tucked stage blurbs, curved SVG wave ribbons, pill navigation chips, and slide headlines.
- **Voice 3 — Kinetic Script Accent (`--font-script`):** `'Kaushan Script', 'Caveat', cursive` — Energetic brush script slanted `-4deg` used strictly as 2–4 word human eyebrows above condensed section titles (never for full sentences).
- **Voice 4 — Editorial Body Sans (`--font-sans`):** `'Plus Jakarta Sans', 'Poppins', system-ui, sans-serif` — Clean, open-counter sans-serif ensuring zero-fatigue academic grading across all seminar notes and IAS reflections.
- **Technical Monospace (`--font-mono`):** `'JetBrains Mono', monospace` — Used for chronological timestamps (`1:00 PM – 4:00 PM`), slide indices (`01 / 08`), and cryptographic/IAS tags.

### 5.2 Modular Type Scale (`1.25x` Major Third + Poster Stage Extensions)

| Token / Style | Desktop / Slide (`1440px`) | Fluid Web Clamp | Weight | Line Height | Tracking | Primary Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Stage Wordmark** | `168px` (`10.5rem`) | `clamp(4.5rem, 13.5vw, 10.5rem)` | `900` | `0.86` | `-0.03em` | Plane 1 giant outlined background power word (`SUMMIT`, `BITCOIN`) |
| **Display (`5xl`)** | `61px` (`3.81rem`) | `clamp(2.25rem, 1.2rem + 3.2vw, 3.81rem)` | `800` | `1.05` | `-0.01em` | Lower-wave condensed poster headline |
| **H1 (`4xl`)** | `49px` (`3.06rem`) | `clamp(1.85rem, 1rem + 2.2vw, 3.06rem)` | `800` | `1.10` | `0.01em` | Slide main title on editorial deep-dive spreads |
| **H2 (`3xl`)** | `39px` (`2.44rem`) | `clamp(1.5rem, 1rem + 1.5vw, 2.44rem)` | `700` | `1.15` | `0.02em` | Speaker session title & curved wave ribbon headline |
| **Script Eyebrow (`2xl`)** | `31px` (`1.94rem`) | `clamp(1.35rem, 1rem + 1vw, 1.94rem)` | `400` | `1.10` | `0` | Slanted brush-script accent perched above `Display` / `H1` |
| **Callout / H3 (`xl`)** | `25px` (`1.56rem`) | `1.5625rem` | `700` | `1.20` | `0.03em` | Scalloped speech-cloud quotes & tucked uppercase stage blurbs |
| **Card Title (`lg`)** | `20px` (`1.25rem`) | `1.25rem` | `700` | `1.30` | `-0.01em` | Takeaway card titles, IAS security pillar headers |
| **Body (`base`)** | `16px` (`1.00rem`) | `clamp(0.95rem, 0.9rem + 0.2vw, 1.05rem)` | `400` | `1.55` | `0` | Core seminar session bullets and personal reflection |
| **Body Small (`sm`)** | `13px` (`0.81rem`) | `0.8125rem` | `600` | `1.40` | `0.04em` | Pill navigation labels, photo evidence captions, speaker roles |
| **Caption (`xs`)** | `11px` (`0.69rem`) | `0.6875rem` | `700` | `1.35` | `0.10em` | Starburst stamp micro-labels (`SEPT 23 · QCU`), signatory titles |

### 5.3 Outlined Backdrop Text Treatment

To replicate the crisp thick-bordered backdrop lettering without stroke-bleed eating inside the glyph counters, apply CSS `paint-order: stroke fill`:

```css
.monumental-wordmark {
  font-family: var(--font-display);
  font-size: var(--font-size-stage-wordmark);
  line-height: 0.86;
  text-transform: uppercase;
  color: var(--color-primary-500);
  -webkit-text-stroke: 10px var(--surface-sticker-outline);
  paint-order: stroke fill; /* Keeps outer stroke crisp without thinning inner letterforms */
  filter: drop-shadow(0 10px 0 rgba(22, 20, 18, 0.35));
}
```

---

## 6. Spacing, 8pt Grid & 16:9 Slide Canvas System

### 6.1 Base `4px` / `8pt` Spacing Tokens

| Token | Value | Usage |
| :--- | :--- | :--- |
| `space-1` (`xs`) | `4px` | Inline badge icon gaps, tight eyebrow offsets |
| `space-2` (`sm`) | `8px` | Pill chip internal vertical padding, compact tag clusters |
| `space-3` | `12px` | Bullet list item vertical rhythm |
| `space-4` (`md`) | `16px` | Compact takeaway card padding |
| `space-5` | `20px` | Standard bento card padding |
| `space-6` (`lg`) | `24px` | 12-column slide grid gutter |
| `space-7` | `32px` | Inter-card group spacing |
| `space-8` (`xl`) | `40px` | Vertical slide safe-zone padding (`top` / `bottom`) |
| `space-9` | `48px` | Horizontal slide safe-zone padding (`left` / `right`) |
| `space-12` (`2xl`) | `72px` | Web section vertical breathing room |

### 6.2 Widescreen `16:9` Slide Geometry (`PDF` & Presentation Mode)

Every PDF page is engineered as a **true `16:9` widescreen presentation slide (`1440 × 810 px`)** rather than a reflowed portrait document:

- **Canvas Dimensions:** `1440px × 810px` (`@page { size: 15in 8.4375in; margin: 0; }`)
- **Safe Content Frame:** `1344px × 730px` (`48px` left/right margin, `40px` top/bottom margin); background canvases and curved SVG waves bleed `100%` edge-to-edge.
- **12-Column Grid:** `12` equal columns with `24px` gutters.
- **Two Canonical Slide Split Proportions:**
  1. **Poster Stage Split (`68% Upper Stage / 32% Lower Parchment Arch`):** Used for Cover, Proof Showcase, and Major Theme Opener slides.
  2. **Editorial Split-Stage (`38% Left Poster Rail / 62% Right Parchment Bento`):** Used for dense Speaker Session breakdowns (e.g., Stablecoin Collateral + 5 Use Cases, or 10 Takeaways) so heavy creative flair coexists with complete, un-truncated academic notes.

---

## 7. Borders, Elevation & Sticker Physics

| Token | Value | Visual Purpose |
| :--- | :--- | :--- |
| `border-sticker` | `4px solid #FAF5EC` | Die-cut white/cream sticker outline around badges, mascot icons, and callout clouds |
| `border-cutout` | `5px solid #FAF5EC` | Polaroid / certificate showcase frame border overlapping giant backdrop letters |
| `radius-default` | `16px` | Standard bento note cards |
| `radius-lg` | `24px` | Framed photo cutouts and speaker spotlight containers |
| `radius-full` | `9999px` | Top-right navigation/metadata pills and filter chips |
| `shadow-sticker` | `0 6px 0 rgba(22,20,18,0.28), 0 14px 24px rgba(22,20,18,0.20)` | Tactile hard-offset + soft ambient shadow making stickers pop off the slide |
| `shadow-cutout` | `0 28px 54px -12px rgba(22,20,18,0.48)` | Deep stage elevation separating Plane 2 hero cutouts from Plane 1 backdrop letters |
| `tilt-left` / `tilt-right` | `-3deg` / `+3.5deg` | Controlled organic rotation preventing rigid boxy stiffness |

---

## 8. Component Library

### 8.1 Component Status Legend
- **Stable** — Token-mapped, accessible, ready for Next.js + PDF implementation
- **Beta** — Interactive web-only enhancement (gracefully static in PDF export)

### 8.2 Atomic Component Inventory

| Tier | Component | Status | Description | Variants & Tokens |
| :--- | :--- | :--- | :--- | :--- |
| **Atom** | `MonumentalWordmark` | Stable | Giant outlined uppercase backdrop word (`Plane 1`) | `ember-on-obsidian`, `parchment-on-terracotta`, `obsidian-outline-on-parchment` |
| **Atom** | `PillChip` | Stable | Top-corner metadata & slide counter pill (`radius-full`) | `parchment-solid`, `ember-solid`, `outline-glass` |
| **Atom** | `ScriptEyebrow` | Stable | Slanted (`-4deg`) brush-script accent lead-in | `ember`, `violet`, `parchment` |
| **Atom** | `StarburstStamp` | Stable | 12-point vector starburst seal for dates & milestones | `saffron` (`SEPT 23, 2026`), `emerald` (`VERIFIED`), `violet` (`IAS LENS`) |
| **Atom** | `StickerIconBadge` | Stable | Die-cut emblem with `4px` cream border perched on giant letters | `aws-cloud`, `bitcoin-node`, `web3-shield`, `qcu-crest` |
| **Molecule** | `ScallopedCalloutCloud` | Stable | Thought/speech cloud with `4px` cream stroke + trailing bubbles | `violet` (*Speaker Pull-Quote*), `ember` (*Key Metric*), `emerald` (*Takeaway*) |
| **Molecule** | `TiltedCutoutFrame` | Stable | Angled (`-2.5deg`) showcase frame with `shadow-cutout` overlapping Plane 1 | `certificate-3d`, `auditorium-polaroid`, `stage-capture` |
| **Molecule** | `TuckedStageBlurb` | Stable | `28ch` condensed uppercase summary block for stage negative space | `on-dark`, `on-parchment` |
| **Molecule** | `PurchasingPowerMeter` | Stable | Visual bar comparison (`100 Today ≠ 100 Future` silent-tax graphic) | `nominal-100` vs `eroded-59` |
| **Molecule** | `TakeawayStickerCard` | Stable | Numbered (`01`–`10`) editorial card with die-cut corner index badge | `crypto`, `web3`, `cloud-discipline` |
| **Organism** | `CurvedHorizonRibbon` | Stable | Full-bleed SVG convex arch divider + `<textPath>` condensed ticker | `obsidian-to-parchment`, `terracotta-to-parchment` |
| **Organism** | `LayeredPosterStage` | Stable | Complete 5-plane Z-index hero stage container | `cover-hero`, `section-opener` |
| **Organism** | `SplitKeynoteSpread` | Stable | `38%` Poster Stage Rail + `62%` Parchment Structured Notes Grid | `obsidian-rail`, `terracotta-rail` |
| **Organism** | `FeedbackReactionWall` | Beta | 1-click visitor reaction pills + Neon PostgreSQL comment drawer | `web-only` (`display: none` in `@media print`) |

---

## 9. Creative 8-Slide PDF & Web Blueprint (*Applied to CloudChain Summit*)

To ensure the exported PDF feels like a **bespoke creative presentation deck** while retaining 100% of Carl V. Arbolado's seminar documentation, every slide maps to a deliberate poster archetype:

| Slide # | Backdrop Wordmark | Archetype | Focal Cutout (`Plane 2`) & Callout Stickers (`Plane 3`) | Complete Seminar Content Covered |
| :--- | :--- | :--- | :--- | :--- |
| **01** | `SUMMIT` | **Poster Cover Stage** (`68/32` Arch) | Tilted 3D Certificate of Appreciation overlapping `SUMMIT` + `VERIFIED · SBIT-4F` scalloped cloud + `SEPT 23, 2026` starburst + curved horizon ribbon | Event title, Carl V. Arbolado (`SBIT-4F`), QCU Auditorium, 1:00–4:00 PM, AWS Student Builder Group organizers |
| **02** | `PROOF` | **Dual-Polaroid Stage** (`68/32` Arch) | Overlapping tilted photo cutouts (`1.jpg` Auditorium selfie + `2.jpg` Live stage lecture) + 3 Official Signatory verification stamps along lower parchment | Full certificate authentication (*Badilla, Dr. Paculanan, Espinosa*) + captioned visual attendance evidence |
| **03** | `CRYPTO` | **Split-Stage Keynote** (`38/62`) | Left dark stage with giant vertical/cropped `CRYPTO` + Bitskwela internship cloud callout; Right parchment bento | **Opening Program** (Invocation, Dr. Paculanan, Sir Bucaling, Giveaway) + **Speaker 1: Jiro Reyes** (P2P digital value, Bitskwela & student internships) |
| **04** | `WEB3` | **Split-Stage Keynote** (`38/62`) | Left terracotta stage with `WEB3` + *"Traditional payments can be slow & expensive"* speech cloud; Right parchment matrix | **Speaker 2: Emmanuel Ignacio** — 4 Web3 Pillars, Coins.ph (`Est. 2014` starburst), Payment Rails, Stablecoins (4 Features, Fiat vs. Commodity backing, 5 Use Cases) |
| **05** | `BITCOIN` | **Poster Spotlight Stage** (`55/45` Arch) | `2.jpg` Live *"Bitcoin Beyond the Hype"* stage photo overlapping `BITCOIN` + `"DISCIPLINE IS THE EDGE"` violet callout cloud; Lower parchment hosts `100 Today ≠ 100 Future` meter | **Speaker 3: Gilbert "Tito G" Lazaro** — BTC as asset + decentralized validator network, inflation as a silent tax, Spot Bitcoin ETFs, Best vs. Worst time to buy |
| **06** | `CLOUD` | **Architecture Stage** (`45/55` Wave) | Isometric `Cloud → Apps → Web3` flow totem overlapping `CLOUD` + `NO SINGLE POINT OF CONTROL` badge; Lower 4-Layer Ecosystem Stack | **Speaker 4: Gerald Berongoy** (AWS compute/storage/network + Decentralized Ideal) + **4-Layer Ecosystem Synthesis** connecting all 4 talks |
| **07** | `LEARNED` | **Editorial Poster Grid** (Parchment Canvas) | Top banner with outlined `LEARNED` + category sticker legend; crisp `2 × 5` numbered `TakeawayStickerCard` grid (`01`–`10`) | All **10 Official Summit Takeaways** presented in full with zero hidden tabs or truncated text |
| **08** | `TRUST` | **IAS Security & Synthesis Finale** | Left/top `TRUST` stage + CIA-Triad shield stickers (`Integrity`, `Availability`, `Accountability`); Lower signed reflection card | **IAS Security Lens** (Consensus integrity, AWS+Web3 resilience, human self-custody discipline) + **Carl V. Arbolado's Personal Reflection** |

---

## 10. Usage Guidelines

### Do
- **Overlap deliberately on hero stages:** Always let the Plane 2 focal cutout overlap `15%–30%` of the Plane 1 monumental backdrop word so depth feels intentional and poster-grade.
- **Keep giant backdrop words short (`4–8` letters):** Use punchy nouns (`SUMMIT`, `PROOF`, `CRYPTO`, `WEB3`, `BITCOIN`, `CLOUD`, `TRUST`) so letterforms stay huge and recognizable even when partially occluded.
- **Pair dark/terracotta stages with warm parchment (`#FAF5EC`) reading zones:** Put dense multi-bullet seminar notes on high-contrast parchment/white surfaces (`16.1:1` contrast) rather than cramming long paragraphs over busy stage backgrounds.
- **Use die-cut `4px` cream outlines on floating stickers:** Ensure badges and scalloped callout clouds cleanly separate from whatever letterform or photo they overlap.
- **Lock PDF export to `16:9` landscape slides:** Use `break-after: page` and fixed `16:9` aspect containers in `@media print` so every PDF page looks like an intentional presentation slide.

### Do Not
- **Do NOT copy the reference image's blue-and-yellow palette:** Never introduce `#0B57A4` sky blue or `#FFCC32` fast-food yellow; stick strictly to the CloudChain Ember, Obsidian, Web3 Violet, Emerald, and Warm Parchment tokens.
- **Do NOT set body paragraphs in `Archivo Black` or `Kaushan Script`:** Reserve display and script fonts strictly for backdrop words, short headlines, and `2–4` word eyebrows.
- **Do NOT tilt reading paragraphs:** Apply `-3deg` / `+3.5deg` tilts *only* to photo cutouts, stickers, starburst stamps, and script eyebrows—keep multi-line educational cards at `0deg` for effortless professor grading.
- **Do NOT hide seminar content behind click-only modals:** Both scrolling web viewers and static PDF readers must see 100% of notes, photos, certificate details, and takeaways immediately.

---

## 11. Developer Handoff & Next.js / Tailwind v4 Integration

### 11.1 Token Consumption in `app/globals.css` (Next.js App Router + Tailwind v4)

Import [`docs/design-system/tokens/design-tokens.css`](./tokens/design-tokens.css) or map the tokens directly inside Tailwind v4's `@theme inline` block alongside widescreen PDF print rules:

```css
@import "tailwindcss";
@import "../docs/design-system/tokens/design-tokens.css";

@theme inline {
  --color-ember-500: var(--color-primary-500);
  --color-ember-600: var(--color-primary-600);
  --color-violet-600: var(--color-secondary-600);
  --color-stage-obsidian: var(--surface-stage-obsidian);
  --color-stage-terracotta: var(--surface-stage-terracotta);
  --color-parchment: var(--surface-parchment);
  --font-display: var(--font-display);
  --font-condensed: var(--font-condensed);
  --font-script: var(--font-script);
  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);
}

/* Creative 16:9 PPT-Style PDF Export Rules */
@media print {
  @page {
    size: 15in 8.4375in; /* Exact 16:9 Widescreen Slide (1440x810 @ 96dpi) */
    margin: 0;
  }

  html, body {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    background: var(--surface-parchment);
  }

  .deck-slide {
    width: 15in;
    height: 8.4375in;
    overflow: hidden;
    break-after: page;
    break-inside: avoid;
  }

  .web-only-chrome {
    display: none !important;
  }
}
```

### 11.2 Validation & Handoff Checklist

- [x] **Palette Independence Verified:** Zero sky-blue/canary-yellow reference colors; authentic CloudChain Ember (`#EA580C`), Obsidian (`#161412`), Web3 Violet (`#6D28D9`), Emerald (`#047857`), and Parchment (`#FAF5EC`) scale defined.
- [x] **Compositional Grammar Codified:** 5-plane Z-index sandwich, outlined backdrop wordmark (`paint-order: stroke fill`), foreground cutout overlap, scalloped callout clouds, tucked micro-copy, and curved `<textPath>` wave dividers documented.
- [x] **Tokens Exported:** [`design-tokens.json`](./tokens/design-tokens.json) and [`design-tokens.css`](./tokens/design-tokens.css) generated and aligned.
- [x] **WCAG 2.1 AA/AAA Verified:** All text and badge color pairs tested (`5.16:1` minimum up to `16.92:1`).
- [x] **Dual Web + 16:9 PDF Slide Architecture Defined:** Ready for Next.js implementation and 1-to-1 creative PDF generation.

---

## 12. Contribution & Evolution Process

1. **Check Existing Archetypes:** Before introducing a new slide layout, verify whether `LayeredPosterStage` (`68/32` Arch) or `SplitKeynoteSpread` (`38/62` Rail) satisfies the content density.
2. **Token-First Styling:** Never hardcode hex colors, random rotation angles, or ad-hoc drop shadows in JSX—always reference `--color-*`, `--shadow-sticker`, `--shadow-cutout`, and `--tilt-*` tokens.
3. **Print-Slide Verification:** Every visual change must be verified in both responsive browser viewports (`375px` mobile → `1440px` desktop) and `16:9` Chromium PDF print preview (`@media print`) to ensure zero clipped stickers or page-break spillover.
