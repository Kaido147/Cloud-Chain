"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Award, CheckCircle2, Download, Maximize2 } from "lucide-react";
import { EVIDENCE_ITEMS, SUMMIT_META } from "@/data/summit-data";
import {
  CurvedHorizonRibbon,
  ScallopedCalloutCloud,
  ScriptSectionHeader,
  StarburstStamp,
} from "@/components/poster/PosterPrimitives";
import { EditorialPosterMosaic } from "@/components/showcase/EditorialPosterMosaic";

interface ProofGalleryStageProps {
  onOpenLightbox: (evidenceId: string) => void;
}

export function ProofGalleryStage({ onOpenLightbox }: ProofGalleryStageProps) {
  const certItem = EVIDENCE_ITEMS[0];

  return (
    <section id="proof" className="relative w-full scroll-mt-16 overflow-hidden">
      <div className="stage-terracotta relative pt-16 sm:pt-20 pb-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScriptSectionHeader
            stepBadge="01 · VERIFIED ATTENDANCE & 3×3 CAMPAIGN MOSAIC"
            scriptEyebrow="Trust First · Art-Directed Proof"
            headline="Official Proof of Participation"
            description="Authenticated appreciation certificate paired with a 3×3 perspective poster mosaic of all 9 live QCU Auditorium captures."
            theme="dark"
          />

          {/* Layered Z-Axis Certificate Stage */}
          <div className="relative mt-10">
            {/* PLANE 1: Monumental Outlined "PROOF" Backdrop */}
            <div
              className="pointer-events-none hidden md:flex justify-center -mb-20 relative z-10"
              aria-hidden="true"
            >
              <span className="wordmark-parchment-outlined text-[8.5rem] lg:text-[11.5rem] xl:text-[13rem] leading-none">
                PROOF
              </span>
            </div>

            {/* PLANE 2: Isometric Two-Tone Certificate Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45 }}
              className="print-avoid-break relative z-20 rounded-3xl bg-[#FAF5EC] p-5 sm:p-8 cutout-frame"
            >
              <div className="hidden sm:block absolute -top-6 -right-4 z-30 rotate-6">
                <StarburstStamp topLine="SIGNED" bottomLine="CERT" tone="emerald" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
                {/* Left: Isometric 3D Perspective Certificate Stage */}
                <div className="lg:col-span-6 stage-iso-split rounded-2xl p-5 sm:p-7 border-2 border-[#1C1917]/15 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(certItem.id)}
                    aria-label="Inspect Official Signed Certificate in fullscreen"
                    className="iso-card-3d group relative block w-full overflow-hidden rounded-xl border-[4px] border-[#FAF5EC] bg-[#161412] cursor-pointer"
                  >
                    <Image
                      src={certItem.src}
                      alt={certItem.title}
                      width={certItem.width}
                      height={certItem.height}
                      sizes="(max-width: 1024px) 90vw, 520px"
                      className="h-auto w-full object-cover"
                    />
                    <span
                      className="web-only-chrome absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#161412]/90 border border-[#FAF5EC]/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FAF5EC]"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#FDBA74]" />
                      Zoom 3D Certificate
                    </span>
                  </button>
                </div>

                {/* Right: Concise Verification Metadata & 3 Signatories */}
                <div className="lg:col-span-6 text-left">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#047857] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Official Signed Certificate
                  </span>

                  <h3
                    className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-none"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    Awarded to Carl V. Arbolado (SBIT-4F)
                  </h3>

                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#44403C]">
                    {certItem.caption}
                  </p>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {SUMMIT_META.signatories.map((sig) => (
                      <div
                        key={sig.name}
                        className="rounded-xl bg-[#F3EADF] border border-[#1C1917]/15 p-3"
                      >
                        <Award
                          className="h-4 w-4 text-[#EA580C]"
                          aria-hidden="true"
                        />
                        <p className="mt-1.5 text-xs font-extrabold text-[#1C1917] leading-snug">
                          {sig.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#57534E] leading-tight">
                          {sig.role}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="web-only-chrome mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(certItem.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1917] bg-[#EA580C] px-4 py-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white pill-tactile hover:bg-[#C2410C] cursor-pointer"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      <Maximize2 className="h-4 w-4" />
                      Inspect Fullscreen
                    </button>
                    <a
                      href="/media/ARBOLADO-CERTIFICATE.pdf"
                      download
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1917] bg-white px-4 py-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#1C1917] pill-tactile hover:bg-[#F3EADF]"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      <Download className="h-4 w-4 text-[#047857]" />
                      Download Original PDF
                    </a>
                    <ScallopedCalloutCloud
                      label="VERIFIED QCU"
                      variant="violet"
                      tailDirection="none"
                      className="hidden xl:inline-flex scale-75 origin-left -my-4"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* NEW DS-0002: 3x3 Editorial Campaign Poster Mosaic (Replaces Plain Thumbnail Reel!) */}
            <div className="relative z-20">
              <EditorialPosterMosaic onOpenLightbox={onOpenLightbox} />
            </div>
          </div>
        </div>

        <CurvedHorizonRibbon
          ribbonText="INTERACTIVE 3D SLIDE DECK — 5 SPEAKER DOCKS · 13 CLICKABLE SLIDES — FLIP OR CLICK PEEKING CARD —"
          fillBelow="#FAF5EC"
          textColor="#FAF5EC"
          idSuffix="proof"
          className="mt-10"
        />
      </div>
    </section>
  );
}
