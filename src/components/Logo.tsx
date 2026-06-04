import logoAsset from "@/assets/web_logo.png.asset.json";

export function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="jadav.ai"
      className={className}
      style={{ objectFit: "contain" }}
    />
  );
}
