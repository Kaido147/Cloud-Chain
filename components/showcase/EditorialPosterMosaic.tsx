"use client";

import React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { getEvidenceById } from "@/data/summit-data";
import {
  DiagonalTickerRibbon,
  GhostEchoHeadline,
  PosterMicroSignet,
} from "@/components/poster/PosterPrimitives";

interface EditorialPosterMosaicProps {
  onOpenLightbox: (evidenceId: string) => void;
}

/**
 * DS-0002 Organism: Seamless 3x3 Editorial Campaign Poster Mosaic.
 * Replaces the generic thumbnail strip with 9 art-directed perspective posters
 * using Carl V. Arbolado's 9 live QCU Auditorium photographs (1.jpg–9.jpg).
 */
export function EditorialPosterMosaic({
  onOpenLightbox,
}: EditorialPosterMosaicProps) {
  const p1 = getEvidenceById("photo-1"); // Auditorium selfie
  const p2 = getEvidenceById("photo-2"); // Bitcoin stage
  const p3 = getEvidenceById("photo-3"); // Stage awarding
  const p4 = getEvidenceById("photo-4"); // Tamper-proof diagram
  const p5 = getEvidenceById("photo-5"); // Jiro live podium + Senate
  const p6 = getEvidenceById("photo-6"); // Bitskwela campus tour
  const p7 = getEvidenceById("photo-7"); // Jiro intro
  const p8 = getEvidenceById("photo-8"); // Dr. Paculanan opening
  const p9 = getEvidenceById("photo-9"); // Master cover slide

  return (
    <div className="mt-10">
      {/* Mosaic Eyebrow Bar */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2 px-1">
        <div>
          <span
            className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FDBA74]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            3×3 CAMPAIGN EVIDENCE WALL · 9 LIVE AUDITORIUM CAPTURES
          </span>
          <h3
            className="mt-0.5 text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-[#FAF5EC]"
            style={{ fontFamily: "var(--font-condensed)" }}
          >
            Click Any Poster Frame to Inspect Full Resolution
          </h3>
        </div>
        <span
          className="rounded-full border border-[#FAF5EC]/35 bg-black/30 px-3 py-1 text-xs font-bold text-[#FAF5EC]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          PERSPECTIVE MOSAIC · 01–09
        </span>
      </div>

      {/* Seamless 3px Cream Hairline 3x3 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[3px] rounded-3xl bg-[#FAF5EC] p-[3px] shadow-[0_28px_60px_rgba(0,0,0,0.55)] overflow-hidden">
        {/* ===================================================================
            TILE 01 (Row 1, Col 1): Interwoven Condensed Wordmark ("PRESENT")
           =================================================================== */}
        <button
          type="button"
          onClick={() => onOpenLightbox(p1.id)}
          aria-label={`Inspect ${p1.title}`}
          className="print-avoid-break group stage-studio-ember relative aspect-[4/4.6] w-full overflow-hidden p-5 flex flex-col items-center justify-between text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FAF5EC]"
        >
          <span className="self-end rounded-full bg-black/35 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#FAF5EC] opacity-80 group-hover:opacity-100 inline-flex items-center gap-1">
            01 <Maximize2 className="h-2.5 w-2.5" />
          </span>

          <div className="relative my-auto flex w-full flex-col items-center justify-center">
            {/* Giant Tall Condensed White Wordmark Behind */}
            <span
              aria-hidden="true"
              className="pointer-events-none text-[4.6rem] xl:text-[5.3rem] font-extrabold uppercase leading-[0.82] tracking-tight text-white drop-shadow-sm"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              PRESENT
            </span>

            {/* Overlapping Angled Photo Card Weaving Over the Wordmark */}
            <div className="relative z-10 -mt-9 w-[74%] -rotate-3 overflow-hidden rounded-xl border-[3px] border-[#FAF5EC] shadow-[0_16px_28px_rgba(12,8,5,0.55)] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={p1.src}
                  alt={p1.title}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF5EC]/95">
              SBIT-4F INSIDE QCU AUDITORIUM
            </p>
          </div>

          <PosterMicroSignet />
        </button>

        {/* ===================================================================
            TILE 02 (Row 1, Col 2): Editorial Stage Portrait ("CLOUD & WEB3")
           =================================================================== */}
        <button
          type="button"
          onClick={() => onOpenLightbox(p9.id)}
          aria-label={`Inspect ${p9.title}`}
          className="print-avoid-break group stage-studio-obsidian relative aspect-[4/4.6] w-full overflow-hidden p-5 flex flex-col items-center justify-between text-center cursor-pointer"
        >
          <div className="w-full flex items-start justify-between">
            <div className="text-left">
              <p className="text-sm font-light tracking-wide text-[#FDBA74]">
                That official backdrop
              </p>
              <p
                className="text-2xl font-extrabold uppercase tracking-wide text-white leading-none"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Says It All
              </p>
            </div>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-[#FAF5EC] inline-flex items-center gap-1">
              02 <Maximize2 className="h-2.5 w-2.5" />
            </span>
          </div>

          {/* Rising Framed Stage Projection */}
          <div className="relative my-2 w-[78%] overflow-hidden rounded-2xl border-[3px] border-[#FAF5EC]/90 shadow-[0_22px_36px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
            <div className="relative aspect-[4/4.2] w-full">
              <Image
                src={p9.src}
                alt={p9.title}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <PosterMicroSignet />
        </button>

        {/* ===================================================================
            TILE 03 (Row 1, Col 3): Top-Right Bleed Perspective ("DAY ONE")
           =================================================================== */}
        <button
          type="button"
          onClick={() => onOpenLightbox(p8.id)}
          aria-label={`Inspect ${p8.title}`}
          className="print-avoid-break group stage-studio-ember relative aspect-[4/4.6] w-full overflow-hidden p-5 flex flex-col items-center justify-end text-center cursor-pointer"
        >
          <span className="absolute top-4 left-4 z-20 rounded-full bg-black/35 px-2.5 py-0.5 text-[10px] font-bold text-[#FAF5EC] inline-flex items-center gap-1">
            03 <Maximize2 className="h-2.5 w-2.5" />
          </span>

          {/* Top-Right Bleeding Perspective Cutout */}
          <div className="absolute -top-4 -right-5 w-[80%] -rotate-6 overflow-hidden rounded-2xl border-[3.5px] border-[#FAF5EC] shadow-[-14px_18px_28px_rgba(12,8,5,0.5)] transition-transform duration-300 group-hover:rotate-[-2deg] group-hover:scale-105">
            <div className="relative aspect-[4/3.3] w-full">
              <Image
                src={p8.src}
                alt={p8.title}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Clean Two-Weight Editorial Stack Below */}
          <div className="relative z-10 mt-auto mb-4 pt-36">
            <p
              className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide text-white leading-none"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              DAY ONE TALK
            </p>
            <p className="mt-0.5 text-lg font-light text-[#FAF5EC]">
              hits different
            </p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-widest text-[#FFEDD5]/90">
              Dr. Rhonnel S. Paculanan
            </p>
          </div>

          <PosterMicroSignet />
        </button>

        {/* ===================================================================
            TILE 04 (Row 2, Col 1): Ghosted Kinetic Echo Type ("TAMPER-PROOF")
           =================================================================== */}
        <button
          type="button"
          onClick={() => onOpenLightbox(p4.id)}
          aria-label={`Inspect ${p4.title}`}
          className="print-avoid-break group stage-studio-ember relative aspect-[4/4.6] w-full overflow-hidden p-5 flex flex-col items-center justify-between text-center cursor-pointer"
        >
          <span className="self-end rounded-full bg-black/35 px-2.5 py-0.5 text-[10px] font-bold text-[#FAF5EC] inline-flex items-center gap-1">
            04 <Maximize2 className="h-2.5 w-2.5" />
          </span>

          <div className="relative my-auto flex w-full flex-col items-center">
            <GhostEchoHeadline text="TAMPER-PROOF" sizeClass="text-4xl xl:text-[2.75rem]" />

            <div className="relative z-20 -mt-3 w-[78%] rotate-2 overflow-hidden rounded-xl border-[3px] border-[#FAF5EC] shadow-[0_18px_30px_rgba(12,8,5,0.55)] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={p4.src}
                  alt={p4.title}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <PosterMicroSignet />
        </button>

        {/* ===================================================================
            TILE 05 (Row 2, Col 2): Studio Horizon Floor ("BLOCKCHAIN 101")
           =================================================================== */}
        <button
          type="button"
          onClick={() => onOpenLightbox(p7.id)}
          aria-label={`Inspect ${p7.title}`}
          className="print-avoid-break group stage-studio-horizon relative aspect-[4/4.6] w-full overflow-hidden p-5 flex flex-col items-center justify-between text-center cursor-pointer"
        >
          <div className="w-full flex items-center justify-between">
            <div className="text-left">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FED7AA]">
                UNLEASH
              </p>
              <p
                className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-white leading-none"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                BLOCKCHAIN 101
              </p>
            </div>
            <span className="rounded-full bg-black/35 px-2.5 py-0.5 text-[10px] font-bold text-[#FAF5EC] inline-flex items-center gap-1">
              05 <Maximize2 className="h-2.5 w-2.5" />
            </span>
          </div>

          {/* Decorative Wireframe Ring Behind Subject */}
          <svg
            viewBox="0 0 200 120"
            className="pointer-events-none absolute top-14 h-36 w-56 opacity-25"
            aria-hidden="true"
          >
            <circle
              cx="100"
              cy="60"
              r="46"
              fill="none"
              stroke="#FAF5EC"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <circle
              cx="100"
              cy="60"
              r="30"
              fill="none"
              stroke="#FDBA74"
              strokeWidth="1.5"
            />
          </svg>

          {/* Grounded Studio Card with Floor Contact Shadow */}
          <div className="relative z-10 mt-6 mb-2 w-[82%] overflow-hidden rounded-xl border-[3px] border-[#FAF5EC] shadow-floor-contact transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={p7.src}
                alt={p7.title}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover"
              />
            </div>
          </div>

          <PosterMicroSignet />
        </button>

        {/* ===================================================================
            TILE 06 (Row 2, Col 3): Side-Action Perspective ("REAL POLICY")
           =================================================================== */}
        <button
          type="button"
          onClick={() => onOpenLightbox(p5.id)}
          aria-label={`Inspect ${p5.title}`}
          className="print-avoid-break group stage-studio-obsidian relative aspect-[4/4.6] w-full overflow-hidden p-5 flex flex-col justify-between cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <span className="rounded-full bg-[#6D28D9] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
              LIVE PODIUM + SENATE
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-[#FAF5EC] inline-flex items-center gap-1">
              06 <Maximize2 className="h-2.5 w-2.5" />
            </span>
          </div>

          {/* Left-Bleeding Perspective Frame */}
          <div className="-ml-7 my-2 w-[90%] rotate-2 overflow-hidden rounded-r-2xl border-y-[3px] border-r-[3px] border-[#FAF5EC] shadow-[14px_18px_30px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-[1.03]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={p5.src}
                alt={p5.title}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="self-end text-right mb-1">
            <p className="text-sm font-medium text-[#FDBA74]">
              Real public ledger use
            </p>
            <p
              className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-white leading-none"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              Senate Act 1330
            </p>
          </div>

          <PosterMicroSignet className="self-center" />
        </button>

        {/* ===================================================================
            TILE 07 (Row 3, Col 1): Top Centered Stack ("NATIONWIDE REACH")
           =================================================================== */}
        <button
          type="button"
          onClick={() => onOpenLightbox(p6.id)}
          aria-label={`Inspect ${p6.title}`}
          className="print-avoid-break group stage-studio-ember relative aspect-[4/4.6] w-full overflow-hidden p-5 flex flex-col items-center justify-between text-center cursor-pointer"
        >
          <div className="w-full flex flex-col items-center">
            <div className="w-full flex justify-end">
              <span className="rounded-full bg-black/35 px-2.5 py-0.5 text-[10px] font-bold text-[#FAF5EC] inline-flex items-center gap-1">
                07 <Maximize2 className="h-2.5 w-2.5" />
              </span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#FFEDD5]">
              JOIN
            </p>
            <p
              className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide text-white leading-none"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              THE MOVEMENT
            </p>
          </div>

          {/* Floating Collage Card */}
          <div className="relative my-2 w-[84%] -rotate-2 overflow-hidden rounded-xl border-[3px] border-[#FAF5EC] shadow-[0_20px_32px_rgba(12,8,5,0.55)] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105">
            <div className="relative aspect-[16/10.5] w-full">
              <Image
                src={p6.src}
                alt={p6.title}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                className="object-cover"
              />
            </div>
          </div>

          <PosterMicroSignet />
        </button>

        {/* ===================================================================
            TILE 08 (Row 3, Col 2): Isometric Diagonal Split ("STAGE AWARD")
           =================================================================== */}
        <button
          type="button"
          onClick={() => onOpenLightbox(p3.id)}
          aria-label={`Inspect ${p3.title}`}
          className="print-avoid-break group stage-iso-split relative aspect-[4/4.6] w-full overflow-hidden p-5 flex flex-col justify-between cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <span className="rounded-full bg-[#161412] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FAF5EC]">
              QCU AUDITORIUM STAGE
            </span>
            <span className="rounded-full bg-[#161412]/80 px-2.5 py-0.5 text-[10px] font-bold text-[#FAF5EC] inline-flex items-center gap-1">
              08 <Maximize2 className="h-2.5 w-2.5" />
            </span>
          </div>

          {/* Isometric 3D Angled Tray Card */}
          <div className="my-auto flex justify-center">
            <div className="iso-tray-tile w-[84%] overflow-hidden rounded-2xl border-[4px] border-[#FAF5EC] bg-[#161412]">
              <div className="relative aspect-[16/10.5] w-full">
                <Image
                  src={p3.src}
                  alt={p3.title}
                  fill
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="text-left">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FAF5EC]/90">
              APPRECIATION
            </p>
            <p
              className="text-3xl font-extrabold uppercase tracking-wide text-white leading-none"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              AT STAGE ONE
            </p>
          </div>

          <PosterMicroSignet className="self-center" />
        </button>

        {/* ===================================================================
            TILE 09 (Row 3, Col 3): Diagonal Caution Tape ("SILENT TAX · BTC")
           =================================================================== */}
        <button
          type="button"
          onClick={() => onOpenLightbox(p2.id)}
          aria-label={`Inspect ${p2.title}`}
          className="print-avoid-break group stage-studio-ember relative aspect-[4/4.6] w-full overflow-hidden p-5 flex flex-col justify-between cursor-pointer"
        >
          {/* Top-Left Diagonal Caution Ribbon */}
          <DiagonalTickerRibbon
            text="SILENT TAX · 100 ≠ 100"
            variant="amber"
            className="absolute -left-16 top-5 -rotate-14 z-20"
          />

          <div className="relative z-30 flex justify-end w-full">
            <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-bold text-[#FAF5EC] inline-flex items-center gap-1">
              09 <Maximize2 className="h-2.5 w-2.5" />
            </span>
          </div>

          {/* Center-Left Vertical Framed Stage Photo + Right Warning Copy */}
          <div className="relative z-10 my-auto grid grid-cols-12 items-center gap-3 pt-4">
            <div className="col-span-7 overflow-hidden rounded-2xl border-[3px] border-[#FAF5EC] shadow-[0_18px_30px_rgba(12,8,5,0.6)] transition-transform duration-300 group-hover:scale-105">
              <div className="relative aspect-[3/3.8] w-full">
                <Image
                  src={p2.src}
                  alt={p2.title}
                  fill
                  sizes="(max-width: 640px) 60vw, 20vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="col-span-5 text-left">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#FFEDD5]">
                WARNING:
              </p>
              <p
                className="mt-0.5 text-2xl xl:text-3xl font-extrabold uppercase leading-[0.92] text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                BEYOND THE HYPE
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-[#FAF5EC]/85">
                Gilbert Lazaro · Session 03
              </p>
            </div>
          </div>

          {/* Bottom-Right Diagonal Caution Ribbon */}
          <DiagonalTickerRibbon
            text="DISCIPLINE IS THE EDGE"
            variant="amber"
            className="absolute -right-14 bottom-9 -rotate-12 z-20"
          />

          <PosterMicroSignet className="relative z-30 self-center" />
        </button>
      </div>
    </div>
  );
}
