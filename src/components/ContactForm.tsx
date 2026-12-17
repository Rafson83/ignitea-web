"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { LEGAL_UI_COPY } from "@/lib/legal";

interface ContactFormProps {
  locale: Locale;
  dict: Dictionary;
}

interface FieldErrors {
  name?: string;
  company?: string;
  contactChannel?: string;
  message?: string;
}

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(trimmed)) return true;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s().-]+$/.test(trimmed);
}

export function ContactForm({ locale, dict }: ContactFormProps) {
  const legalUi = LEGAL_UI_COPY[locale];
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contactChannel, setContactChannel] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = dict.contact.errors.nameRequired;
    }
    if (company.trim().length < 2) {
      next.company = dict.contact.errors.companyRequired;
    }
    if (!contactChannel.trim()) {
      next.contactChannel = dict.contact.errors.contactRequired;
    } else if (!isValidEmailOrPhone(contactChannel)) {
      next.contactChannel = dict.contact.errors.contactInvalid;
    }
    if (message.trim().length < 10) {
      next.message = dict.contact.errors.messageRequired;
    }
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  }

  function clearError(field: keyof FieldErrors) {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-[#EA580C]/25 bg-[#FFF7ED] p-8 sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EA580C] text-white">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#111827]">{dict.contact.successTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              {dict.contact.successBody}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setCompany("");
                setContactChannel("");
                setMessage("");
                setErrors({});
              }}
              className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#C2410C] underline underline-offset-4 hover:text-[#111827]"
            >
              {dict.advisor.actions.reset}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-[#111827]"
          >
            {dict.contact.nameLabel} <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="given-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError("name");
            }}
            placeholder={dict.contact.namePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`mt-2 w-full rounded-xl border bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors focus:bg-white focus:ring-2 ${
              errors.name
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-[#E5E7EB] focus:border-[#EA580C] focus:ring-[#EA580C]/20"
            }`}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold text-[#111827]"
          >
            {dict.contact.companyLabel} <span className="text-[#EA580C]">*</span>
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              clearError("company");
            }}
            placeholder={dict.contact.companyPlaceholder}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "contact-company-error" : undefined}
            className={`mt-2 w-full rounded-xl border bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors focus:bg-white focus:ring-2 ${
              errors.company
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-[#E5E7EB] focus:border-[#EA580C] focus:ring-[#EA580C]/20"
            }`}
          />
          {errors.company && (
            <p
              id="contact-company-error"
              className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.company}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-channel"
          className="block text-xs font-semibold text-[#111827]"
        >
          {dict.contact.contactChannelLabel} <span className="text-[#EA580C]">*</span>
        </label>
        <input
          id="contact-channel"
          type="text"
          value={contactChannel}
          onChange={(e) => {
            setContactChannel(e.target.value);
            clearError("contactChannel");
          }}
          placeholder={dict.contact.contactChannelPlaceholder}
          aria-invalid={Boolean(errors.contactChannel)}
          aria-describedby={errors.contactChannel ? "contact-channel-error" : undefined}
          className={`mt-2 w-full rounded-xl border bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors focus:bg-white focus:ring-2 ${
            errors.contactChannel
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-[#E5E7EB] focus:border-[#EA580C] focus:ring-[#EA580C]/20"
          }`}
        />
        {errors.contactChannel && (
          <p
            id="contact-channel-error"
            className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.contactChannel}</span>
          </p>
        )}
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[#111827]"
        >
          {dict.contact.messageLabel} <span className="text-[#EA580C]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearError("message");
          }}
          placeholder={dict.contact.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`mt-2 w-full resize-none rounded-xl border bg-[#FAFAFA] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none transition-colors focus:bg-white focus:ring-2 ${
            errors.message
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-[#E5E7EB] focus:border-[#EA580C] focus:ring-[#EA580C]/20"
          }`}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 flex items-center gap-1 text-xs text-red-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <span className="text-xs text-[#6B7280]">{dict.contact.responseTime}</span>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2 sm:w-auto"
        >
          <span>{dict.contact.submit}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-[#6B7280]">
        {legalUi.formPrivacyPrefix}{" "}
        <Link
          href={`/${locale}/privacy`}
          className="font-medium text-[#4B5563] underline underline-offset-2 hover:text-[#EA580C]"
        >
          {legalUi.formPrivacyLink}
        </Link>
        .
      </p>
    </form>
  );
}
