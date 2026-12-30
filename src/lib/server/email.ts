import { SITE_CONFIG } from "@/config/site";

export interface EmailDispatchPayload {
  subject: string;
  replyTo: string;
  text: string;
  fields?: Record<string, string>;
}

export interface EmailDispatchResult {
  ok: boolean;
  mode: "web3forms" | "formsubmit" | "error";
  errorMessage?: string;
}

/**
 * Sends enquiry & consultation emails using completely free services
 * with zero custom-domain requirement:
 * 1. Web3Forms (optional, free — set WEB3FORMS_ACCESS_KEY if preferred)
 * 2. FormSubmit AJAX (default, 100% free & unlimited — delivers directly to sofiyyahfahola@gmail.com)
 */
export async function sendAgencyNotificationEmail(
  payload: EmailDispatchPayload,
): Promise<EmailDispatchResult> {
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  // TEMPORARY TEST TARGET — switch back to SITE_CONFIG.contact.email after confirming delivery
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || "bomaolad@gmail.com";

  // 1. Optional Web3Forms (free)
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

  // 2. Default: FormSubmit AJAX (100% free, no API key or domain needed)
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
