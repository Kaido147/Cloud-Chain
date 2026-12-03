"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Cloud,
  Coins,
  Cpu,
  Globe,
  Sparkles,
  TrendingDown,
} from "lucide-react";
import {
  CLOUD_WEB3_FLOW,
  OPENING_PROGRAM,
  SPEAKER_SESSIONS,
  STABLECOIN_MATRIX,
} from "@/data/summit-data";
import {
  ScallopedCalloutCloud,
  ScriptSectionHeader,
  StarburstStamp,
} from "@/components/poster/PosterPrimitives";

interface TimelineSectionProps {
  onOpenLightbox: (evidenceId: string) => void;
}

const INFLATION_PRESETS = [
  { years: 5, realValue: 76, label: "5 Years" },
  { years: 10, realValue: 59, label: "10 Years" },
  { years: 15, realValue: 45, label: "15 Years" },
] as const;

export function TimelineSection({ onOpenLightbox }: TimelineSectionProps) {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 30%"],
  });
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const [selectedYears, setSelectedYears] = useState<5 | 10 | 15>(10);
  const activeInflation =
    INFLATION_PRESETS.find((p) => p.years === selectedYears) ??
    INFLATION_PRESETS[1];

  return (
    <section
      id="chronology"
      className="surface-parchment-grid relative w-full scroll-mt-16 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScriptSectionHeader
          stepBadge="02 · SCROLL-LINKED EVENT CHRONOLOGY (1:00 PM – 4:00 PM)"
          scriptEyebrow="What Happened at QCU Auditorium"
          headline="Four Keynotes, One Connected Narrative"
          description="Follow the summit chronologically from the ceremonial opening through all four industry talks. Each session pairs a layered poster stage rail with structured, un-truncated seminar notes."
          theme="light"
        />

        {/* Scroll-Linked Vertical Timeline Container */}
        <div ref={timelineRef} className="relative mt-14 pl-0 md:pl-12">
          {/* Sticky Vertical Track (Desktop) */}
          <div
            className="web-only-chrome hidden md:block absolute left-4 top-4 bottom-4 w-1.5 rounded-full bg-[#1C1917]/12 overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleY: railScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-[#EA580C] via-[#6D28D9] to-[#047857]"
            />
          </div>

          <div className="space-y-12 sm:space-y-16">
            {/* ===============================================================
                MILESTONE 0: OPENING PROGRAM (1:00 PM)
               =============================================================== */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4 }}
              className="print-avoid-break relative rounded-3xl bg-white p-6 sm:p-8 sticker-diecut-dark"
            >
              {/* Rail Node Dot */}
              <span
                className="web-only-chrome hidden md:flex absolute -left-[46px] top-8 h-8 w-8 items-center justify-center rounded-full border-[3px] border-[#FAF5EC] bg-[#EA580C] text-white shadow-md"
                aria-hidden="true"
              >
                <Sparkles className="h-4 w-4" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className="inline-flex items-center rounded-full bg-[#161412] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#FDBA74]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {OPENING_PROGRAM.timeSlot}
                </span>
                <span
                  className="text-xs font-extrabold uppercase tracking-widest text-[#78716C]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  QCU UNIVERSITY AUDITORIUM
                </span>
              </div>

              <h3
                className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                {OPENING_PROGRAM.title}
              </h3>
              <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#44403C]">
                {OPENING_PROGRAM.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OPENING_PROGRAM.milestones.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-2xl bg-[#FAF5EC] border border-[#1C1917]/10 p-3.5 text-sm font-medium text-[#1C1917]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.article>

            {/* ===============================================================
                MILESTONES 1–4: SPLIT-STAGE SPEAKER KEYNOTE SPREADS (38% / 62%)
               =============================================================== */}
            {SPEAKER_SESSIONS.map((session, index) => {
              const isObsidian = session.stageTheme === "obsidian";

              return (
                <motion.article
                  key={session.id}
                  id={session.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45 }}
                  className="print-avoid-break relative scroll-mt-24 overflow-hidden rounded-3xl bg-white sticker-diecut-dark"
                >
                  {/* Rail Node Dot */}
                  <span
                    className="web-only-chrome hidden md:flex absolute -left-[46px] top-10 h-8 w-8 items-center justify-center rounded-full border-[3px] border-[#FAF5EC] bg-[#161412] text-xs font-extrabold text-[#FAF5EC] shadow-md"
                    style={{ fontFamily: "var(--font-mono)" }}
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>

                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* =======================================================
                        LEFT 38% POSTER STAGE RAIL (DS-0001 SplitKeynoteSpread)
                       ======================================================= */}
                    <div
                      className={`lg:col-span-5 relative flex flex-col justify-between overflow-hidden p-6 sm:p-8 ${
                        isObsidian ? "stage-obsidian" : "stage-terracotta"
                      }`}
                    >
                      {/* Top Pill Chrome */}
                      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="rounded-full bg-[#FAF5EC] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1C1917] pill-tactile"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {session.orderLabel}
                        </span>
                        <span
                          className="rounded-full border border-[#FAF5EC]/35 bg-black/30 px-3 py-1 text-xs font-bold text-[#FAF5EC]"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {session.timeSlot}
                        </span>
                      </div>

                      {/* Layered Giant Outlined Wordmark + Overlapping Sticker/Cutout */}
                      <div className="relative my-7 flex flex-col items-center justify-center py-4">
                        <span
                          aria-hidden="true"
                          className={`${
                            isObsidian
                              ? "wordmark-ember-outlined"
                              : "wordmark-parchment-outlined"
                          } block text-[4.2rem] sm:text-[5.4rem] xl:text-[6.2rem] leading-none text-center`}
                        >
                          {session.wordmark}
                        </span>

                        {/* Speaker 03 Live Auditorium Photo Cutout Cross-Link */}
                        {session.linkedEvidenceId ? (
                          <button
                            type="button"
                            onClick={() => onOpenLightbox("live-stage")}
                            className="group relative z-20 -mt-5 w-full max-w-[270px] -rotate-2 rounded-2xl bg-[#FAF5EC] p-2 cutout-frame transition-transform hover:rotate-0 hover:scale-105 cursor-pointer"
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#161412]">
                              <Image
                                src="/media/live-stage-session.jpg"
                                alt="Live QCU Auditorium stage slide during Gilbert Lazaro's Bitcoin Beyond the Hype session"
                                fill
                                sizes="280px"
                                className="object-cover"
                              />
                            </div>
                            <span
                              className="mt-1.5 flex items-center justify-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1C1917]"
                              style={{ fontFamily: "var(--font-condensed)" }}
                            >
                              <Camera className="h-3.5 w-3.5 text-[#EA580C]" />
                              LIVE STAGE PROOF · CLICK TO ZOOM
                            </span>
                          </button>
                        ) : null}

                        {/* Scalloped Speech/Thought Cloud Quote */}
                        {session.pullQuote ? (
                          <div className="relative z-30 mt-4">
                            <ScallopedCalloutCloud
                              label={session.pullQuote.quote}
                              variant={session.pullQuote.cloudVariant}
                              tailDirection="right"
                              className="-rotate-2"
                            />
                          </div>
                        ) : null}

                        {/* Coins.ph Est. 2014 Starburst on Session 02 */}
                        {session.id === "session-web3" ? (
                          <div className="hidden sm:block absolute -right-2 top-0 z-30 rotate-12">
                            <StarburstStamp
                              topLine="EST."
                              bottomLine="2014"
                              tone="saffron"
                            />
                          </div>
                        ) : null}
                      </div>

                      {/* Speaker Footer inside Poster Rail */}
                      <div className="relative z-20 rounded-2xl border border-[#FAF5EC]/20 bg-black/30 backdrop-blur-xs p-4 text-left">
                        <p
                          className="text-lg text-[#FDBA74] -rotate-1 inline-block"
                          style={{ fontFamily: "var(--font-script)" }}
                        >
                          {session.scriptEyebrow}
                        </p>
                        <h4
                          className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-[#FAF5EC] leading-none"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {session.speaker}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm font-medium text-[#FAF5EC]/80">
                          {session.speakerRole}
                        </p>
                        {session.pullQuote ? (
                          <p className="mt-2.5 pt-2.5 border-t border-[#FAF5EC]/15 text-xs leading-relaxed text-[#FAF5EC]/85">
                            {session.pullQuote.context}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {/* =======================================================
                        RIGHT 62% STRUCTURED PARCHMENT BENTO NOTES
                       ======================================================= */}
                    <div className="lg:col-span-7 bg-[#FAF5EC] p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
                      <div>
                        <h3
                          className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-[0.98]"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {session.topicTitle}
                        </h3>
                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#44403C]">
                          {session.summary}
                        </p>

                        {/* Core Session Notes */}
                        <div className="mt-6">
                          <p
                            className="text-xs font-extrabold uppercase tracking-widest text-[#78716C]"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            VERIFIED SESSION NOTES
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {session.coreNotes.map((note) => (
                              <li
                                key={note}
                                className="flex items-start gap-3 rounded-2xl bg-white border border-[#1C1917]/10 p-3.5 text-sm leading-relaxed text-[#1C1917] shadow-2xs"
                              >
                                <span
                                  className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#EA580C]"
                                  aria-hidden="true"
                                />
                                <span>{note}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Spotlight Callout Card (Session 01 Bitskwela / Session 02 Coins.ph) */}
                        {session.spotlightBadge ? (
                          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border-2 border-[#1C1917] bg-[#F3EADF] p-4">
                            <div>
                              <span
                                className="inline-block rounded-full bg-[#EA580C] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-widest text-white"
                                style={{ fontFamily: "var(--font-condensed)" }}
                              >
                                {session.spotlightBadge.title}
                              </span>
                              <p className="mt-1 text-base font-bold text-[#1C1917]">
                                {session.spotlightBadge.subtitle}
                              </p>
                              <p className="text-xs sm:text-sm text-[#44403C]">
                                {session.spotlightBadge.detail}
                              </p>
                            </div>
                          </div>
                        ) : null}

                        {/* ===================================================
                            SESSION 02 DEEP-DIVE: WEB3 PILLARS + STABLECOINS
                           =================================================== */}
                        {session.id === "session-web3" ? (
                          <div className="mt-6 space-y-5">
                            {/* 4 Pillars of Web3 */}
                            <div className="rounded-2xl bg-white border border-[#1C1917]/15 p-4">
                              <p
                                className="text-xs font-extrabold uppercase tracking-widest text-[#6D28D9]"
                                style={{ fontFamily: "var(--font-mono)" }}
                              >
                                4 PILLARS RESHAPING THE INTERNET (WEB3)
                              </p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {STABLECOIN_MATRIX.pillarsOfWeb3.map((pillar) => (
                                  <span
                                    key={pillar}
                                    className="rounded-full border-2 border-[#1C1917] bg-[#F5F3FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#4C1D95]"
                                    style={{ fontFamily: "var(--font-condensed)" }}
                                  >
                                    {pillar}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Stablecoin 4 Key Features */}
                            <div className="rounded-2xl border-2 border-[#1C1917] bg-white p-4 sm:p-5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p
                                  className="text-sm font-extrabold uppercase tracking-wider text-[#1C1917] flex items-center gap-1.5"
                                  style={{ fontFamily: "var(--font-condensed)" }}
                                >
                                  <Coins
                                    className="h-4 w-4 text-[#EA580C]"
                                    aria-hidden="true"
                                  />
                                  STABLECOIN ARCHITECTURE — 4 KEY FEATURES
                                </p>
                                <span className="rounded-full bg-[#FFEDD5] px-2.5 py-0.5 text-[11px] font-bold text-[#9A3412]">
                                  Price Stability + Programmability
                                </span>
                              </div>
                              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {STABLECOIN_MATRIX.features.map((feat) => (
                                  <div
                                    key={feat.title}
                                    className="rounded-xl bg-[#FAF5EC] p-3 border border-[#1C1917]/10"
                                  >
                                    <p className="text-sm font-bold text-[#1C1917]">
                                      {feat.title}
                                    </p>
                                    <p className="mt-0.5 text-xs text-[#44403C]">
                                      {feat.detail}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Collateral Models + 5 Practical Uses */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="rounded-2xl bg-white border border-[#1C1917]/15 p-4">
                                <p
                                  className="text-xs font-extrabold uppercase tracking-widest text-[#C2410C]"
                                  style={{ fontFamily: "var(--font-mono)" }}
                                >
                                  2 COLLATERAL MODELS
                                </p>
                                <div className="mt-3 space-y-2.5">
                                  {STABLECOIN_MATRIX.collateralModels.map((m) => (
                                    <div key={m.name} className="text-xs sm:text-sm">
                                      <p className="font-bold text-[#1C1917]">
                                        {m.name}
                                      </p>
                                      <p className="text-[#57534E]">{m.detail}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="rounded-2xl bg-white border border-[#1C1917]/15 p-4">
                                <p
                                  className="text-xs font-extrabold uppercase tracking-widest text-[#047857]"
                                  style={{ fontFamily: "var(--font-mono)" }}
                                >
                                  5 REAL-WORLD USES
                                </p>
                                <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-[#1C1917]">
                                  {STABLECOIN_MATRIX.useCases.map((use) => (
                                    <li
                                      key={use}
                                      className="flex items-center gap-2 font-medium"
                                    >
                                      <CheckCircle2
                                        className="h-3.5 w-3.5 shrink-0 text-[#047857]"
                                        aria-hidden="true"
                                      />
                                      <span>{use}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        ) : null}

                        {/* ===================================================
                            SESSION 03 DEEP-DIVE: "100 TODAY ≠ 100 FUTURE"
                           =================================================== */}
                        {session.id === "session-bitcoin" ? (
                          <div className="mt-6 rounded-2xl border-2 border-[#1C1917] bg-white p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <p
                                  className="text-xs font-extrabold uppercase tracking-widest text-[#C2410C] flex items-center gap-1.5"
                                  style={{ fontFamily: "var(--font-mono)" }}
                                >
                                  <TrendingDown
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                  PURCHASING POWER VISUALIZER · “100 TODAY ≠ 100 FUTURE”
                                </p>
                                <p className="mt-0.5 text-xs text-[#57534E]">
                                  “What if your money can lose value even if you save it?” (~5.5%/yr illustrative inflation)
                                </p>
                              </div>

                              {/* Interactive Horizon Pills */}
                              <div
                                className="web-only-chrome inline-flex rounded-full bg-[#F3EADF] p-1 border border-[#1C1917]/15"
                                role="group"
                                aria-label="Select inflation horizon"
                              >
                                {INFLATION_PRESETS.map((preset) => (
                                  <button
                                    key={preset.years}
                                    type="button"
                                    onClick={() => setSelectedYears(preset.years)}
                                    className={`rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                                      selectedYears === preset.years
                                        ? "bg-[#161412] text-[#FAF5EC]"
                                        : "text-[#44403C] hover:text-[#1C1917]"
                                    }`}
                                    style={{ fontFamily: "var(--font-condensed)" }}
                                  >
                                    {preset.label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Bars */}
                            <div className="mt-4 space-y-3">
                              <div>
                                <div className="flex justify-between text-xs sm:text-sm font-bold text-[#1C1917]">
                                  <span>Today’s Nominal Cash (₱100)</span>
                                  <span>100% Buying Power</span>
                                </div>
                                <div className="mt-1.5 h-3.5 w-full rounded-full bg-[#1C1917] overflow-hidden" />
                              </div>

                              <div>
                                <div className="flex justify-between text-xs sm:text-sm font-bold">
                                  <span className="text-[#44403C]">
                                    Same ₱100 After {activeInflation.years} Years (“Silent Tax”)
                                  </span>
                                  <span className="text-[#C2410C]">
                                    ~₱{activeInflation.realValue} Real Buying Power
                                  </span>
                                </div>
                                <div className="mt-1.5 h-3.5 w-full rounded-full bg-[#F3EADF] overflow-hidden border border-[#1C1917]/15">
                                  <motion.div
                                    initial={false}
                                    animate={{ width: `${activeInflation.realValue}%` }}
                                    transition={{ duration: 0.35, ease: "easeOut" }}
                                    className="h-full rounded-full bg-gradient-to-r from-[#EA580C] to-[#F59E0B]"
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Buying & Selling Discipline Pair */}
                            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="rounded-xl border border-[#047857]/35 bg-[#ECFDF5] p-3.5">
                                <p
                                  className="text-xs font-extrabold uppercase tracking-wider text-[#047857]"
                                  style={{ fontFamily: "var(--font-condensed)" }}
                                >
                                  BEST TIME TO BUY (DISCIPLINE)
                                </p>
                                <p className="mt-1 text-xs sm:text-sm font-medium text-[#1C1917]">
                                  When there are fewer purchasers in the market and crowd hype is quiet.
                                </p>
                              </div>
                              <div className="rounded-xl border border-[#DC2626]/35 bg-[#FEF2F2] p-3.5">
                                <p
                                  className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626]"
                                  style={{ fontFamily: "var(--font-condensed)" }}
                                >
                                  WORST TIME TO BUY (CROWD FOMO)
                                </p>
                                <p className="mt-1 text-xs sm:text-sm font-medium text-[#1C1917]">
                                  When everyone is already heavily rushing in driven purely by crowd euphoria.
                                </p>
                              </div>
                            </div>
                          </div>
                        ) : null}

                        {/* ===================================================
                            SESSION 04 DEEP-DIVE: CLOUD -> APPS -> WEB3 FLOW
                           =================================================== */}
                        {session.id === "session-cloud" ? (
                          <div className="mt-6 rounded-2xl bg-[#161412] p-5 text-[#FAF5EC] border-2 border-[#1C1917]">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p
                                className="text-xs font-extrabold uppercase tracking-widest text-[#FDBA74]"
                                style={{ fontFamily: "var(--font-mono)" }}
                              >
                                CLOUD + WEB3 ARCHITECTURE SYNERGY
                              </p>
                              <span className="rounded-full bg-[#047857] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white">
                                Decentralized Ideal
                              </span>
                            </div>

                            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
                              {CLOUD_WEB3_FLOW.map((node, nodeIdx) => {
                                const Icon =
                                  nodeIdx === 0 ? Cloud : nodeIdx === 1 ? Cpu : Globe;
                                return (
                                  <div
                                    key={node.step}
                                    className="relative flex flex-col justify-between rounded-xl border border-[#FAF5EC]/20 bg-white/5 p-3.5"
                                  >
                                    <div>
                                      <div className="flex items-center justify-between">
                                        <span
                                          className="text-[10px] font-bold text-[#FDBA74]"
                                          style={{ fontFamily: "var(--font-mono)" }}
                                        >
                                          {node.step}
                                        </span>
                                        <Icon
                                          className="h-4 w-4 text-[#EA580C]"
                                          aria-hidden="true"
                                        />
                                      </div>
                                      <p
                                        className="mt-1.5 text-lg font-extrabold uppercase tracking-wide text-white leading-tight"
                                        style={{ fontFamily: "var(--font-condensed)" }}
                                      >
                                        {node.title}
                                      </p>
                                      <p className="mt-1 text-xs text-[#E7E5E4]/80 leading-relaxed">
                                        {node.detail}
                                      </p>
                                    </div>
                                    {nodeIdx < 2 ? (
                                      <ArrowRight
                                        className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-5 w-5 rounded-full bg-[#EA580C] p-0.5 text-white"
                                        aria-hidden="true"
                                      />
                                    ) : null}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
