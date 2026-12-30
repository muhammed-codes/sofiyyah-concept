"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  consultationSchema,
  ENQUIRY_SERVICE_OPTIONS,
  extractFieldErrors,
  PREFERRED_CONTACT_CHANNELS,
} from "@/lib/validation/forms";
import { getWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { EditorialSelect } from "@/components/ui/EditorialSelect";
import {
  FieldWrapper,
  TextareaInput,
  TextInput,
} from "@/components/ui/FormField";

interface ConsultationFormState {
  name: string;
  email: string;
  whatsappNumber: string;
  businessName: string;
  serviceFocus: string;
  preferredChannel: string;
  preferredTimeframe: string;
  goals: string;
  website: string;
}

export function ConsultationForm() {
  const [values, setValues] = useState<ConsultationFormState>({
    name: "",
    email: "",
    whatsappNumber: "",
    businessName: "",
    serviceFocus: "Creative Consultation",
    preferredChannel: "WhatsApp",
    preferredTimeframe: "",
    goals: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  function updateField<K extends keyof ConsultationFormState>(
    key: K,
    value: ConsultationFormState[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (status === "error") {
      setStatus("idle");
      setFeedbackMessage("");
    }
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedbackMessage("");

    const parsed = consultationSchema.safeParse(values);
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      setStatus("error");
      setFeedbackMessage(
        "Please review the highlighted fields before requesting your consultation.",
      );
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedbackMessage(
          data.message ||
            "We could not submit your consultation request right now. Please try again or book directly via WhatsApp.",
        );
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        data.message ||
          "Your consultation request has been received. We will review your details and follow up to confirm a suitable time.",
      );
      setValues({
        name: "",
        email: "",
        whatsappNumber: "",
        businessName: "",
        serviceFocus: "Creative Consultation",
        preferredChannel: "WhatsApp",
        preferredTimeframe: "",
        goals: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "A network error occurred. Please try again or request your consultation directly on WhatsApp.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 border border-border-subtle bg-surface/65 p-7 sm:p-10"
    >
      <div className="border-b border-border-subtle pb-5">
        <p className="eyebrow text-accent-strong">
          Consultation Request Form
        </p>
        <p className="mt-2 text-sm text-ink-muted">
          Submitting this form sends a consultation <strong>request</strong>. We
          review every request personally and reply to confirm a convenient time.
        </p>
      </div>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="consult-website">Website</label>
        <input
          id="consult-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FieldWrapper
          id="consult-name"
          label="Full Name"
          required
          error={fieldErrors.name}
        >
          <TextInput
            id="consult-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            hasError={Boolean(fieldErrors.name)}
          />
        </FieldWrapper>

        <FieldWrapper
          id="consult-email"
          label="Email Address"
          required
          error={fieldErrors.email}
        >
          <TextInput
            id="consult-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            hasError={Boolean(fieldErrors.email)}
          />
        </FieldWrapper>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FieldWrapper
          id="consult-whatsapp"
          label="WhatsApp / Phone Number"
          hint="Helpful if you prefer confirmation via WhatsApp."
          error={fieldErrors.whatsappNumber}
        >
          <TextInput
            id="consult-whatsapp"
            name="whatsappNumber"
            type="tel"
            autoComplete="tel"
            placeholder="e.g., +234 800 000 0000"
            value={values.whatsappNumber}
            onChange={(e) => updateField("whatsappNumber", e.target.value)}
            hasError={Boolean(fieldErrors.whatsappNumber)}
          />
        </FieldWrapper>

        <FieldWrapper
          id="consult-business"
          label="Business or Brand Name"
          error={fieldErrors.businessName}
        >
          <TextInput
            id="consult-business"
            name="businessName"
            type="text"
            autoComplete="organization"
            placeholder="Your company, brand, or organisation"
            value={values.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            hasError={Boolean(fieldErrors.businessName)}
          />
        </FieldWrapper>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FieldWrapper
          id="consult-service"
          label="Primary Focus"
          required
          error={fieldErrors.serviceFocus}
        >
          <EditorialSelect
            id="consult-service"
            name="serviceFocus"
            value={values.serviceFocus}
            onChange={(next) => updateField("serviceFocus", next)}
            options={ENQUIRY_SERVICE_OPTIONS}
            placeholder="Select a primary focus"
            hasError={Boolean(fieldErrors.serviceFocus)}
            ariaDescribedBy={
              fieldErrors.serviceFocus ? "consult-service-error" : undefined
            }
          />
        </FieldWrapper>

        <FieldWrapper
          id="consult-channel"
          label="Preferred Contact Method"
          required
          error={fieldErrors.preferredChannel}
        >
          <EditorialSelect
            id="consult-channel"
            name="preferredChannel"
            value={values.preferredChannel}
            onChange={(next) => updateField("preferredChannel", next)}
            options={PREFERRED_CONTACT_CHANNELS}
            placeholder="Select contact method"
            hasError={Boolean(fieldErrors.preferredChannel)}
            ariaDescribedBy={
              fieldErrors.preferredChannel ? "consult-channel-error" : undefined
            }
          />
        </FieldWrapper>
      </div>

      <FieldWrapper
        id="consult-timeframe"
        label="Preferred Days / General Timeframe"
        required
        hint="Share your preferred days or time windows (e.g., weekday afternoons WAT)."
        error={fieldErrors.preferredTimeframe}
      >
        <TextInput
          id="consult-timeframe"
          name="preferredTimeframe"
          type="text"
          placeholder="e.g., Tuesdays or Thursdays, afternoon WAT"
          value={values.preferredTimeframe}
          onChange={(e) => updateField("preferredTimeframe", e.target.value)}
          hasError={Boolean(fieldErrors.preferredTimeframe)}
        />
      </FieldWrapper>

      <FieldWrapper
        id="consult-goals"
        label="What Would You Like to Discuss?"
        required
        hint="Outline your brand challenge, upcoming campaign, or creative direction questions."
        error={fieldErrors.goals}
      >
        <TextareaInput
          id="consult-goals"
          name="goals"
          rows={5}
          placeholder="Tell us what you are working on and what clarity or outcome you hope to gain from the consultation..."
          value={values.goals}
          onChange={(e) => updateField("goals", e.target.value)}
          hasError={Boolean(fieldErrors.goals)}
        />
      </FieldWrapper>

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 border border-accent/40 bg-canvas p-4 text-sm text-ink"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-accent-strong"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-ink">
              Consultation Request Received
            </p>
            <p className="mt-1 text-ink-muted">{feedbackMessage}</p>
          </div>
        </div>
      ) : null}

      {status === "error" && feedbackMessage ? (
        <div
          role="alert"
          className="flex items-start gap-3 border border-feedback-error/50 bg-canvas p-4 text-sm text-ink"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-feedback-error"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-feedback-error">
              Request Not Sent
            </p>
            <p className="mt-1 text-ink-muted">{feedbackMessage}</p>
            <p className="mt-2 text-xs text-ink-subtle">
              You can also{" "}
              <a
                href={getWhatsAppUrl(
                  "Hello SOFIYYAH CONCEPT, I would like to request a creative consultation.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-accent-strong"
              >
                request your consultation directly on WhatsApp (
                {SITE_CONFIG.contact.whatsappDisplay})
              </a>
              .
            </p>
          </div>
        </div>
      ) : null}

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Request…</span>
            </>
          ) : (
            <span>Submit Consultation Request</span>
          )}
        </Button>
      </div>
    </form>
  );
}
