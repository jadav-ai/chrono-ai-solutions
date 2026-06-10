import { useEffect, useState } from "react";

type Mode = "default" | "link" | "drag" | "view";

export function CursorFollower() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [mode, setMode] = useState<Mode>("default");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const explicit = t.closest<HTMLElement>("[data-cursor]");
      if (explicit) {
        setMode((explicit.dataset.cursor as Mode) || "link");
        return;
      }
      if (t.closest("a, button")) setMode("link");
      else setMode("default");
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  const isLabel = mode === "drag" || mode === "view";
  const size = mode === "default" ? 10 : isLabel ? 64 : 36;
  const label = mode === "drag" ? "Drag" : mode === "view" ? "View" : "";

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-[100] rounded-full hidden md:flex items-center justify-center font-mono text-[10px] uppercase tracking-[0.18em] text-primary-foreground"
      style={{
        left: pos.x,
        top: pos.y,
        width: size,
        height: size,
        background: mode === "default" ? "#22d3ee" : isLabel ? "#22d3ee" : "rgba(34,211,238,0.18)",
        border: mode === "link" ? "1px solid #22d3ee" : "none",
        transform: "translate(-50%, -50%)",
        transition: "width 0.25s cubic-bezier(0.16,1,0.3,1), height 0.25s cubic-bezier(0.16,1,0.3,1), background 0.2s",
        boxShadow: mode !== "default" ? "0 0 24px rgba(34,211,238,0.45)" : "none",
        mixBlendMode: isLabel ? "normal" : "difference",
      }}
    >
      {label}
    </div>
  );
}
