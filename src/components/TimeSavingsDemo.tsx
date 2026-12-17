"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/lib/dictionaries";

interface TimeSavingsDemoProps {
  locale: Locale;
  calc: Dictionary["offer"]["calculator"];
}

export function TimeSavingsDemo({ locale, calc }: TimeSavingsDemoProps) {
  const [selectedProcessId, setSelectedProcessId] = useState(calc.processes[0]?.id ?? "quotes");
  const [weeklyCount, setWeeklyCount] = useState(25);
  const [minutesPerTask, setMinutesPerTask] = useState(20);

  const selectedProcess =
    calc.processes.find((p) => p.id === selectedProcessId) ?? calc.processes[0];

  const weeklyHoursSaved = Math.round(
    ((weeklyCount * minutesPerTask * selectedProcess.automationRatio) / 60) * 10
  ) / 10;
  const yearlyHoursSaved = Math.round(weeklyHoursSaved * 48);
  const workdaysSaved = Math.round(yearlyHoursSaved / 8);

  return (
    <div className="ignitea-card mt-8 rounded-2xl p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF7ED] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C2410C]">
            <Clock className="h-3.5 w-3.5" />
            <span>{calc.eyebrow}</span>
          </div>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            {calc.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{calc.subtitle}</p>

          {/* Process Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {calc.processes.map((proc) => {
              const active = proc.id === selectedProcessId;
              return (
                <button
                  key={proc.id}
                  type="button"
                  onClick={() => setSelectedProcessId(proc.id)}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                    active
                      ? "border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]"
                      : "border-[#E5E7EB] bg-[#FAFAFA] text-[#4B5563] hover:border-[#111827]/30 hover:text-[#111827]"
                  }`}
                >
                  {proc.label}
                </button>
              );
            })}
          </div>

          {/* Sliders */}
          <div className="mt-6 space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-[#111827]">
                <label htmlFor="calc-weekly">{calc.weeklyInquiriesLabel}</label>
                <span className="rounded-md bg-[#F1F5F9] px-2.5 py-1 font-mono font-semibold text-[#111827]">
                  {weeklyCount}
                </span>
              </div>
              <input
                id="calc-weekly"
                type="range"
                min={5}
                max={120}
                step={5}
                value={weeklyCount}
                onChange={(e) => setWeeklyCount(Number(e.target.value))}
                className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E5E7EB] accent-[#EA580C]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-medium text-[#111827]">
                <label htmlFor="calc-minutes">{calc.minutesPerTaskLabel}</label>
                <span className="rounded-md bg-[#F1F5F9] px-2.5 py-1 font-mono font-semibold text-[#111827]">
                  {minutesPerTask} min
                </span>
              </div>
              <input
                id="calc-minutes"
                type="range"
                min={5}
                max={60}
                step={5}
                value={minutesPerTask}
                onChange={(e) => setMinutesPerTask(Number(e.target.value))}
                className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E5E7EB] accent-[#EA580C]"
              />
            </div>
          </div>
        </div>

        {/* Live Output Summary */}
        <div className="rounded-2xl border border-[#EA580C]/20 bg-gradient-to-br from-[#FFF7ED] via-[#FFFFFF] to-[#F1F5F9]/60 p-6 lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#4B5563]">
                {calc.hoursSavedWeekLabel}
              </span>
              <span className="mt-1.5 block text-3xl font-extrabold tracking-tight text-[#EA580C]">
                {weeklyHoursSaved}h
              </span>
            </div>
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#4B5563]">
                {calc.hoursSavedYearLabel}
              </span>
              <span className="mt-1.5 block text-3xl font-extrabold tracking-tight text-[#111827]">
                {yearlyHoursSaved}h
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-4 py-3.5">
            <span className="text-xs font-medium text-[#4B5563]">{calc.workdaysSavedLabel}</span>
            <span className="font-mono text-lg font-bold text-[#111827]">~{workdaysSaved}</span>
          </div>

          <Link
            href={`/${locale}/advisor`}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] focus-visible:ring-offset-2"
          >
            <Sparkles className="h-4 w-4" />
            <span>{calc.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
