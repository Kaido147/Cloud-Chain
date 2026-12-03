import { neon } from "@neondatabase/serverless";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { CommentItem, ReactionKey, ReactionsMap } from "@/lib/validations";

interface LocalStoreData {
  reactions: ReactionsMap;
  comments: CommentItem[];
}

const DEFAULT_STORE: LocalStoreData = {
  reactions: {
    well_documented: 14,
    clear_takeaways: 11,
    creative_design: 18,
    verified_proof: 12,
  },
  comments: [
    {
      id: "seed-1",
      authorName: "SBIT-4F Classmate",
      authorRole: "QCU Peer Reviewer",
      message:
        "Love how Session 3's '100 Today ≠ 100 Future' visual and the live auditorium photo connect right next to Gilbert Lazaro's notes!",
      createdAt: "2026-12-03T01:15:00.000Z",
    },
    {
      id: "seed-2",
      authorName: "AWS SBG Attendee",
      authorRole: "Summit Participant",
      message:
        "Super clear breakdown of Stablecoin backing models and how Gerald Berongoy tied AWS cloud compute back to Web3 decentralization.",
      createdAt: "2026-12-03T00:40:00.000Z",
    },
  ],
};

const LOCAL_FILE_PATH = path.join(process.cwd(), ".data", "feedback-store.json");

// Simple in-memory rate-limit window per IP
const ipTimestamps = new Map<string, number[]>();

export function checkRateLimit(ip: string, maxRequests = 15, windowMs = 60_000): boolean {
  const now = Date.now();
  const prev = ipTimestamps.get(ip) ?? [];
  const recent = prev.filter((ts) => now - ts < windowMs);
  if (recent.length >= maxRequests) {
    ipTimestamps.set(ip, recent);
    return false;
  }
  recent.push(now);
  ipTimestamps.set(ip, recent);
  return true;
}

async function readLocalStore(): Promise<LocalStoreData> {
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
    return {
      reactions: { ...DEFAULT_STORE.reactions, ...(parsed.reactions ?? {}) },
      comments: Array.isArray(parsed.comments) ? parsed.comments : DEFAULT_STORE.comments,
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

async function writeLocalStore(data: LocalStoreData): Promise<void> {
  try {
    await fs.mkdir(path.dirname(LOCAL_FILE_PATH), { recursive: true });
    await fs.writeFile(LOCAL_FILE_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Ignore read-only filesystem errors on serverless when DATABASE_URL is absent
  }
}

let schemaEnsured = false;

async function getNeonSql() {
  const dbUrl = process.env.DATABASE_URL;
  if (!dbUrl) return null;
  const sql = neon(dbUrl);
  if (!schemaEnsured) {
    await sql`
      CREATE TABLE IF NOT EXISTS reactions (
        reaction_key VARCHAR(32) PRIMARY KEY,
        count INTEGER NOT NULL DEFAULT 0,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS comments (
        id BIGSERIAL PRIMARY KEY,
        author_name VARCHAR(80) NOT NULL DEFAULT 'Anonymous Reviewer',
        author_role VARCHAR(60) NOT NULL DEFAULT 'Visitor',
        message VARCHAR(600) NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    schemaEnsured = true;
  }
  return sql;
}

export async function getReactions(): Promise<{ reactions: ReactionsMap; source: "neon" | "local" }> {
  try {
    const sql = await getNeonSql();
    if (sql) {
      const rows = await sql`SELECT reaction_key, count FROM reactions`;
      const map: ReactionsMap = { ...DEFAULT_STORE.reactions };
      for (const row of rows) {
        const key = row.reaction_key as ReactionKey;
        if (key in map) {
          map[key] = Number(row.count);
        }
      }
      return { reactions: map, source: "neon" };
    }
  } catch {
    // Graceful fallback to local store if DB is unreachable
  }

  const local = await readLocalStore();
  return { reactions: local.reactions, source: "local" };
}

export async function incrementReaction(
  key: ReactionKey
): Promise<{ reactions: ReactionsMap; source: "neon" | "local" }> {
  try {
    const sql = await getNeonSql();
    if (sql) {
      const seedCount = DEFAULT_STORE.reactions[key] ?? 0;
      await sql`
        INSERT INTO reactions (reaction_key, count, updated_at)
        VALUES (${key}, ${seedCount + 1}, NOW())
        ON CONFLICT (reaction_key)
        DO UPDATE SET count = reactions.count + 1, updated_at = NOW()
      `;
      return await getReactions();
    }
  } catch {
    // Fall back to local store
  }

  const local = await readLocalStore();
  local.reactions[key] = (local.reactions[key] ?? 0) + 1;
  await writeLocalStore(local);
  return { reactions: local.reactions, source: "local" };
}

export async function getComments(): Promise<{ comments: CommentItem[]; source: "neon" | "local" }> {
  try {
    const sql = await getNeonSql();
    if (sql) {
      const rows = await sql`
        SELECT id, author_name, author_role, message, created_at
        FROM comments
        ORDER BY created_at DESC
        LIMIT 30
      `;
      const comments: CommentItem[] = rows.map((r) => ({
        id: String(r.id),
        authorName: String(r.author_name),
        authorRole: String(r.author_role),
        message: String(r.message),
        createdAt: new Date(String(r.created_at)).toISOString(),
      }));
      return {
        comments: comments.length > 0 ? comments : DEFAULT_STORE.comments,
        source: "neon",
      };
    }
  } catch {
    // Graceful fallback
  }

  const local = await readLocalStore();
  return { comments: local.comments, source: "local" };
}

export async function addComment(input: {
  authorName: string;
  authorRole: string;
  message: string;
}): Promise<{ comment: CommentItem; source: "neon" | "local" }> {
  try {
    const sql = await getNeonSql();
    if (sql) {
      const rows = await sql`
        INSERT INTO comments (author_name, author_role, message)
        VALUES (${input.authorName}, ${input.authorRole}, ${input.message})
        RETURNING id, author_name, author_role, message, created_at
      `;
      const row = rows[0];
      return {
        comment: {
          id: String(row.id),
          authorName: String(row.author_name),
          authorRole: String(row.author_role),
          message: String(row.message),
          createdAt: new Date(String(row.created_at)).toISOString(),
        },
        source: "neon",
      };
    }
  } catch {
    // Fall back to local store
  }

  const local = await readLocalStore();
  const created: CommentItem = {
    id: `local-${Date.now()}`,
    authorName: input.authorName,
    authorRole: input.authorRole,
    message: input.message,
    createdAt: new Date().toISOString(),
  };
  local.comments = [created, ...local.comments].slice(0, 30);
  await writeLocalStore(local);
  return { comment: created, source: "local" };
}
