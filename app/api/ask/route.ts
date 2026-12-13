import { NextRequest, NextResponse } from "next/server";
import { buildSystemPrompt } from "@/lib/assistant-kb";

// POST /api/ask { message: string } -> { reply: string, via: "ia" }
// Requiere NEMOTRON_API_KEY o GEMINI_API_KEY en el servidor (Vercel → Environment Variables).
// Sin key configurada responde 501 y el widget usa su base local. La key jamás llega al navegador.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQ = 20;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQ;
}

function clientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function stripMarkdown(t: string): string {
  return t
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .trim();
}

async function askNemotron(message: string): Promise<string> {
  const res = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.NEMOTRON_API_KEY}`,
    },
    body: JSON.stringify({
      model: "nvidia/nemotron-3-ultra-550b-a55b",
      messages: [
        { role: "system", content: buildSystemPrompt() },
        { role: "user", content: message },
      ],
      temperature: 0.3,
      max_tokens: 350,
    }),
  });
  if (!res.ok) throw new Error(`nemotron ${res.status}`);
  const data = await res.json();
  const reply: unknown = data?.choices?.[0]?.message?.content;
  if (typeof reply !== "string" || !reply.trim()) throw new Error("empty");
  return stripMarkdown(reply).slice(0, 900);
}

async function askGemini(message: string): Promise<string> {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY as string },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: buildSystemPrompt() }] },
        contents: [{ parts: [{ text: message }] }],
        generationConfig: { temperature: 0.3, maxOutputTokens: 350 },
      }),
    }
  );
  if (!res.ok) throw new Error(`gemini ${res.status}`);
  const data = await res.json();
  const parts: unknown = data?.candidates?.[0]?.content?.parts;
  const text = Array.isArray(parts)
    ? parts.map((p) => (typeof p?.text === "string" ? p.text : "")).join("")
    : "";
  if (!text.trim()) throw new Error("empty");
  return stripMarkdown(text).slice(0, 900);
}

export async function POST(req: NextRequest) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const message = typeof (body as { message?: unknown })?.message === "string"
    ? ((body as { message: string }).message as string).trim().slice(0, 500)
    : "";
  if (!message) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  try {
    if (process.env.NEMOTRON_API_KEY) {
      return NextResponse.json({ reply: await askNemotron(message), via: "ia" });
    }
    if (process.env.GEMINI_API_KEY) {
      return NextResponse.json({ reply: await askGemini(message), via: "ia" });
    }
    return NextResponse.json({ error: "not_configured" }, { status: 501 });
  } catch {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
