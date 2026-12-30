"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  ENQUIRY_SERVICE_OPTIONS,
  enquirySchema,
  extractFieldErrors,
} from "@/lib/validation/forms";
import { getMailtoUrl, getWhatsAppUrl, SITE_CONFIG } from "@/config/site";
import { Button } from "@/components/ui/Button";
import {
  FieldWrapper,
  SelectInput,
  TextareaInput,
  TextInput,
} from "@/components/ui/FormField";

interface EnquiryFormState {
  name: string;
  email: string;
  businessName: string;
  service: string;
  projectDescription: string;
  budget: string;
  additionalInfo: string;
  website: string;
}

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") ?? "";
  const initialService = (
    ENQUIRY_SERVICE_OPTIONS as readonly string[]
  ).includes(requestedService)
    ? requestedService
    : "";

  const [values, setValues] = useState<EnquiryFormState>({
    name: "",
    email: "",
    businessName: "",
    service: initialService,
    projectDescription: "",
    budget: "",
    additionalInfo: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  function updateField<K extends keyof EnquiryFormState>(
    key: K,
    value: EnquiryFormState[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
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

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      setStatus("error");
      setFeedbackMessage(
        "Please check the highlighted fields before submitting your enquiry.",
      );
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiry", {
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
            "We could not submit your enquiry right now. Please try again or reach out directly via WhatsApp or email.",
        );
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        data.message ||
          "Thank you. Your enquiry has been received by SOFIYYAH CONCEPT.",
      );
      setValues({
        name: "",
        email: "",
        businessName: "",
        service: "",
        projectDescription: "",
        budget: "",
        additionalInfo: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "A network error occurred while submitting your enquiry. Please try again or message us directly on WhatsApp.",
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
        <p className="eyebrow text-accent-strong">Project Enquiry Form</p>
        <p className="mt-2 text-sm text-ink-muted">
          Share the key details of your brand and project. Only essential fields
          are required.
        </p>
      </div>

      {/* Hidden Honeypot Field for Spam Protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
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
          id="enquiry-name"
          label="Full Name"
          required
          error={fieldErrors.name}
        >
          <TextInput
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            hasError={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "enquiry-name-error" : undefined}
          />
        </FieldWrapper>

        <FieldWrapper
          id="enquiry-email"
          label="Email Address"
          required
          error={fieldErrors.email}
        >
          <TextInput
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            hasError={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? "enquiry-email-error" : undefined
            }
          />
        </FieldWrapper>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FieldWrapper
          id="enquiry-business"
          label="Business or Brand Name"
          error={fieldErrors.businessName}
        >
          <TextInput
            id="enquiry-business"
            name="businessName"
            type="text"
            autoComplete="organization"
            placeholder="Your company, brand, or organisation"
            value={values.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            hasError={Boolean(fieldErrors.businessName)}
          />
        </FieldWrapper>

        <FieldWrapper
          id="enquiry-service"
          label="Service of Interest"
          required
          error={fieldErrors.service}
        >
          <SelectInput
            id="enquiry-service"
            name="service"
            value={values.service}
            onChange={(e) => updateField("service", e.target.value)}
            hasError={Boolean(fieldErrors.service)}
            aria-describedby={
              fieldErrors.service ? "enquiry-service-error" : undefined
            }
          >
            <option value="">Select a service</option>
            {ENQUIRY_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </SelectInput>
        </FieldWrapper>
      </div>

      <FieldWrapper
        id="enquiry-description"
        label="Project Description"
        required
        hint="Tell us about your objectives, audience, and what you are looking to create. (Note: we do not offer logo design.)"
        error={fieldErrors.projectDescription}
      >
        <TextareaInput
          id="enquiry-description"
          name="projectDescription"
          rows={5}
          placeholder="Briefly outline your project goals, current brand context, and any key deliverables you have in mind..."
          value={values.projectDescription}
          onChange={(e) => updateField("projectDescription", e.target.value)}
          hasError={Boolean(fieldErrors.projectDescription)}
          aria-describedby={
            fieldErrors.projectDescription
              ? "enquiry-description-error"
              : "enquiry-description-hint"
          }
        />
      </FieldWrapper>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FieldWrapper
          id="enquiry-budget"
          label="Estimated Budget"
          hint="Optional — helps us recommend the right scope."
          error={fieldErrors.budget}
        >
          <TextInput
            id="enquiry-budget"
            name="budget"
            type="text"
            placeholder="e.g., Flexible / To be discussed"
            value={values.budget}
            onChange={(e) => updateField("budget", e.target.value)}
            hasError={Boolean(fieldErrors.budget)}
          />
        </FieldWrapper>

        <FieldWrapper
          id="enquiry-additional"
          label="Additional Information"
          hint="Links, target launch window, or preferred reply method."
          error={fieldErrors.additionalInfo}
        >
          <TextInput
            id="enquiry-additional"
            name="additionalInfo"
            type="text"
            placeholder="Website URL, social handle, or notes"
            value={values.additionalInfo}
            onChange={(e) => updateField("additionalInfo", e.target.value)}
            hasError={Boolean(fieldErrors.additionalInfo)}
          />
        </FieldWrapper>
      </div>

      {/* Status Messages */}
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
            <p className="font-semibold text-ink">Enquiry Received</p>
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
              Unable to Submit
            </p>
            <p className="mt-1 text-ink-muted">{feedbackMessage}</p>
            <p className="mt-2 text-xs text-ink-subtle">
              Direct alternatives:{" "}
              <a
                href={getWhatsAppUrl(
                  "Hello SOFIYYAH CONCEPT, I would like to share a project enquiry.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-accent-strong"
              >
                WhatsApp ({SITE_CONFIG.contact.whatsappDisplay})
              </a>{" "}
              or{" "}
              <a
                href={getMailtoUrl("Project Enquiry — SOFIYYAH CONCEPT")}
                className="underline hover:text-accent-strong"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry…</span>
            </>
          ) : (
            <span>Send Project Enquiry</span>
          )}
        </Button>

        <p className="text-xs text-ink-subtle">
          Your details are used solely to respond to your enquiry.
        </p>
      </div>
    </form>
  );
}
