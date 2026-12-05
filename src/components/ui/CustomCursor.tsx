import { useEffect, useState, useRef } from "react";

const TRAIL_COUNT = 8;
const TRAIL_NODES = Array.from({ length: TRAIL_COUNT });

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const posRef = useRef({ x: -100, y: -100 });
  const trailRef = useRef<Array<{ x: number; y: number }>>(
    Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }))
  );

  const dotsRef = useRef<Array<HTMLDivElement | null>>([]);
  const headRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Enable only for desktop fine pointer devices
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const checkPointer = () => {
      setEnabled(mediaQuery.matches);
    };

    checkPointer();
    mediaQuery.addEventListener("change", checkPointer);

    return () => {
      mediaQuery.removeEventListener("change", checkPointer);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("custom-cursor-active");
      return;
    }

    document.body.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = !!target.closest(
          'a, button, input, select, textarea, [role="button"], .btn-primary, .btn-secondary, .btn-link, input[type="range"]'
        );
        setIsHovered(interactive);
      }
    };

    const onMouseDown = () => setIsMouseDown(true);
    const onMouseUp = () => setIsMouseDown(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    let animId: number;

    const animate = () => {
      const head = posRef.current;
      const trail = trailRef.current;

      let prevX = head.x;
      let prevY = head.y;

      // Primary Pointer Head
      if (headRef.current) {
        headRef.current.style.transform = `translate3d(${head.x}px, ${head.y}px, 0) translate(-50%, -50%) scale(${
          isMouseDown ? 0.75 : isHovered ? 1.4 : 1
        })`;
      }

      // Soft Radial Glow
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${head.x}px, ${head.y}px, 0) translate(-50%, -50%) scale(${
          isMouseDown ? 0.85 : isHovered ? 1.6 : 1
        })`;
      }

      // Fluid Trail Nodes
      for (let i = 0; i < trail.length; i++) {
        const speed = 0.38 - i * 0.035;
        trail[i].x += (prevX - trail[i].x) * Math.max(0.12, speed);
        trail[i].y += (prevY - trail[i].y) * Math.max(0.12, speed);

        const el = dotsRef.current[i];
        if (el) {
          const scale = (1 - i / (trail.length * 1.2)) * (isHovered ? 1.3 : 1);
          el.style.transform = `translate3d(${trail[i].x}px, ${trail[i].y}px, 0) translate(-50%, -50%) scale(${scale})`;
        }

        prevX = trail[i].x;
        prevY = trail[i].y;
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [enabled, isHovered, isMouseDown, isVisible]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[999999] overflow-hidden transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Fluid Trail (Gradually morphing from White #FFFFFF to WEBNEX Red #FF3131) */}
      {TRAIL_NODES.map((_, i) => {
        const factor = i / (TRAIL_COUNT - 1);
        const opacity = Math.max(0.08, 0.7 - factor * 0.6);
        const size = Math.max(4, 16 - i * 1.6);

        return (
          <div
            key={i}
            ref={(el) => {
              dotsRef.current[i] = el;
            }}
            className="absolute top-0 left-0 rounded-full will-change-transform"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              background: `radial-gradient(circle, rgba(255, 255, 255, 0.95) 0%, rgba(255, 49, 49, 0.85) ${factor * 100}%, rgba(255, 49, 49, 0.4) 100%)`,
              boxShadow: `0 0 ${Math.max(2, 10 - i)}px rgba(255, 49, 49, ${0.55 - factor * 0.3})`,
              filter: `blur(${i * 0.3}px)`,
            }}
          />
        );
      })}

      {/* Subtle Fluid Soft Glow Aura */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 size-10 rounded-full will-change-transform transition-all duration-150 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 49, 49, 0.4) 0%, rgba(255, 255, 255, 0.2) 40%, transparent 75%)",
          boxShadow: "0 0 22px rgba(255, 49, 49, 0.5)",
          filter: "blur(3px)",
        }}
      />

      {/* Primary Gradient Cursor Pointer Head */}
      <div
        ref={headRef}
        className="absolute top-0 left-0 size-4 rounded-full will-change-transform transition-all duration-150 ease-out flex items-center justify-center border border-white/90"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, #FFFFFF 0%, #FF6B6B 45%, #FF3131 95%)",
          boxShadow:
            "0 0 10px rgba(255, 255, 255, 0.85), 0 0 20px rgba(255, 49, 49, 0.75)",
        }}
      >
        <div className="size-1 rounded-full bg-white shadow-sm" />
      </div>
    </div>
  );
}
