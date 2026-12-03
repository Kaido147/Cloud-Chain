"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUp, Check, Printer, RotateCcw, Sparkles } from "lucide-react";
import { ScriptSectionHeader } from "@/components/poster/PosterPrimitives";

type ReactionId = "clear_slides" | "creative_vibe" | "verified_proof" | "strong_ias";

const REACTIONS: Array<{
  id: ReactionId;
  emoji: string;
  label: string;
  baseCount: number;
  activeClass: string;
}> = [
  {
    id: "creative_vibe",
    emoji: "🔥",
    label: "Creative Poster Vibe",
    baseCount: 24,
    activeClass: "bg-[#EA580C] text-white",
  },
  {
    id: "clear_slides",
    emoji: "💡",
    label: "Clean Slide Pacing",
    baseCount: 19,
    activeClass: "bg-[#6D28D9] text-white",
  },
  {
    id: "verified_proof",
    emoji: "🎓",
    label: "Verified Attendance",
    baseCount: 21,
    activeClass: "bg-[#047857] text-white",
  },
  {
    id: "strong_ias",
    emoji: "🔐",
    label: "Strong IAS Security Lens",
    baseCount: 16,
    activeClass: "bg-[#C2410C] text-white",
  },
];

const QUICK_STAMPS = [
  "⭐ Ready for Grading",
  "👏 Breathable Presentation Flow",
  "📸 Great Live Stage Proof",
  "⚡ Zero-Clutter Takeaways",
] as const;

const STORAGE_KEY = "cloudchain_static_reactions_v2";

export function FeedbackWall() {
  const [tapped, setTapped] = useState<Record<ReactionId, boolean>>({
    creative_vibe: false,
    clear_slides: false,
    verified_proof: false,
    strong_ias: false,
  });
  const [selectedStamp, setSelectedStamp] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {
            tapped?: Partial<Record<ReactionId, boolean>>;
            stamp?: string | null;
          };
          if (parsed.tapped) {
            setTapped((prev) => ({ ...prev, ...parsed.tapped }));
          }
          if (parsed.stamp) {
            setSelectedStamp(parsed.stamp);
          }
        }
      } catch {
        // ignore localStorage restrictions
      }
    });
  }, []);

  const persistState = (
    nextTapped: Record<ReactionId, boolean>,
    nextStamp: string | null
  ) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ tapped: nextTapped, stamp: nextStamp })
      );
    } catch {
      // ignore
    }
  };

  const toggleReaction = (id: ReactionId) => {
    const next = { ...tapped, [id]: !tapped[id] };
    setTapped(next);
    persistState(next, selectedStamp);
  };

  const handleSelectStamp = (stamp: string) => {
    const next = selectedStamp === stamp ? null : stamp;
    setSelectedStamp(next);
    persistState(tapped, next);
  };

  const handleReset = () => {
    const clean: Record<ReactionId, boolean> = {
      creative_vibe: false,
      clear_slides: false,
      verified_proof: false,
      strong_ias: false,
    };
    setTapped(clean);
    setSelectedStamp(null);
    persistState(clean, null);
  };

  const hasAnySelection =
    Boolean(selectedStamp) || Object.values(tapped).some(Boolean);

  return (
    <section
      id="feedback"
      className="web-only-chrome surface-parchment-grid relative w-full scroll-mt-16 border-t-4 border-[#1C1917] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <ScriptSectionHeader
          stepBadge="06 · END OF PRESENTATION DECK"
          scriptEyebrow="Interactive Finale"
          headline="Tap a Sticker Reaction or Save as PDF"
          description="100% static & instant—tap any sticker badge to react to this showcase or export a clean copy."
          theme="light"
        />

        {/* Interactive Sticker Reaction Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          {REACTIONS.map((item) => {
            const isActive = tapped[item.id];
            const count = item.baseCount + (isActive ? 1 : 0);

            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.93 }}
                onClick={() => toggleReaction(item.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2.5 rounded-full border-[3px] border-[#1C1917] px-5 py-2.5 text-sm sm:text-base font-extrabold uppercase tracking-wider transition-all cursor-pointer shadow-[0_4px_0_#1C1917] hover:-translate-y-0.5 ${
                  isActive
                    ? item.activeClass
                    : "bg-white text-[#1C1917] hover:bg-[#F3EADF]"
                }`}
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                <span className="text-lg leading-none" aria-hidden="true">
                  {item.emoji}
                </span>
                <span>{item.label}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    isActive
                      ? "bg-black/25 text-white"
                      : "bg-[#F3EADF] text-[#1C1917]"
                  }`}
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {count}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Quick Review Stamp Selector */}
        <div className="mt-8 rounded-3xl bg-white p-6 sm:p-8 sticker-diecut-dark">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#78716C]">
            <Sparkles className="h-4 w-4 text-[#EA580C]" />
            <span style={{ fontFamily: "var(--font-mono)" }}>
              DROP A QUICK REVIEWER STAMP ON THIS DECK
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {QUICK_STAMPS.map((stamp) => {
              const active = selectedStamp === stamp;
              return (
                <button
                  key={stamp}
                  type="button"
                  onClick={() => handleSelectStamp(stamp)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#1C1917] px-4 py-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? "bg-[#161412] text-[#FDBA74] -rotate-1 scale-105"
                      : "bg-[#FAF5EC] text-[#1C1917] hover:bg-[#F3EADF]"
                  }`}
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {active ? <Check className="h-3.5 w-3.5 text-[#10B981]" /> : null}
                  {stamp}
                </button>
              );
            })}
          </div>

          {selectedStamp ? (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-sm font-bold text-[#047857]"
            >
              Stamped on your browser: “{selectedStamp}” — Thank you for reviewing Carl V. Arbolado’s showcase!
            </motion.p>
          ) : null}

          {/* Deck Action Footer Buttons */}
          <div className="mt-7 pt-5 border-t border-[#1C1917]/10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1917] bg-[#EA580C] px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-white pill-tactile hover:bg-[#C2410C] cursor-pointer"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              <Printer className="h-4 w-4" />
              Print / Export PDF
            </button>

            <a
              href="#top"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1C1917] bg-white px-5 py-2.5 text-sm font-extrabold uppercase tracking-wider text-[#1C1917] pill-tactile hover:bg-[#F3EADF]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              <ArrowUp className="h-4 w-4 text-[#6D28D9]" />
              Back to Cover Slide
            </a>

            {hasAnySelection ? (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#1C1917]/25 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Stamps
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
