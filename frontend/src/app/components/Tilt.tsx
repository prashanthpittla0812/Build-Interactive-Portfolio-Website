import { useRef, type PointerEvent, type ReactNode } from "react";

/** Tilts toward the mouse and exposes its position as --mx/--my for lighting. Flat for touch and reduced motion. */
export function Tilt({ children, className = "", max = 4 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.transform = `rotateX(${(0.5 - y) * 2 * max}deg) rotateY(${(x - 0.5) * 2 * max}deg)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={reset}>
      <div className="tilt-inner" ref={ref}>{children}</div>
    </div>
  );
}
