"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Award,
  Camera,
  CheckCircle2,
  Download,
  ExternalLink,
  Maximize2,
} from "lucide-react";
import { EVIDENCE_ITEMS, SUMMIT_META } from "@/data/summit-data";
import {
  CurvedHorizonRibbon,
  ScallopedCalloutCloud,
  ScriptSectionHeader,
  StarburstStamp,
} from "@/components/poster/PosterPrimitives";

interface ProofGalleryStageProps {
  onOpenLightbox: (evidenceId: string) => void;
}

export function ProofGalleryStage({ onOpenLightbox }: ProofGalleryStageProps) {
  const certItem = EVIDENCE_ITEMS[0];
  const photoItems = EVIDENCE_ITEMS.slice(1);

  return (
    <section id="proof" className="relative w-full scroll-mt-16 overflow-hidden">
      {/* =====================================================================
          TERRACOTTA POSTER STAGE — Giant Outlined "PROOF" + Overlapping Polaroids
         ===================================================================== */}
      <div className="stage-terracotta relative pt-16 sm:pt-20 pb-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScriptSectionHeader
            stepBadge="01 · VERIFIED ATTENDANCE & EVIDENCE"
            scriptEyebrow="Trust First Verification"
            headline="Official Proof of Participation"
            description="Every piece of attendance evidence—Carl V. Arbolado's signed certificate and live QCU Auditorium photographs—is presented upfront for immediate verification."
            theme="dark"
          />

          {/* Layered Z-Axis Proof Collage */}
          <div className="relative mt-10 sm:mt-12">
            {/* PLANE 1: Monumental Outlined "PROOF" Backdrop Wordmark */}
            <div
              className="pointer-events-none hidden md:flex justify-center -mb-24 relative z-10"
              aria-hidden="true"
            >
              <span className="wordmark-parchment-outlined text-[8.5rem] lg:text-[11.5rem] xl:text-[13rem] leading-none">
                PROOF
              </span>
            </div>

            {/* PLANE 2: Dual Angled Auditorium Polaroid Cutouts overlapping "PROOF" */}
            <div className="relative z-20 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-10 items-stretch">
              {photoItems.map((photo, idx) => {
                const isLeft = idx === 0;
                return (
                  <motion.article
                    key={photo.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, delay: idx * 0.1 }}
                    className={`print-avoid-break group relative flex flex-col rounded-3xl bg-[#FAF5EC] p-3.5 sm:p-4 cutout-frame transition-transform duration-300 ${
                      isLeft ? "md:-rotate-2 hover:rotate-0" : "md:rotate-2 hover:rotate-0"
                    }`}
                  >
                    {/* Corner Sticker Badge */}
                    <div
                      className={`absolute -top-4 ${
                        isLeft ? "left-5" : "right-5"
                      } z-30 inline-flex items-center gap-1.5 rounded-full border-[3px] border-[#FAF5EC] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-md ${
                        isLeft ? "bg-[#161412]" : "bg-[#6D28D9]"
                      }`}
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      <Camera className="h-3.5 w-3.5 text-[#FDBA74]" aria-hidden="true" />
                      {photo.badgeText}
                    </div>

                    {/* Photo Cutout */}
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(photo.id)}
                      aria-label={`Open ${photo.title} in fullscreen`}
                      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#161412] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EA580C]"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 768px) 92vw, 46vw"
                        className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                          photo.id === "live-stage" ? "object-center" : "object-top"
                        }`}
                      />
                      <span
                        className="web-only-chrome absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#161412]/85 border border-[#FAF5EC]/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FAF5EC]"
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        <Maximize2 className="h-3.5 w-3.5 text-[#FDBA74]" />
                        Inspect Photo
                      </span>
                    </button>

                    {/* Polaroid Caption Strip */}
                    <div className="mt-4 flex flex-1 flex-col justify-between px-2 pb-1 text-left">
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#C2410C]">
                          {photo.eyebrow}
                        </p>
                        <h3
                          className="mt-1 text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-tight"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {photo.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                          {photo.caption}
                        </p>
                      </div>

                      {photo.linkedSessionId ? (
                        <div className="mt-4 pt-3 border-t border-[#1C1917]/10 flex items-center justify-between">
                          <a
                            href={`#${photo.linkedSessionId}`}
                            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#6D28D9] hover:text-[#4C1D95]"
                            style={{ fontFamily: "var(--font-condensed)" }}
                          >
                            Jump to Session 03 Notes (Gilbert Lazaro)
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      ) : null}
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Authenticated Official Certificate Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="print-avoid-break relative z-20 mt-10 rounded-3xl bg-[#FAF5EC] p-5 sm:p-7 lg:p-8 cutout-frame"
            >
              {/* Floating Emerald Stamp */}
              <div className="hidden sm:block absolute -top-7 -right-4 z-30 rotate-6">
                <StarburstStamp topLine="SIGNED" bottomLine="CERT" tone="emerald" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                {/* Certificate Preview */}
                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(certItem.id)}
                    className="group relative block w-full overflow-hidden rounded-2xl border-[3px] border-[#1C1917] shadow-lg cursor-pointer"
                  >
                    <Image
                      src={certItem.src}
                      alt={certItem.title}
                      width={certItem.width}
                      height={certItem.height}
                      sizes="(max-width: 1024px) 92vw, 540px"
                      className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                </div>

                {/* Certificate Metadata & 3 Official Signatories */}
                <div className="lg:col-span-6 text-left">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#047857] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Official Certificate of Appreciation
                  </span>

                  <h3
                    className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-none"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    Presented to Carl V. Arbolado (SBIT-4F)
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#44403C]">
                    {certItem.caption}
                  </p>

                  {/* Signatories List */}
                  <div className="mt-5 rounded-2xl bg-[#F3EADF] border border-[#1C1917]/15 p-4">
                    <p
                      className="text-xs font-extrabold uppercase tracking-widest text-[#78716C]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      AUTHENTICATED BY 3 OFFICIAL SIGNATORIES
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {SUMMIT_META.signatories.map((sig) => (
                        <li
                          key={sig.name}
                          className="flex items-start gap-2.5 text-sm text-[#1C1917]"
                        >
                          <Award
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]"
                            aria-hidden="true"
                          />
                          <div>
                            <span className="font-bold">{sig.name}</span>{" "}
                            <span className="text-[#57534E]">
                              — {sig.role}, {sig.organization}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Actions */}
                  <div className="web-only-chrome mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(certItem.id)}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1917] bg-[#EA580C] px-4 py-2 text-sm font-extrabold uppercase tracking-wider text-white pill-tactile hover:bg-[#C2410C] cursor-pointer"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      View Fullscreen
                    </button>
                    <a
                      href="/media/ARBOLADO-CERTIFICATE.pdf"
                      download
                      className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1917] bg-white px-4 py-2 text-sm font-extrabold uppercase tracking-wider text-[#1C1917] pill-tactile hover:bg-[#F3EADF]"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      <Download className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                      Download Original PDF
                    </a>
                    <ScallopedCalloutCloud
                      label="100% VERIFIED"
                      variant="emerald"
                      tailDirection="none"
                      className="hidden xl:inline-flex scale-75 origin-left -my-4"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Curved Horizon Transition back to Warm Parchment */}
        <CurvedHorizonRibbon
          ribbonText="1:00 PM OPENING CEREMONIES — 4 INDUSTRY SPEAKERS — CRYPTO · WEB3 · BITCOIN · AWS CLOUD —"
          fillBelow="#FAF5EC"
          textColor="#FAF5EC"
          idSuffix="proof"
          className="mt-8"
        />
      </div>
    </section>
  );
}
