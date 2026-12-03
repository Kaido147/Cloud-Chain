import { headers } from "next/headers";
import { connection } from "next/server";
import { addComment, checkRateLimit, getComments } from "@/lib/feedback-store";
import { commentPostSchema } from "@/lib/validations";

export async function GET() {
  await connection();
  const data = await getComments();
  return Response.json(data);
}

export async function POST(request: Request) {
  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    hdrs.get("x-real-ip") ??
    "local-visitor";

  if (!checkRateLimit(`comment:${ip}`, 8, 60_000)) {
    return Response.json(
      { error: "Rate limit reached. Please wait a minute before posting again." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = commentPostSchema.safeParse(body);
    if (!parsed.success) {
      return Response.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid feedback submission." },
        { status: 400 }
      );
    }

    const result = await addComment({
      authorName: parsed.data.authorName,
      authorRole: parsed.data.authorRole,
      message: parsed.data.message,
    });

    return Response.json(result, { status: 201 });
  } catch {
    return Response.json({ error: "Malformed JSON request." }, { status: 400 });
  }
}
