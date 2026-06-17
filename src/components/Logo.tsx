export function Logo({ className = "h-9", textClassName = "text-2xl" }: { className?: string, textClassName?: string }) {
  return (
    <div className="flex items-center gap-2 group">
      <svg
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`text-primary ${className}`}
        style={{ filter: "drop-shadow(0 0 8px rgba(34,211,238,0.25))" }}
      >
        {/* Antenna */}
        <path d="M40 22 L50 22 L50 32" />
        {/* Left Ear */}
        <path d="M24 50 L14 50 L14 66 L24 66" />
        {/* Right Ear */}
        <path d="M76 50 L86 50 L86 66 L76 66" />
        {/* Head */}
        <rect x="24" y="32" width="52" height="44" rx="12" />
        {/* Eyes */}
        <rect x="36" y="48" width="8" height="14" rx="4" fill="currentColor" stroke="none" />
        <rect x="56" y="48" width="8" height="14" rx="4" fill="currentColor" stroke="none" />
      </svg>
      <span className={`font-display font-extrabold tracking-tight text-[#e2e8f0] transition-all duration-500 ${textClassName}`}>
        jadav<span className="text-primary">.ai</span>
      </span>
    </div>
  );
}

