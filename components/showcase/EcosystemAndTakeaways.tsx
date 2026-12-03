"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Camera,
  Layers,
  Lock,
  Pause,
  Play,
  Server,
  ShieldAlert,
} from "lucide-react";
import {
  ECOSYSTEM_LAYERS,
  getEvidenceById,
  IAS_SECURITY_PILLARS,
  STUDENT_REFLECTION,
  TAKEAWAYS,
  type TakeawayCategory,
} from "@/data/summit-data";
import {
  CurvedHorizonRibbon,
  DiagonalTickerRibbon,
  GhostEchoHeadline,
  ScallopedCalloutCloud,
  ScriptSectionHeader,
  StarburstStamp,
} from "@/components/poster/PosterPrimitives";

interface EcosystemAndTakeawaysProps {
  onOpenLightbox: (evidenceId: string) => void;
}

const LAYER_BADGES = {
  saffron: "bg-[#F59E0B] text-[#1C1917]",
  violet: "bg-[#6D28D9] text-white",
  emerald: "bg-[#047857] text-white",
  ember: "bg-[#EA580C] text-white",
};

const CATEGORY_THEME: Record<
  TakeawayCategory,
  { badge: string; cloud: "ember" | "violet" | "emerald"; activeRow: string }
> = {
  "Crypto & Bitcoin": {
    badge: "bg-[#EA580C] text-white",
    cloud: "ember",
    activeRow: "bg-[#EA580C] text-white border-[#1C1917]",
  },
  "Web3 & Stablecoins": {
    badge: "bg-[#6D28D9] text-white",
    cloud: "violet",
    activeRow: "bg-[#6D28D9] text-white border-[#1C1917]",
  },
  "Cloud & Discipline": {
    badge: "bg-[#047857] text-white",
    cloud: "emerald",
    activeRow: "bg-[#047857] text-white border-[#1C1917]",
  },
};

export function EcosystemAndTakeaways({
  onOpenLightbox,
}: EcosystemAndTakeawaysProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TAKEAWAYS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const activeTakeaway = TAKEAWAYS[activeIdx] ?? TAKEAWAYS[0];
  const activeStyle = CATEGORY_THEME[activeTakeaway.category];
  const linkedPhoto = activeTakeaway.evidenceId
    ? getEvidenceById(activeTakeaway.evidenceId)
    : null;

  return (
    <>
      {/* =====================================================================
          SECTION 03: CONCISE 4-LAYER ARCHITECTURE STACK ("STACK")
         ===================================================================== */}
      <section id="ecosystem" className="relative w-full scroll-mt-16 overflow-hidden">
        <div className="stage-obsidian relative pt-16 sm:pt-20 pb-2">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <ScriptSectionHeader
              stepBadge="03 · ARCHITECTURE STACK"
              scriptEyebrow="Connecting All Four Talks"
              headline="Four Sessions, One Layered Stack"
              theme="dark"
            />

            <div className="relative mt-8">
              <div
                className="pointer-events-none hidden md:flex justify-center -mb-14 relative z-10"
                aria-hidden="true"
              >
                <span className="wordmark-ember-outlined text-[7.5rem] lg:text-[10rem] leading-none">
                  STACK
                </span>
              </div>

              {/* Clean Stacked Architecture Bars (Scannable in 5 Seconds!) */}
              <div className="relative z-20 space-y-3.5">
                {ECOSYSTEM_LAYERS.map((item, idx) => (
                  <motion.div
                    key={item.layer}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="print-avoid-break flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border-[3px] border-[#FAF5EC] bg-[#211D1A]/95 px-5 py-4 shadow-[0_8px_20px_rgba(0,0,0,0.4)]"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${LAYER_BADGES[item.accent]}`}
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {item.layer}
                      </span>
                      <h3
                        className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-[#FAF5EC]"
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <p className="text-xs sm:text-sm text-[#E7E5E4]/85 max-w-md">
                        {item.summary}
                      </p>
                      <span className="hidden lg:inline-flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-[#FDBA74]">
                        <Layers className="h-3 w-3" />
                        {item.speakers}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <CurvedHorizonRibbon
            ribbonText="04 · POSTER SPOTLIGHT TAKEAWAYS — SCAN ALL 10 IN 5 SECONDS — CLICK ANY SLIDE —"
            fillBelow="#FAF5EC"
            textColor="#FAF5EC"
            idSuffix="ecosystem"
            className="mt-10"
          />
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: REDESIGNED TAKEAWAYS — POSTER SPOTLIGHT + 5-SEC PLAYLIST
         ===================================================================== */}
      <section
        id="takeaways"
        className="surface-parchment-grid relative w-full scroll-mt-16 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <ScriptSectionHeader
              stepBadge="04 · 10 CORE TAKEAWAYS (SPOTLIGHT DECK)"
              scriptEyebrow="Zero Information Suffocation"
              headline="What We Learned — Spotlight Deck"
              align="left"
              theme="light"
            />

            {/* Auto-Play Presentation Button */}
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="web-only-chrome inline-flex self-start md:self-auto items-center gap-2 rounded-full border-2 border-[#1C1917] bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#1C1917] pill-tactile hover:bg-[#F3EADF] cursor-pointer"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              {autoPlay ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#EA580C]" />
                  Pause Auto-Slide
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#047857]" />
                  Auto-Play 10 Slides
                </>
              )}
            </button>
          </div>

          {/* Presentation Spotlight (7 cols) + 10-Headline Quick-Scan Playlist (5 cols) */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT 7 COLS: GIANT ACTIVE POSTER SLIDE */}
            <div className="lg:col-span-7 flex">
              <div className="stage-obsidian relative flex w-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-10 cutout-frame min-h-[430px]">
                {/* Top Slide Bar */}
                <div className="relative z-20 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${activeStyle.badge}`}
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    {activeTakeaway.category}
                  </span>
                  <span
                    className="text-xs font-bold text-[#FDBA74]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    INSIGHT {activeTakeaway.number} / 10 · {activeTakeaway.speakerTag}
                  </span>
                </div>

                {/* Animated Poster Slide Body */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTakeaway.number}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.2 }}
                    className="relative z-20 my-6"
                  >
                    {/* DS-0002 Ghosted Kinetic Echo Headline Behind Card */}
                    <GhostEchoHeadline
                      text={activeTakeaway.wordmark}
                      sizeClass="text-5xl sm:text-7xl"
                      className="items-start pl-2"
                    />

                    <div className="iso-card-3d -mt-2 relative z-20 rounded-2xl border-[3.5px] border-[#FAF5EC] bg-[#FAF5EC] p-5 sm:p-7 text-[#1C1917]">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span
                            className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#C2410C]"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            TAKEAWAY #{activeTakeaway.number}
                          </span>
                          <h3
                            className="mt-1 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-none"
                            style={{ fontFamily: "var(--font-condensed)" }}
                          >
                            {activeTakeaway.posterHeadline}
                          </h3>
                        </div>

                        {linkedPhoto ? (
                          <button
                            type="button"
                            onClick={() => onOpenLightbox(linkedPhoto.id)}
                            title={`Zoom ${linkedPhoto.title}`}
                            className="group relative hidden sm:block h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-[#1C1917] cursor-pointer"
                          >
                            <Image
                              src={linkedPhoto.src}
                              alt={linkedPhoto.title}
                              fill
                              sizes="100px"
                              className="object-cover group-hover:scale-110 transition-transform"
                            />
                            <span className="absolute bottom-1 right-1 rounded bg-black/75 p-0.5 text-white">
                              <Camera className="h-3 w-3" />
                            </span>
                          </button>
                        ) : null}
                      </div>

                      <p className="mt-3 text-base sm:text-lg font-medium leading-relaxed text-[#44403C]">
                        {activeTakeaway.oneLiner}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Controls inside Poster Stage */}
                <div className="relative z-20 flex items-center justify-between gap-3">
                  <ScallopedCalloutCloud
                    label={`#${activeTakeaway.number} KEY LESSON`}
                    variant={activeStyle.cloud}
                    tailDirection="none"
                    className="scale-75 origin-left -my-4 hidden sm:inline-flex"
                  />

                  <div className="flex items-center gap-2 ml-auto">
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveIdx(
                          (prev) => (prev - 1 + TAKEAWAYS.length) % TAKEAWAYS.length
                        );
                      }}
                      aria-label="Previous takeaway"
                      className="inline-flex items-center gap-1 rounded-full border-2 border-[#FAF5EC] bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#FAF5EC] hover:bg-[#EA580C] transition-colors cursor-pointer"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveIdx((prev) => (prev + 1) % TAKEAWAYS.length);
                      }}
                      aria-label="Next takeaway"
                      className="inline-flex items-center gap-1 rounded-full border-2 border-[#FAF5EC] bg-[#EA580C] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#C2410C] transition-colors cursor-pointer"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      Next
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 5 COLS: 5-SECOND SCANNABLE 10-HEADLINE PLAYLIST */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-white p-4 sm:p-5 sticker-diecut-dark">
              <div className="mb-2 flex items-center justify-between px-2">
                <span
                  className="text-xs font-extrabold uppercase tracking-widest text-[#78716C]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  QUICK-SCAN INDEX (ALL 10)
                </span>
                <span className="text-[11px] font-semibold text-[#C2410C]">
                  Click any headline
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                {TAKEAWAYS.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  const rowTheme = CATEGORY_THEME[item.category];
                  return (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveIdx(idx);
                      }}
                      className={`flex items-center gap-3 rounded-xl border-2 px-3 py-2 text-left transition-all cursor-pointer ${
                        isActive
                          ? `${rowTheme.activeRow} shadow-[0_3px_0_#1C1917]`
                          : "border-transparent bg-[#FAF5EC] text-[#1C1917] hover:border-[#1C1917]/30 hover:bg-[#F3EADF]"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                          isActive
                            ? "bg-black/25 text-white"
                            : "bg-[#1C1917] text-[#FAF5EC]"
                        }`}
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {item.number}
                      </span>
                      <span
                        className="truncate text-base font-extrabold uppercase tracking-wide"
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {item.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: CONCISE IAS SECURITY TRIAD & PERSONAL SYNTHESIS
         ===================================================================== */}
      <section
        id="ias-lens"
        className="relative w-full scroll-mt-16 bg-[#F3EADF] border-t-4 border-[#1C1917] py-16 sm:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="print-avoid-break stage-terracotta relative overflow-hidden rounded-3xl p-6 sm:p-10 cutout-frame">
            {/* DS-0002 Diagonal Cross-Frame Security Caution Ribbon */}
            <DiagonalTickerRibbon
              text="IAS SECURITY · ZERO SINGLE POINT OF FAILURE · VERIFY CONSENSUS"
              variant="amber"
              className="hidden sm:block absolute -right-20 bottom-6 -rotate-12 z-10 opacity-95"
            />

            <div className="hidden md:block absolute right-7 top-5 z-30 rotate-12">
              <StarburstStamp topLine="IAS" bottomLine="TRIAD" tone="violet" />
            </div>

            <div className="relative z-20 max-w-2xl text-left">
              <span
                className="inline-block rounded-full bg-[#FAF5EC] px-3 py-0.5 text-xs font-extrabold uppercase tracking-widest text-[#1C1917]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                05 · INFORMATION ASSURANCE & SECURITY (IAS) LENS
              </span>
              <h2
                className="mt-2 text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#FAF5EC] leading-none"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Security Principles Across the Summit
              </h2>
            </div>

            <div className="relative z-20 mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {IAS_SECURITY_PILLARS.map((pillar, idx) => {
                const Icon = idx === 0 ? Lock : idx === 1 ? Server : ShieldAlert;
                return (
                  <div
                    key={pillar.principle}
                    className="rounded-2xl bg-[#FAF5EC] p-5 border-[3px] border-[#1C1917] shadow-[0_6px_0_rgba(22,20,18,0.38)] transition-transform duration-300 hover:-translate-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="rounded-full bg-[#6D28D9] px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-white"
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {pillar.principle}
                      </span>
                      <Icon className="h-4 w-4 text-[#C2410C]" />
                    </div>
                    <h3
                      className="mt-2.5 text-2xl font-extrabold uppercase tracking-tight text-[#1C1917]"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-bold text-[#C2410C]">
                      {pillar.sessionRef}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                      {pillar.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Concise Poster Reflection Slide */}
          <div className="print-avoid-break mt-8 rounded-3xl bg-white p-6 sm:p-9 sticker-diecut-dark grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFEDD5] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">
                <BookOpen className="h-3.5 w-3.5" />
                {STUDENT_REFLECTION.eyebrow}
              </span>
              <h3
                className="mt-2.5 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                {STUDENT_REFLECTION.headline}
              </h3>
              <p className="mt-3 text-base sm:text-lg font-bold text-[#C2410C] leading-snug">
                {STUDENT_REFLECTION.quote}
              </p>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#44403C]">
                {STUDENT_REFLECTION.body}
              </p>
              <p
                className="mt-4 text-lg font-extrabold uppercase tracking-wider text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                — {STUDENT_REFLECTION.signOff}
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <ScallopedCalloutCloud
                label="CLOUD + WEB3 + IAS"
                sublabel="SBIT-4F REFLECTION"
                variant="ember"
                tailDirection="left"
                className="rotate-2"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
