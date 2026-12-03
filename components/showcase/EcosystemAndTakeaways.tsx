"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, Layers, Lock, Server, ShieldAlert } from "lucide-react";
import {
  ECOSYSTEM_LAYERS,
  IAS_SECURITY_PILLARS,
  STUDENT_REFLECTION,
  TAKEAWAYS,
  type TakeawayCategory,
} from "@/data/summit-data";
import {
  CurvedHorizonRibbon,
  ScallopedCalloutCloud,
  ScriptSectionHeader,
  StarburstStamp,
} from "@/components/poster/PosterPrimitives";

const FILTER_TABS: Array<"All" | TakeawayCategory> = [
  "All",
  "Crypto & Bitcoin",
  "Web3 & Stablecoins",
  "Cloud & Discipline",
];

const LAYER_BADGES = {
  saffron: "bg-[#F59E0B] text-[#1C1917]",
  violet: "bg-[#6D28D9] text-white",
  emerald: "bg-[#047857] text-white",
  ember: "bg-[#EA580C] text-white",
};

const CATEGORY_STYLES: Record<TakeawayCategory, { pill: string; numBg: string }> = {
  "Crypto & Bitcoin": {
    pill: "bg-[#FFEDD5] text-[#9A3412]",
    numBg: "bg-[#EA580C] text-white",
  },
  "Web3 & Stablecoins": {
    pill: "bg-[#F5F3FF] text-[#5B21B6]",
    numBg: "bg-[#6D28D9] text-white",
  },
  "Cloud & Discipline": {
    pill: "bg-[#ECFDF5] text-[#065F46]",
    numBg: "bg-[#047857] text-white",
  },
};

export function EcosystemAndTakeaways() {
  const [activeFilter, setActiveFilter] = useState<"All" | TakeawayCategory>("All");

  const filteredTakeaways =
    activeFilter === "All"
      ? TAKEAWAYS
      : TAKEAWAYS.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* =====================================================================
          SECTION 03: ECOSYSTEM SYNTHESIS ("STACK" OBSIDIAN POSTER STAGE)
         ===================================================================== */}
      <section id="ecosystem" className="relative w-full scroll-mt-16 overflow-hidden">
        <div className="stage-obsidian relative pt-16 sm:pt-20 pb-2">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScriptSectionHeader
              stepBadge="03 · ECOSYSTEM SYNTHESIS"
              scriptEyebrow="Connecting All Four Talks"
              headline="How the Entire Summit Interlocks Into One Stack"
              description="Rather than four disconnected buzzwords, the CloudChain Summit revealed a unified 4-layer architecture—from resilient AWS cloud infrastructure up to human ownership and market discipline."
              theme="dark"
            />

            <div className="relative mt-10">
              {/* Giant Outlined "STACK" Wordmark */}
              <div
                className="pointer-events-none hidden md:flex justify-center -mb-16 relative z-10"
                aria-hidden="true"
              >
                <span className="wordmark-ember-outlined text-[8rem] lg:text-[11rem] leading-none">
                  STACK
                </span>
              </div>

              {/* 4-Layer Architecture Cards overlapping "STACK" */}
              <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                {ECOSYSTEM_LAYERS.map((item, idx) => (
                  <motion.div
                    key={item.layer}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="print-avoid-break rounded-3xl border-[3.5px] border-[#FAF5EC] bg-[#211D1A]/95 p-6 shadow-[0_12px_28px_rgba(0,0,0,0.45)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${LAYER_BADGES[item.accent]}`}
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {item.layer}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDBA74]">
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.speakers}
                        </span>
                      </div>

                      <h3
                        className="mt-3.5 text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-[#FAF5EC] leading-tight"
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#E7E5E4]/85">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <CurvedHorizonRibbon
            ribbonText="10 CORE SUMMIT TAKEAWAYS — INFORMATION ASSURANCE & SECURITY (IAS) LENS — STUDENT SYNTHESIS —"
            fillBelow="#FAF5EC"
            textColor="#FAF5EC"
            idSuffix="ecosystem"
            className="mt-10"
          />
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: 10 CORE TAKEAWAYS ("LEARNED" POSTER GRID)
         ===================================================================== */}
      <section
        id="takeaways"
        className="surface-parchment-grid relative w-full scroll-mt-16 pt-12 sm:pt-16 pb-16 sm:pb-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative text-center">
            <span
              aria-hidden="true"
              className="wordmark-editorial-outlined hidden sm:inline-block text-[5.2rem] md:text-[7.2rem] lg:text-[8.6rem] leading-none"
            >
              LEARNED
            </span>
            <div className="sm:-mt-6 relative z-10">
              <ScriptSectionHeader
                stepBadge="04 · COMPLETE SEMINAR TAKEAWAYS"
                scriptEyebrow="Zero-Friction Reading"
                headline="10 Core CloudChain Summit Takeaways"
                description="All 10 takeaways from the seminar notes are displayed openly by default—use the optional topic pills below to spotlight specific tracks."
                theme="light"
              />
            </div>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            className="web-only-chrome mt-8 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Filter summit takeaways by theme"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              const count =
                tab === "All"
                  ? TAKEAWAYS.length
                  : TAKEAWAYS.filter((t) => t.category === tab).length;

              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-full border-2 border-[#1C1917] px-4 py-1.5 text-sm font-extrabold uppercase tracking-wider transition-all cursor-pointer pill-tactile ${
                    isSelected
                      ? "bg-[#EA580C] text-white -translate-y-0.5"
                      : "bg-white text-[#1C1917] hover:bg-[#F3EADF]"
                  }`}
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>

          {/* 10 Takeaway Sticker Cards */}
          <motion.div
            layout
            className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredTakeaways.map((item) => {
                const styles = CATEGORY_STYLES[item.category];
                return (
                  <motion.article
                    layout
                    key={item.number}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.22 }}
                    className="print-avoid-break relative flex items-start gap-4 rounded-3xl bg-white p-5 sm:p-6 sticker-diecut-dark"
                  >
                    {/* Die-cut Number Badge */}
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#1C1917] text-xl font-black shadow-[0_3px_0_#1C1917] ${styles.numBg}`}
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {item.number}
                    </div>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${styles.pill}`}
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {item.category}
                      </span>
                      <h3
                        className="mt-1.5 text-2xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-tight"
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#44403C]">
                        {item.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: IAS SECURITY LENS ("TRUST") & PERSONAL REFLECTION
         ===================================================================== */}
      <section
        id="ias-lens"
        className="relative w-full scroll-mt-16 bg-[#F3EADF] border-t-4 border-[#1C1917] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="print-avoid-break stage-terracotta relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12 cutout-frame">
            {/* Corner Violet Starburst */}
            <div className="hidden md:block absolute right-8 top-6 z-30 rotate-12">
              <StarburstStamp topLine="IAS" bottomLine="TRIAD" tone="violet" />
            </div>

            <div className="relative z-20 max-w-3xl text-left">
              <span
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF5EC] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#1C1917] pill-tactile"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                05 · INFORMATION ASSURANCE & SECURITY (IAS) PERSPECTIVE
              </span>
              <p
                className="mt-3 block text-2xl sm:text-3xl text-[#FED7AA] -rotate-1"
                style={{ fontFamily: "var(--font-script)" }}
              >
                Security Architecture & Trust Models
              </p>
              <h2
                className="mt-1 text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#FAF5EC] leading-[0.96]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Connecting CloudChain Summit to Core IAS Principles
              </h2>
            </div>

            {/* 3 IAS Security Triad Cards */}
            <div className="relative z-20 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {IAS_SECURITY_PILLARS.map((pillar, idx) => {
                const Icon =
                  idx === 0 ? Lock : idx === 1 ? Server : ShieldAlert;
                return (
                  <div
                    key={pillar.principle}
                    className="rounded-2xl bg-[#FAF5EC] p-5 sm:p-6 border-[3px] border-[#1C1917] shadow-[0_6px_0_rgba(22,20,18,0.35)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="rounded-full bg-[#6D28D9] px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-white"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {pillar.principle}
                        </span>
                        <Icon
                          className="h-5 w-5 text-[#C2410C]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3
                        className="mt-3 text-2xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-tight"
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs font-bold text-[#C2410C]">
                        {pillar.sessionRef}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                        {pillar.analysis}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Student Personal Reflection Block */}
          <div className="print-avoid-break relative mt-10 rounded-3xl bg-white p-6 sm:p-10 sticker-diecut-dark">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="max-w-4xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FFEDD5] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {STUDENT_REFLECTION.eyebrow}
                </div>

                <h3
                  className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1C1917]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {STUDENT_REFLECTION.headline}
                </h3>

                <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-[#44403C]">
                  {STUDENT_REFLECTION.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <p
                  className="mt-6 text-lg font-extrabold uppercase tracking-wider text-[#1C1917]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  — {STUDENT_REFLECTION.signOff}
                </p>
              </div>

              <div className="hidden lg:flex shrink-0 self-center">
                <ScallopedCalloutCloud
                  label="CLOUD + WEB3 + IAS"
                  sublabel="SBIT-4F SYNTHESIS"
                  variant="ember"
                  tailDirection="left"
                  className="rotate-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
