# Design System Extension (`DS-0002`): Perspective Stagecraft, Editorial Mosaic & Deck Affordance

## 1. System Info

| Field | Value |
| :--- | :--- |
| **Name** | **CloudChain Poster-Deck System — v2.0 Perspective & Mosaic Extension (`DS-0002`)** |
| **Version** | `2.0.0` (Extends [DS-0001](./0001-creative-deck-design-system.md)) |
| **Owner** | Carl V. Arbolado (`SBIT-4F` — Quezon City University) |
| **Status** | Active — Approved for Implementation Planning |
| **Last Updated** | `2026-12-03` |
| **Problems Solved** | 1) Professor missing clickable multi-slide chapters · 2) Plain "inserted" 9-photo strip · 3) Integrating modern 3D perspective & editorial campaign poster aesthetics |
| **Updated Token Files** | [`design-tokens.json`](./tokens/design-tokens.json) · [`design-tokens.css`](./tokens/design-tokens.css) |

---

## 2. Design Principles (v2.0 Perspective & Campaign Grid Craft)

Building on `DS-0001`'s beloved **Hero Poster Stage**, version `2.0` incorporates modern **editorial campaign photography, 3D perspective planes, and physical slide-deck affordances**:

1. **Every Photo Is a Poster, Never a Thumbnail** — Never drop seminar photos into tiny generic rounded boxes. Present all `9` auditorium photographs in a **seamless `3×3` hairline campaign mosaic** where each frame has art-directed typography, lighting vignette, and a unified bottom micro-signet.
2. **Isometric & 3D Perspective Planes** — Replace flat `0deg` boxes with CSS 3D perspective (`perspective: 1200px`), diagonal two-tone tabletop shadow splits (`32deg`), and grounded contact shadows so cards feel tangible in space.
3. **Kinetic Typographic Echo & Weave** — Create modern poster energy without clutter by stacking ghosted tonal echo copies (`14%` and `7%` opacity) behind crisp white condensed headlines, or weaving foreground cutouts across tall condensed letters.
4. **Physical Deck Affordance Over Passive Pills** — Interactive multi-slide decks must *look* physically stackable: show a **5-column unclipped Speaker Progress Dock** above a **3D Peek-Ahead Slide Stack** where the next slide visibly protrudes on the right edge alongside straddling navigation paddles.
5. **Cross-Frame Architectural Ribbons** — Use angled (`-15deg` / `+11deg`) edge-to-edge ticker/caution strips sparingly on high-stakes security and risk slides (`IAS Security Lens` & `Inflation Silent Tax`) to break rectangular monotony.

---

## 3. Deconstructed Reference Mechanics (*"Modern Perspective Design"*)

From analyzing the `3×3` editorial campaign reference via `/ui-design-system`, six concrete visual mechanics translate directly into our CloudChain Summit showcase:

```mermaid
flowchart LR
    Ref["Editorial Campaign Reference\n(3x3 Perspective Grid)"] --> M1["1. Seamless 3x3 Hairline Mosaic\n(2px cream dividers, full-bleed art tiles)"]
    Ref --> M2["2. Isometric Diagonal Shadow Plane\n(32deg two-tone surface + 3D tilted card)"]
    Ref --> M3["3. Ghosted Kinetic Echo Type\n(Solid white headline + 2 tonal ghost repeats)"]
    Ref --> M4["4. Studio Horizon + Contact Shadow\n(72% floor line + elliptical ground shadow)"]
    Ref --> M5["5. Diagonal Caution / Ticker Tape\n(Angled borderless warning strips)"]
    Ref --> M6["6. Bottom-Center Micro-Signet\n(Tiny 'SBIT-4F / CLOUDCHAIN' stamp per tile)"]
```

### 3.1 Mechanic Breakdown & Token Mapping

| Mechanic | Visual Geometry | CSS / Token Implementation | Where We Apply It |
| :--- | :--- | :--- | :--- |
| **Seamless `3×3` Campaign Mosaic** | `3` cols × `3` rows, `gap: 3px` on `#FAF5EC` background; square `1:1` or `4:5` poster tiles with dramatic studio vignette overlays | `--mosaic-gap: 3px`, `--mosaic-bg: #FAF5EC`, radial ember/obsidian vignette overlays | **Replaces the plain "Live Auditorium Photo Reel"** in `01 Proof` using all `9` real photos (`1.jpg`–`9.jpg`)! |
| **Isometric Tabletop Plane & 3D Card** | Background split diagonally (`148deg`) between Warm Sand (`#F3D5B5`) and Burnt Ember (`#B43E08`), topped by a 3D perspective-tilted card | `perspective(1200px) rotateX(10deg) rotateY(-12deg) rotateZ(-2deg)` + `--shadow-isometric` | **Certificate Showcase (`01 Proof`)** & **Active Slide Visuals (`02 Slide Deck`)** |
| **Ghosted Kinetic Echo Headline** | Primary solid `#FAF5EC` condensed headline flanked above & below by `2` vertically offset outline/tonal clones (`opacity: 0.16` & `0.08`) | `.type-ghost-echo` utility using `data-echo` or stacked `aria-hidden` spans | **`04 Takeaways` Spotlight Stage** & **Mosaic Tile #4 (`TAMPER-PROOF`)** |
| **Diagonal Cross-Frame Ticker Tape** | High-contrast `#161412`-on-`#F59E0B` (or `#FAF5EC`-on-`#6D28D9`) repeating condensed uppercase tape rotated `-14deg` across corners | `--tape-angle-primary: -14deg`, `--tape-angle-secondary: 11deg` | **`05 IAS Security Lens`** (`ZERO SINGLE POINT OF FAILURE`) & **Mosaic Tile #9** |
| **Studio Horizon Floor Stage** | Clean horizontal floor line at `72%` height with subtle ambient wall glow above and dark elliptical contact shadow beneath floating objects | `.stage-studio-horizon` + `.shadow-floor-contact` | **Slide Deck Visual Stage** (makes diagrams & cutouts float above a lit studio floor!) |
| **Bottom Micro-Signet Lockup** | `9px` mono eyebrow (`SBIT-4F · QCU`) stacked over `12px` bold display (`CLOUDCHAIN '26`) centered `14px` from bottom of each poster tile | `<PosterMicroSignet />` atom | Anchors all `9` Mosaic Poster Tiles into one unified campaign wall |

---

## 4. Solving Feedback #1: Unmissable Slide-Deck Discoverability

### Why the Previous Pill Strip Failed Visually
In `v1.1`, the speaker selector used standard rounded pills (`[ 00 OPENING PROGRAM ] [ 01 JIRO REYES ] ...`) identical in shape to non-clickable metadata tags, and overflowed horizontally on smaller viewports (`3:30 PM` clipped off). A busy professor scanning vertically can easily mistake those pills for static labels and miss `12` of the `13` slides.

### The 4-Part "Unmissable Deck" Solution

1. **Replace Flat Pills with a 5-Up "Keynote Deck Dock" (Zero Clipping):**
   - A full-width `5`-column grid (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`) where **all 5 chapters are 100% visible simultaneously without horizontal scrolling**.
   - Each dock card looks unmistakably interactive:
     - **Mini Live Stage Thumbnail** on the left/top
     - **Speaker Name & Time**
     - **Explicit Slide Count Pill (`3 SLIDES` / `2 SLIDES`)**
     - **Segmented Read-Progress Bar (`━━ ━━ ━━`)** that lights up in `#EA580C` as each sub-slide is viewed!
2. **3D Perspective "Peek-Ahead" Stacked Cards (`PerspectiveSlideStack`):**
   - Using CSS `perspective: 1400px`, the active slide sits front-and-center at `z-30`, while **the next slide visibly peeks out `28px` from behind the right edge** (`scale(0.95) rotateY(-7deg)`) with a vertical glowing tab reading **`NEXT SLIDE (02/03) →`**!
   - Clicking anywhere on that peeking 3D card edge flips straight to the next slide.
3. **Oversized Straddling Side-Edge Arrow Paddles:**
   - Place high-contrast die-cut `52×52px` circular **`←` and `→` Paddles** directly straddling the **left and right vertical midpoints** of the slide frame (the universal carousel/presentation affordance every user recognizes in `< 0.5s`).
4. **Top-Right Animated "Interactive Deck" Cue:**
   - Add a tactile header indicator (`SLIDE 01 OF 13 · CLICK ARROWS OR CARDS TO PRESENT`) with a subtle gentle pulse on the `Next →` paddle until the user's first click.

---

## 5. Solving Feedback #2: Replacing the Plain Photo Reel with a `3×3` Editorial Poster Mosaic

Because we have **exactly `9` authentic auditorium photographs (`1.jpg`–`9.jpg`)**, we delete the cramped dark thumbnail bar completely and replace it with a **full-width `3×3` Campaign Poster Grid** inspired directly by the `K-CRUNCH` reference:

| Grid Cell | Photo Asset | Poster Tile Composition Style (from Reference) | Tile Headline Overlay |
| :--- | :--- | :--- | :--- |
| **Row 1 · Col 1** | `1.jpg` (SBIT-4F Auditorium Selfie) | **Interwoven Big Condensed Type** (Top-left reference style) | `PRESENT` — *In-Person at QCU Auditorium* |
| **Row 1 · Col 2** | `9.jpg` (Master Summit Cover Slide) | **Centered Portrait Stage + Floating Top Copy** (Top-center style) | *The Summit That Connected* **CLOUD & WEB3** |
| **Row 1 · Col 3** | `8.jpg` (Dr. Paculanan Opening Talk) | **Top-Bleed Angle + Clean Lower Headline** (Top-right style) | **DAY ONE MINDSET** — *Dr. Rhonnel S. Paculanan* |
| **Row 2 · Col 1** | `4.jpg` (*Tamper-Proof* Diagram Slide) | **Ghosted Kinetic Echo Type** (Middle-left `K-CRUNCH` echo style) | `TAMPER-PROOF` (with tonal ghost echoes above/below) |
| **Row 2 · Col 2** | `7.jpg` (Jiro Reyes CEO Intro Slide) | **Studio Horizon Spotlight** (Center dragon-heat style) | *Session 01* — **BLOCKCHAIN 101** |
| **Row 2 · Col 3** | `5.jpg` (Jiro Live at Podium + Senate) | **Side-Action Crop + Bold Lower-Right Stack** (Middle-right style) | **REAL POLICY** — *Senate Blockchain Act* |
| **Row 3 · Col 1** | `6.jpg` (Bitskwela Campus Tour) | **Floating Collage + Top Centered Title** (Bottom-left style) | *Nationwide* — **STUDENT BUILDERS** |
| **Row 3 · Col 2** | `3.jpg` (Stage Awarding Ceremony) | **Isometric Diagonal Tabletop Split** (Bottom-center perspective tray style!) | `VERIFIED STAGE` — *QCU Appreciation* |
| **Row 3 · Col 3** | `2.jpg` (Gilbert Lazaro *Bitcoin* Slide) | **Diagonal Cross-Corner Ticker Tape** (Bottom-right `WARNING` tape style!) | `DISCIPLINE EDGE` + Diagonal `SILENT TAX · BTC` tape |

*Every tile is interactive:* hovering tilts/zooms the poster layer smoothly, and clicking opens the high-resolution photograph in the Fullscreen Lightbox!

---

## 6. New v2.0 Design Tokens (`Perspective & Mosaic`)

Added to [`design-tokens.json`](./tokens/design-tokens.json) and [`design-tokens.css`](./tokens/design-tokens.css):

| Token Name | Value | Usage |
| :--- | :--- | :--- |
| `--perspective-stage` | `1400px` | Parent 3D camera distance for `PerspectiveSlideStack` and isometric cards |
| `--perspective-card` | `1100px` | Individual card hover/tilt perspective |
| `--transform-iso-card` | `perspective(1100px) rotateX(8deg) rotateY(-10deg) rotateZ(-1.5deg)` | Signature modern perspective angle for hero/mosaic feature frames |
| `--transform-peek-next` | `translate3d(28px, 0, -60px) rotateY(-8deg) scale(0.95)` | Right-hand peeking next slide in the Keynote Slide Theater |
| `--gradient-studio-ember` | `radial-gradient(circle at 50% 38%, #F97316 0%, #EA580C 48%, #9A3412 100%)` | Radiant studio orange-terracotta poster tile backdrop |
| `--gradient-iso-split` | `linear-gradient(148deg, #F5DEC4 0%, #F5DEC4 52%, #C2410C 52.2%, #7C2D12 100%)` | Two-tone isometric diagonal tabletop shadow plane |
| `--shadow-isometric` | `-18px 24px 36px -8px rgba(22, 20, 18, 0.45), -6px 8px 0 rgba(22, 20, 18, 0.22)` | Directional cast shadow matching the isometric light source |
| `--shadow-floor-contact` | `0 26px 24px -10px rgba(12, 8, 5, 0.65)` | Grounded studio floor contact shadow |
| `--mosaic-hairline` | `3px` | Crisp `#FAF5EC` divider width between `3×3` campaign poster tiles |

---

## 7. Component Additions (`DS-0002`)

| Tier | Component | Status | Role in v2.0 Upgrade |
| :--- | :--- | :--- | :--- |
| **Atom** | `PosterMicroSignet` | Planned | Bottom-center `SBIT-4F / CLOUDCHAIN '26` mini campaign signature inside poster tiles |
| **Atom** | `GhostEchoTitle` | Planned | Renders crisp foreground condensed type + `2` vertically offset low-opacity echo layers |
| **Atom** | `DiagonalTickerRibbon` | Planned | Angled (`-14deg` / `+11deg`) repeating warning/highlight tape strip across poster corners |
| **Molecule** | `SpeakerDockCard` | Planned | Interactive chapter card with live photo avatar, slide count badge & segmented progress bar |
| **Organism** | `EditorialPosterMosaic` | Planned | Full-width `3×3` hairline campaign wall replacing the plain 9-photo thumbnail reel |
| **Organism** | `PerspectiveSlideStack` | Planned | 3D stacked slide stage with visible peeking next slide + straddling `←` / `→` edge paddles |

---

## 8. Phased Implementation Plan

1. **Step 1 — Token & CSS Perspective Layer (`app/globals.css`):**
   - Add 3D perspective utilities (`.iso-card-3d`, `.stage-studio-ember`, `.stage-iso-split`, `.type-ghost-echo`, `.diagonal-tape`).
2. **Step 2 — Replace Photo Reel with `EditorialPosterMosaic` (`01 Proof`):**
   - Upgrade the Certificate showcase with subtle isometric 3D perspective, and replace the dark 9-box thumbnail strip with the **`3×3` Editorial Campaign Poster Grid** showcasing all `9` auditorium photos (`1.jpg`–`9.jpg`).
3. **Step 3 — Upgrade `02 Slide Deck` Discoverability (`TimelineSection.tsx`):**
   - Replace the clipped horizontal pill strip with the **5-Column Keynote Deck Dock** (with `X SLIDES` badges and `━━ ━━ ━━` read-progress bars) + wrap the slide frame in **`PerspectiveSlideStack`** (peeking 3D next card + straddling `←` / `→` side paddles).
4. **Step 4 — Perspective & Ribbon Accents on `04 Takeaways` & `05 IAS Lens`:**
   - Apply `GhostEchoTitle` to the Takeaway Spotlight Stage and `DiagonalTickerRibbon` + isometric elevation to the IAS Security Triad.
