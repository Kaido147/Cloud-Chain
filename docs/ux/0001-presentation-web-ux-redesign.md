# UX Research & Redesign Synthesis: Presentation-First Web Experience (`UX-0001`)

- **Author:** Carl V. Arbolado (`SBIT-4F`) — UX Synthesis via `/ux-researcher-designer`
- **Date:** `2026-12-03`
- **Branch:** `dev`
- **Related Specs:** [DS-0001: Poster-Deck Design System](../design-system/0001-creative-deck-design-system.md) · [PRD-0001](../prd/0001-cloudchain-summit-showcase.md)

---

## 1. Research Coding & Pain-Point Diagnosis

Following **Workflow 4 (Synthesize Research)** and **Workflow 2 (Journey Mapping)** from `ux-researcher-designer`, walkthrough feedback on `v1` surfaced two critical cognitive-load bottlenecks:

| Tag | Section | Observed Friction | Cognitive Root Cause | Severity |
| :--- | :--- | :--- | :--- | :--- |
| `[LIKE]` | **Hero Stage** | Strong emotional hook; layered `SUMMIT` wordmark + tilted certificate + scalloped cloud immediately feels creative and memorable. | High visual-to-text ratio (`< 30` words above the fold) + clear 3-plane depth. | Keep (`Baseline`) |
| `[PAIN]` | **02 Chronology** | *"In one box there are so many happening."* Speaker cards stacked summary + 4 long bullets + spotlight + sub-grids (pillars, collateral, features, uses) simultaneously. | Violates presentation **1-Idea-Per-Slide** rule; exceeds working memory (`> 12` competing text blocks inside a single viewport). | **4 — Critical** |
| `[PAIN]` | **04 Takeaways** | *"I feel suffocated on information; as a professor I will just pass by this."* | **Wall-of-Cards Fatigue:** `10` uniform multi-sentence boxes (`~400` words) trigger banner blindness during a 60-second grading pass. | **4 — Critical** |
| `[SCOPE]` | **Architecture** | Pivot from Neon DB backend to **100% Static Frontend** while keeping all buttons interactive and integrating `9` authentic auditorium photos (`1.jpg`–`9.jpg`). | Eliminates cold-start/backend complexity while keeping tactile client-side micro-interactions. | Architectural |

---

## 2. Primary Persona Journey Map (Grading Professor — 90-Second Review)

| Stage | 1. Land & Verify (`0–15s`) | 2. Flip Through Keynotes (`15–55s`) | 3. Scan Takeaways (`55–75s`) | 4. Assess IAS & React (`75–90s`) |
| :--- | :--- | :--- | :--- | :--- |
| **Action** | Views `SUMMIT` hero, inspects Certificate & 9-photo filmstrip | Clicks through 5 event chapters & visual sub-slides (`←` / `→`) | Scans 10-headline playlist & clicks standout takeaways on the spotlight stage | Reads concise CIA-Triad cards, reflection, and taps a reaction sticker |
| **Target Emotion** | Impressed & assured (`5/5`) | Curious & unhurried (`5/5`) | Effortless clarity (`5/5`) | Satisfied & ready to grade (`5/5`) |
| **Design Rule** | Immediate visual proof (`1.jpg`–`9.jpg`) | **Max 1 concept + 1 photo/widget + ≤ 3 short bullets per slide** | **Poster Spotlight Stage + 1-Line Scannable Playlist** | Concise 2-sentence security cards + static `localStorage` reactions |

---

## 3. Redesign Patterns ("Presentation + Website Combined")

1. **02 Chronology → Interactive `16:9` Keynote Slide Theater:**
   - Replaces the tall scrolling mega-boxes with a **single widescreen presentation stage**.
   - **Top Chapter Tabs:** Switch instantaneously between `Opening` and Speakers `01`–`04`.
   - **Focused Sub-Slides (`Slide 1 / 3`):** Multi-part talks (like Jiro Reyes's Blockchain 101 + Senate Act + Bitskwela, or Emmanuel Ignacio's Web3 Pillars + Payment Rails + Stablecoins) are split into **2–3 airy, visual slides** paired directly with authentic auditorium photos (`2.jpg`–`9.jpg`) and keyboard arrow navigation (`←` / `→`).
2. **04 Takeaways → Poster Spotlight Deck + 10-Headline Playlist:**
   - **Left Stage (Poster Spotlight):** Displays **one featured takeaway at presentation scale** (giant outlined number, bold condensed poster headline, scalloped category cloud, and one crisp takeaway sentence).
   - **Right Rail (Scannable 10-Item Playlist):** Lists all `10` takeaways as compact, single-line clickable titles so a professor can scan all 10 concepts in **under 5 seconds** and click any item to project it onto the stage.
3. **9-Photo Visual Evidence Integration (`assets/pictures/1.jpg` – `9.jpg`):**
   - Maps every real photograph taken inside QCU Auditorium directly into the matching presentation slide (Opening `8.jpg`/`9.jpg`, Jiro Reyes `3.jpg`–`7.jpg`, Gilbert Lazaro `2.jpg`, Auditorium Attendance `1.jpg`) plus an interactive filmstrip & fullscreen Lightbox.
