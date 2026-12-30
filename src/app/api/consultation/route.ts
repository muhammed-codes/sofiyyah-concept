import { NextResponse } from "next/server";
import {
  consultationSchema,
  extractFieldErrors,
} from "@/lib/validation/forms";
import { checkRateLimit } from "@/lib/server/rate-limit";
import { sendAgencyNotificationEmail } from "@/lib/server/email";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const parsed = consultationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        fieldErrors: extractFieldErrors(parsed.error),
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you. Your consultation request has been received.",
    });
  }

  const rateLimit = checkRateLimit(`consultation:${getClientIp(request)}`, {
    maxRequests: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Too many requests in a short period. Please wait a few minutes or message us directly on WhatsApp.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  const emailText = [
    "NEW CONSULTATION REQUEST — SOFIYYAH CONCEPT",
    "-------------------------------------------",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `WhatsApp / Phone: ${data.whatsappNumber || "Not provided"}`,
    `Business / Brand: ${data.businessName || "Not provided"}`,
    `Primary Service Focus: ${data.serviceFocus}`,
    `Preferred Contact Channel: ${data.preferredChannel}`,
    `Preferred Days / Timeframe: ${data.preferredTimeframe}`,
    "",
    "Consultation Goals & Context:",
    data.goals,
  ].join("\n");

  const dispatch = await sendAgencyNotificationEmail({
    subject: `Consultation Request: ${data.serviceFocus} — ${data.name}`,
    replyTo: data.email,
    text: emailText,
    fields: {
      Name: data.name,
      Email: data.email,
      "WhatsApp / Phone": data.whatsappNumber || "Not provided",
      "Business / Brand": data.businessName || "Not provided",
      "Primary Service Focus": data.serviceFocus,
      "Preferred Contact Method": data.preferredChannel,
      "Preferred Days / Timeframe": data.preferredTimeframe,
      "Consultation Goals": data.goals,
    },
  });

  if (!dispatch.ok) {
    return NextResponse.json(
      {
        ok: false,
        message: dispatch.errorMessage,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    mode: dispatch.mode,
    message:
      "Your consultation request has been received. Please note this is a request rather than an instant confirmation—SOFIYYAH CONCEPT will review your details and follow up to confirm a suitable time.",
  });
}
