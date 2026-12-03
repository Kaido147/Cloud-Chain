"use client";

import React, { useState } from "react";
import { SUMMIT_META } from "@/data/summit-data";
import { StickyShowcaseHeader } from "@/components/showcase/StickyShowcaseHeader";
import { HeroPosterStage } from "@/components/showcase/HeroPosterStage";
import { ProofGalleryStage } from "@/components/showcase/ProofGalleryStage";
import { TimelineSection } from "@/components/showcase/TimelineSection";
import { EcosystemAndTakeaways } from "@/components/showcase/EcosystemAndTakeaways";
import { FeedbackWall } from "@/components/showcase/FeedbackWall";
import { EvidenceLightbox } from "@/components/showcase/EvidenceLightbox";

export function PortfolioClientShell() {
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#proof"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:rounded-full focus:bg-[#EA580C] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to verified attendance proof
      </a>

      <StickyShowcaseHeader />

      <main className="flex-1">
        <HeroPosterStage onOpenLightbox={setLightboxId} />
        <ProofGalleryStage onOpenLightbox={setLightboxId} />
        <TimelineSection onOpenLightbox={setLightboxId} />
        <EcosystemAndTakeaways onOpenLightbox={setLightboxId} />
        <FeedbackWall />
      </main>

      {/* Academic & Poster Portfolio Footer */}
      <footer className="stage-obsidian border-t-4 border-[#1C1917] py-10 text-[#FAF5EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p
              className="text-xl font-extrabold uppercase tracking-wider text-[#FAF5EC]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              {SUMMIT_META.title} — {SUMMIT_META.participant} ({SUMMIT_META.section})
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#E7E5E4]/75">
              {SUMMIT_META.date} · {SUMMIT_META.time} · {SUMMIT_META.venue} ·{" "}
              {SUMMIT_META.organizers[0]}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="rounded-full border border-[#FAF5EC]/30 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#FDBA74]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              STATIC PRESENTATION DECK · DS-0001
            </span>
          </div>
        </div>
      </footer>

      <EvidenceLightbox
        activeId={lightboxId}
        onClose={() => setLightboxId(null)}
        onSelect={setLightboxId}
      />
    </div>
  );
}
