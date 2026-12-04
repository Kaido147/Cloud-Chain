import React from "react";
import Image from "next/image";
import {
  Award,
  CheckCircle2,
  Cloud,
  Coins,
  Cpu,
  Globe,
  Layers,
  Lock,
  Server,
  ShieldAlert,
  ShieldCheck,
  TrendingDown,
  Zap,
} from "lucide-react";
import {
  ECOSYSTEM_LAYERS,
  EVIDENCE_ITEMS,
  IAS_SECURITY_PILLARS,
  STUDENT_REFLECTION,
  SUMMIT_META,
  TAKEAWAYS,
} from "@/data/summit-data";
import {
  CloudChainMascotSticker,
  CurvedHorizonRibbon,
  DiagonalTickerRibbon,
  GhostEchoHeadline,
  PosterMicroSignet,
  ScallopedCalloutCloud,
  StarburstStamp,
} from "@/components/poster/PosterPrimitives";

/**
 * Vector SVG Outlined Wordmark for razor-sharp PDF print rendering at any zoom level.
 */
function VectorOutlinedWord({
  text,
  fill = "#EA580C",
  stroke = "#FAF5EC",
  strokeWidth = 16,
  fontSize = 210,
  viewBoxWidth = 1600,
  viewBoxHeight = 230,
  className = "",
}: {
  text: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  fontSize?: number;
  viewBoxWidth?: number;
  viewBoxHeight?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      className={`overflow-visible select-none ${className}`}
      aria-hidden="true"
    >
      <text
        x="50%"
        y="82%"
        textAnchor="middle"
        fill="rgba(12, 8, 5, 0.45)"
        stroke="rgba(12, 8, 5, 0.45)"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fontSize={fontSize}
        fontWeight="900"
        letterSpacing="-4"
        transform="translate(0, 12)"
        style={{ fontFamily: "var(--font-display)", paintOrder: "stroke fill" }}
      >
        {text}
      </text>
      <text
        x="50%"
        y="82%"
        textAnchor="middle"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fontSize={fontSize}
        fontWeight="900"
        letterSpacing="-4"
        style={{ fontFamily: "var(--font-display)", paintOrder: "stroke fill" }}
      >
        {text}
      </text>
    </svg>
  );
}

function SlideTopChrome({
  slideNumber,
  category,
  theme = "dark",
}: {
  slideNumber: string;
  category: string;
  theme?: "dark" | "light";
}) {
  const isDark = theme === "dark";
  return (
    <div className="relative z-40 flex items-center justify-between w-full">
      <div className="flex items-center gap-3">
        <span
          className={`text-2xl font-black uppercase tracking-tight ${
            isDark ? "text-[#FAF5EC]" : "text-[#1C1917]"
          }`}
          style={{ fontFamily: "var(--font-display)" }}
        >
          CLOUDCHAIN
        </span>
        <span
          className={`rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] ${
            isDark
              ? "border-[#FAF5EC]/25 bg-white/10 text-[#FDBA74]"
              : "border-[#1C1917]/20 bg-[#F3EADF] text-[#9A3412]"
          }`}
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {category}
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <span
          className="rounded-full bg-[#FAF5EC] border-2 border-[#1C1917] px-4 py-1 text-sm font-extrabold uppercase tracking-wider text-[#1C1917] shadow-[0_3px_0_rgba(0,0,0,0.28)]"
          style={{ fontFamily: "var(--font-condensed)" }}
        >
          CARL V. ARBOLADO · SBIT-4F
        </span>
        <span
          className="rounded-full bg-[#EA580C] border-2 border-[#FAF5EC] px-4 py-1 text-sm font-extrabold uppercase tracking-widest text-white shadow-[0_3px_0_rgba(0,0,0,0.28)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {slideNumber} / 12
        </span>
      </div>
    </div>
  );
}

function SlideShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`ppt-slide relative w-[1920px] h-[1080px] shrink-0 overflow-hidden select-none ${className}`}
    >
      {children}
    </section>
  );
}

function DeckPhoto({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1600}
      height={1200}
      unoptimized
      loading="eager"
      className={className}
    />
  );
}

export function PresentationDeckSlides() {
  const byId = (id: string) =>
    EVIDENCE_ITEMS.find((e) => e.id === id) ?? EVIDENCE_ITEMS[0];

  const p1 = byId("photo-1");
  const p2 = byId("photo-2");
  const p3 = byId("photo-3");
  const p4 = byId("photo-4");
  const p5 = byId("photo-5");
  const p6 = byId("photo-6");
  const p7 = byId("photo-7");
  const p8 = byId("photo-8");
  const p9 = byId("photo-9");

  return (
    <div className="ppt-deck-root flex flex-col items-center bg-[#0D0B0A] py-8 gap-8 print:p-0 print:gap-0 print:bg-transparent">
      <style>{`
        @media print {
          @page {
            size: 20in 11.25in;
            margin: 0 !important;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 1920px !important;
            background: #161412 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .ppt-deck-root {
            padding: 0 !important;
            gap: 0 !important;
            display: block !important;
          }
          .ppt-slide {
            width: 1920px !important;
            height: 1080px !important;
            page-break-after: always;
            break-after: page;
            page-break-inside: avoid;
            break-inside: avoid;
          }
          .ppt-slide:last-child {
            page-break-after: auto;
            break-after: auto;
          }
        }
      `}</style>

      {/* =====================================================================
          SLIDE 01 — POSTER COVER STAGE ("SUMMIT")
         ===================================================================== */}
      <SlideShell className="stage-obsidian flex flex-col justify-between">
        <div className="px-16 pt-12">
          <SlideTopChrome
            slideNumber="01"
            category="AWS STUDENT BUILDER GROUP · QUEZON CITY UNIVERSITY"
            theme="dark"
          />
        </div>

        <div className="relative flex-1 flex flex-col items-center justify-center px-16 -mt-4">
          <div className="relative w-full flex justify-center z-10 -mb-28">
            <VectorOutlinedWord
              text="SUMMIT"
              fill="#EA580C"
              stroke="#FAF5EC"
              strokeWidth={18}
              fontSize={255}
              viewBoxWidth={1720}
              viewBoxHeight={275}
              className="w-[1620px] h-auto"
            />
            <div className="absolute right-24 bottom-6 z-30 rotate-6 scale-125">
              <CloudChainMascotSticker />
            </div>
          </div>

          <div className="relative z-20 grid grid-cols-12 items-end w-full gap-8 mt-4">
            <div className="col-span-3 pb-8">
              <p
                className="text-[26px] font-extrabold uppercase leading-[1.12] tracking-wide text-[#FAF5EC]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                HELD SEPT 23, 2026 AT QCU UNIVERSITY AUDITORIUM — FOUR INDUSTRY KEYNOTES ON CRYPTO, WEB3 RAILS, BITCOIN & AWS CLOUD.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#FAF5EC]/30 bg-white/10 px-4 py-1.5 text-sm font-bold text-[#FDBA74]">
                <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                Information Assurance & Security (IAS)
              </div>
            </div>

            <div className="col-span-6 flex justify-center">
              <div className="relative w-[650px] -rotate-2 rounded-3xl bg-[#291509] p-3.5 cutout-frame">
                <div className="absolute -left-10 -top-8 z-30 -rotate-12 scale-110">
                  <StarburstStamp topLine="SEPT 23" bottomLine="2026" tone="saffron" />
                </div>
                <div className="overflow-hidden rounded-2xl bg-[#FAF5EC]">
                  <DeckPhoto
                    src="/media/certificate-preview.png"
                    alt="Official Certificate of Appreciation"
                    className="w-full h-[390px] object-cover"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-3 py-1">
                  <span
                    className="text-xl font-extrabold uppercase tracking-wider text-[#FAF5EC]"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    CARL V. ARBOLADO · SBIT-4F · VERIFIED PARTICIPANT
                  </span>
                  <span className="rounded-full bg-[#047857] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-white border border-[#FAF5EC]/50">
                    SIGNED PROOF
                  </span>
                </div>
              </div>
            </div>

            <div className="col-span-3 flex justify-start pb-6">
              <ScallopedCalloutCloud
                label="1:00 – 4:00 PM"
                sublabel="4 KEYNOTES · 10 INSIGHTS"
                variant="violet"
                tailDirection="right"
                className="rotate-3 scale-115 origin-bottom-left"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <CurvedHorizonRibbon
            ribbonText="CLOUDCHAIN SUMMIT 2026 — BLOCKCHAIN & WEB3 IN AWS — QUEZON CITY UNIVERSITY AUDITORIUM —"
            fillBelow="#FAF5EC"
            textColor="#FAF5EC"
            idSuffix="ppt-s1"
          />
          <div className="bg-[#FAF5EC] pb-7 pt-0 px-16 text-center -mt-3">
            <p
              className="inline-block -rotate-2 text-3xl text-[#C2410C]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Seminar Learnings & Visual Report
            </p>
            <h1
              className="text-[54px] font-extrabold uppercase tracking-tight text-[#1C1917] leading-none"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              CLOUDCHAIN SUMMIT: BLOCKCHAIN AND WEB3 IN AWS
            </h1>
          </div>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 02 — VERIFIED CERTIFICATE & EXECUTIVE OVERVIEW ("PROOF")
         ===================================================================== */}
      <SlideShell className="grid grid-cols-12 bg-[#FAF5EC]">
        <div className="col-span-7 stage-iso-split relative flex flex-col justify-between p-14 border-r-4 border-[#1C1917]">
          <div className="flex items-center justify-between">
            <span
              className="rounded-full bg-[#161412] px-4 py-1.5 text-sm font-extrabold uppercase tracking-widest text-[#FAF5EC]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              OFFICIAL APPRECIATION CERTIFICATE
            </span>
            <StarburstStamp topLine="100%" bottomLine="VERIFIED" tone="emerald" />
          </div>

          <div className="relative my-auto flex flex-col items-center">
            <VectorOutlinedWord
              text="PROOF"
              fill="#EA580C"
              stroke="#FAF5EC"
              strokeWidth={15}
              fontSize={185}
              viewBoxWidth={1000}
              viewBoxHeight={200}
              className="w-[820px] h-auto -mb-16 relative z-10"
            />
            <div className="relative z-20 w-[860px] -rotate-2 rounded-3xl border-[6px] border-[#FAF5EC] bg-[#161412] p-3 shadow-[-20px_26px_42px_rgba(12,8,5,0.52)]">
              <DeckPhoto
                src="/media/certificate-preview.png"
                alt="Signed Certificate"
                className="w-full h-[520px] rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[#FAF5EC]">
            <span className="text-sm font-bold uppercase tracking-widest opacity-90">
              September 23, 2026 · University Auditorium, QCU
            </span>
            <PosterMicroSignet tone="light" />
          </div>
        </div>

        <div className="col-span-5 surface-parchment-grid flex flex-col justify-between p-14">
          <div className="flex justify-end">
            <span
              className="rounded-full bg-[#EA580C] border-2 border-[#1C1917] px-4 py-1 text-sm font-extrabold uppercase tracking-widest text-white shadow-[0_3px_0_#1C1917]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              02 / 12
            </span>
          </div>

          <div>
            <p
              className="inline-block -rotate-2 text-3xl text-[#C2410C]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Authenticated Participation
            </p>
            <h2
              className="mt-1 text-6xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-[0.94]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              Verified Attendance & Signatories
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#44403C]">
              Issued by the Amazon Web Services Student Builder Group – Quezon City University to{" "}
              <strong className="text-[#1C1917]">Carl V. Arbolado (SBIT-4F)</strong> for active participation across the afternoon technical program.
            </p>

            <div className="mt-7 space-y-3">
              {SUMMIT_META.signatories.map((sig) => (
                <div
                  key={sig.name}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 sticker-diecut-dark"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFEDD5] text-[#EA580C] border-2 border-[#1C1917]">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <p
                      className="text-2xl font-extrabold uppercase tracking-wide text-[#1C1917] leading-none"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {sig.name}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#57534E]">
                      {sig.role} · {sig.organization}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3.5">
              {SUMMIT_META.stats.map((st) => (
                <div
                  key={st.stamp}
                  className="rounded-2xl bg-[#161412] p-4 text-[#FAF5EC] border-2 border-[#1C1917]"
                >
                  <span
                    className="text-xs font-bold uppercase tracking-widest text-[#FDBA74]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {st.stamp}
                  </span>
                  <p
                    className="mt-1 text-3xl font-extrabold uppercase leading-none"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    {st.value}
                  </p>
                  <p className="mt-1 text-xs text-[#E7E5E4]/80">{st.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-right text-xs font-bold uppercase tracking-widest text-[#78716C]">
            QCU · INFORMATION ASSURANCE & SECURITY
          </div>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 03 — 3×3 EDITORIAL CAMPAIGN MOSAIC (ALL 9 LIVE PHOTOS)
         ===================================================================== */}
      <SlideShell className="stage-obsidian flex flex-col justify-between px-14 py-10">
        <SlideTopChrome
          slideNumber="03"
          category="ON-SITE VISUAL DOCUMENTATION · 9 LIVE QCU AUDITORIUM CAPTURES"
          theme="dark"
        />

        <div className="my-4 flex-1 grid grid-cols-3 grid-rows-3 gap-[4px] rounded-3xl bg-[#FAF5EC] p-[4px] overflow-hidden shadow-2xl">
          {/* Cell 1 */}
          <div className="stage-studio-ember relative overflow-hidden px-6 py-4 flex items-center justify-between">
            <div className="z-10 text-left max-w-[220px]">
              <span
                className="block text-[54px] font-extrabold uppercase leading-[0.82] text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                PRESENT
              </span>
              <span className="mt-1.5 block text-xs font-bold uppercase tracking-widest text-[#FAF5EC]/90">
                SBIT-4F Auditorium Attendance
              </span>
              <PosterMicroSignet className="mt-4 items-start" />
            </div>
            <div className="w-[300px] h-[220px] -rotate-2 overflow-hidden rounded-2xl border-[3.5px] border-[#FAF5EC] shadow-xl shrink-0">
              <DeckPhoto src={p1.src} alt={p1.title} className="w-full h-full object-cover object-top" />
            </div>
          </div>

          {/* Cell 2 */}
          <div className="stage-studio-obsidian relative overflow-hidden px-6 py-4 flex items-center justify-between">
            <div className="z-10 text-left max-w-[210px]">
              <span className="text-sm font-light text-[#FDBA74]">Official Stage</span>
              <span
                className="block text-[44px] font-extrabold uppercase leading-[0.88] text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                CLOUD & WEB3
              </span>
              <span className="mt-1 block text-xs text-[#E7E5E4]/80">
                Master Projector Cover
              </span>
              <PosterMicroSignet className="mt-4 items-start" />
            </div>
            <div className="w-[290px] h-[225px] rotate-1 overflow-hidden rounded-2xl border-[3.5px] border-[#FAF5EC] shadow-xl shrink-0">
              <DeckPhoto src={p9.src} alt={p9.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Cell 3 */}
          <div className="stage-studio-ember relative overflow-hidden px-6 py-4 flex items-center justify-between">
            <div className="z-10 text-left max-w-[220px]">
              <span
                className="block text-[44px] font-extrabold uppercase leading-[0.88] text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                DAY ONE TALK
              </span>
              <span className="block text-base font-light text-[#FAF5EC]">
                Dr. Rhonnel S. Paculanan
              </span>
              <PosterMicroSignet className="mt-4 items-start" />
            </div>
            <div className="w-[290px] h-[225px] -rotate-3 overflow-hidden rounded-2xl border-[3.5px] border-[#FAF5EC] shadow-xl shrink-0">
              <DeckPhoto src={p8.src} alt={p8.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Cell 4 */}
          <div className="stage-studio-obsidian relative overflow-hidden px-6 py-4 flex items-center justify-between">
            <div className="z-10 text-left">
              <GhostEchoHeadline
                text="TAMPER-PROOF"
                sizeClass="text-[40px]"
                className="items-start"
              />
              <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
                Distributed Ledger Lock
              </span>
            </div>
            <div className="w-[295px] h-[215px] rotate-2 overflow-hidden rounded-2xl border-[3.5px] border-[#FAF5EC] shadow-xl shrink-0">
              <DeckPhoto src={p4.src} alt={p4.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Cell 5 */}
          <div className="stage-studio-horizon relative overflow-hidden px-6 py-4 flex items-center justify-between">
            <div className="z-10 text-left max-w-[215px]">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FED7AA]">
                SESSION 01
              </span>
              <span
                className="block text-[44px] font-extrabold uppercase leading-[0.88] text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                BLOCKCHAIN 101
              </span>
              <span className="mt-1 block text-xs text-[#FAF5EC]/90">
                Jiro Reyes · Bitskwela CEO
              </span>
              <PosterMicroSignet className="mt-4 items-start" />
            </div>
            <div className="w-[295px] h-[215px] overflow-hidden rounded-2xl border-[3.5px] border-[#FAF5EC] shadow-floor-contact shrink-0">
              <DeckPhoto src={p7.src} alt={p7.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Cell 6 */}
          <div className="stage-studio-ember relative overflow-hidden px-6 py-4 flex items-center justify-between">
            <div className="z-10 text-left max-w-[215px]">
              <span className="rounded-full bg-[#6D28D9] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
                LIVE AT PODIUM
              </span>
              <span
                className="mt-2 block text-[42px] font-extrabold uppercase leading-[0.88] text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                SENATE ACT 1330
              </span>
              <span className="mt-1 block text-xs text-[#FFEDD5]">
                National Budget Blockchain
              </span>
              <PosterMicroSignet className="mt-3 items-start" />
            </div>
            <div className="w-[295px] h-[215px] -rotate-2 overflow-hidden rounded-2xl border-[3.5px] border-[#FAF5EC] shadow-xl shrink-0">
              <DeckPhoto src={p5.src} alt={p5.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Cell 7 */}
          <div className="stage-studio-ember relative overflow-hidden px-6 py-4 flex items-center justify-between">
            <div className="z-10 text-left max-w-[215px]">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FFEDD5]">
                NATIONWIDE
              </span>
              <span
                className="block text-[42px] font-extrabold uppercase leading-[0.88] text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                CAMPUS TOUR
              </span>
              <span className="mt-1 block text-xs text-[#FAF5EC]/90">
                UC · USeP · MCU · FEU · UP
              </span>
              <PosterMicroSignet className="mt-4 items-start" />
            </div>
            <div className="w-[295px] h-[215px] rotate-2 overflow-hidden rounded-2xl border-[3.5px] border-[#FAF5EC] shadow-xl shrink-0">
              <DeckPhoto src={p6.src} alt={p6.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Cell 8 */}
          <div className="stage-iso-split relative overflow-hidden px-6 py-4 flex items-center justify-between">
            <div className="z-10 text-left max-w-[215px]">
              <span className="rounded-full bg-[#161412] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#FAF5EC]">
                QCU STAGE
              </span>
              <span
                className="mt-2 block text-[42px] font-extrabold uppercase leading-[0.88] text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                APPRECIATION
              </span>
              <span className="mt-1 block text-xs font-bold text-[#1C1917]/80">
                Speaker Awarding Moment
              </span>
              <PosterMicroSignet tone="dark" className="mt-3 items-start" />
            </div>
            <div className="w-[295px] h-[215px] -rotate-3 overflow-hidden rounded-2xl border-[4px] border-[#FAF5EC] shadow-[-12px_16px_24px_rgba(0,0,0,0.45)] shrink-0">
              <DeckPhoto src={p3.src} alt={p3.title} className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Cell 9 */}
          <div className="stage-studio-obsidian relative overflow-hidden px-6 py-4 flex items-center justify-between">
            <DiagonalTickerRibbon
              text="SILENT TAX · 100 ≠ 100"
              variant="amber"
              className="absolute -right-14 bottom-3 -rotate-12 z-30 scale-90"
            />
            <div className="z-10 text-left max-w-[225px]">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                SPEAKER 03 LIVE
              </span>
              <span
                className="block text-[42px] font-extrabold uppercase leading-[0.88] text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                BEYOND HYPE
              </span>
              <span className="mt-1 block text-xs text-[#E7E5E4]/85">
                Gilbert “Tito G” Lazaro
              </span>
              <PosterMicroSignet className="mt-4 items-start" />
            </div>
            <div className="relative z-20 w-[265px] h-[220px] rotate-2 overflow-hidden rounded-2xl border-[3.5px] border-[#FAF5EC] shadow-xl shrink-0">
              <DeckPhoto src={p2.src} alt={p2.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 04 — OPENING PROGRAM ("DAY ONE" STUDIO HORIZON STAGE)
         ===================================================================== */}
      <SlideShell className="stage-studio-horizon flex flex-col justify-between px-16 py-12">
        <SlideTopChrome
          slideNumber="04"
          category="1:00 PM · OPENING CEREMONIES & UNIVERSITY WELCOME"
          theme="dark"
        />

        <div className="relative my-auto grid grid-cols-12 items-center gap-10">
          <div className="col-span-7 relative flex flex-col items-center">
            <VectorOutlinedWord
              text="DAY ONE"
              fill="#FDBA74"
              stroke="#FAF5EC"
              strokeWidth={16}
              fontSize={190}
              viewBoxWidth={1150}
              viewBoxHeight={205}
              className="w-[960px] h-auto -mb-14 relative z-10"
            />

            <div className="relative z-20 flex items-center justify-center gap-7">
              <div className="w-[430px] -rotate-3 rounded-3xl bg-[#FAF5EC] p-3 cutout-frame shadow-floor-contact">
                <DeckPhoto
                  src={p8.src}
                  alt={p8.title}
                  className="w-full h-[430px] rounded-2xl object-cover"
                />
                <p
                  className="mt-2 text-center text-lg font-extrabold uppercase text-[#1C1917]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  DR. RHONNEL S. PACULANAN · INSPIRATIONAL TALK
                </p>
              </div>

              <div className="w-[410px] rotate-3 rounded-3xl bg-[#FAF5EC] p-3 cutout-frame shadow-floor-contact">
                <DeckPhoto
                  src={p9.src}
                  alt={p9.title}
                  className="w-full h-[430px] rounded-2xl object-cover"
                />
                <p
                  className="mt-2 text-center text-lg font-extrabold uppercase text-[#1C1917]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  OFFICIAL CLOUDCHAIN SUMMIT STAGE
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-5 rounded-3xl bg-[#FAF5EC] p-10 cutout-frame">
            <p
              className="inline-block -rotate-2 text-3xl text-[#C2410C]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Setting the Afternoon Direction
            </p>
            <h2
              className="mt-1 text-6xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-[0.94]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              Ceremonial Kickoff at QCU Auditorium
            </h2>

            <div className="mt-7 space-y-4">
              {[
                {
                  num: "01",
                  title: "Invocation & Philippine National Anthem",
                  sub: "Formal university assembly opening the afternoon summit",
                },
                {
                  num: "02",
                  title: "Inspirational Talk — Dr. Rhonnel S. Paculanan",
                  sub: "Adviser, AWS Student Builder Group – QCU",
                },
                {
                  num: "03",
                  title: "Introduction of Sir Redentor Bucaling",
                  sub: "Framing how emerging cloud & Web3 skills impact IT students",
                },
                {
                  num: "04",
                  title: "Community Giveaway Announcement",
                  sub: "Energizing student builders ahead of the 4 industry talks",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-4 rounded-2xl bg-white p-4 border-2 border-[#1C1917]"
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EA580C] text-sm font-extrabold text-white"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <p
                      className="text-2xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-none"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm text-[#44403C]">{step.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-[#FAF5EC]/80">
          <span>CHRONOLOGY · PART 01</span>
          <span>QUEZON CITY UNIVERSITY AUDITORIUM</span>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 05 — SPEAKER 01 PART A: JIRO REYES ("CRYPTO")
         ===================================================================== */}
      <SlideShell className="grid grid-cols-12">
        <div className="col-span-6 stage-obsidian relative flex flex-col justify-between p-14 border-r-4 border-[#1C1917]">
          <div className="flex items-center justify-between">
            <span
              className="rounded-full bg-[#FAF5EC] px-4 py-1 text-sm font-extrabold uppercase tracking-wider text-[#1C1917]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              1ST SPEAKER · 1:30 PM
            </span>
            <StarburstStamp topLine="P2P" bottomLine="LEDGER" tone="saffron" />
          </div>

          <div className="relative my-auto flex flex-col items-center">
            <VectorOutlinedWord
              text="CRYPTO"
              fill="#EA580C"
              stroke="#FAF5EC"
              strokeWidth={16}
              fontSize={195}
              viewBoxWidth={1050}
              viewBoxHeight={210}
              className="w-[860px] h-auto -mb-14 relative z-10"
            />

            <div className="relative z-20 grid grid-cols-2 gap-5 w-full">
              <div className="-rotate-2 rounded-2xl bg-[#FAF5EC] p-2.5 cutout-frame">
                <DeckPhoto
                  src={p4.src}
                  alt={p4.title}
                  className="w-full h-[270px] rounded-xl object-cover"
                />
                <p
                  className="mt-2 text-center text-base font-extrabold uppercase text-[#1C1917]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  “THE BLOCKCHAIN IS TAMPER-PROOF”
                </p>
              </div>
              <div className="rotate-2 rounded-2xl bg-[#FAF5EC] p-2.5 cutout-frame">
                <DeckPhoto
                  src={p5.src}
                  alt={p5.title}
                  className="w-full h-[270px] rounded-xl object-cover"
                />
                <p
                  className="mt-2 text-center text-base font-extrabold uppercase text-[#1C1917]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  LIVE PODIUM · SENATE ACT S. 1330
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <ScallopedCalloutCloud
              label="TAMPER-PROOF VALUE"
              sublabel="DISTRIBUTED VERIFICATION"
              variant="emerald"
              tailDirection="none"
              className="scale-95 origin-left -my-3"
            />
            <PosterMicroSignet />
          </div>
        </div>

        <div className="col-span-6 surface-parchment-grid flex flex-col justify-between p-16">
          <div className="flex items-center justify-between">
            <span
              className="text-sm font-extrabold uppercase tracking-widest text-[#C2410C]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              SESSION 01 · BLOCKCHAIN 101
            </span>
            <span
              className="rounded-full bg-[#EA580C] border-2 border-[#1C1917] px-4 py-1 text-sm font-extrabold text-white shadow-[0_3px_0_#1C1917]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              05 / 12
            </span>
          </div>

          <div>
            <p
              className="inline-block -rotate-2 text-3xl text-[#C2410C]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Jiro Reyes · Co-Founder & CEO, Bitskwela
            </p>
            <h2
              className="mt-1 text-7xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-[0.92]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              Cryptocurrency & Tamper-Proof Ledgers
            </h2>

            <p className="mt-6 rounded-2xl border-l-6 border-[#EA580C] bg-white p-6 text-xl font-semibold leading-relaxed text-[#1C1917] shadow-sm">
              Cryptocurrency is a digital asset engineered to transfer value{" "}
              <span className="text-[#C2410C]">directly peer-to-peer</span> across blockchain networks—without relying solely on traditional financial middlemen.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4">
              <div className="rounded-2xl bg-white p-6 sticker-diecut-dark">
                <span
                  className="rounded-full bg-[#FFEDD5] px-3 py-0.5 text-xs font-extrabold uppercase text-[#9A3412]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  CORE MECHANISM
                </span>
                <h3
                  className="mt-2 text-3xl font-extrabold uppercase text-[#1C1917]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  Shared Verification Over Central Trust
                </h3>
                <p className="mt-1 text-base text-[#44403C]">
                  Distributed participants validate a shared ledger, preventing silent unauthorized tampering of historical records.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-6 sticker-diecut-dark">
                <span
                  className="rounded-full bg-[#F5F3FF] px-3 py-0.5 text-xs font-extrabold uppercase text-[#5B21B6]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  CIVIC & REAL-WORLD APPLICATION
                </span>
                <h3
                  className="mt-2 text-3xl font-extrabold uppercase text-[#1C1917]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  Public-Sector Accountability (S. No. 1330)
                </h3>
                <p className="mt-1 text-base text-[#44403C]">
                  Showcased real policy advocacy such as the Philippine National Budget Blockchain Act alongside everyday digital transfers.
                </p>
              </div>
            </div>
          </div>

          <div className="text-xs font-bold uppercase tracking-widest text-[#78716C]">
            KEYNOTE 01 OF 04 · FUNDAMENTALS
          </div>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 06 — SPEAKER 01 PART B: BITSKWELA & STUDENT CAREERS ("CAREERS")
         ===================================================================== */}
      <SlideShell className="surface-parchment-grid flex flex-col justify-between">
        <div className="px-16 pt-12">
          <SlideTopChrome
            slideNumber="06"
            category="SESSION 01 SPOTLIGHT · BITSKWELA EDUCATION & INTERNSHIP PATHWAY"
            theme="light"
          />
        </div>

        <div className="px-16 my-auto grid grid-cols-12 items-center gap-10">
          <div className="col-span-5">
            <p
              className="inline-block -rotate-2 text-3xl text-[#C2410C]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Bridging Classroom to Web3 Industry
            </p>
            <h2
              className="mt-1 text-7xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-[0.92]"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              Bitskwela & Student Internships
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#44403C]">
              Beyond explaining blockchain theory, Jiro Reyes spotlighted how Filipino students can gain hands-on industry experience right now.
            </p>

            <div className="mt-6 space-y-3.5">
              {[
                "Onboarding schools nationwide (UC, USeP, MCU, FEU, UP & QCU)",
                "Demystifying blockchain & digital assets in accessible local context",
                "Bitskwela Internship Program: real Web3 roles for aspiring students",
              ].map((pt) => (
                <div
                  key={pt}
                  className="flex items-center gap-3.5 rounded-2xl bg-white p-4 sticker-diecut-dark text-base font-bold text-[#1C1917]"
                >
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-[#047857]" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <ScallopedCalloutCloud
                label="INTERNSHIPS OPEN"
                sublabel="STUDENT CAREER ENTRYWAY"
                variant="emerald"
                tailDirection="right"
                className="-rotate-2"
              />
            </div>
          </div>

          <div className="col-span-7 relative flex flex-col items-center">
            <VectorOutlinedWord
              text="CAREERS"
              fill="#EA580C"
              stroke="#1C1917"
              strokeWidth={14}
              fontSize={180}
              viewBoxWidth={1120}
              viewBoxHeight={195}
              className="w-[920px] h-auto -mb-12 relative z-10"
            />

            <div className="relative z-20 grid grid-cols-12 gap-5 w-full items-center">
              <div className="col-span-7 -rotate-2 rounded-3xl bg-[#161412] p-3 cutout-frame">
                <DeckPhoto
                  src={p6.src}
                  alt={p6.title}
                  className="w-full h-[390px] rounded-2xl object-cover"
                />
                <p
                  className="mt-2 text-center text-lg font-extrabold uppercase text-[#FAF5EC]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  NATIONWIDE CAMPUS ONBOARDING TOUR
                </p>
              </div>

              <div className="col-span-5 space-y-5">
                <div className="rotate-2 rounded-2xl bg-[#161412] p-2.5 cutout-frame">
                  <DeckPhoto
                    src={p7.src}
                    alt={p7.title}
                    className="w-full h-[195px] rounded-xl object-cover"
                  />
                  <p
                    className="mt-1.5 text-center text-sm font-extrabold uppercase text-[#FDBA74]"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    JIRO REYES · CEO PROFILE
                  </p>
                </div>

                <div className="-rotate-1 rounded-2xl bg-[#161412] p-2.5 cutout-frame">
                  <DeckPhoto
                    src={p3.src}
                    alt={p3.title}
                    className="w-full h-[195px] rounded-xl object-cover"
                  />
                  <p
                    className="mt-1.5 text-center text-sm font-extrabold uppercase text-[#FDBA74]"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    QCU STAGE APPRECIATION
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="stage-terracotta py-4 px-16 flex items-center justify-between text-sm font-extrabold uppercase tracking-widest text-[#FAF5EC]">
          <span style={{ fontFamily: "var(--font-condensed)" }}>
            FEATURED BY CNN · NASDAQ · ESQUIRE · THE PHILIPPINE STAR
          </span>
          <span style={{ fontFamily: "var(--font-mono)" }}>BITSKWELA · WEB3 LITERACY</span>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 07 — SPEAKER 02 PART A: EMMANUEL IGNACIO ("WEB3" & RAILS)
         ===================================================================== */}
      <SlideShell className="stage-obsidian flex flex-col justify-between">
        <div className="px-16 pt-12">
          <SlideTopChrome
            slideNumber="07"
            category="2ND SPEAKER · 2:10 PM · EMMANUEL IGNACIO (COINS.PH SPOTLIGHT)"
            theme="dark"
          />
        </div>

        <div className="px-16 mt-2 relative z-20">
          <div className="grid grid-cols-12 items-center gap-8">
            <div className="col-span-5 relative">
              <VectorOutlinedWord
                text="WEB3"
                fill="#EA580C"
                stroke="#FAF5EC"
                strokeWidth={17}
                fontSize={220}
                viewBoxWidth={820}
                viewBoxHeight={230}
                className="w-[660px] h-auto"
              />
              <div className="absolute -top-4 right-4 rotate-12">
                <StarburstStamp topLine="COINS.PH" bottomLine="2014" tone="saffron" />
              </div>
              <p
                className="-mt-2 text-3xl text-[#FDBA74] -rotate-1"
                style={{ fontFamily: "var(--font-script)" }}
              >
                Emmanuel Ignacio · Building the Future of Web3
              </p>
            </div>

            <div className="col-span-7 grid grid-cols-2 gap-4">
              {[
                { n: "01", t: "Digital Ownership", d: "Verifiable user control over digital value & assets" },
                { n: "02", t: "Decentralization", d: "Open networks without single-platform lock-in" },
                { n: "03", t: "User Participation", d: "Active community governance & peer-to-peer activity" },
                { n: "04", t: "Blockchain Apps", d: "Programmable dApps & accessible Coins.ph wallets" },
              ].map((p) => (
                <div
                  key={p.n}
                  className="rounded-2xl border-[3px] border-[#FAF5EC] bg-[#231E1B] p-5 text-[#FAF5EC] shadow-lg"
                >
                  <span
                    className="rounded-md bg-[#6D28D9] px-2.5 py-0.5 text-xs font-extrabold text-white"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    PILLAR {p.n}
                  </span>
                  <h3
                    className="mt-2 text-3xl font-extrabold uppercase tracking-wide"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    {p.t}
                  </h3>
                  <p className="mt-1 text-sm text-[#E7E5E4]/80">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <CurvedHorizonRibbon
            ribbonText="BLOCKCHAIN AS MODERN PAYMENT INFRASTRUCTURE — FASTER VALUE SETTLEMENT & TOKENIZATION —"
            fillBelow="#FAF5EC"
            textColor="#FAF5EC"
            idSuffix="ppt-s7"
          />
          <div className="bg-[#FAF5EC] px-16 pb-10 pt-1 grid grid-cols-12 items-center gap-8">
            <div className="col-span-4 flex justify-center">
              <ScallopedCalloutCloud
                label="“TRADITIONAL PAYMENTS CAN BE SLOW & EXPENSIVE.”"
                variant="ember"
                tailDirection="right"
                className="-rotate-2 scale-105"
              />
            </div>

            <div className="col-span-4 rounded-2xl border-2 border-[#DC2626]/40 bg-[#FEF2F2] p-5">
              <span
                className="rounded-full bg-[#DC2626] px-3 py-0.5 text-xs font-extrabold uppercase text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                LEGACY RAILS
              </span>
              <h4
                className="mt-2 text-3xl font-extrabold uppercase text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Multi-Intermediary Friction
              </h4>
              <p className="mt-1 text-sm text-[#44403C]">
                High cross-border remittance fees and multi-day banking settlement windows.
              </p>
            </div>

            <div className="col-span-4 rounded-2xl border-[3px] border-[#1C1917] bg-white p-5 shadow-[0_5px_0_#1C1917]">
              <span
                className="inline-flex items-center gap-1 rounded-full bg-[#047857] px-3 py-0.5 text-xs font-extrabold uppercase text-white"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                <Zap className="h-3.5 w-3.5" />
                BLOCKCHAIN RAILS
              </span>
              <h4
                className="mt-2 text-3xl font-extrabold uppercase text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                24/7 Settlement & Tokenization
              </h4>
              <p className="mt-1 text-sm text-[#44403C]">
                Direct digital value transfer, programmable settlement, and real-world asset tokenization.
              </p>
            </div>
          </div>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 08 — SPEAKER 02 PART B: STABLECOINS VISUAL BLUEPRINT ("STABLE")
         ===================================================================== */}
      <SlideShell className="surface-parchment-grid flex flex-col justify-between px-16 py-12">
        <SlideTopChrome
          slideNumber="08"
          category="SESSION 02 DEEP-DIVE · STABLECOIN ARCHITECTURE & REAL-WORLD UTILITY"
          theme="light"
        />

        <div className="flex items-end justify-between gap-8 mt-2">
          <div>
            <p
              className="inline-block -rotate-2 text-3xl text-[#C2410C]"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Crypto Speed + Everyday Price Stability
            </p>
            <h2
              className="mt-1 text-7xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-none"
              style={{ fontFamily: "var(--font-condensed)" }}
            >
              Stablecoins: Backing, Features & 5 Uses
            </h2>
          </div>

          <VectorOutlinedWord
            text="STABLE"
            fill="#6D28D9"
            stroke="#1C1917"
            strokeWidth={13}
            fontSize={145}
            viewBoxWidth={720}
            viewBoxHeight={160}
            className="w-[460px] h-auto -mb-3"
          />
        </div>

        <div className="my-auto grid grid-cols-12 gap-7 items-stretch">
          <div className="col-span-4 rounded-3xl bg-[#161412] p-8 text-[#FAF5EC] border-[3.5px] border-[#1C1917] shadow-[0_8px_0_#EA580C] flex flex-col justify-between">
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full bg-[#EA580C] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-white"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                <Coins className="h-4 w-4" />
                2 COLLATERAL MODELS
              </span>
              <h3
                className="mt-4 text-4xl font-extrabold uppercase tracking-wide"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                How Value Stays Pegged
              </h3>
            </div>

            <div className="space-y-4 my-6">
              <div className="rounded-2xl bg-[#FAF5EC] p-5 text-[#1C1917]">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#C2410C]">
                  MODEL 01
                </span>
                <p
                  className="mt-1 text-3xl font-extrabold uppercase"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  Fiat-Collateralized
                </p>
                <p className="mt-1 text-sm text-[#44403C]">
                  Stability backed by reserves of fiat currencies (such as USD or PHP).
                </p>
              </div>

              <div className="rounded-2xl bg-[#FEF3C7] p-5 text-[#1C1917]">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#92400E]">
                  MODEL 02
                </span>
                <p
                  className="mt-1 text-3xl font-extrabold uppercase"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  Commodity-Backed
                </p>
                <p className="mt-1 text-sm text-[#44403C]">
                  Backed by tangible physical commodities such as gold or silver reserves.
                </p>
              </div>
            </div>

            <p className="text-xs text-[#FDBA74] font-semibold">
              Pegging curbs unpegged cryptocurrency price swings.
            </p>
          </div>

          <div className="col-span-4 rounded-3xl bg-white p-8 sticker-diecut-dark flex flex-col justify-between">
            <div>
              <span
                className="rounded-full bg-[#6D28D9] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-white"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                4 CORE FEATURES
              </span>
              <h3
                className="mt-4 text-4xl font-extrabold uppercase tracking-tight text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Built for Modern Apps
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3.5 my-5">
              {[
                { t: "01 · Accessibility", d: "Accessed & sent digitally 24/7 via wallets" },
                { t: "02 · Fast Transactions", d: "Quick transfer of value across borders" },
                { t: "03 · Price Stability", d: "Designed to resist extreme crypto volatility" },
                { t: "04 · Programmability", d: "Integrates into smart contracts & dApps" },
              ].map((f) => (
                <div
                  key={f.t}
                  className="rounded-2xl bg-[#FAF5EC] p-4 border border-[#1C1917]/15"
                >
                  <p
                    className="text-2xl font-extrabold uppercase text-[#1C1917] leading-none"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    {f.t}
                  </p>
                  <p className="mt-1 text-sm text-[#44403C]">{f.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-4 rounded-3xl bg-[#F3EADF] p-8 sticker-diecut-dark flex flex-col justify-between">
            <div>
              <span
                className="rounded-full bg-[#047857] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-white"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                5 PRACTICAL USES
              </span>
              <h3
                className="mt-4 text-4xl font-extrabold uppercase tracking-tight text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Real-World Utility
              </h3>
            </div>

            <div className="space-y-3 my-5">
              {[
                "Store digital value without wild swings",
                "Trade digital assets across markets",
                "Transfer money peer-to-peer instantly",
                "Potentially reduce transaction costs",
                "Send money internationally (remittances)",
              ].map((u, idx) => (
                <div
                  key={u}
                  className="flex items-center gap-3.5 rounded-2xl bg-white p-3.5 border-2 border-[#1C1917]"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#047857] text-xs font-extrabold text-white"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-base font-bold text-[#1C1917]">{u}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-[#78716C]">
          <span>KEYNOTE 02 · PAYMENT INFRASTRUCTURE</span>
          <span>COINS.PH & STABLECOIN ECOSYSTEM</span>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 09 — SPEAKER 03: GILBERT LAZARO ("BITCOIN" & SILENT TAX)
         ===================================================================== */}
      <SlideShell className="stage-terracotta relative flex flex-col justify-between px-16 py-12">
        <DiagonalTickerRibbon
          text="INFLATION IS A SILENT TAX  •  100 TODAY ≠ 100 FUTURE"
          variant="amber"
          className="absolute -right-24 bottom-12 -rotate-12 z-30"
        />

        <SlideTopChrome
          slideNumber="09"
          category="3RD SPEAKER · 2:55 PM · GILBERT “TITO G” LAZARO (BULLISH TITOVLOGS)"
          theme="dark"
        />

        <div className="relative z-20 my-auto grid grid-cols-12 items-center gap-10">
          <div className="col-span-5 flex flex-col items-center">
            <VectorOutlinedWord
              text="BITCOIN"
              fill="#FDBA74"
              stroke="#FAF5EC"
              strokeWidth={16}
              fontSize={195}
              viewBoxWidth={1100}
              viewBoxHeight={210}
              className="w-[740px] h-auto -mb-12 relative z-10"
            />

            <div className="relative z-20 w-[520px] -rotate-2 rounded-3xl bg-[#FAF5EC] p-3 cutout-frame">
              <DeckPhoto
                src={p2.src}
                alt={p2.title}
                className="w-full h-[390px] rounded-2xl object-cover"
              />
              <p
                className="mt-2 text-center text-lg font-extrabold uppercase text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                LIVE STAGE CAPTURE · “BITCOIN BEYOND THE HYPE”
              </p>
            </div>

            <div className="mt-5 z-30">
              <ScallopedCalloutCloud
                label="“BITCOIN IS NOT MAGIC."
                sublabel="DISCIPLINE IS THE EDGE.”"
                variant="violet"
                tailDirection="none"
                className="scale-110"
              />
            </div>
          </div>

          <div className="col-span-7 rounded-3xl bg-[#FAF5EC] p-10 cutout-frame space-y-6">
            <div>
              <p
                className="inline-block -rotate-2 text-3xl text-[#C2410C]"
                style={{ fontFamily: "var(--font-script)" }}
              >
                Asset, Validator Network & Market Psychology
              </p>
              <h2
                className="mt-1 text-6xl font-extrabold uppercase tracking-tight text-[#1C1917] leading-[0.94]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Bitcoin Beyond Speculation
              </h2>
              <p className="mt-2 text-base font-medium text-[#44403C]">
                Operates as both a <strong className="text-[#1C1917]">digital asset (BTC)</strong> and a{" "}
                <strong className="text-[#1C1917]">decentralized network</strong> run solely by users and validators—with{" "}
                <strong className="text-[#C2410C]">no single central operator</strong>.
              </p>
            </div>

            <div className="rounded-2xl border-[3px] border-[#1C1917] bg-white p-6">
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest text-[#C2410C]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <TrendingDown className="h-5 w-5" />
                  “WHAT IF YOUR MONEY LOSES VALUE EVEN IF YOU SAVE IT?”
                </span>
                <span className="rounded-full bg-[#FFEDD5] px-3 py-0.5 text-xs font-extrabold text-[#9A3412]">
                  100 Today ≠ 100 Future
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <div className="flex justify-between text-sm font-extrabold text-[#1C1917]">
                    <span>Today’s Cash (₱100 Nominal)</span>
                    <span>100% Purchasing Power</span>
                  </div>
                  <div className="mt-1.5 h-4 w-full rounded-full bg-[#1C1917]" />
                </div>
                <div>
                  <div className="flex justify-between text-sm font-extrabold">
                    <span className="text-[#44403C]">
                      After 10 Years (~5.5%/yr Inflation “Silent Tax”)
                    </span>
                    <span className="text-[#EA580C]">~₱59 Real Purchasing Power</span>
                  </div>
                  <div className="mt-1.5 h-4 w-full rounded-full bg-[#E7E5E4] overflow-hidden">
                    <div className="h-full w-[59%] rounded-full bg-gradient-to-r from-[#EA580C] to-[#F59E0B]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#F5F3FF] border-2 border-[#6D28D9] p-4">
                <p
                  className="text-xl font-extrabold uppercase text-[#4C1D95]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  Spot Bitcoin ETFs
                </p>
                <p className="mt-1 text-xs font-medium text-[#1C1917]">
                  Regulated Exchange-Traded Fund access for traditional investors.
                </p>
              </div>

              <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#047857] p-4">
                <p
                  className="text-xl font-extrabold uppercase text-[#047857]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  Best Time to Buy
                </p>
                <p className="mt-1 text-xs font-medium text-[#1C1917]">
                  When fewer purchasers are active and market hype is quiet.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FEF2F2] border-2 border-[#DC2626] p-4">
                <p
                  className="text-xl font-extrabold uppercase text-[#DC2626]"
                  style={{ fontFamily: "var(--font-condensed)" }}
                >
                  Worst Time to Buy
                </p>
                <p className="mt-1 text-xs font-medium text-[#1C1917]">
                  When crowd FOMO is euphorically rushing into the market.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs font-bold uppercase tracking-widest text-[#FAF5EC]/85">
          KEYNOTE 03 · MONETARY LITERACY & RISK DISCIPLINE
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 10 — SPEAKER 04: GERALD BERONGOY & 4-LAYER STACK ("CLOUD")
         ===================================================================== */}
      <SlideShell className="stage-obsidian flex flex-col justify-between px-16 py-12">
        <SlideTopChrome
          slideNumber="10"
          category="4TH SPEAKER · 3:30 PM · GERALD BERONGOY + FULL SUMMIT ECOSYSTEM STACK"
          theme="dark"
        />

        <div className="mt-2 grid grid-cols-12 items-center gap-8">
          <div className="col-span-5">
            <VectorOutlinedWord
              text="CLOUD"
              fill="#EA580C"
              stroke="#FAF5EC"
              strokeWidth={16}
              fontSize={190}
              viewBoxWidth={940}
              viewBoxHeight={200}
              className="w-[620px] h-auto -mb-3"
            />
            <p
              className="text-3xl text-[#FDBA74] -rotate-1"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Gerald Berongoy · Scaling the Decentralized Ideal
            </p>
            <p className="mt-2 text-base text-[#E7E5E4]/85 leading-relaxed">
              AWS cloud infrastructure supplies the elastic compute, storage, and networking backbone needed to run decentralized Web3 apps with{" "}
              <strong className="text-white">no single point of control</strong>.
            </p>
          </div>

          <div className="col-span-7 grid grid-cols-3 gap-4">
            {[
              {
                s: "01 · FOUNDATION",
                t: "AWS Cloud Infrastructure",
                d: "Compute, storage, networking & node uptime",
                Icon: Cloud,
              },
              {
                s: "02 · EXECUTION",
                t: "Applications & APIs",
                d: "Scalable dApp backends, wallets & services",
                Icon: Cpu,
              },
              {
                s: "03 · OUTCOME",
                t: "Web3 Ownership",
                d: "Distributed participation & reduced central lock-in",
                Icon: Globe,
              },
            ].map((node) => (
              <div
                key={node.s}
                className="rounded-3xl border-[3px] border-[#FAF5EC] bg-[#FAF5EC] p-6 text-[#1C1917] shadow-xl flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full bg-[#161412] px-3 py-0.5 text-[11px] font-extrabold text-[#FDBA74]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {node.s}
                  </span>
                  <node.Icon className="h-6 w-6 text-[#EA580C]" />
                </div>
                <div className="mt-5">
                  <h3
                    className="text-3xl font-extrabold uppercase leading-none"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    {node.t}
                  </h3>
                  <p className="mt-2 text-sm text-[#44403C]">{node.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border-[3.5px] border-[#FAF5EC] bg-[#211D1A] p-8 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Layers className="h-6 w-6 text-[#F59E0B]" />
              <h3
                className="text-3xl font-extrabold uppercase tracking-wide text-[#FAF5EC]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Ecosystem Synthesis: How All 4 Talks Interlock Into One Stack
              </h3>
            </div>
            <span className="rounded-full bg-[#047857] px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-white">
              UNIFIED ARCHITECTURE
            </span>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {ECOSYSTEM_LAYERS.map((ly) => {
              const badgeMap = {
                saffron: "bg-[#F59E0B] text-[#1C1917]",
                violet: "bg-[#6D28D9] text-white",
                emerald: "bg-[#047857] text-white",
                ember: "bg-[#EA580C] text-white",
              };
              return (
                <div
                  key={ly.layer}
                  className="rounded-2xl border border-[#FAF5EC]/20 bg-black/35 p-5 flex flex-col justify-between"
                >
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-0.5 text-xs font-extrabold uppercase ${badgeMap[ly.accent]}`}
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {ly.layer}
                    </span>
                    <h4
                      className="mt-3 text-2xl font-extrabold uppercase text-[#FAF5EC] leading-tight"
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {ly.title}
                    </h4>
                    <p className="mt-2 text-xs text-[#E7E5E4]/80 leading-relaxed">
                      {ly.summary}
                    </p>
                  </div>
                  <p className="mt-3 pt-2 border-t border-white/10 text-[11px] font-bold text-[#FDBA74]">
                    {ly.speakers}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 11 — 10 CORE SUMMIT TAKEAWAYS ("LEARNED" 5×2 POSTER MATRIX)
         ===================================================================== */}
      <SlideShell className="surface-parchment-grid flex flex-col justify-between">
        <div className="stage-obsidian px-16 py-8 border-b-4 border-[#1C1917]">
          <SlideTopChrome
            slideNumber="11"
            category="COMPLETE SEMINAR KEY LEARNINGS · ZERO-CLUTTER 5×2 POSTER MATRIX"
            theme="dark"
          />
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p
                className="inline-block -rotate-2 text-3xl text-[#FDBA74]"
                style={{ fontFamily: "var(--font-script)" }}
              >
                What We Learned Across 3 Hours
              </p>
              <h2
                className="text-6xl font-extrabold uppercase tracking-tight text-[#FAF5EC] leading-none"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                10 Core CloudChain Summit Takeaways
              </h2>
            </div>
            <GhostEchoHeadline
              text="LEARNED"
              sizeClass="text-5xl"
              className="items-end"
            />
          </div>
        </div>

        <div className="px-16 my-auto grid grid-cols-5 grid-rows-2 gap-5">
          {TAKEAWAYS.map((t) => {
            const catColor =
              t.category === "Crypto & Bitcoin"
                ? "bg-[#EA580C] text-white"
                : t.category === "Web3 & Stablecoins"
                ? "bg-[#6D28D9] text-white"
                : "bg-[#047857] text-white";

            return (
              <div
                key={t.number}
                className="rounded-3xl bg-white p-5 sticker-diecut-dark flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#1C1917] text-xl font-black shadow-[0_3px_0_#1C1917] ${catColor}`}
                      style={{ fontFamily: "var(--font-condensed)" }}
                    >
                      {t.number}
                    </span>
                    <span
                      className="text-[10px] font-extrabold uppercase tracking-wider text-[#78716C] text-right"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {t.category}
                    </span>
                  </div>

                  <h3
                    className="mt-4 text-[26px] font-extrabold uppercase tracking-tight text-[#1C1917] leading-[0.98]"
                    style={{ fontFamily: "var(--font-condensed)" }}
                  >
                    {t.posterHeadline}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#44403C] font-medium">
                    {t.oneLiner}
                  </p>
                </div>

                <p
                  className="mt-3 pt-2 border-t border-[#1C1917]/10 text-[10px] font-bold uppercase tracking-wider text-[#C2410C]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {t.speakerTag}
                </p>
              </div>
            );
          })}
        </div>

        <div className="px-16 pb-8 flex justify-between text-xs font-bold uppercase tracking-widest text-[#78716C]">
          <span>ALL 10 OFFICIAL TAKEAWAYS · SINGLE-GLANCE SUMMARY</span>
          <span>CARL V. ARBOLADO · SBIT-4F</span>
        </div>
      </SlideShell>

      {/* =====================================================================
          SLIDE 12 — IAS SECURITY LENS & PERSONAL SYNTHESIS FINALE ("TRUST")
         ===================================================================== */}
      <SlideShell className="flex flex-col justify-between bg-[#FAF5EC]">
        <div className="stage-terracotta relative px-16 pt-11 pb-10 border-b-4 border-[#1C1917] overflow-hidden">
          <DiagonalTickerRibbon
            text="IAS SECURITY LENS  •  CIA TRIAD  •  ZERO SINGLE POINT OF FAILURE"
            variant="amber"
            className="absolute -right-20 top-16 rotate-12 z-20"
          />

          <SlideTopChrome
            slideNumber="12"
            category="FINALE · INFORMATION ASSURANCE & SECURITY (IAS) + PERSONAL SYNTHESIS"
            theme="dark"
          />

          <div className="mt-5 grid grid-cols-12 items-center gap-8 relative z-20">
            <div className="col-span-4">
              <VectorOutlinedWord
                text="TRUST"
                fill="#FDBA74"
                stroke="#FAF5EC"
                strokeWidth={15}
                fontSize={185}
                viewBoxWidth={860}
                viewBoxHeight={195}
                className="w-[540px] h-auto -mb-3"
              />
              <p
                className="text-3xl text-[#FED7AA] -rotate-1"
                style={{ fontFamily: "var(--font-script)" }}
              >
                Connecting Summit Lessons to IAS
              </p>
              <h2
                className="mt-1 text-5xl font-extrabold uppercase text-[#FAF5EC] leading-[0.95]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Security Principles at Every Layer
              </h2>
            </div>

            <div className="col-span-8 grid grid-cols-3 gap-5">
              {IAS_SECURITY_PILLARS.map((pillar, idx) => {
                const Icon = idx === 0 ? Lock : idx === 1 ? Server : ShieldAlert;
                return (
                  <div
                    key={pillar.principle}
                    className="rounded-3xl bg-[#FAF5EC] p-6 border-[3.5px] border-[#1C1917] shadow-[0_8px_0_rgba(22,20,18,0.4)] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className="rounded-full bg-[#6D28D9] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {pillar.principle}
                        </span>
                        <Icon className="h-5 w-5 text-[#C2410C]" />
                      </div>
                      <h3
                        className="mt-3 text-3xl font-extrabold uppercase text-[#1C1917] leading-none"
                        style={{ fontFamily: "var(--font-condensed)" }}
                      >
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs font-bold text-[#C2410C]">
                        {pillar.sessionRef}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="surface-parchment-grid flex-1 px-16 py-8 flex items-center">
          <div className="w-full rounded-3xl bg-white p-8 px-10 sticker-diecut-dark grid grid-cols-12 items-center gap-10">
            <div className="col-span-8">
              <span
                className="rounded-full bg-[#FFEDD5] border border-[#9A3412]/25 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#9A3412]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {STUDENT_REFLECTION.eyebrow}
              </span>
              <h3
                className="mt-2.5 text-4xl font-extrabold uppercase tracking-tight text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                {STUDENT_REFLECTION.headline}
              </h3>
              <p className="mt-2 text-xl font-bold text-[#C2410C]">
                {STUDENT_REFLECTION.quote}
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#44403C]">
                {STUDENT_REFLECTION.body}
              </p>
              <p
                className="mt-4 text-2xl font-extrabold uppercase tracking-wider text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                — {STUDENT_REFLECTION.signOff}
              </p>
            </div>

            <div className="col-span-4 flex flex-col items-center justify-center gap-3">
              <ScallopedCalloutCloud
                label="THANK YOU!"
                sublabel="CLOUDCHAIN SUMMIT '26"
                variant="emerald"
                tailDirection="left"
                className="rotate-2 scale-115"
              />
              <PosterMicroSignet tone="dark" className="mt-2" />
            </div>
          </div>
        </div>
      </SlideShell>
    </div>
  );
}
