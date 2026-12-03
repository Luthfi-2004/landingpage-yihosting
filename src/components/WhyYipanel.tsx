"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import {
  motion,
  MotionConfig,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { Gauge, LayoutGrid, ShieldCheck, Zap } from "lucide-react";
import {
  ARCHITECTURE_NODES,
  WHY_FEATURES,
  type WhyFeatureItem,
  type WhyNodeItem,
} from "@/data/yihosting";
import { MediaAsset } from "./MediaAsset";
import { Reveal } from "./Reveal";

const FEATURE_ICONS: Record<WhyFeatureItem["iconName"], typeof Gauge> = {
  gauge: Gauge,
  "layout-grid": LayoutGrid,
  zap: Zap,
  "shield-check": ShieldCheck,
};

const CYCLE_DURATION = 4.6;
const ENTRANCE_SETTLE_DELAY = 0.45;
const TILT_SPRING = { stiffness: 260, damping: 24, mass: 0.6 };

interface NodeCycleTiming {
  recoilTimes: number[];
  recoilScale: number[];
  recoilY: number[];
  shockTimes: number[];
  shockScale: number[];
  shockOpacity: number[];
  beamTimes: number[];
  beamOpacity: number[];
}

interface LinkCycleTiming {
  times: number[];
  pos: string[];
  opacity: number[];
}

// Synchronized cascade timings normalized to [0, 1] across CYCLE_DURATION
const NODE_TIMINGS: NodeCycleTiming[] = [
  {
    recoilTimes: [0, 0.02, 0.06, 0.14, 1],
    recoilScale: [1, 1.018, 0.99, 1, 1],
    recoilY: [0, -1, 1, 0, 0],
    shockTimes: [0, 0.015, 0.05, 0.18, 1],
    shockScale: [0.98, 0.98, 1.04, 1.11, 1.11],
    shockOpacity: [0, 0, 0.55, 0, 0],
    beamTimes: [0, 0.02, 0.08, 0.18, 1],
    beamOpacity: [0.1, 0.9, 0.85, 0.1, 0.1],
  },
  {
    recoilTimes: [0, 0.2, 0.23, 0.27, 0.34, 1],
    recoilScale: [1, 1, 0.96, 1.03, 1, 1],
    recoilY: [0, 0, 2, -2, 0, 0],
    shockTimes: [0, 0.205, 0.225, 0.37, 1],
    shockScale: [0.97, 0.97, 1.03, 1.14, 1.14],
    shockOpacity: [0, 0, 0.85, 0, 0],
    beamTimes: [0, 0.2, 0.225, 0.35, 0.42, 1],
    beamOpacity: [0, 0, 1, 0.92, 0, 0],
  },
  {
    recoilTimes: [0, 0.44, 0.47, 0.51, 0.58, 1],
    recoilScale: [1, 1, 0.96, 1.03, 1, 1],
    recoilY: [0, 0, 2, -2, 0, 0],
    shockTimes: [0, 0.445, 0.465, 0.61, 1],
    shockScale: [0.97, 0.97, 1.03, 1.14, 1.14],
    shockOpacity: [0, 0, 0.85, 0, 0],
    beamTimes: [0, 0.44, 0.465, 0.59, 0.66, 1],
    beamOpacity: [0, 0, 1, 0.92, 0, 0],
  },
  {
    recoilTimes: [0, 0.68, 0.715, 0.76, 0.84, 1],
    recoilScale: [1, 1, 0.955, 1.038, 1, 1],
    recoilY: [0, 0, 3, -3, 0, 0],
    shockTimes: [0, 0.685, 0.71, 0.89, 1],
    shockScale: [0.97, 0.97, 1.04, 1.17, 1.17],
    shockOpacity: [0, 0, 0.95, 0, 0],
    beamTimes: [0, 0.68, 0.71, 0.86, 0.95, 1],
    beamOpacity: [0.22, 0.22, 1, 1, 0.22, 0.22],
  },
];

const LINK_TIMINGS: LinkCycleTiming[] = [
  {
    times: [0, 0.055, 0.06, 0.21, 0.235, 1],
    pos: ["-105%", "-105%", "-100%", "0%", "25%", "25%"],
    opacity: [0, 0, 1, 1, 0, 0],
  },
  {
    times: [0, 0.295, 0.3, 0.45, 0.475, 1],
    pos: ["-105%", "-105%", "-100%", "0%", "25%", "25%"],
    opacity: [0, 0, 1, 1, 0, 0],
  },
  {
    times: [0, 0.535, 0.54, 0.69, 0.715, 1],
    pos: ["-105%", "-105%", "-100%", "0%", "25%", "25%"],
    opacity: [0, 0, 1, 1, 0, 0],
  },
];

const appleFeatureVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
    y: 12,
    filter: "blur(4px)",
  },
  visible: (index: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      duration: 0.6,
      bounce: 0.18,
      delay: 0.08 + index * 0.08,
    },
  }),
};

interface SpatialNodeCardProps {
  node: WhyNodeItem;
  index: number;
  isInView: boolean;
  prefersReduced: boolean;
}

function SpatialNodeCard({
  node,
  index,
  isInView,
  prefersReduced,
}: SpatialNodeCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isHighlighted = Boolean(node.highlighted);
  const timing = NODE_TIMINGS[index] ?? NODE_TIMINGS[0];
  const animateLoop = isInView && !prefersReduced;

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const isHovered = useMotionValue(0);

  const smoothX = useSpring(mouseX, TILT_SPRING);
  const smoothY = useSpring(mouseY, TILT_SPRING);
  const smoothHover = useSpring(isHovered, { stiffness: 300, damping: 28 });

  const rotateY = useTransform(smoothX, [0, 1], [-11, 11]);
  const rotateX = useTransform(smoothY, [0, 1], [11, -11]);
  const glareX = useTransform(smoothX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothY, [0, 1], [0, 100]);
  const glareBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(56, 189, 248, 0.24), rgba(255, 255, 255, 0.72) 34%, transparent 72%)`;

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse" || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const y = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);

    mouseX.set(x);
    mouseY.set(y);
    isHovered.set(1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    isHovered.set(0);
  };

  const floatDuration = [3.4, 3.85, 3.6, 4.1][index] ?? 3.6;
  const floatRangeY = index % 2 === 0 ? [-4, 4, -4] : [4, -4, 4];
  const floatRangeRotate =
    index % 2 === 0 ? [-1.2, 1.2, -1.2] : [1.2, -1.2, 1.2];

  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : {
              opacity: 0,
              rotateY: -25,
              scale: 0.7,
              z: -90,
              filter: "blur(10px)",
            }
      }
      animate={
        isInView
          ? {
              opacity: 1,
              rotateY: 0,
              scale: 1,
              z: 0,
              filter: "blur(0px)",
            }
          : undefined
      }
      transition={
        prefersReduced
          ? { duration: 0.01 }
          : {
              type: "spring",
              stiffness: 170,
              damping: 20,
              mass: 1.05,
              delay: 0.06 + index * 0.14,
            }
      }
      className="relative flex-1 min-w-0"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReduced
            ? undefined
            : {
                transformPerspective: 1200,
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        animate={
          animateLoop
            ? {
                scale: timing.recoilScale,
                y: timing.recoilY,
              }
            : { scale: 1, y: 0 }
        }
        transition={
          animateLoop
            ? {
                duration: CYCLE_DURATION,
                times: timing.recoilTimes,
                repeat: Infinity,
                ease: "linear",
                delay: ENTRANCE_SETTLE_DELAY,
              }
            : { duration: 0.2 }
        }
        className="relative h-full cursor-default select-none"
      >
        {/* Expanding shockwave ripple emitted upon plasma impact */}
        {animateLoop && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{
              opacity: timing.shockOpacity,
              scale: timing.shockScale,
            }}
            transition={{
              duration: CYCLE_DURATION,
              times: timing.shockTimes,
              repeat: Infinity,
              ease: "linear",
              delay: ENTRANCE_SETTLE_DELAY,
            }}
            className={`pointer-events-none absolute inset-0 rounded-2xl ${
              isHighlighted
                ? "ring-2 ring-[#2563EB]/55 shadow-[0_0_24px_rgba(37,99,235,0.28)]"
                : "ring-2 ring-[#38BDF8]/65 shadow-[0_0_18px_rgba(56,189,248,0.24)]"
            }`}
          />
        )}

        {/* Primary card glass surface */}
        <div
          className={`relative h-full rounded-2xl p-gutter-md flex flex-col items-center text-center gap-2 overflow-hidden transition-colors duration-200 ${
            isHighlighted
              ? "bg-gradient-to-b from-[#EFF6FF] via-[#F5F9FF] to-[#DBEAFE]/65 border border-[#2563EB]/75 shadow-[0_12px_30px_rgba(37,99,235,0.1)]"
              : "bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#93C5FD] shadow-[0_6px_20px_rgba(15,23,42,0.04)]"
          }`}
        >
          {/* Real-time cursor-tracking optical spotlight glare */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{
                background: glareBackground,
                opacity: smoothHover,
              }}
              className="pointer-events-none absolute inset-0 rounded-2xl"
            />
          )}

          {/* Zero-gravity floating 3D hardware media */}
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : {
                    y: floatRangeY,
                    rotateZ: floatRangeRotate,
                  }
            }
            transition={
              prefersReduced
                ? undefined
                : {
                    duration: floatDuration,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            className="relative z-10 w-24 h-24 flex items-center justify-center shrink-0"
          >
            <MediaAsset
              src={node.imageSrc}
              alt={node.imageAlt}
              width={node.imageWidth}
              height={node.imageHeight}
              variant="light"
              className="max-h-24 drop-shadow-[0_10px_14px_rgba(15,23,42,0.1)]"
            />
          </motion.div>

          <span className="relative z-10 font-label text-label-md text-[#0F172A]">
            {node.title}
          </span>
          <span
            className={`relative z-10 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-mono-sm ${
              isHighlighted
                ? "bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] font-medium"
                : "text-[#475569]"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isHighlighted ? "bg-[#2563EB]" : "bg-[#38BDF8]"
              }`}
              aria-hidden="true"
            />
            {node.spec}
          </span>
        </div>

        {/* Animated conic-gradient perimeter border beam triggered on impact */}
        {animateLoop && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: isHighlighted ? 0.22 : 0 }}
            animate={{ opacity: timing.beamOpacity }}
            transition={{
              duration: CYCLE_DURATION,
              times: timing.beamTimes,
              repeat: Infinity,
              ease: "linear",
              delay: ENTRANCE_SETTLE_DELAY,
            }}
            className="pointer-events-none absolute -inset-[1px] rounded-[17px] spatial-border-beam"
          />
        )}
      </motion.div>
    </motion.div>
  );
}

interface OpticalConduitProps {
  index: number;
  isInView: boolean;
  prefersReduced: boolean;
}

function OpticalConduit({ index, isInView, prefersReduced }: OpticalConduitProps) {
  const linkTiming = LINK_TIMINGS[index] ?? LINK_TIMINGS[0];
  const animateLoop = isInView && !prefersReduced;

  return (
    <>
      {/* Desktop horizontal high-voltage fiber-optic waveguide */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scaleX: 0.6 }}
        animate={isInView ? { opacity: 1, scaleX: 1 } : undefined}
        transition={
          prefersReduced
            ? { duration: 0.01 }
            : {
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.14 + index * 0.14,
              }
        }
        className="hidden md:flex items-center justify-center shrink-0 w-10 lg:w-14 h-8 relative"
        aria-hidden="true"
      >
        {/* Upstream and downstream glowing fiber ports */}
        <span className="absolute left-0 w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
        <span className="absolute right-0 w-1.5 h-1.5 rounded-full bg-[#2563EB] shadow-[0_0_8px_#2563EB]" />

        {/* Ambient optic sheath aura */}
        <div className="w-full h-2.5 rounded-full bg-gradient-to-r from-[#2563EB]/10 via-[#38BDF8]/25 to-[#2563EB]/10 blur-[3px]" />

        {/* Central optical waveguide track and plasma carrier */}
        <div className="absolute inset-x-0.5 h-5 flex items-center overflow-hidden rounded-full">
          <div className="w-full h-[3px] rounded-full bg-gradient-to-r from-[#BFDBFE] via-[#93C5FD] to-[#BFDBFE] shadow-[inset_0_0_4px_rgba(37,99,235,0.2)]" />
          {animateLoop && (
            <motion.div
              initial={{ x: "-105%", opacity: 0 }}
              animate={{
                x: linkTiming.pos,
                opacity: linkTiming.opacity,
              }}
              transition={{
                duration: CYCLE_DURATION,
                times: linkTiming.times,
                repeat: Infinity,
                ease: "linear",
                delay: ENTRANCE_SETTLE_DELAY,
              }}
              className="absolute inset-y-0 left-0 w-full flex items-center justify-end"
            >
              <span className="block w-full h-[3px] rounded-full bg-gradient-to-r from-transparent via-[#2563EB] via-60% to-[#38BDF8]" />
              <span className="absolute right-0 w-2.5 h-1.5 rounded-full bg-[#EFF6FF] shadow-[0_0_10px_2px_#38BDF8,0_0_18px_2px_#2563EB]" />
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Mobile vertical downward fiber-optic waveguide */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scaleY: 0.6 }}
        animate={isInView ? { opacity: 1, scaleY: 1 } : undefined}
        transition={
          prefersReduced
            ? { duration: 0.01 }
            : {
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.14 + index * 0.14,
              }
        }
        className="flex md:hidden flex-col items-center justify-center shrink-0 h-10 w-8 mx-auto relative"
        aria-hidden="true"
      >
        <span className="absolute top-0 w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
        <span className="absolute bottom-0 w-1.5 h-1.5 rounded-full bg-[#2563EB] shadow-[0_0_8px_#2563EB]" />

        <div className="h-full w-2.5 rounded-full bg-gradient-to-b from-[#2563EB]/10 via-[#38BDF8]/25 to-[#2563EB]/10 blur-[3px]" />

        <div className="absolute inset-y-0.5 w-5 flex justify-center overflow-hidden rounded-full">
          <div className="h-full w-[3px] rounded-full bg-gradient-to-b from-[#BFDBFE] via-[#93C5FD] to-[#BFDBFE] shadow-[inset_0_0_4px_rgba(37,99,235,0.2)]" />
          {animateLoop && (
            <motion.div
              initial={{ y: "-105%", opacity: 0 }}
              animate={{
                y: linkTiming.pos,
                opacity: linkTiming.opacity,
              }}
              transition={{
                duration: CYCLE_DURATION,
                times: linkTiming.times,
                repeat: Infinity,
                ease: "linear",
                delay: ENTRANCE_SETTLE_DELAY,
              }}
              className="absolute inset-x-0 top-0 h-full flex flex-col items-center justify-end"
            >
              <span className="block h-full w-[3px] rounded-full bg-gradient-to-b from-transparent via-[#2563EB] via-60% to-[#38BDF8]" />
              <span className="absolute bottom-0 w-1.5 h-2.5 rounded-full bg-[#EFF6FF] shadow-[0_0_10px_2px_#38BDF8,0_0_18px_2px_#2563EB]" />
            </motion.div>
          )}
        </div>
      </motion.div>
    </>
  );
}

export function WhyYipanel() {
  const prefersReduced = useReducedMotion() ?? false;
  const pipelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(pipelineRef, { once: true, amount: 0.12 });

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 md:py-section px-gutter-md md:px-page-margin border-y border-[#E2E8F0] overflow-x-clip">
        <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
          <Reveal delay={0}>
            <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A] text-balance">
                Kenapa Memilih Cloud Hosting &amp; VPS YiHosting?
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-[#475569] text-pretty">
                Alur infrastruktur NVMe Gen4 murni tanpa biaya lisensi
                tersembunyi, supaya performa server utuh untuk aplikasimu.
              </p>
            </div>
          </Reveal>

          <div className="apple-card-light rounded-3xl p-gutter-md sm:p-gutter-lg md:p-gutter-xl overflow-visible">
            <div
              ref={pipelineRef}
              style={{ perspective: "1200px" }}
              className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 md:gap-2.5"
            >
              {ARCHITECTURE_NODES.map((node, index) => (
                <div key={node.title} className="contents">
                  <SpatialNodeCard
                    node={node}
                    index={index}
                    isInView={isInView}
                    prefersReduced={prefersReduced}
                  />

                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <OpticalConduit
                      index={index}
                      isInView={isInView}
                      prefersReduced={prefersReduced}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={prefersReduced ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
          >
            {WHY_FEATURES.map((item, index) => {
              const Icon = FEATURE_ICONS[item.iconName];
              return (
                <motion.article
                  key={item.title}
                  custom={index}
                  variants={appleFeatureVariants}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : {
                          y: -3,
                          transition: {
                            type: "spring",
                            duration: 0.35,
                            bounce: 0.2,
                          },
                        }
                  }
                  className="apple-card-light hover:border-[#CBD5E1] rounded-3xl p-gutter-lg flex flex-col gap-3 h-full transition-colors duration-200"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-md text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-[#475569]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
