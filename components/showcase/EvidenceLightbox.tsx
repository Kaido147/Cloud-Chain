"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import { EVIDENCE_ITEMS } from "@/data/summit-data";

interface EvidenceLightboxProps {
  activeId: string | null;
  onClose: () => void;
  onSelect: (id: string) => void;
}

export function EvidenceLightbox({
  activeId,
  onClose,
  onSelect,
}: EvidenceLightboxProps) {
  const currentIndex = EVIDENCE_ITEMS.findIndex((item) => item.id === activeId);
  const activeItem = currentIndex >= 0 ? EVIDENCE_ITEMS[currentIndex] : null;

  useEffect(() => {
    if (!activeItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        const nextIdx = (currentIndex + 1) % EVIDENCE_ITEMS.length;
        onSelect(EVIDENCE_ITEMS[nextIdx].id);
      } else if (e.key === "ArrowLeft") {
        const prevIdx =
          (currentIndex - 1 + EVIDENCE_ITEMS.length) % EVIDENCE_ITEMS.length;
        onSelect(EVIDENCE_ITEMS[prevIdx].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem, currentIndex, onClose, onSelect]);

  return (
    <AnimatePresence>
      {activeItem ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="web-only-chrome fixed inset-0 z-[100] flex items-center justify-center bg-[#161412]/90 backdrop-blur-md p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 8 }}
            transition={{ duration: 0.2 }}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-[#FAF5EC] border-4 border-[#FAF5EC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 bg-[#161412] px-5 py-3.5 text-[#FAF5EC]">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="shrink-0 rounded-full bg-[#EA580C] px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-white"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {activeItem.badgeText}
                </span>
                <h3
                  className="truncate text-lg sm:text-xl font-bold uppercase tracking-wide"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {activeItem.downloadHref ? (
                  <a
                    href={activeItem.downloadHref}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#047857] px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#065F46]"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download PDF
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#EA580C] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex-1 overflow-auto bg-[#1C1917] flex items-center justify-center p-3 sm:p-6">
              <Image
                src={activeItem.src}
                alt={activeItem.title}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[68vh] w-auto rounded-xl object-contain shadow-xl"
              />

              {/* Prev / Next Controls */}
              <button
                type="button"
                aria-label="Previous evidence item"
                onClick={() => {
                  const prevIdx =
                    (currentIndex - 1 + EVIDENCE_ITEMS.length) %
                    EVIDENCE_ITEMS.length;
                  onSelect(EVIDENCE_ITEMS[prevIdx].id);
                }}
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FAF5EC] bg-[#161412]/85 text-[#FAF5EC] hover:bg-[#EA580C] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Next evidence item"
                onClick={() => {
                  const nextIdx = (currentIndex + 1) % EVIDENCE_ITEMS.length;
                  onSelect(EVIDENCE_ITEMS[nextIdx].id);
                }}
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#FAF5EC] bg-[#161412]/85 text-[#FAF5EC] hover:bg-[#EA580C] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Caption Footer */}
            <div className="bg-[#FAF5EC] px-5 py-4 border-t border-[#1C1917]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                  {activeItem.eyebrow}
                </p>
                <p className="mt-0.5 text-sm text-[#44403C]">{activeItem.caption}</p>
              </div>
              <span
                className="text-xs font-bold text-[#78716C] shrink-0"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {currentIndex + 1} / {EVIDENCE_ITEMS.length} · ESC TO CLOSE
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
