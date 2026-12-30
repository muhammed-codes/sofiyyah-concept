import { SITE_CONFIG } from "@/config/site";

export interface EmailDispatchPayload {
  subject: string;
  replyTo: string;
  text: string;
  fields?: Record<string, string>;
}

export interface EmailDispatchResult {
  ok: boolean;
  mode: "resend" | "web3forms" | "formsubmit" | "error";
  errorMessage?: string;
}

/**
 * Sends transactional enquiry/consultation emails with zero-config fallback:
 * 1. Resend API (when RESEND_API_KEY is configured)
 * 2. Web3Forms API (when WEB3FORMS_ACCESS_KEY is configured)
 * 3. FormSubmit AJAX API (free, zero-domain-required delivery to sofiyyahfahola@gmail.com)
 */
export async function sendAgencyNotificationEmail(
  payload: EmailDispatchPayload,
): Promise<EmailDispatchResult> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  const toEmail =
    process.env.ENQUIRY_TO_EMAIL?.trim() || SITE_CONFIG.contact.email;
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    "SOFIYYAH CONCEPT <onboarding@resend.dev>";

  // 1. Resend (recommended once custom domain is verified)
  if (resendKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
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

      if (response.ok) {
        return { ok: true, mode: "resend" };
      }

      const errorText = await response.text().catch(() => "Unknown error");
      console.error("[SOFIYYAH CONCEPT — Resend Error]", response.status, errorText);
    } catch (error) {
      console.error("[SOFIYYAH CONCEPT — Resend Network Error]", error);
    }
  }

  // 2. Web3Forms (free, zero custom domain required)
  if (web3FormsKey) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: payload.subject,
          from_name: SITE_CONFIG.name,
          replyto: payload.replyTo,
          message: payload.text,
          ...(payload.fields ?? {}),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
      };
      if (response.ok && data.success) {
        return { ok: true, mode: "web3forms" };
      }
      console.error("[SOFIYYAH CONCEPT — Web3Forms Error]", response.status, data);
    } catch (error) {
      console.error("[SOFIYYAH CONCEPT — Web3Forms Network Error]", error);
    }
  }

  // 3. FormSubmit AJAX (free, works immediately with Gmail — first submission sends activation link to recipient)
  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: SITE_CONFIG.url,
          Referer: `${SITE_CONFIG.url}/`,
        },
        body: JSON.stringify({
          _subject: payload.subject,
          _replyto: payload.replyTo,
          _template: "table",
          _captcha: "false",
          ...(payload.fields ?? { message: payload.text }),
        }),
      },
    );

    const data = (await response.json().catch(() => ({}))) as {
      success?: boolean | string;
      message?: string;
    };

    if (response.ok && (data.success === true || data.success === "true")) {
      return { ok: true, mode: "formsubmit" };
    }

    console.error("[SOFIYYAH CONCEPT — FormSubmit Error]", response.status, data);
    return {
      ok: false,
      mode: "error",
      errorMessage:
        "We could not deliver your message automatically right now. Please try again or reach us directly on WhatsApp or email.",
    };
  } catch (error) {
    console.error("[SOFIYYAH CONCEPT — Email Delivery Network Error]", error);
    return {
      ok: false,
      mode: "error",
      errorMessage:
        "A network error occurred while sending your message. Please try again or message us directly on WhatsApp.",
    };
  }
}
