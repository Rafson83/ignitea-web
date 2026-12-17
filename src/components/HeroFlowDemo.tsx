"use client";

import { useEffect, useState } from "react";
import { CalendarCheck2, CheckCircle2, MessageSquareText, RotateCw, Sparkles } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries";

interface HeroFlowDemoProps {
  flow: Dictionary["hero"]["flow"];
}

export function HeroFlowDemo({ flow }: HeroFlowDemoProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(3);
  const [runKey, setRunKey] = useState(0);

  const scenario = flow.scenarios[scenarioIdx] ?? flow.scenarios[0];

  useEffect(() => {
    setActiveStep(1);
    const t1 = setTimeout(() => setActiveStep(2), 550);
    const t2 = setTimeout(() => setActiveStep(3), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [scenarioIdx, runKey]);

  return (
    <div className="ignitea-card relative overflow-hidden rounded-2xl p-5 sm:p-6">
      {/* Top Window Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#4B5563]">
            {flow.panelTitle}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#C2410C]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#EA580C]" />
          {flow.liveBadge}
        </span>
      </div>

      {/* Scenario Switcher */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-[#F1F5F9] p-1">
          {flow.scenarios.map((item, idx) => {
            const selected = idx === scenarioIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenarioIdx(idx)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                  selected
                    ? "bg-white text-[#111827] shadow-xs"
                    : "text-[#4B5563] hover:text-[#111827]"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-[#4B5563] transition-colors hover:bg-[#F1F5F9] hover:text-[#111827]"
        >
          <RotateCw className="h-3 w-3" />
          <span>{flow.replayButton}</span>
        </button>
      </div>

      {/* 3-Step Pipeline Visualization */}
      <div className="relative mt-5 space-y-3">
        {/* Vertical connector line */}
        <div
          className="pointer-events-none absolute bottom-10 left-[19px] top-8 w-px bg-[#E5E7EB]"
          aria-hidden="true"
        />

        {/* Step 1: Client Inquiry */}
        <div
          className={`relative flex gap-3.5 rounded-xl border p-4 transition-all duration-300 ${
            activeStep >= 1
              ? "border-[#E5E7EB] bg-[#FAFAFA] opacity-100"
              : "border-transparent bg-[#FAFAFA]/40 opacity-50"
          }`}
        >
          <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#111827]">
            <MessageSquareText className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#111827]">
                1. {scenario.step1Title}
              </span>
              <span className="font-mono text-[10px] text-[#6B7280]">{scenario.step1Meta}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">{scenario.step1Text}</p>
          </div>
        </div>

        {/* Step 2: AI Analysis */}
        <div
          className={`relative flex gap-3.5 rounded-xl border p-4 transition-all duration-300 ${
            activeStep >= 2
              ? "border-[#E5E7EB] bg-[#F1F5F9]/70 opacity-100"
              : "border-transparent bg-[#F1F5F9]/30 opacity-45"
          }`}
        >
          <div
            className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
              activeStep >= 2
                ? "border-[#EA580C]/30 bg-[#FFF7ED] text-[#EA580C]"
                : "border-[#E5E7EB] bg-white text-[#9CA3AF]"
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#111827]">
                2. {scenario.step2Title}
              </span>
              <span className="font-mono text-[10px] font-medium text-[#C2410C]">
                {scenario.step2Meta}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {scenario.step2Tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#E5E7EB] bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-[#111827]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3: Quote & Booking Ready */}
        <div
          className={`relative flex gap-3.5 rounded-xl border p-4 transition-all duration-300 ${
            activeStep >= 3
              ? "border-[#EA580C]/35 bg-[#FFF7ED] opacity-100 shadow-xs"
              : "border-transparent bg-[#FFF7ED]/30 opacity-40"
          }`}
        >
          <div
            className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
              activeStep >= 3 ? "bg-[#EA580C] text-white" : "bg-[#E5E7EB] text-white"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#111827]">
                3. {scenario.step3Title}
              </span>
              <span className="font-mono text-[10px] font-medium text-[#C2410C]">
                {scenario.step3Meta}
              </span>
            </div>
            <div className="mt-2 rounded-lg border border-[#EA580C]/20 bg-white px-3 py-2">
              <p className="font-mono text-[11px] font-semibold text-[#111827]">
                {scenario.step3Result}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#4B5563]">
                <CalendarCheck2 className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>{scenario.step3Slot}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
