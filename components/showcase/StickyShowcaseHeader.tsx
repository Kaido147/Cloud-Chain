"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Award, Download, Printer } from "lucide-react";

const NAV_ITEMS = [
  { id: "proof", label: "01 · Proof" },
  { id: "chronology", label: "02 · Chronology" },
  { id: "ecosystem", label: "03 · Stack" },
  { id: "takeaways", label: "04 · 10 Takeaways" },
  { id: "ias-lens", label: "05 · IAS Lens" },
  { id: "feedback", label: "06 · Feedback" },
];

export function StickyShowcaseHeader() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState<string>("proof");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: 0.05 }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`web-only-chrome fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#161412]/95 backdrop-blur-md border-b border-[#FAF5EC]/15 py-2.5 shadow-lg"
          : "bg-transparent py-3.5 pointer-events-none"
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-[#EA580C] via-[#F59E0B] to-[#6D28D9] z-50"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 pointer-events-auto">
        {/* Left Author & Event Pill */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 rounded-full bg-[#FAF5EC] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1C1917] pill-tactile transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#EA580C] text-white">
            <Award className="h-3 w-3" aria-hidden="true" />
          </span>
          <span style={{ fontFamily: "var(--font-condensed)" }} className="text-sm">
            Carl V. Arbolado · SBIT-4F
          </span>
        </a>

        {/* Center Section Pills (Desktop) */}
        <nav
          aria-label="Portfolio sections"
          className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-1 border transition-colors ${
            scrolled
              ? "bg-[#292524]/90 border-[#FAF5EC]/15"
              : "bg-[#161412]/80 backdrop-blur-sm border-[#FAF5EC]/20"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-[#EA580C] text-white shadow-sm"
                    : "text-[#FAF5EC]/80 hover:text-white hover:bg-white/10"
                }`}
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Action Pills */}
        <div className="flex items-center gap-2">
          <a
            href="/media/ARBOLADO-CERTIFICATE.pdf"
            download
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border-2 border-[#FAF5EC] bg-[#161412] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FAF5EC] pill-tactile transition-transform hover:-translate-y-0.5 hover:bg-[#292524]"
            style={{ fontFamily: "var(--font-condensed)" }}
          >
            <Download className="h-3.5 w-3.5 text-[#FDBA74]" aria-hidden="true" />
            Cert PDF
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#FAF5EC] bg-[#EA580C] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white pill-tactile transition-transform hover:-translate-y-0.5 hover:bg-[#C2410C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF5EC]"
            style={{ fontFamily: "var(--font-condensed)" }}
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Save / Print PDF
          </button>
        </div>
      </div>
    </header>
  );
}
