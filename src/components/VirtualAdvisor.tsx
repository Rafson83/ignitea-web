"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Printer,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";
import { LEGAL_UI_COPY } from "@/lib/legal";
import {
  briefToMarkdown,
  generateDeterministicBrief,
  type BriefInput,
  type GeneratedBrief,
} from "@/lib/brief-engine";
import { IgniteaLogo } from "./IgniteaLogo";

interface VirtualAdvisorProps {
  locale: Locale;
  dict: Dictionary;
}

type StepIndex = 0 | 1 | 2 | 3;

const INITIAL_INPUT = (locale: Locale): BriefInput => ({
  locale,
  companyName: "",
  contactName: "",
  contactEmail: "",
  industry: "b2b-services",
  teamSize: "small",
  projectTypes: ["web-app"],
  aiFeatures: ["lead-advisor"],
  goals: "",
  timeline: "standard",
  budget: "unsure",
  languagesCount: "4",
  existingUrl: "",
});

export function VirtualAdvisor({ locale, dict }: VirtualAdvisorProps) {
  const [step, setStep] = useState<StepIndex>(0);
  const [form, setForm] = useState<BriefInput>(() => INITIAL_INPUT(locale));
  const [brief, setBrief] = useState<GeneratedBrief | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiAvailable, setAiAvailable] = useState(false);
  const [copied, setCopied] = useState(false);
  const [briefSent, setBriefSent] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const legalUi = LEGAL_UI_COPY[locale];

  useEffect(() => {
    setForm((prev) => ({ ...prev, locale }));
  }, [locale]);

  useEffect(() => {
    let active = true;
    fetch("/api/generate-brief")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { aiAvailable?: boolean } | null) => {
        if (active && data) {
          setAiAvailable(Boolean(data.aiAvailable));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const steps = [
    dict.advisor.steps.business,
    dict.advisor.steps.scope,
    dict.advisor.steps.aiAndGoals,
    dict.advisor.steps.logistics,
  ];

  function toggleArrayField(field: "projectTypes" | "aiFeatures", id: string) {
    setValidationError(null);
    setForm((prev) => {
      const current = prev[field];
      if (field === "aiFeatures" && id === "none-yet") {
        return { ...prev, aiFeatures: ["none-yet"] };
      }
      const cleaned =
        field === "aiFeatures" ? current.filter((item) => item !== "none-yet") : current;
      const exists = cleaned.includes(id);
      const next = exists ? cleaned.filter((item) => item !== id) : [...cleaned, id];
      return { ...prev, [field]: next };
    });
  }

  async function handleGenerate(useAi = true) {
    if (form.projectTypes.length === 0) {
      setValidationError(dict.advisor.briefDoc.validationRequired);
      setStep(1);
      return;
    }

    setValidationError(null);
    setIsGenerating(true);
    setBriefSent(false);

    try {
      const res = await fetch("/api/generate-brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale, enhanceWithAi: useAi }),
      });
      if (res.ok) {
        const data = (await res.json()) as { brief: GeneratedBrief; aiAvailable?: boolean };
        setBrief(data.brief);
        if (typeof data.aiAvailable === "boolean") {
          setAiAvailable(data.aiAvailable);
        }
      } else {
        setBrief(generateDeterministicBrief({ ...form, locale }));
      }
    } catch {
      setBrief(generateDeterministicBrief({ ...form, locale }));
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleCopyMarkdown() {
    if (!brief) return;
    const md = briefToMarkdown(brief, dict.advisor.briefDoc, {
      disclaimer: legalUi.briefLegalDisclaimer,
      aiDisclosure: legalUi.briefAiDisclosure,
    });
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  }

  function handleDownloadMarkdown() {
    if (!brief) return;
    const md = briefToMarkdown(brief, dict.advisor.briefDoc, {
      disclaimer: legalUi.briefLegalDisclaimer,
      aiDisclosure: legalUi.briefAiDisclosure,
    });
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Ignitea-Brief-${brief.referenceId}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  function handlePrint() {
    window.print();
  }

  function handleReset() {
    setForm(INITIAL_INPUT(locale));
    setBrief(null);
    setStep(0);
    setBriefSent(false);
    setValidationError(null);
  }

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      {/* Left: Interactive Advisor Wizard */}
      <div className="no-print lg:col-span-5">
        <div className="ignitea-card rounded-2xl p-6 sm:p-7">
          {/* Engine Mode Status */}
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-3 py-1 text-[11px] font-semibold text-[#C2410C]">
              <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
              <span>{aiAvailable ? dict.advisor.modeAi : dict.advisor.modeSmart}</span>
            </div>
            <span className="font-mono text-[11px] font-medium text-[#6B7280]">
              {step + 1} / {steps.length}
            </span>
          </div>

          {/* Step Tabs */}
          <div className="mb-6 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {steps.map((label, idx) => {
              const isCurrent = step === idx;
              const isDone = step > idx;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setStep(idx as StepIndex)}
                  className={`rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold leading-tight transition-colors ${
                    isCurrent
                      ? "border-[#111827] bg-[#111827] text-white"
                      : isDone
                        ? "border-[#EA580C]/30 bg-[#FFF7ED] text-[#C2410C]"
                        : "border-[#E5E7EB] bg-[#FAFAFA] text-[#4B5563] hover:border-[#111827]/30"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {validationError && (
            <div className="mb-5 rounded-xl border border-[#EA580C]/35 bg-[#FFF7ED] px-4 py-3 text-xs font-medium text-[#C2410C]">
              {validationError}
            </div>
          )}

          {/* Step 0: Business */}
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#111827]">
                  {dict.advisor.fields.companyName}
                </label>
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  placeholder={dict.advisor.fields.companyPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#EA580C] focus:bg-white focus:ring-2 focus:ring-[#EA580C]/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#111827]">
                    {dict.advisor.fields.contactName}
                  </label>
                  <input
                    type="text"
                    value={form.contactName}
                    onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                    placeholder={dict.advisor.fields.contactPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#EA580C] focus:bg-white focus:ring-2 focus:ring-[#EA580C]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111827]">
                    {dict.advisor.fields.contactEmail}
                  </label>
                  <input
                    type="email"
                    value={form.contactEmail}
                    onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                    placeholder={dict.advisor.fields.emailPlaceholder}
                    className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#EA580C] focus:bg-white focus:ring-2 focus:ring-[#EA580C]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827]">
                  {dict.advisor.fields.industry}
                </label>
                <select
                  value={form.industry}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#EA580C] focus:bg-white"
                >
                  {dict.advisor.options.industries.map((ind) => (
                    <option key={ind.id} value={ind.id}>
                      {ind.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827]">
                  {dict.advisor.fields.teamSize}
                </label>
                <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {dict.advisor.options.teamSizes.map((size) => {
                    const active = form.teamSize === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setForm({ ...form, teamSize: size.id })}
                        className={`rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                          active
                            ? "border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]"
                            : "border-[#E5E7EB] bg-[#FAFAFA] text-[#4B5563] hover:border-[#111827]/30"
                        }`}
                      >
                        {size.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Project Scope */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[#111827]">
                  {dict.advisor.fields.projectTypes}
                </h3>
                <p className="mt-0.5 text-xs text-[#6B7280]">
                  {dict.advisor.fields.projectTypesHint}
                </p>
              </div>

              <div className="space-y-2.5">
                {dict.advisor.options.projectTypes.map((opt) => {
                  const selected = form.projectTypes.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleArrayField("projectTypes", opt.id)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                        selected
                          ? "border-[#EA580C] bg-[#FFF7ED]"
                          : "border-[#E5E7EB] bg-[#FAFAFA] hover:border-[#111827]/30"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-md border ${
                          selected
                            ? "border-[#EA580C] bg-[#EA580C] text-white"
                            : "border-[#9CA3AF] bg-white"
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-[#111827]">
                          {opt.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-[#4B5563]">{opt.desc}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: AI & Goals */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[#111827]">
                  {dict.advisor.fields.aiFeatures}
                </h3>
                <p className="mt-0.5 text-xs text-[#6B7280]">{dict.advisor.fields.aiFeaturesHint}</p>
              </div>

              <div className="space-y-2">
                {dict.advisor.options.aiFeatures.map((opt) => {
                  const selected = form.aiFeatures.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleArrayField("aiFeatures", opt.id)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all ${
                        selected
                          ? "border-[#EA580C] bg-[#FFF7ED]"
                          : "border-[#E5E7EB] bg-[#FAFAFA] hover:border-[#111827]/30"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-md border ${
                          selected
                            ? "border-[#EA580C] bg-[#EA580C] text-white"
                            : "border-[#9CA3AF] bg-white"
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                      <span>
                        <span className="block text-xs font-semibold text-[#111827]">
                          {opt.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-[#4B5563]">
                          {opt.desc}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div>
                <label htmlFor="advisor-goals" className="block text-xs font-semibold text-[#111827]">
                  {dict.advisor.fields.goals}
                </label>
                <textarea
                  id="advisor-goals"
                  rows={3}
                  maxLength={800}
                  value={form.goals}
                  onChange={(e) => setForm({ ...form, goals: e.target.value })}
                  placeholder={dict.advisor.fields.goalsPlaceholder}
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#EA580C] focus:bg-white focus:ring-2 focus:ring-[#EA580C]/20"
                />
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#6B7280]">
                  {legalUi.advisorPrivacyWarning}
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Timeline, Languages & Budget */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#111827]">
                  {dict.advisor.fields.timeline}
                </label>
                <div className="mt-1.5 space-y-2">
                  {dict.advisor.options.timelines.map((tl) => {
                    const active = form.timeline === tl.id;
                    return (
                      <button
                        key={tl.id}
                        type="button"
                        onClick={() => setForm({ ...form, timeline: tl.id })}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-colors ${
                          active
                            ? "border-[#EA580C] bg-[#FFF7ED]"
                            : "border-[#E5E7EB] bg-[#FAFAFA] hover:border-[#111827]/30"
                        }`}
                      >
                        <span className="text-xs font-semibold text-[#111827]">{tl.label}</span>
                        <span className="text-[11px] text-[#4B5563]">{tl.hint}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827]">
                  {dict.advisor.fields.languagesCount}
                </label>
                <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {dict.advisor.options.languagesCounts.map((lc) => {
                    const active = form.languagesCount === lc.id;
                    return (
                      <button
                        key={lc.id}
                        type="button"
                        onClick={() => setForm({ ...form, languagesCount: lc.id })}
                        className={`rounded-xl border px-3 py-2.5 text-center text-xs font-medium transition-colors ${
                          active
                            ? "border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]"
                            : "border-[#E5E7EB] bg-[#FAFAFA] text-[#4B5563] hover:border-[#111827]/30"
                        }`}
                      >
                        {lc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827]">
                  {dict.advisor.fields.budget}
                </label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111827] outline-none focus:border-[#EA580C] focus:bg-white"
                >
                  {dict.advisor.options.budgets.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827]">
                  {dict.advisor.fields.existingUrl}
                </label>
                <input
                  type="url"
                  value={form.existingUrl}
                  onChange={(e) => setForm({ ...form, existingUrl: e.target.value })}
                  placeholder={dict.advisor.fields.existingUrlPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:border-[#EA580C] focus:bg-white focus:ring-2 focus:ring-[#EA580C]/20"
                />
              </div>
            </div>
          )}

          {/* Wizard Footer */}
          <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-5">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev - 1) as StepIndex)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-xs font-semibold text-[#4B5563] transition-colors hover:border-[#111827] hover:text-[#111827]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{dict.advisor.actions.back}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B7280] hover:text-[#111827]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{dict.advisor.actions.reset}</span>
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev + 1) as StepIndex)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#111827] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C]"
              >
                <span>{dict.advisor.actions.next}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isGenerating}
                onClick={() => handleGenerate(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C] disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {isGenerating ? dict.advisor.actions.generating : dict.advisor.actions.generate}
                </span>
              </button>
            )}
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-[#6B7280]">
            {dict.advisor.modeAiHint}
          </p>
        </div>
      </div>

      {/* Right: Executive Offer Brief Document */}
      <div className="print-brief-container lg:col-span-7">
        {!brief ? (
          <div className="no-print flex min-h-[540px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D1D5DB] bg-white/80 p-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF7ED] text-[#EA580C]">
              <FileText className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#111827]">
              {dict.advisor.briefDoc.emptyStateTitle}
            </h2>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#4B5563]">
              {dict.advisor.briefDoc.emptyStateBody}
            </p>
            <button
              type="button"
              onClick={() => handleGenerate(true)}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{dict.advisor.actions.generate}</span>
            </button>
          </div>
        ) : (
          <div className="ignitea-card overflow-hidden rounded-2xl">
            {/* Export Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#F1F5F9]/70 px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#111827] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#EA580C]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>{dict.advisor.actions.printPdf}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#EA580C]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#EA580C]" />
                      <span className="text-[#C2410C]">{dict.advisor.actions.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{dict.advisor.actions.copyMarkdown}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadMarkdown}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#EA580C]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{dict.advisor.actions.downloadMd}</span>
                </button>
              </div>

              <button
                type="button"
                disabled={isGenerating}
                onClick={() => handleGenerate(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#111827]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{dict.advisor.actions.regenerate}</span>
              </button>
            </div>

            {/* Printable Brief Body */}
            <div className="p-7 sm:p-9">
              <div className="flex flex-col justify-between gap-6 border-b border-[#E5E7EB] pb-6 sm:flex-row sm:items-end">
                <div>
                  <IgniteaLogo />
                  <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl">
                    {dict.advisor.briefDoc.documentTitle}
                  </h2>
                </div>
                <div className="text-left font-mono text-[11px] text-[#4B5563] sm:text-right">
                  <div>
                    <span className="text-[#6B7280]">{dict.advisor.briefDoc.referenceId}:</span>{" "}
                    <strong className="text-[#111827]">{brief.referenceId}</strong>
                  </div>
                  <div className="mt-1">
                    <span className="text-[#6B7280]">{dict.advisor.briefDoc.dateLabel}:</span>{" "}
                    {brief.generatedAt}
                  </div>
                </div>
              </div>

              {/* Client Metadata Bar */}
              <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl bg-[#F1F5F9]/80 p-4 text-xs sm:grid-cols-3">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                    {dict.advisor.briefDoc.preparedFor}
                  </span>
                  <span className="mt-1 block font-bold text-[#111827]">{brief.companyName}</span>
                  {brief.contactName !== "—" && (
                    <span className="block text-[#4B5563]">{brief.contactName}</span>
                  )}
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                    {dict.advisor.fields.industry}
                  </span>
                  <span className="mt-1 block font-semibold text-[#111827]">
                    {brief.industryLabel}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                    {dict.advisor.briefDoc.engineLabel}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1 font-semibold text-[#C2410C]">
                    <Sparkles className="h-3 w-3 text-[#EA580C]" />
                    {brief.engine === "gemini-ai"
                      ? dict.advisor.modeAi
                      : dict.advisor.modeSmart}
                  </span>
                </div>
              </div>

              {/* Executive Summary */}
              <section className="mt-7">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                  01 · {dict.advisor.briefDoc.executiveSummary}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                  {brief.executiveSummary}
                </p>
              </section>

              {/* Investment Highlight */}
              <section className="mt-7 rounded-2xl border border-[#EA580C]/25 bg-[#FFF7ED] p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                      {dict.advisor.briefDoc.investmentEstimate}
                    </span>
                    <div className="mt-1 text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                      {brief.investmentRange}
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                      {dict.portfolioSection.timelineLabel}
                    </span>
                    <div className="mt-1 text-xl font-extrabold text-[#EA580C]">
                      {brief.estimatedWeeks}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">
                  {dict.advisor.briefDoc.investmentNote}
                </p>
              </section>

              {/* Architecture Stack */}
              <section className="mt-7">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                  02 · {dict.advisor.briefDoc.recommendedArchitecture}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {brief.architectureStack.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-1 font-mono text-[11px] font-medium text-[#111827]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>

              {/* Deliverables */}
              <section className="mt-7">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                  03 · {dict.advisor.briefDoc.scopeAndDeliverables}
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#374151]">
                  {brief.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* AI Capabilities */}
              <section className="mt-7">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                  04 · {dict.advisor.briefDoc.aiCapabilities}
                </h3>
                <ul className="mt-3 space-y-2">
                  {brief.aiModules.map((mod) => (
                    <li
                      key={mod}
                      className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-4 py-2.5 text-xs leading-relaxed text-[#374151]"
                    >
                      {mod}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Delivery Roadmap */}
              <section className="mt-7">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                  05 · {dict.advisor.briefDoc.timelineRoadmap}
                </h3>
                <div className="mt-3 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                  {brief.roadmap.map((row) => (
                    <div
                      key={row.phase}
                      className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="font-mono text-xs font-semibold text-[#EA580C] sm:col-span-3">
                        {row.duration}
                      </div>
                      <div className="sm:col-span-9">
                        <div className="text-sm font-bold text-[#111827]">{row.phase}</div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">{row.focus}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* KPIs & Next Steps */}
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                    06 · {dict.advisor.briefDoc.kpisAndSuccess}
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4B5563]">
                    {brief.kpis.map((kpi) => (
                      <li key={kpi} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EA580C]" />
                        <span>{kpi}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7280]">
                    07 · {dict.advisor.briefDoc.nextSteps}
                  </h3>
                  <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#4B5563]">
                    {brief.nextSteps.map((ns, i) => (
                      <li key={ns} className="flex items-start gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#111827]">
                          0{i + 1}.
                        </span>
                        <span>{ns}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Legal & AI Transparency Notice */}
              <div className="mt-7 space-y-1.5 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4 text-[11px] leading-relaxed text-[#6B7280]">
                <p>{legalUi.briefLegalDisclaimer}</p>
                {brief.engine === "gemini-ai" && <p>{legalUi.briefAiDisclosure}</p>}
              </div>

              {/* Handoff Action */}
              <div className="no-print mt-9 border-t border-[#E5E7EB] pt-6">
                {briefSent ? (
                  <div className="flex items-center gap-3 rounded-xl border border-[#EA580C]/25 bg-[#FFF7ED] px-5 py-4 text-sm font-medium text-[#C2410C]">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#EA580C]" />
                    <span>{dict.advisor.actions.briefSent}</span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#6B7280]">{dict.contact.responseTime}</span>
                    <button
                      type="button"
                      onClick={() => setBriefSent(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#C2410C]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{dict.advisor.actions.sendBrief}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
