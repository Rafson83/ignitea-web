interface IgniteaLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function IgniteaLogo({ className = "", showWordmark = true }: IgniteaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] ring-1 ring-[#EA580C]/20"
        aria-hidden="true"
      >
        {/* Geometric spark / flame icon (ignis / ignite) */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.6 2.5C12.8 6.4 16.3 8.1 17.5 11.4C18.5 14.1 17.4 17.6 14.9 19.4C13.9 20.1 12.8 20.5 11.7 20.5C8.3 20.5 6 17.8 6 14.5C6 11.9 7.6 9.6 9.3 8C9.2 9.8 10.1 11 11.1 11.5C10.5 8.5 11.2 5.2 12.6 2.5Z"
            fill="#EA580C"
          />
          <path
            d="M12.1 12.8C13.4 13.7 14 15.1 13.6 16.5C13.3 17.5 12.5 18.2 11.5 18.2C10.3 18.2 9.5 17.3 9.5 16.1C9.5 14.9 10.6 13.7 12.1 12.8Z"
            fill="#FFF7ED"
          />
        </svg>
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-lg font-bold tracking-tight text-[#111827]">
            Ignitea<span className="text-[#EA580C]">.</span>
          </span>
          <span className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B7280]">
            Web &amp; AI Studio
          </span>
        </span>
      )}
    </span>
  );
}
