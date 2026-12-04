"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealOnScroll({
  children,
  delay = 0,
  className = "",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || typeof IntersectionObserver === "undefined") {
      node.dataset.visible = "true";
      node.dataset.settled = "true";
      return;
    }

    let settleTimer: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          node.dataset.visible = "true";
          observer.disconnect();
          settleTimer = window.setTimeout(() => {
            node.dataset.settled = "true";
          }, delay + 720);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        node.dataset.visible = "true";
        node.dataset.settled = "true";
        observer.disconnect();
      }
    };

    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      data-visible="false"
      data-settled="false"
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-blur-up ${className}`.trim()}
    >
      {children}
    </div>
  );
}
