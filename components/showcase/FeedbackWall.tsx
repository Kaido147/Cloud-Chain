"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, MessageSquarePlus, Send, Sparkles } from "lucide-react";
import type { CommentItem, ReactionKey, ReactionsMap } from "@/lib/validations";
import { ScriptSectionHeader } from "@/components/poster/PosterPrimitives";

const REACTION_OPTIONS: Array<{
  key: ReactionKey;
  emoji: string;
  label: string;
  activeBg: string;
}> = [
  {
    key: "well_documented",
    emoji: "👏",
    label: "Well Documented",
    activeBg: "bg-[#EA580C] text-white",
  },
  {
    key: "clear_takeaways",
    emoji: "💡",
    label: "Clear Takeaways",
    activeBg: "bg-[#6D28D9] text-white",
  },
  {
    key: "creative_design",
    emoji: "🔥",
    label: "Creative Poster Design",
    activeBg: "bg-[#C2410C] text-white",
  },
  {
    key: "verified_proof",
    emoji: "🎓",
    label: "Verified Attendance",
    activeBg: "bg-[#047857] text-white",
  },
];

const INITIAL_REACTIONS: ReactionsMap = {
  well_documented: 14,
  clear_takeaways: 11,
  creative_design: 18,
  verified_proof: 12,
};

function formatDateLabel(iso: string): string {
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) return "Recently";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(parsed));
}

export function FeedbackWall() {
  const [reactions, setReactions] = useState<ReactionsMap>(INITIAL_REACTIONS);
  const [clickedKeys, setClickedKeys] = useState<Record<string, boolean>>({});
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [loadedComments, setLoadedComments] = useState(false);

  const [authorName, setAuthorName] = useState("");
  const [authorRole, setAuthorRole] = useState("Instructor / Reviewer");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch("/api/reactions").then((r) => (r.ok ? r.json() : null)),
      fetch("/api/comments").then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([rxData, cmData]) => {
        if (cancelled) return;
        try {
          const saved = window.localStorage.getItem("cloudchain_reactions_v1");
          if (saved) {
            setClickedKeys(JSON.parse(saved) as Record<string, boolean>);
          }
        } catch {
          // ignore storage restrictions
        }
        if (rxData?.reactions) {
          setReactions(rxData.reactions as ReactionsMap);
        }
        if (Array.isArray(cmData?.comments)) {
          setComments(cmData.comments as CommentItem[]);
        }
        setLoadedComments(true);
      })
      .catch(() => {
        if (!cancelled) setLoadedComments(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleReaction = async (key: ReactionKey) => {
    setReactions((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
    const nextClicked = { ...clickedKeys, [key]: true };
    setClickedKeys(nextClicked);
    try {
      window.localStorage.setItem(
        "cloudchain_reactions_v1",
        JSON.stringify(nextClicked)
      );
    } catch {
      // ignore
    }

    try {
      const res = await fetch("/api/reactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.reactions) {
          setReactions(data.reactions as ReactionsMap);
        }
      }
    } catch {
      // Keep optimistic count
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmed = message.trim();
    if (trimmed.length < 3) {
      setErrorMessage("Please enter at least 3 characters for your note.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: authorName.trim() || "Anonymous Reviewer",
          authorRole,
          message: trimmed,
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data?.error ?? "Unable to save feedback right now.");
      } else if (data?.comment) {
        setComments((prev) => [data.comment as CommentItem, ...prev]);
        setMessage("");
        setStatusMessage("Thank you! Your note has been posted to the showcase.");
      }
    } catch {
      setErrorMessage("Network error while saving note. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="feedback"
      className="web-only-chrome surface-parchment-grid relative w-full scroll-mt-16 border-t-4 border-[#1C1917] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScriptSectionHeader
          stepBadge="06 · ZERO-FRICTION REACTIONS & REVIEWER WALL"
          scriptEyebrow="No Login Required"
          headline="One-Click Reactions & Reviewer Notes"
          description="Visiting instructors, panelists, and SBIT-4F classmates can react in a single tap or leave quick feedback below."
          theme="light"
        />

        {/* 1-Click Reaction Sticker Bar */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          {REACTION_OPTIONS.map((opt) => {
            const isTapped = Boolean(clickedKeys[opt.key]);
            return (
              <motion.button
                key={opt.key}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => handleReaction(opt.key)}
                className={`inline-flex items-center gap-2.5 rounded-full border-[3px] border-[#1C1917] px-5 py-2.5 text-sm sm:text-base font-extrabold uppercase tracking-wider transition-all cursor-pointer shadow-[0_4px_0_#1C1917] hover:-translate-y-0.5 ${
                  isTapped
                    ? opt.activeBg
                    : "bg-white text-[#1C1917] hover:bg-[#F3EADF]"
                }`}
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                <span className="text-lg leading-none" aria-hidden="true">
                  {opt.emoji}
                </span>
                <span>{opt.label}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    isTapped
                      ? "bg-black/25 text-white"
                      : "bg-[#F3EADF] text-[#1C1917]"
                  }`}
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {reactions[opt.key] ?? 0}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Form + Recent Notes Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Quick Feedback Form */}
          <form
            onSubmit={handleSubmitComment}
            className="lg:col-span-5 rounded-3xl bg-white p-6 sm:p-7 sticker-diecut-dark"
          >
            <div className="flex items-center gap-2 text-[#C2410C]">
              <MessageSquarePlus className="h-5 w-5" aria-hidden="true" />
              <h3
                className="text-2xl font-extrabold uppercase tracking-wide text-[#1C1917]"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                Leave a Quick Note
              </h3>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#57534E]">
              Optional name & role—no account or sign-in needed.
            </p>

            {/* Hidden Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="visitor-website">Website</label>
              <input
                id="visitor-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="author-name"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#44403C]"
                >
                  Name (Optional)
                </label>
                <input
                  id="author-name"
                  type="text"
                  maxLength={80}
                  placeholder="e.g., Prof. Santos / SBIT-4F Peer"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#1C1917]/25 bg-[#FAF5EC] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="author-role"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#44403C]"
                >
                  Role
                </label>
                <select
                  id="author-role"
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#1C1917]/25 bg-[#FAF5EC] px-3.5 py-2.5 text-sm font-medium text-[#1C1917] focus:border-[#EA580C] focus:outline-none"
                >
                  <option value="Instructor / Reviewer">Instructor / Reviewer</option>
                  <option value="SBIT-4F Classmate">SBIT-4F Classmate</option>
                  <option value="QCU Student">QCU Student</option>
                  <option value="Guest Visitor">Guest Visitor</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="feedback-message"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#44403C]"
                >
                  Comment or Evaluation Note *
                </label>
                <textarea
                  id="feedback-message"
                  required
                  rows={3}
                  maxLength={600}
                  placeholder="Share a quick thought on the seminar takeaways or showcase..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-xl border-2 border-[#1C1917]/25 bg-[#FAF5EC] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#EA580C] focus:outline-none"
                />
              </div>

              {errorMessage ? (
                <p className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/30 px-3 py-2 text-xs font-semibold text-[#DC2626]">
                  {errorMessage}
                </p>
              ) : null}

              {statusMessage ? (
                <p className="flex items-center gap-1.5 rounded-xl bg-[#ECFDF5] border border-[#047857]/30 px-3 py-2 text-xs font-semibold text-[#047857]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {statusMessage}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#1C1917] bg-[#EA580C] px-5 py-3 text-base font-extrabold uppercase tracking-wider text-white pill-tactile hover:bg-[#C2410C] disabled:opacity-60 cursor-pointer"
                style={{ fontFamily: "var(--font-condensed)" }}
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? "Posting Note..." : "Post Feedback Note"}
              </button>
            </div>
          </form>

          {/* Recent Comments Feed */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <p
                className="text-xs font-extrabold uppercase tracking-widest text-[#78716C]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                RECENT VISITOR & PEER NOTES ({comments.length})
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Live Feed
              </span>
            </div>

            {!loadedComments && comments.length === 0 ? (
              <div className="rounded-3xl bg-white p-6 border-2 border-[#1C1917]/15 text-sm text-[#78716C]">
                Loading visitor notes...
              </div>
            ) : (
              <div className="space-y-4">
                {comments.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-3xl bg-white p-5 sm:p-6 border-[3px] border-[#1C1917] shadow-[0_4px_0_#1C1917]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="text-lg font-extrabold uppercase tracking-wide text-[#1C1917]"
                          style={{ fontFamily: "var(--font-condensed)" }}
                        >
                          {item.authorName}
                        </span>
                        <span className="rounded-full bg-[#F5F3FF] px-2.5 py-0.5 text-[11px] font-bold text-[#6D28D9]">
                          {item.authorRole}
                        </span>
                      </div>
                      <span
                        className="text-xs text-[#78716C]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {formatDateLabel(item.createdAt)}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#44403C]">
                      {item.message}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
