import { NextRequest, NextResponse } from "next/server";
import { buildEmailText, buildTelegramText, validateContact } from "@/lib/contact";

// POST /api/contact — recibe el formulario y lo reenvía a los canales configurados:
// - Email vía Resend (RESEND_API_KEY + CONTACT_TO_EMAIL) → registro completo.
// - Telegram vía Bot API (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID) → aviso instantáneo.
// Sin canales configurados responde 501 (el formulario muestra alternativa).
// Honeypot lleno = éxito falso (no delatar la trampa a los bots).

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

async function sendEmail(to: string, subject: string, text: string, replyTo: string): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portafolio <onboarding@resend.dev>",
      to: [to],
      subject,
      text,
      reply_to: replyTo,
    }),
  });
  if (!res.ok) throw new Error(`resend ${res.status}`);
}

async function sendTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN as string;
  const chatId = process.env.TELEGRAM_CHAT_ID as string;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  if (!res.ok) throw new Error(`telegram ${res.status}`);
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const v = validateContact((body ?? {}) as Record<string, unknown>);
  if (!v.ok) {
    if (v.code === "honeypot") return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: "validation", field: v.field, message: v.message }, { status: 400 });
  }

  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const sent: string[] = [];
  const to = process.env.CONTACT_TO_EMAIL;
  if (process.env.RESEND_API_KEY && to) {
    try {
      await sendEmail(to, `Nuevo mensaje del portafolio — ${v.value.name}`, buildEmailText(v.value), v.value.email);
      sent.push("email");
    } catch {
      // sigue con el siguiente canal
    }
  }
  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    try {
      await sendTelegram(buildTelegramText(v.value));
      sent.push("telegram");
    } catch {
      // sigue sin romper la respuesta si al menos un canal funcionó
    }
  }

  if (sent.length === 0) {
    const configured = Boolean(process.env.RESEND_API_KEY || process.env.TELEGRAM_BOT_TOKEN);
    return NextResponse.json(
      { ok: false, error: configured ? "delivery_failed" : "not_configured" },
      { status: configured ? 502 : 501 }
    );
  }
  return NextResponse.json({ ok: true });
}
