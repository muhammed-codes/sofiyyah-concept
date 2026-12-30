import { SITE_CONFIG } from "@/config/site";

export interface EmailDispatchPayload {
  subject: string;
  replyTo: string;
  text: string;
}

export interface EmailDispatchResult {
  ok: boolean;
  mode: "resend" | "dev-logged" | "unconfigured" | "error";
  errorMessage?: string;
}

/**
 * Sends transactional enquiry/consultation emails via Resend HTTP API
 * when `RESEND_API_KEY` is configured. Never exposes secrets to client code.
 */
export async function sendAgencyNotificationEmail(
  payload: EmailDispatchPayload,
): Promise<EmailDispatchResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.ENQUIRY_TO_EMAIL?.trim() || SITE_CONFIG.contact.email;
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    "SOFIYYAH CONCEPT <onboarding@resend.dev>";

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[SOFIYYAH CONCEPT — Dev Submission Log]", {
        to: toEmail,
        replyTo: payload.replyTo,
        subject: payload.subject,
        bodyPreview: payload.text,
      });
      return { ok: true, mode: "dev-logged" };
    }

    return {
      ok: false,
      mode: "unconfigured",
      errorMessage:
        "Email delivery is not yet configured on this deployment. Please contact us directly via WhatsApp or email.",
    };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "Unknown error");
      console.error("[SOFIYYAH CONCEPT — Resend Error]", response.status, errorText);
      return {
        ok: false,
        mode: "error",
        errorMessage:
          "We could not deliver your message automatically at this moment. Please try again or reach us directly on WhatsApp or email.",
      };
    }

    return { ok: true, mode: "resend" };
  } catch (error) {
    console.error("[SOFIYYAH CONCEPT — Network Error]", error);
    return {
      ok: false,
      mode: "error",
      errorMessage:
        "A network error occurred while sending your message. Please try again or message us directly on WhatsApp.",
    };
  }
}
