"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

interface CopyLinkButtonProps {
  label: string;
  copiedLabel: string;
}

export function CopyLinkButton({ label, copiedLabel }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-[#111827] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#EA580C]" />
          <span className="text-[#C2410C]">{copiedLabel}</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
