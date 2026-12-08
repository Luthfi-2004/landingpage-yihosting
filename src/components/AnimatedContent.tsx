'use client';

import { useEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';

export type AnimatedContentWipe = 'none' | 'up' | 'down' | 'left' | 'right' | 'center';
export type AnimatedContentStaggerFrom = 'start' | 'end' | 'center' | 'edges' | 'random';

export interface AnimatedContentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onAnimationStart'> {
  children?: ReactNode;
  container?: Element | string | null;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  reverse?: boolean;
  duration?: number;
  ease?: string;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  blur?: number;
  rotate?: number;
  tilt?: number;
  wipe?: AnimatedContentWipe;
  threshold?: number;
  delay?: number;
  stagger?: number;
  staggerFrom?: AnimatedContentStaggerFrom;
  trigger?: 'scroll' | 'mount';
  once?: boolean;
  scrub?: boolean | number;
  disappearAfter?: number;
  disappearDuration?: number;
  disappearEase?: string;
  onStart?: () => void;
  onComplete?: () => void;
  onDisappearanceComplete?: () => void;
  className?: string;
  style?: CSSProperties;
}

const AnimatedContent = ({
  children,
  distance = 40,
  direction = 'vertical',
  reverse = false,
  duration = 0.65,
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  threshold = 0.08,
  delay = 0,
  trigger = 'scroll',
  once = true,
  onStart,
  onComplete,
  className = '',
  style,
  ...props
}: AnimatedContentProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const callbacksRef = useRef({ onStart, onComplete });

  useEffect(() => {
    callbacksRef.current = { onStart, onComplete };
  }, [onStart, onComplete]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce || trigger === 'mount' || typeof IntersectionObserver === 'undefined') {
      const raf = window.requestAnimationFrame(() => {
        setVisible(true);
        callbacksRef.current.onStart?.();
        callbacksRef.current.onComplete?.();
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setVisible(true);
          callbacksRef.current.onStart?.();
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: Math.min(Math.max(threshold, 0.01), 0.5) }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, trigger, once]);

  const sign = reverse ? -1 : 1;
  const clampedDistance = Math.min(Math.max(distance, 0), 48) * sign;
  const hiddenTransform =
    direction === 'horizontal'
      ? `translate3d(${clampedDistance}px, 0, 0)${scale !== 1 ? ` scale(${scale})` : ''}`
      : `translate3d(0, ${clampedDistance}px, 0)${scale !== 1 ? ` scale(${scale})` : ''}`;

  const motionStyle: CSSProperties = {
    opacity: visible ? 1 : animateOpacity ? initialOpacity : 1,
    transform: visible ? 'translate3d(0, 0, 0)' : hiddenTransform,
    transitionProperty: 'transform, opacity',
    transitionDuration: `${Math.max(duration, 0.2)}s`,
    transitionDelay: `${Math.max(delay, 0)}s`,
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    willChange: visible ? 'auto' : 'transform, opacity',
    ...style,
  };

  return (
    <div ref={ref} className={className} style={motionStyle} {...props}>
      {children}
    </div>
  );
};

export default AnimatedContent;
