import { headers } from "next/headers";
import { connection } from "next/server";
import { checkRateLimit, getReactions, incrementReaction } from "@/lib/feedback-store";
import { reactionPostSchema } from "@/lib/validations";

export async function GET() {
  await connection();
  const data = await getReactions();
  return Response.json(data);
}

export async function POST(request: Request) {
  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    hdrs.get("x-real-ip") ??
    "local-visitor";

  if (!checkRateLimit(`reaction:${ip}`, 25, 60_000)) {
    return Response.json(
      { error: "Too many reactions in a short window. Please wait a moment." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = reactionPostSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid reaction payload." },
        { status: 400 }
      );
    }

    const result = await incrementReaction(parsed.data.key);
    return Response.json(result);
  } catch {
    return Response.json({ error: "Malformed JSON request." }, { status: 400 });
  }
}
