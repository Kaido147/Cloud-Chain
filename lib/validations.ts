import { z } from "zod";

export const REACTION_KEYS = [
  "well_documented",
  "clear_takeaways",
  "creative_design",
  "verified_proof",
] as const;

export type ReactionKey = (typeof REACTION_KEYS)[number];

export const reactionPostSchema = z.object({
  key: z.enum(REACTION_KEYS),
});

export const commentPostSchema = z.object({
  authorName: z
    .string()
    .trim()
    .max(80, "Name must be 80 characters or fewer.")
    .optional()
    .transform((v) => (v && v.length > 0 ? v : "Anonymous Reviewer")),
  authorRole: z
    .string()
    .trim()
    .max(60, "Role must be 60 characters or fewer.")
    .optional()
    .transform((v) => (v && v.length > 0 ? v : "Visitor")),
  message: z
    .string()
    .trim()
    .min(3, "Please enter at least 3 characters.")
    .max(600, "Feedback must be 600 characters or fewer."),
  // Hidden honeypot field — legitimate visitors leave this empty
  website: z.string().max(0, "Spam detected.").optional().default(""),
});

export type CommentItem = {
  id: string;
  authorName: string;
  authorRole: string;
  message: string;
  createdAt: string;
};

export type ReactionsMap = Record<ReactionKey, number>;
