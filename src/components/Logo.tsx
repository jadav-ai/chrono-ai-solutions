import logoAsset from "@/assets/web_logo.png.asset.json";

export function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <div className="flex items-center gap-3 group">
      <div className="relative">
        <div
          className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "radial-gradient(circle, rgba(34,211,238,0.35) 0%, transparent 70%)",
            filter: "blur(12px)",
            transform: "scale(1.4)",
          }}
        />
        <img
          src={logoAsset.url}
          alt="jadav.ai"
          className={`relative z-10 ${className}`}
          style={{ objectFit: "contain", filter: "drop-shadow(0 0 8px rgba(34,211,238,0.25))" }}
        />
      </div>
      <span
        className="font-display font-extrabold tracking-tight text-xl hidden sm:inline-block"
        style={{
          background: "linear-gradient(135deg, #22d3ee 0%, #818cf8 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 0 12px rgba(34,211,238,0.3))",
        }}
      >
        jadav.ai
      </span>
    </div>
  );
}

