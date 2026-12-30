import { NextResponse } from "next/server";
import {
  enquirySchema,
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

  const parsed = enquirySchema.safeParse(body);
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

  // Honeypot check: silently accept to avoid tipping off automated bots
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thank you. Your enquiry has been received.",
    });
  }

  const rateLimit = checkRateLimit(`enquiry:${getClientIp(request)}`, {
    maxRequests: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Too many submissions in a short period. Please wait a few minutes or contact us directly via WhatsApp.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  const emailText = [
    "NEW PROJECT ENQUIRY — SOFIYYAH CONCEPT",
    "----------------------------------------",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Business / Brand: ${data.businessName || "Not provided"}`,
    `Service of Interest: ${data.service}`,
    `Budget Note: ${data.budget || "Not provided"}`,
    "",
    "Project Description:",
    data.projectDescription,
    "",
    "Additional Information:",
    data.additionalInfo || "None provided",
  ].join("\n");

  const dispatch = await sendAgencyNotificationEmail({
    subject: `New Enquiry: ${data.service} — ${data.name}`,
    replyTo: data.email,
    text: emailText,
    fields: {
      Name: data.name,
      Email: data.email,
      "Business / Brand": data.businessName || "Not provided",
      "Service of Interest": data.service,
      "Budget Note": data.budget || "Not provided",
      "Project Description": data.projectDescription,
      "Additional Information": data.additionalInfo || "None provided",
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
      "Thank you for reaching out. Your enquiry has been sent to SOFIYYAH CONCEPT, and we will respond via email.",
  });
}
