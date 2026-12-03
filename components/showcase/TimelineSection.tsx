"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Coins,
  Cpu,
  Globe,
  Layers,
  LayoutGrid,
  Maximize2,
  MousePointerClick,
  Presentation,
  ShieldCheck,
  TrendingDown,
  Zap,
} from "lucide-react";
import {
  getEvidenceById,
  PRESENTATION_CHAPTERS,
  type PresentationChapter,
  type PresentationSlide,
  type SlideVisualKind,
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
  { years: 5, realValue: 76, label: "5 Yrs" },
  { years: 10, realValue: 59, label: "10 Yrs" },
  { years: 15, realValue: 45, label: "15 Yrs" },
] as const;

const CHAPTER_THUMBNAILS: Record<string, string> = {
  "chapter-opening": "/media/photo-8-paculanan-opening.jpg",
  "chapter-crypto": "/media/photo-7-jiro-intro.jpg",
  "chapter-web3": "/media/photo-9-master-cover.jpg",
  "chapter-bitcoin": "/media/photo-2-bitcoin-stage.jpg",
  "chapter-cloud": "/media/photo-3-jiro-awarding.jpg",
};

export function TimelineSection({ onOpenLightbox }: TimelineSectionProps) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"deck" | "grid">("deck");
  const [selectedYears, setSelectedYears] = useState<5 | 10 | 15>(10);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [visitedSlides, setVisitedSlides] = useState<Record<string, boolean>>({
    "open-1": true,
  });

  const currentChapter: PresentationChapter = PRESENTATION_CHAPTERS[chapterIdx];
  const currentSlide: PresentationSlide =
    currentChapter.slides[slideIdx] ?? currentChapter.slides[0];

  const totalDeckSlides = PRESENTATION_CHAPTERS.reduce(
    (acc, ch) => acc + ch.slides.length,
    0
  );
  const globalSlideNumber =
    PRESENTATION_CHAPTERS.slice(0, chapterIdx).reduce(
      (acc, ch) => acc + ch.slides.length,
      0
    ) +
    slideIdx +
    1;

  // Compute peeking Next Slide metadata for 3D Peek-Ahead Deck
  const nextSlideInfo = (() => {
    if (slideIdx < currentChapter.slides.length - 1) {
      const nextS = currentChapter.slides[slideIdx + 1];
      return {
        chapterIdx,
        slideIdx: slideIdx + 1,
        label: `Slide ${slideIdx + 2}/${currentChapter.slides.length}`,
        headline: nextS.headline,
        speaker: currentChapter.tabLabel,
        theme: currentChapter.stageTheme,
      };
    }
    if (chapterIdx < PRESENTATION_CHAPTERS.length - 1) {
      const nextCh = PRESENTATION_CHAPTERS[chapterIdx + 1];
      const nextS = nextCh.slides[0];
      return {
        chapterIdx: chapterIdx + 1,
        slideIdx: 0,
        label: `Next Speaker · ${nextCh.tabLabel}`,
        headline: nextS.headline,
        speaker: nextCh.speaker,
        theme: nextCh.stageTheme,
      };
    }
    return null;
  })();

  const markVisited = (cIdx: number, sIdx: number) => {
    const targetSlide = PRESENTATION_CHAPTERS[cIdx]?.slides[sIdx];
    if (!targetSlide) return;
    setHasInteracted(true);
    setVisitedSlides((prev) => ({ ...prev, [targetSlide.id]: true }));
  };

  const navigateTo = (cIdx: number, sIdx: number) => {
    setChapterIdx(cIdx);
    setSlideIdx(sIdx);
    markVisited(cIdx, sIdx);
  };

  const handlePrevSlide = () => {
    if (slideIdx > 0) {
      navigateTo(chapterIdx, slideIdx - 1);
    } else if (chapterIdx > 0) {
      const prevChap = PRESENTATION_CHAPTERS[chapterIdx - 1];
      navigateTo(chapterIdx - 1, prevChap.slides.length - 1);
    }
  };

  const handleNextSlide = () => {
    if (slideIdx < currentChapter.slides.length - 1) {
      navigateTo(chapterIdx, slideIdx + 1);
    } else if (chapterIdx < PRESENTATION_CHAPTERS.length - 1) {
      navigateTo(chapterIdx + 1, 0);
    }
  };

  const isFirstOverall = chapterIdx === 0 && slideIdx === 0;
  const isLastOverall =
    chapterIdx === PRESENTATION_CHAPTERS.length - 1 &&
    slideIdx === currentChapter.slides.length - 1;

  const visitedCount = Object.keys(visitedSlides).length;

  const activeInflation =
    INFLATION_PRESETS.find((p) => p.years === selectedYears) ??
    INFLATION_PRESETS[1];

  const renderSlideVisual = (visual: SlideVisualKind) => {
    switch (visual.type) {
      case "photo": {
        const primary = getEvidenceById(visual.evidenceId);
        const secondary = visual.secondaryEvidenceId
          ? getEvidenceById(visual.secondaryEvidenceId)
          : null;

        return (
          <div className="relative flex w-full flex-col items-center justify-center">
            {visual.stampTop && visual.stampBottom ? (
              <div className="hidden sm:block absolute -top-5 -right-2 z-30 rotate-12">
                <StarburstStamp
                  topLine={visual.stampTop}
                  bottomLine={visual.stampBottom}
                  tone="saffron"
                />
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => onOpenLightbox(primary.id)}
              className="iso-card-3d group relative z-20 w-full max-w-[350px] rounded-2xl bg-[#FAF5EC] p-2.5 border-[4px] border-[#FAF5EC] cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#161412]">
                <Image
                  src={primary.src}
                  alt={primary.title}
                  fill
                  sizes="(max-width: 1024px) 85vw, 350px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#161412]/85 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FAF5EC]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  <Camera className="h-3 w-3 text-[#FDBA74]" />
                  {primary.badgeText}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between px-1 text-left">
                <span className="truncate text-xs font-bold text-[#1C1917]">
                  {primary.title}
                </span>
                <Maximize2 className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
              </div>
            </button>

            {secondary ? (
              <button
                type="button"
                onClick={() => onOpenLightbox(secondary.id)}
                className="mt-3.5 inline-flex items-center gap-2.5 rounded-full border-2 border-[#FAF5EC] bg-[#161412]/85 px-3.5 py-1.5 text-xs font-bold text-[#FAF5EC] hover:bg-[#EA580C] transition-colors cursor-pointer shadow-md"
              >
                <div className="relative h-6 w-6 overflow-hidden rounded-full border border-[#FAF5EC]">
                  <Image
                    src={secondary.src}
                    alt={secondary.title}
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                </div>
                <span
                  style={{ fontFamily: "var(--font-condensed)" }}
                  className="uppercase tracking-wider"
                >
                  + Zoom {secondary.badgeText}
                </span>
              </button>
            ) : null}
          </div>
        );
      }

      case "web3-pillars":
        return (
          <div className="iso-card-3d relative z-20 w-full max-w-[370px] rounded-2xl bg-[#1C1917]/60 p-4 border-2 border-[#FAF5EC]/30 backdrop-blur-xs space-y-3">
            <div className="flex items-center justify-between">
              <span
                className="rounded-full bg-[#F59E0B] px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                COINS.PH · EST. 2014
              </span>
              <span className="text-[11px] font-bold text-[#FAF5EC]/85">
                4 Web3 Pillars
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { num: "01", label: "Digital Ownership" },
                { num: "02", label: "Decentralization" },
                { num: "03", label: "User Participation" },
                { num: "04", label: "Blockchain Apps" },
              ].map((p) => (
                <div
                  key={p.num}
                  className="rounded-xl border-2 border-[#FAF5EC] bg-[#FAF5EC] p-3 text-left"
                >
                  <span
                    className="inline-block rounded-md bg-[#6D28D9] px-2 py-0.5 text-xs font-extrabold text-white"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {p.num}
                  </span>
                  <p
                    className="mt-1.5 text-lg font-extrabold uppercase leading-tight text-[#1C1917]"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    {p.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case "payment-rails":
        return (
          <div className="iso-card-3d relative z-20 w-full max-w-[370px] space-y-3 text-left">
            <div className="rounded-2xl border-2 border-[#FAF5EC]/35 bg-black/45 p-4 text-[#FAF5EC]">
              <span
                className="rounded-full bg-[#DC2626] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                LEGACY RAILS
              </span>
              <p
                className="mt-2 text-xl font-extrabold uppercase tracking-wide"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                “Slow & Expensive”
              </p>
              <p className="mt-0.5 text-xs text-[#FAF5EC]/75">
                Multi-intermediary fees & delayed cross-border settlement.
              </p>
            </div>

            <div className="rounded-2xl border-[3px] border-[#FAF5EC] bg-[#FAF5EC] p-4 text-[#1C1917]">
              <span
                className="inline-flex items-center gap-1 rounded-full bg-[#047857] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                <Zap className="h-3 w-3" />
                BLOCKCHAIN PAYMENT RAILS
              </span>
              <p
                className="mt-2 text-xl font-extrabold uppercase tracking-wide"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                24/7 Programmable Settlement
              </p>
              <p className="mt-0.5 text-xs text-[#44403C]">
                Direct peer-to-peer value transfer + asset tokenization.
              </p>
            </div>
          </div>
        );

      case "stablecoins":
        return (
          <div className="iso-card-3d relative z-20 w-full max-w-[380px] rounded-2xl border-[3.5px] border-[#FAF5EC] bg-[#FAF5EC] p-4 text-left">
            <div className="flex items-center gap-1.5 text-[#C2410C]">
              <Coins className="h-4 w-4" />
              <span
                className="text-xs font-extrabold uppercase tracking-widest"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                2 COLLATERAL MODELS
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-[#FFEDD5] p-3 border border-[#9A3412]/20">
                <p
                  className="text-base font-extrabold uppercase text-[#7C2D12]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  1. Fiat-Backed
                </p>
                <p className="text-[11px] text-[#44403C]">
                  USD / PHP currency reserves
                </p>
              </div>
              <div className="rounded-xl bg-[#FEF3C7] p-3 border border-[#92400E]/20">
                <p
                  className="text-base font-extrabold uppercase text-[#78350F]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  2. Commodity
                </p>
                <p className="text-[11px] text-[#44403C]">
                  Gold or silver collateral
                </p>
              </div>
            </div>

            <p
              className="mt-3 text-[11px] font-extrabold uppercase tracking-widest text-[#047857]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              5 EVERYDAY USES
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {[
                "Store Value",
                "Trade Assets",
                "Transfer P2P",
                "Lower Fees",
                "Remittances",
              ].map((u) => (
                <span
                  key={u}
                  className="rounded-full bg-[#1C1917] px-2.5 py-1 text-[11px] font-bold text-[#FAF5EC]"
                >
                  {u}
                </span>
              ))}
            </div>
          </div>
        );

      case "inflation-meter":
        return (
          <div className="iso-card-3d relative z-20 w-full max-w-[380px] rounded-2xl border-[3.5px] border-[#FAF5EC] bg-[#FAF5EC] p-5 text-left">
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#C2410C]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                <TrendingDown className="h-4 w-4" />
                SILENT TAX SIMULATOR
              </span>
              <div
                className="inline-flex rounded-full bg-[#E7E5E4] p-0.5"
                role="group"
                aria-label="Inflation years"
              >
                {INFLATION_PRESETS.map((p) => (
                  <button
                    key={p.years}
                    type="button"
                    onClick={() => setSelectedYears(p.years)}
                    className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold uppercase cursor-pointer transition-colors ${
                      selectedYears === p.years
                        ? "bg-[#161412] text-[#FAF5EC]"
                        : "text-[#44403C]"
                    }`}
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <div className="flex justify-between text-xs font-bold text-[#1C1917]">
                  <span>Today (₱100)</span>
                  <span>100% Buying Power</span>
                </div>
                <div className="mt-1 h-3.5 w-full rounded-full bg-[#1C1917]" />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#44403C]">
                    After {activeInflation.years} Years (~5.5%/yr)
                  </span>
                  <span className="text-[#C2410C]">
                    ~₱{activeInflation.realValue} Real Power
                  </span>
                </div>
                <div className="mt-1 h-3.5 w-full rounded-full bg-[#E7E5E4] overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: `${activeInflation.realValue}%` }}
                    transition={{ duration: 0.3 }}
                    className="h-full rounded-full bg-[#EA580C]"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case "discipline-etf":
        return (
          <div className="iso-card-3d relative z-20 w-full max-w-[380px] space-y-2.5 text-left">
            <div className="flex justify-center mb-1">
              <ScallopedCalloutCloud
                label="DISCIPLINE IS THE EDGE"
                sublabel="NOT CROWD HYPE"
                variant="violet"
                tailDirection="none"
                className="scale-90"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border-[3px] border-[#FAF5EC] bg-[#ECFDF5] p-3.5">
                <p
                  className="text-sm font-extrabold uppercase text-[#047857]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  BEST TIME TO BUY
                </p>
                <p className="mt-1 text-xs font-medium text-[#1C1917]">
                  When fewer purchasers are active & hype is quiet.
                </p>
              </div>
              <div className="rounded-2xl border-[3px] border-[#FAF5EC] bg-[#FEF2F2] p-3.5">
                <p
                  className="text-sm font-extrabold uppercase text-[#DC2626]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  WORST TIME TO BUY
                </p>
                <p className="mt-1 text-xs font-medium text-[#1C1917]">
                  When crowd FOMO is euphorically rushing in.
                </p>
              </div>
            </div>
          </div>
        );

      case "decentralized-ideal":
        return (
          <div className="iso-card-3d relative z-20 w-full max-w-[370px] space-y-2.5 text-left">
            {[
              {
                title: "No Single Point of Control",
                desc: "Eliminates central authority bottlenecks",
              },
              {
                title: "Distributed Participation",
                desc: "Shared across resilient global nodes",
              },
              {
                title: "AWS Cloud Backbone",
                desc: "Compute, storage & networking at scale",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="flex items-center gap-3 rounded-2xl border-[3px] border-[#FAF5EC] bg-[#FAF5EC] p-3.5"
              >
                <ShieldCheck className="h-6 w-6 shrink-0 text-[#047857]" />
                <div>
                  <p
                    className="text-lg font-extrabold uppercase leading-none text-[#1C1917]"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    {card.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#44403C]">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        );

      case "cloud-flow":
        return (
          <div className="iso-card-3d relative z-20 w-full max-w-[370px] space-y-2.5 text-left">
            {[
              {
                step: "01",
                title: "Cloud Infrastructure",
                desc: "AWS compute, storage & network",
                Icon: Cloud,
              },
              {
                step: "02",
                title: "Apps & Services",
                desc: "Scalable APIs, wallets & nodes",
                Icon: Cpu,
              },
              {
                step: "03",
                title: "Web3 Ownership",
                desc: "Decentralized user participation",
                Icon: Globe,
              },
            ].map((node) => (
              <div
                key={node.step}
                className="flex items-center justify-between rounded-2xl border-[3px] border-[#FAF5EC] bg-[#211D1A] p-3.5 text-[#FAF5EC]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EA580C] text-xs font-extrabold text-white"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {node.step}
                  </span>
                  <div>
                    <p
                      className="text-lg font-extrabold uppercase leading-none"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {node.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#FAF5EC]/75">
                      {node.desc}
                    </p>
                  </div>
                </div>
                <node.Icon className="h-5 w-5 text-[#FDBA74] shrink-0" />
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <section
      id="chronology"
      className="surface-parchment-grid relative w-full scroll-mt-16 py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Progress Status + View Mode Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <ScriptSectionHeader
            stepBadge="02 · INTERACTIVE 3D SLIDE DECK (5 SPEAKERS · 13 SLIDES)"
            scriptEyebrow="Click Any Speaker Card or Arrow Paddle"
            headline="What Happened — Interactive Keynote Deck"
            align="left"
            theme="light"
          />

          <div className="web-only-chrome flex flex-wrap items-center gap-3">
            {/* Viewed Counter Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1917] bg-[#FFEDD5] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#9A3412]">
              <MousePointerClick className="h-3.5 w-3.5 text-[#EA580C]" />
              <span style={{ fontFamily: "var(--font-condensed)" }}>
                Explored {visitedCount} of {totalDeckSlides} Slides
              </span>
            </div>

            {/* Deck vs Overview Toggle */}
            <div className="inline-flex rounded-full border-2 border-[#1C1917] bg-white p-1 pill-tactile">
              <button
                type="button"
                onClick={() => setViewMode("deck")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors ${
                  viewMode === "deck"
                    ? "bg-[#161412] text-[#FAF5EC]"
                    : "text-[#44403C] hover:text-[#1C1917]"
                }`}
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                <Presentation className="h-3.5 w-3.5 text-[#EA580C]" />
                3D Slide Stage
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#161412] text-[#FAF5EC]"
                    : "text-[#44403C] hover:text-[#1C1917]"
                }`}
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                <LayoutGrid className="h-3.5 w-3.5 text-[#6D28D9]" />
                All 13 Slides Grid
              </button>
            </div>
          </div>
        </div>

        {/* ===================================================================
            MODE A (DEFAULT): 5-UP SPEAKER DOCK + 3D PEEK-AHEAD SLIDE STACK
           =================================================================== */}
        {viewMode === "deck" ? (
          <div className="mt-8">
            {/* UNMISSABLE 5-COLUMN SPEAKER DECK DOCK (ZERO HORIZONTAL CLIPPING!) */}
            <div
              className="web-only-chrome grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
              role="tablist"
              aria-label="Select a Speaker Presentation Deck"
            >
              {PRESENTATION_CHAPTERS.map((chap, idx) => {
                const isActive = idx === chapterIdx;
                const thumbSrc = CHAPTER_THUMBNAILS[chap.id];

                return (
                  <button
                    key={chap.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => navigateTo(idx, 0)}
                    className={`group relative flex flex-col justify-between rounded-2xl border-[3px] p-3 text-left transition-all cursor-pointer ${
                      isActive
                        ? "border-[#1C1917] bg-[#161412] text-[#FAF5EC] -translate-y-1 shadow-[0_7px_0_#EA580C]"
                        : "border-[#1C1917] bg-white text-[#1C1917] shadow-[0_4px_0_#1C1917] hover:-translate-y-0.5 hover:bg-[#FAF5EC]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      {/* Avatar + Number */}
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border-2 border-[#FAF5EC]">
                          <Image
                            src={thumbSrc}
                            alt={chap.tabLabel}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <span
                            className={`block text-[10px] font-bold uppercase ${
                              isActive ? "text-[#FDBA74]" : "text-[#78716C]"
                            }`}
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            {chap.timeSlot}
                          </span>
                          <span
                            className="block truncate text-sm sm:text-base font-extrabold uppercase tracking-tight leading-none"
                            style={{ fontFamily: "var(--font-condensed)" }}
                          >
                            {chap.tabLabel}
                          </span>
                        </div>
                      </div>

                      {/* Explicit Slide Count Badge */}
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                          isActive
                            ? "bg-[#EA580C] text-white"
                            : "bg-[#FFEDD5] text-[#9A3412]"
                        }`}
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        <Layers className="h-2.5 w-2.5" />
                        {chap.slides.length} Slides
                      </span>
                    </div>

                    {/* Segmented Read-Progress Bars */}
                    <div className="mt-3 flex items-center gap-1.5">
                      {chap.slides.map((s, sIdx) => {
                        const isCurrent = isActive && sIdx === slideIdx;
                        const wasVisited = Boolean(visitedSlides[s.id]);
                        return (
                          <span
                            key={s.id}
                            className={`h-1.5 flex-1 rounded-full transition-all ${
                              isCurrent
                                ? "bg-[#EA580C]"
                                : wasVisited
                                ? "bg-[#10B981]"
                                : isActive
                                ? "bg-white/25"
                                : "bg-[#1C1917]/15"
                            }`}
                          />
                        );
                      })}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 3D PERSPECTIVE SLIDE STAGE WITH PEEKING NEXT CARD & STRADDLING PADDLES */}
            <div className="perspective-deck-stage relative mt-6 lg:pr-12">
              {/* Peeking 3rd Back-Stack Depth Card (Decorative Deck Thickness) */}
              {nextSlideInfo ? (
                <div
                  aria-hidden="true"
                  className="web-only-chrome hidden lg:block pointer-events-none absolute inset-y-7 right-1 w-28 rounded-3xl border-[3px] border-[#1C1917] bg-[#E7E5E4] opacity-75"
                />
              ) : null}

              {/* Peeking 2nd Card — CLICKABLE NEXT SLIDE SPINE ON RIGHT EDGE! */}
              {nextSlideInfo ? (
                <button
                  type="button"
                  onClick={handleNextSlide}
                  title={`Next: ${nextSlideInfo.headline}`}
                  className={`web-only-chrome peek-next-card hidden lg:flex absolute inset-y-3 right-3 z-10 w-56 items-center justify-end rounded-3xl border-[3.5px] border-[#1C1917] pr-3 text-white shadow-xl cursor-pointer ${
                    nextSlideInfo.theme === "obsidian"
                      ? "stage-obsidian"
                      : "stage-terracotta"
                  }`}
                >
                  <div className="flex flex-col items-center justify-center gap-2 w-10 py-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EA580C] border-2 border-[#FAF5EC] text-white shadow-md">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                    <span
                      className="[writing-mode:vertical-rl] rotate-180 text-xs font-extrabold uppercase tracking-[0.2em] text-[#FAF5EC]"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      NEXT · {nextSlideInfo.label}
                    </span>
                  </div>
                </button>
              ) : null}

              {/* Oversized Straddling LEFT Paddle */}
              <button
                type="button"
                onClick={handlePrevSlide}
                disabled={isFirstOverall}
                aria-label="Previous presentation slide"
                className="web-only-chrome hidden md:flex absolute -left-5 top-1/2 -translate-y-1/2 z-40 h-13 w-13 items-center justify-center rounded-full border-[3.5px] border-[#1C1917] bg-[#FAF5EC] text-[#1C1917] shadow-[0_5px_0_#1C1917] transition-all hover:bg-[#EA580C] hover:text-white disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Oversized Straddling RIGHT Paddle (Pulses Gently Until First Interaction!) */}
              <button
                type="button"
                onClick={handleNextSlide}
                disabled={isLastOverall}
                aria-label="Next presentation slide"
                className={`web-only-chrome hidden md:flex absolute right-0 lg:right-6 top-1/2 -translate-y-1/2 z-40 h-14 w-14 items-center justify-center rounded-full border-[3.5px] border-[#1C1917] bg-[#EA580C] text-white shadow-[0_5px_0_#1C1917] transition-all hover:scale-105 hover:bg-[#C2410C] disabled:opacity-30 disabled:pointer-events-none cursor-pointer ${
                  !hasInteracted ? "ring-4 ring-[#EA580C]/35 animate-pulse" : ""
                }`}
              >
                <ChevronRight className="h-7 w-7" />
              </button>

              {/* FRONT ACTIVE WIDESCREEN SLIDE */}
              <div className="relative z-20 overflow-hidden rounded-3xl bg-white sticker-diecut-dark">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="grid grid-cols-1 lg:grid-cols-12 min-h-[505px]"
                  >
                    {/* LEFT 45% STUDIO HORIZON / PERSPECTIVE VISUAL STAGE */}
                    <div
                      className={`lg:col-span-5 relative flex flex-col items-center justify-between overflow-hidden p-6 sm:p-8 ${
                        currentChapter.stageTheme === "obsidian"
                          ? "stage-obsidian"
                          : "stage-studio-horizon"
                      }`}
                    >
                      <div className="relative z-20 flex w-full items-center justify-between gap-2">
                        <span
                          className="rounded-full bg-[#FAF5EC] px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-[#1C1917]"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {currentChapter.timeSlot} · {currentChapter.tabLabel}
                        </span>
                        <span
                          className="text-xs font-bold text-[#FAF5EC]/90"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          SLIDE {String(globalSlideNumber).padStart(2, "0")} / {totalDeckSlides}
                        </span>
                      </div>

                      <div className="relative my-4 flex w-full flex-1 flex-col items-center justify-center">
                        <span
                          aria-hidden="true"
                          className={`${
                            currentChapter.stageTheme === "obsidian"
                              ? "wordmark-ember-outlined"
                              : "wordmark-parchment-outlined"
                          } pointer-events-none mb-3 block text-[3.8rem] sm:text-[4.8rem] leading-none text-center`}
                        >
                          {currentChapter.wordmark}
                        </span>

                        {renderSlideVisual(currentSlide.visual)}
                      </div>

                      {currentSlide.calloutCloud ? (
                        <div className="relative z-20 mt-2">
                          <ScallopedCalloutCloud
                            label={currentSlide.calloutCloud.label}
                            sublabel={currentSlide.calloutCloud.sublabel}
                            variant={currentSlide.calloutCloud.variant}
                            tailDirection="none"
                            className="scale-90 -my-2"
                          />
                        </div>
                      ) : (
                        <div className="h-2" />
                      )}
                    </div>

                    {/* RIGHT 55% CLEAN SLIDE CONTENT CANVAS */}
                    <div className="lg:col-span-7 bg-[#FAF5EC] p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="rounded-full bg-[#1C1917] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#FDBA74]"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            {currentSlide.slideBadge}
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[#57534E]">
                            {currentChapter.speaker} · {currentChapter.speakerRole}
                          </span>
                        </div>

                        <p
                          className="mt-6 inline-block -rotate-2 text-2xl sm:text-3xl text-[#C2410C]"
                          style={{ fontFamily: "var(--font-script)" }}
                        >
                          {currentSlide.scriptEyebrow}
                        </p>

                        <h3
                          className="mt-1 text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-[0.95]"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {currentSlide.headline}
                        </h3>

                        <p className="mt-5 rounded-2xl border-l-4 border-[#EA580C] bg-white p-4 sm:p-5 text-base sm:text-lg font-semibold leading-relaxed text-[#1C1917] shadow-xs">
                          {currentSlide.keyTakeaway}
                        </p>

                        <ul className="mt-5 space-y-2.5">
                          {currentSlide.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#44403C]"
                            >
                              <CheckCircle2
                                className="h-5 w-5 shrink-0 text-[#047857]"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Bottom Sub-Slide Stepper + Next Slide Preview Prompt */}
                      <div className="mt-8 pt-5 border-t-2 border-[#1C1917]/10 flex flex-wrap items-center justify-between gap-4">
                        {/* Clickable Numbered Slide Pills inside Current Chapter */}
                        <div className="flex items-center gap-2">
                          {currentChapter.slides.map((s, sIdx) => {
                            const active = sIdx === slideIdx;
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => navigateTo(chapterIdx, sIdx)}
                                className={`inline-flex items-center justify-center rounded-full border-2 border-[#1C1917] px-3 py-1 text-xs font-extrabold uppercase transition-all cursor-pointer ${
                                  active
                                    ? "bg-[#EA580C] text-white"
                                    : "bg-white text-[#1C1917] hover:bg-[#F3EADF]"
                                }`}
                                style={{ fontFamily: "var(--font-mono)" }}
                              >
                                Slide {sIdx + 1}
                              </button>
                            );
                          })}
                        </div>

                        {/* Prev / Next Buttons */}
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={handlePrevSlide}
                            disabled={isFirstOverall}
                            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1917] bg-white px-4 py-2 text-sm font-extrabold uppercase tracking-wider text-[#1C1917] pill-tactile hover:bg-[#F3EADF] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                            style={{ fontFamily: "var(--font-condensed)" }}
                          >
                            <ArrowLeft className="h-4 w-4" />
                            Prev
                          </button>
                          <button
                            type="button"
                            onClick={handleNextSlide}
                            disabled={isLastOverall}
                            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1917] bg-[#EA580C] px-5 py-2 text-sm font-extrabold uppercase tracking-wider text-white pill-tactile hover:bg-[#C2410C] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                            style={{ fontFamily: "var(--font-condensed)" }}
                          >
                            {slideIdx === currentChapter.slides.length - 1 &&
                            chapterIdx < PRESENTATION_CHAPTERS.length - 1
                              ? `Next: ${PRESENTATION_CHAPTERS[chapterIdx + 1].tabLabel}`
                              : `Next Slide (${globalSlideNumber + 1}/${totalDeckSlides})`}
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        ) : (
          /* ===================================================================
              MODE B: COMPACT ALL-13-SLIDES OVERVIEW GRID
             =================================================================== */
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRESENTATION_CHAPTERS.flatMap((chap, cIdx) =>
              chap.slides.map((slide, sIdx) => (
                <article
                  key={slide.id}
                  onClick={() => {
                    navigateTo(cIdx, sIdx);
                    setViewMode("deck");
                  }}
                  className="print-avoid-break group rounded-3xl bg-white p-5 sticker-diecut-dark cursor-pointer transition-transform hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="rounded-full bg-[#EA580C] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white"
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {chap.tabLabel} · Slide {sIdx + 1}/{chap.slides.length}
                      </span>
                      <span
                        className="text-[11px] font-bold text-[#78716C]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {chap.timeSlot}
                      </span>
                    </div>
                    <h3
                      className="mt-3 text-2xl font-extrabold uppercase tracking-tight text-[#1C1917] group-hover:text-[#EA580C]"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {slide.headline}
                    </h3>
                    <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                      {slide.keyTakeaway}
                    </p>
                  </div>
                  <span
                    className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9]"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    Open in 3D Slide Stage →
                  </span>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
