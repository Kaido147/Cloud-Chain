import React from "react";

interface ScallopedCloudProps {
  label: string;
  sublabel?: string;
  variant?: "violet" | "ember" | "emerald";
  tailDirection?: "right" | "left" | "none";
  className?: string;
}

const CLOUD_FILLS: Record<NonNullable<ScallopedCloudProps["variant"]>, string> = {
  violet: "#6D28D9",
  ember: "#C2410C",
  emerald: "#047857",
};

/**
 * Die-cut scalloped thought/callout cloud inspired by modern poster-deck callouts,
 * complete with 4px cream sticker outline and trailing thought-dots.
 */
export function ScallopedCalloutCloud({
  label,
  sublabel,
  variant = "violet",
  tailDirection = "right",
  className = "",
}: ScallopedCloudProps) {
  const fill = CLOUD_FILLS[variant];

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      <div className="relative flex items-center justify-center px-7 py-5">
        <svg
          viewBox="0 0 280 128"
          className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_7px_0_rgba(22,20,18,0.38)]"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <path
            d="M46,88 C22,88 10,72 16,52 C12,32 30,16 54,22 C68,6 102,4 120,18 C142,4 180,6 196,22 C222,12 252,26 252,50 C270,62 264,90 238,94 C228,112 196,116 176,104 C156,118 118,118 100,104 C78,114 50,108 46,88 Z"
            fill={fill}
            stroke="#FAF5EC"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
        </svg>
        <div className="relative z-10 text-center px-3 py-1">
          <span
            className="block font-condensed text-lg sm:text-xl md:text-2xl font-extrabold uppercase tracking-wider text-white leading-none"
            style={{ fontFamily: "var(--font-condensed)" }}
          >
            {label}
          </span>
          {sublabel ? (
            <span className="mt-1 block text-[11px] font-semibold uppercase tracking-widest text-[#FAF5EC]/90">
              {sublabel}
            </span>
          ) : null}
        </div>
      </div>

      {tailDirection !== "none" ? (
        <div
          className={`flex items-center gap-2 -mt-1 ${
            tailDirection === "right" ? "self-end pr-5" : "self-start pl-5 flex-row-reverse"
          }`}
          aria-hidden="true"
        >
          <span
            className="h-4 w-4 rounded-full border-[3.5px] border-[#FAF5EC] shadow-[0_3px_0_rgba(22,20,18,0.35)]"
            style={{ backgroundColor: fill }}
          />
          <span
            className="h-2.5 w-2.5 translate-y-2 rounded-full border-[3px] border-[#FAF5EC] shadow-[0_2px_0_rgba(22,20,18,0.35)]"
            style={{ backgroundColor: fill }}
          />
        </div>
      ) : null}
    </div>
  );
}

interface StarburstStampProps {
  topLine: string;
  bottomLine: string;
  tone?: "saffron" | "emerald" | "violet" | "ember";
  className?: string;
}

const STAMP_COLORS: Record<
  NonNullable<StarburstStampProps["tone"]>,
  { fill: string; text: string }
> = {
  saffron: { fill: "#F59E0B", text: "#1C1917" },
  emerald: { fill: "#047857", text: "#FFFFFF" },
  violet: { fill: "#6D28D9", text: "#FFFFFF" },
  ember: { fill: "#EA580C", text: "#FFFFFF" },
};

/**
 * 12-point die-cut starburst stamp (e.g., "SEPT 23 / 2026" or "EST. / 2014").
 */
export function StarburstStamp({
  topLine,
  bottomLine,
  tone = "saffron",
  className = "",
}: StarburstStampProps) {
  const palette = STAMP_COLORS[tone];
  // 12-point starburst polygon around center (50,50)
  const points = Array.from({ length: 24 }, (_, idx) => {
    const angle = (idx * Math.PI) / 12 - Math.PI / 2;
    const radius = idx % 2 === 0 ? 47 : 36;
    const x = (50 + radius * Math.cos(angle)).toFixed(1);
    const y = (50 + radius * Math.sin(angle)).toFixed(1);
    return `${x},${y}`;
  }).join(" ");

  return (
    <div
      className={`relative inline-flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_5px_0_rgba(22,20,18,0.36)]"
        aria-hidden="true"
      >
        <polygon
          points={points}
          fill={palette.fill}
          stroke="#FAF5EC"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </svg>
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center leading-tight px-2"
        style={{ color: palette.text, fontFamily: "var(--font-condensed)" }}
      >
        <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider">
          {topLine}
        </span>
        <span className="text-sm sm:text-base font-extrabold uppercase tracking-tight">
          {bottomLine}
        </span>
      </div>
    </div>
  );
}

/**
 * Die-cut CloudChain Builder Emblem perched on the right shoulder of the hero display wordmark.
 */
export function CloudChainMascotSticker({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-3xl bg-[#161412] p-2.5 sm:p-3.5 sticker-diecut select-none ${className}`}
      title="AWS Student Builder Group · CloudChain Verified Node"
    >
      <svg
        viewBox="0 0 88 88"
        className="h-14 w-14 sm:h-20 sm:w-20"
        aria-hidden="true"
      >
        {/* Outer Hexagon Node */}
        <polygon
          points="44,6 77,25 77,63 44,82 11,63 11,25"
          fill="#FAF5EC"
          stroke="#161412"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {/* Cloud Silhouette inside Hexagon */}
        <path
          d="M27,53 H61 C66,53 69,49 69,44 C69,39 65,36 60,36 C59,28 52,23 44,23 C36,23 30,28 28,35 C23,36 20,40 20,45 C20,50 23,53 27,53 Z"
          fill="#EA580C"
          stroke="#161412"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Chain Link Smile / Node Eyes */}
        <circle cx="38" cy="39" r="3" fill="#161412" />
        <circle cx="50" cy="39" r="3" fill="#161412" />
        <path
          d="M37,46 Q44,51 51,46"
          fill="none"
          stroke="#161412"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Bottom SBIT-4F Tag */}
        <rect x="24" y="59" width="40" height="13" rx="6.5" fill="#6D28D9" />
        <text
          x="44"
          y="68.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.5"
          fontWeight="800"
          fontFamily="monospace"
        >
          AWS·W3
        </text>
      </svg>
    </div>
  );
}

interface CurvedHorizonRibbonProps {
  ribbonText: string;
  fillBelow?: string;
  textColor?: string;
  idSuffix: string;
  className?: string;
}

/**
 * Convex horizon arch divider with curved SVG <textPath> condensed ticker riding the crest.
 */
export function CurvedHorizonRibbon({
  ribbonText,
  fillBelow = "#FAF5EC",
  textColor = "#FAF5EC",
  idSuffix,
  className = "",
}: CurvedHorizonRibbonProps) {
  const pathId = `horizon-ribbon-${idSuffix}`;

  return (
    <div className={`relative w-full overflow-hidden leading-none select-none ${className}`}>
      <svg
        viewBox="0 0 1440 190"
        className="block w-full h-[96px] sm:h-[135px] md:h-[175px]"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Text path riding just above the convex hill crest */}
        <defs>
          <path
            id={pathId}
            d="M -40,148 Q 720,-8 1480,148"
          />
        </defs>

        {/* Convex hill surface transitioning into lower canvas */}
        <path
          d="M 0,168 Q 720,18 1440,168 L 1440,192 L 0,192 Z"
          fill={fillBelow}
        />

        <text
          fill={textColor}
          fontSize="24"
          fontWeight="800"
          letterSpacing="3.2"
          style={{ fontFamily: "var(--font-condensed)" }}
        >
          <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
            {ribbonText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}

interface ScriptSectionHeaderProps {
  scriptEyebrow: string;
  headline: string;
  description?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
  stepBadge?: string;
}

/**
 * Signature multi-voice header lockup: slanted script eyebrow tucked right above
 * an ultra-bold condensed uppercase headline.
 */
export function ScriptSectionHeader({
  scriptEyebrow,
  headline,
  description,
  align = "center",
  theme = "light",
  stepBadge,
}: ScriptSectionHeaderProps) {
  const isCentered = align === "center";
  const scriptColor = theme === "light" ? "text-[#C2410C]" : "text-[#FDBA74]";
  const titleColor = theme === "light" ? "text-[#1C1917]" : "text-[#FAF5EC]";
  const descColor = theme === "light" ? "text-[#44403C]" : "text-[#E7E5E4]/85";

  return (
    <div className={isCentered ? "text-center mx-auto max-w-3xl" : "text-left max-w-3xl"}>
      {stepBadge ? (
        <div className={`mb-3 flex ${isCentered ? "justify-center" : "justify-start"}`}>
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-widest pill-tactile ${
              theme === "light"
                ? "bg-[#1C1917] text-[#FAF5EC]"
                : "bg-[#FAF5EC] text-[#1C1917]"
            }`}
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {stepBadge}
          </span>
        </div>
      ) : null}

      <p
        className={`inline-block -rotate-2 text-2xl sm:text-3xl md:text-[34px] leading-none ${scriptColor}`}
        style={{ fontFamily: "var(--font-script)" }}
      >
        {scriptEyebrow}
      </p>

      <h2
        className={`mt-1 text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-[0.96] ${titleColor}`}
        style={{ fontFamily: "var(--font-condensed)" }}
      >
        {headline}
      </h2>

      {description ? (
        <p className={`mt-3 text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

/**
 * DS-0002 Atom: Unified bottom-center campaign micro-signet ("SBIT-4F / CLOUDCHAIN '26")
 * anchoring every tile in the 3x3 Editorial Poster Mosaic.
 */
export function PosterMicroSignet({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const color = tone === "light" ? "text-[#FAF5EC]" : "text-[#1C1917]";
  return (
    <div
      className={`pointer-events-none flex flex-col items-center justify-center leading-none select-none ${color} ${className}`}
    >
      <span
        className="text-[8px] font-bold uppercase tracking-[0.22em] opacity-80"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        SBIT-4F · QCU
      </span>
      <span
        className="mt-0.5 text-[11px] font-black uppercase tracking-wider"
        style={{ fontFamily: "var(--font-display)" }}
      >
        CLOUDCHAIN
      </span>
    </div>
  );
}

/**
 * DS-0002 Atom: Kinetic Ghost-Echo Headline (solid foreground condensed type
 * flanked vertically by low-opacity tonal ghost repeats).
 */
export function GhostEchoHeadline({
  text,
  sizeClass = "text-4xl sm:text-5xl",
  className = "",
}: {
  text: string;
  sizeClass?: string;
  className?: string;
}) {
  return (
    <div className={`relative flex flex-col items-center leading-[0.84] select-none ${className}`}>
      <span
        aria-hidden="true"
        className={`${sizeClass} font-extrabold uppercase tracking-tight text-[#FAF5EC]/12 -mb-2`}
        style={{ fontFamily: "var(--font-condensed)" }}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={`${sizeClass} font-extrabold uppercase tracking-tight text-[#FAF5EC]/24 -mb-1.5`}
        style={{ fontFamily: "var(--font-condensed)" }}
      >
        {text}
      </span>
      <span
        className={`relative z-10 ${sizeClass} font-extrabold uppercase tracking-tight text-[#FAF5EC] drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)]`}
        style={{ fontFamily: "var(--font-condensed)" }}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className={`${sizeClass} font-extrabold uppercase tracking-tight text-[#FAF5EC]/16 -mt-1.5`}
        style={{ fontFamily: "var(--font-condensed)" }}
      >
        {text}
      </span>
    </div>
  );
}

/**
 * DS-0002 Atom: Angled architectural caution / highlight ticker ribbon slicing across corners.
 */
export function DiagonalTickerRibbon({
  text,
  variant = "amber",
  className = "",
}: {
  text: string;
  variant?: "amber" | "violet";
  className?: string;
}) {
  const styles =
    variant === "amber"
      ? "bg-[#F59E0B] text-[#161412] border-y-2 border-[#161412]"
      : "bg-[#6D28D9] text-[#FAF5EC] border-y-2 border-[#FAF5EC]";

  const repeated = `${text}  •  ${text}  •  ${text}  •  ${text}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none whitespace-nowrap py-1 px-4 text-[11px] font-black uppercase tracking-[0.18em] shadow-md select-none ${styles} ${className}`}
      style={{ fontFamily: "var(--font-condensed)" }}
    >
      {repeated}
    </div>
  );
}
