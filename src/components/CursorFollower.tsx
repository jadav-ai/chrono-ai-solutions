import { useEffect, useState } from "react";

export function CursorFollower() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHover(!!t.closest("a, button, [data-cursor-hover]"));
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-[100] rounded-full hidden md:block"
      style={{
        left: pos.x,
        top: pos.y,
        width: hover ? 36 : 12,
        height: hover ? 36 : 12,
        background: hover ? "rgba(34,211,238,0.15)" : "#22d3ee",
        border: hover ? "1px solid #22d3ee" : "none",
        transform: "translate(-50%, -50%)",
        transition: "width 0.2s, height 0.2s, background 0.2s",
        mixBlendMode: "difference",
      }}
    />
  );
}
