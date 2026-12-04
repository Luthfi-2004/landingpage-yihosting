"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: "article" | "div";
  id?: string;
  variant?: "glass" | "chrome";
}

export function SpotlightCard({
  children,
  className = "",
  as: Tag = "article",
  id,
  variant = "glass",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);
    el.style.setProperty("--spot-opacity", "1");
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
  };

  return (
    <Tag
      id={id}
      ref={cardRef as never}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card relative overflow-hidden ${className}`.trim()}
    >
      {/* Dynamic cursor-following specular spotlight */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ease-out ${
          variant === "chrome"
            ? "spotlight-overlay-chrome"
            : "spotlight-overlay-glass"
        }`}
      />
      {variant === "glass" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] transition-opacity duration-300 ease-out spotlight-border-ring"
        />
      )}
      {children}
    </Tag>
  );
}
