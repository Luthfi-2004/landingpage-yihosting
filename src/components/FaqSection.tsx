"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FAQ_ITEMS } from "@/data/yihosting";
import AnimatedContent from "./AnimatedContent";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-[#050505] text-white scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-zinc-400/[0.07] blur-3xl"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-gutter-lg py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <AnimatedContent
          distance={60}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={4}
          threshold={0.1}
        >
          <div className="flex flex-col gap-2 text-center items-center">
            <p className="font-label text-label-md text-[#A1A1AA]">FAQ</p>
            <h2
              id="faq-heading"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5"
            >
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA] max-w-xl">
              Informasi transparan seputar layanan, kompatibilitas, dan alur penggunaan YiHosting.
            </p>
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={40}
          direction="vertical"
          duration={0.7}
          ease="power3.out"
          blur={3}
          stagger={0.05}
          threshold={0.1}
          className="flex flex-col gap-3"
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl backdrop-blur-xl shadow-[inset_0_0_28px_0_rgba(255,255,255,0.025),0_18px_40px_-24px_rgba(0,0,0,0.9)] transition-colors duration-250 ${
                  isOpen
                    ? "bg-white/[0.055] shadow-[inset_0_0_32px_0_rgba(255,255,255,0.06),0_20px_44px_-24px_rgba(0,0,0,0.95)]"
                    : "bg-white/[0.032] hover:bg-white/[0.05]"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full min-h-[56px] px-gutter-lg py-4 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-2xl"
                  >
                    <span className="font-title text-title-md text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? "rotate-180 text-white" : "text-[#A1A1AA]"
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-gutter-lg pb-5 pt-0">
                        <p className="font-body text-body-md text-[#A1A1AA] pt-1 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </AnimatedContent>
      </div>
    </section>
  );
}
