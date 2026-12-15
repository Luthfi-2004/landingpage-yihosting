"use client";

import { useEffect, useState } from "react";

export interface RotatingTextProps {
  texts: string[];
  rotationInterval?: number;
  initialDelay?: number;
  mainClassName?: string;
  elementLevelClassName?: string;
  loop?: boolean;
  auto?: boolean;
}

export default function RotatingText({
  texts,
  rotationInterval = 3000,
  initialDelay = 5500,
  mainClassName = "",
  elementLevelClassName = "",
  loop = true,
  auto = true,
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "exit" | "enter">("idle");

  useEffect(() => {
    if (!auto || texts.length <= 1) return undefined;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduced) return undefined;

    let interval: number | null = null;
    let enterTimer: number | null = null;
    let settleTimer: number | null = null;

    const triggerRotation = () => {
      setPhase("exit");
      enterTimer = window.setTimeout(() => {
        setIndex((prev) => {
          const next = prev + 1;
          return next >= texts.length ? (loop ? 0 : prev) : next;
        });
        setPhase("enter");
        settleTimer = window.setTimeout(() => {
          setPhase("idle");
        }, 30);
      }, 220);
    };

    const startTimer = window.setTimeout(() => {
      triggerRotation();
      interval = window.setInterval(triggerRotation, rotationInterval);
    }, Math.max(initialDelay, rotationInterval));

    return () => {
      window.clearTimeout(startTimer);
      if (interval !== null) window.clearInterval(interval);
      if (enterTimer !== null) window.clearTimeout(enterTimer);
      if (settleTimer !== null) window.clearTimeout(settleTimer);
    };
  }, [auto, initialDelay, loop, rotationInterval, texts.length]);

  const currentText = texts[index] ?? "";

  const motionClass =
    phase === "exit"
      ? "opacity-0 -translate-y-3 transition-[transform,opacity] duration-200 ease-in"
      : phase === "enter"
        ? "opacity-0 translate-y-3 transition-none"
        : "opacity-100 translate-y-0 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]";

  return (
    <span className={`inline-flex items-center overflow-hidden ${mainClassName}`}>
      <span className={`inline-block will-change-transform ${motionClass} ${elementLevelClassName}`}>
        {currentText}
      </span>
    </span>
  );
}
