"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Calendar, Clock, MapPin, Maximize2, ShieldCheck, Users } from "lucide-react";
import { SUMMIT_META } from "@/data/summit-data";
import {
  CloudChainMascotSticker,
  CurvedHorizonRibbon,
  ScallopedCalloutCloud,
  StarburstStamp,
} from "@/components/poster/PosterPrimitives";

interface HeroPosterStageProps {
  onOpenLightbox: (evidenceId: string) => void;
}

const STAT_STYLES = {
  ember: "bg-[#EA580C] text-white",
  violet: "bg-[#6D28D9] text-white",
  saffron: "bg-[#F59E0B] text-[#1C1917]",
  emerald: "bg-[#047857] text-white",
};

export function HeroPosterStage({ onOpenLightbox }: HeroPosterStageProps) {
  return (
    <section id="top" className="relative w-full overflow-hidden">
      {/* =====================================================================
          UPPER STAGE (Planes 0–4 Poster Composition)
         ===================================================================== */}
      <div className="stage-obsidian relative pt-20 sm:pt-24 pb-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Plane 4: Top Corner Poster Anchors */}
          <div className="relative z-40 flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-2">
            <div className="flex items-center gap-3">
              <span
                className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#FAF5EC]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                CLOUDCHAIN
              </span>
              <span className="hidden md:inline-flex items-center rounded-full border border-[#FAF5EC]/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#FDBA74]">
                AWS Student Builder Group · QCU
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="rounded-full bg-[#FAF5EC] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#1C1917] pill-tactile"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                SBIT-4F · IAS
              </span>
              <a
                href="#proof"
                className="rounded-full bg-[#6D28D9] border-2 border-[#FAF5EC] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-white pill-tactile transition-transform hover:-translate-y-0.5"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                VERIFY PROOF ↓
              </a>
            </div>
          </div>

          {/* 5-Plane Z-Axis Stage Container */}
          <div className="relative mx-auto mt-2 sm:mt-4 flex flex-col items-center justify-center min-h-[430px] sm:min-h-[520px] lg:min-h-[570px]">
            {/* PLANE 1 (z-10): Monumental Outlined Backdrop Wordmark */}
            <div
              className="pointer-events-none relative lg:absolute lg:top-3 inset-x-0 z-10 flex justify-center overflow-visible"
              aria-hidden="true"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="relative inline-block text-center"
              >
                <span className="wordmark-ember-outlined block text-[4.1rem] xs:text-[5.3rem] sm:text-[8.2rem] md:text-[10.5rem] lg:text-[13.2rem] xl:text-[14.6rem] leading-[0.82] tracking-tight">
                  SUMMIT
                </span>

                {/* PLANE 3 (z-30): Right-Shoulder Die-Cut Emblem Sticker overlapping the 'IT' */}
                <motion.div
                  initial={{ rotate: 14, scale: 0.8, opacity: 0 }}
                  animate={{ rotate: 6, scale: 1, opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.4 }}
                  className="hidden sm:block absolute -right-3 md:right-2 -bottom-4 md:bottom-2 z-30"
                >
                  <CloudChainMascotSticker />
                </motion.div>
              </motion.div>
            </div>

            {/* Middle Stage Grid: Left Tucked Blurb + Center Overlapping Cutout + Right Callout Cloud */}
            <div className="relative z-20 mt-4 lg:mt-28 grid w-full grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
              {/* PLANE 4 (Left Negative-Space Pocket): Condensed Uppercase Blurb */}
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.45 }}
                className="order-2 lg:order-1 lg:col-span-3 text-center lg:text-left lg:self-end lg:pb-8"
              >
                <p
                  className="mx-auto lg:mx-0 max-w-[30ch] text-lg sm:text-xl font-bold uppercase leading-[1.15] tracking-wide text-[#FAF5EC]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {SUMMIT_META.heroTuckedBlurb}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#FAF5EC]/25 bg-white/10 px-3 py-1 text-xs font-semibold text-[#FDBA74]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>Individual Submission · Carl V. Arbolado</span>
                </div>
              </motion.div>

              {/* PLANE 2 (Center Focal Cutout overlapping 'SUMMIT'): Tilted 3D Certificate Showcase */}
              <motion.div
                initial={{ opacity: 0, y: 26, rotate: -4 }}
                animate={{ opacity: 1, y: 0, rotate: -2.2 }}
                transition={{ delay: 0.12, duration: 0.5, ease: "easeOut" }}
                className="order-1 lg:order-2 lg:col-span-6 flex justify-center"
              >
                <div className="relative w-full max-w-[490px]">
                  {/* Lower-Left Starburst Stamp */}
                  <div className="absolute -left-4 -bottom-5 sm:-left-7 sm:-bottom-6 z-30 -rotate-12">
                    <StarburstStamp topLine="SEPT 23" bottomLine="2026" tone="saffron" />
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLightbox("certificate")}
                    aria-label="Inspect Official Certificate of Appreciation for Carl V. Arbolado in fullscreen"
                    className="group relative block w-full rounded-2xl bg-[#291509] p-2 sm:p-2.5 cutout-frame transition-transform duration-300 hover:rotate-0 hover:scale-[1.02] cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
                  >
                    <div className="relative overflow-hidden rounded-xl bg-[#FAF5EC]">
                      <Image
                        src="/media/certificate-preview.png"
                        alt="Official Certificate of Appreciation presented to Carl V. Arbolado for CloudChain Summit: Blockchain and Web3 in AWS"
                        width={2147}
                        height={1519}
                        priority
                        sizes="(max-width: 768px) 92vw, 490px"
                        className="h-auto w-full object-cover"
                      />
                      <div className="web-only-chrome absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#161412]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-3">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EC] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1C1917]"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          <Maximize2 className="h-3.5 w-3.5 text-[#EA580C]" />
                          Zoom Full Certificate
                        </span>
                      </div>
                    </div>

                    {/* Poster Box Bottom Label Strip */}
                    <div className="mt-2 flex items-center justify-between px-2 py-1 text-left">
                      <div>
                        <span
                          className="block text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#FAF5EC] leading-none"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          CARL V. ARBOLADO · SBIT-4F
                        </span>
                        <span className="text-[11px] text-[#FDBA74] font-medium">
                          Official Signed Certificate · QCU Auditorium
                        </span>
                      </div>
                      <span className="rounded-full bg-[#047857] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white border border-[#FAF5EC]/50">
                        AUTHENTICATED
                      </span>
                    </div>
                  </button>
                </div>
              </motion.div>

              {/* PLANE 3 (Lower-Right Scalloped Callout Cloud): Mirroring the thought-bubble callout */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88, x: 16 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.28, duration: 0.45 }}
                className="order-3 lg:col-span-3 flex justify-center lg:justify-start lg:self-end lg:pb-4"
              >
                <a
                  href="#chronology"
                  className="group transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#FAF5EC] rounded-3xl"
                >
                  <ScallopedCalloutCloud
                    label="EXPLORE 4 TALKS"
                    sublabel="1:00 PM – 4:00 PM NOTES"
                    variant="violet"
                    tailDirection="right"
                    className="rotate-2 group-hover:rotate-0 transition-transform"
                  />
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* PLANE 2.5: Curved Horizon Arch + Curved SVG <textPath> Ribbon */}
        <CurvedHorizonRibbon
          ribbonText={SUMMIT_META.horizonRibbonText}
          fillBelow="#FAF5EC"
          textColor="#FAF5EC"
          idSuffix="hero"
          className="mt-2 sm:mt-4"
        />
      </div>

      {/* =====================================================================
          LOWER WAVE EDITORIAL ZONE (Warm Parchment #FAF5EC)
         ===================================================================== */}
      <div className="bg-[#FAF5EC] pt-2 pb-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Multi-Voice Lockup right below the wave crest */}
          <p
            className="inline-block -rotate-2 text-2xl sm:text-4xl text-[#C2410C]"
            style={{ fontFamily: "var(--font-script)" }}
          >
            Interactive Seminar Portfolio
          </p>
          <h1
            className="mt-1 text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-[0.94]"
            style={{ fontFamily: "var(--font-condensed)" }}
          >
            {SUMMIT_META.title}
          </h1>

          {/* Event Metadata Strip */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold text-[#44403C]">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EADF] border border-[#1C1917]/15 px-3.5 py-1.5">
              <Calendar className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              {SUMMIT_META.date}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EADF] border border-[#1C1917]/15 px-3.5 py-1.5">
              <Clock className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              {SUMMIT_META.time}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EADF] border border-[#1C1917]/15 px-3.5 py-1.5">
              <MapPin className="h-4 w-4 text-[#6D28D9]" aria-hidden="true" />
              {SUMMIT_META.venue}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EADF] border border-[#1C1917]/15 px-3.5 py-1.5">
              <Users className="h-4 w-4 text-[#047857]" aria-hidden="true" />
              AWS Student Builder Group – QCU
            </span>
          </div>

          {/* 4 Tactile Die-Cut Executive Metric Cards */}
          <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-left">
            {SUMMIT_META.stats.map((stat, idx) => (
              <div
                key={stat.stamp}
                className={`print-avoid-break relative rounded-2xl bg-white p-4 sm:p-5 sticker-diecut-dark transition-transform hover:-translate-y-1 ${
                  idx % 2 === 0 ? "sm:-rotate-1" : "sm:rotate-1"
                } hover:rotate-0`}
              >
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-widest ${STAT_STYLES[stat.tone]}`}
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {stat.stamp}
                </span>
                <p
                  className="mt-2.5 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-none"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-[#57534E]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
