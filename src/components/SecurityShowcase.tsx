"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ArchiveRestore, ShieldAlert, ShieldCheck } from "lucide-react";
import { SECURITY_TABS, type SecurityFeatureTab } from "@/data/yihosting";
import {
  createSecurityVaultRig,
  type SecurityVaultRig,
} from "@/lib/securityScene";
import { Reveal } from "./Reveal";

const TAB_ICONS: Record<SecurityFeatureTab["id"], typeof ShieldCheck> = {
  firewall: ShieldCheck,
  ddos: ShieldAlert,
  backup: ArchiveRestore,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function SecurityShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
      });
    } catch {
      canvas.classList.add("hidden");
      fallbackImgRef.current?.classList.remove("hidden");
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const initialW = Math.max(rect.width, window.innerWidth, 1);
    const initialH = Math.max(rect.height, window.innerHeight * 0.55, 1);
    let currentAspect = initialW / initialH;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialW, initialH, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const rig: SecurityVaultRig = createSecurityVaultRig(renderer, currentAspect);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = new THREE.Timer();
    timer.connect(document);

    let targetProgress = 0;
    let currentProgress = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let isInViewport = false;
    let rafId = 0;

    let lastViewportW = initialW;
    let lastViewportH = initialH;

    const syncFrustumOffset = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      const desktopSplit = window.innerWidth >= 1024 && aspect >= 1.15;
      rig.camera.aspect = aspect;
      if (desktopSplit) {
        // Shift frustum right so the centered 3D rig frames solidly in the open left ~55% of desktop screen
        rig.camera.setViewOffset(w, h, Math.round(w * 0.2), 0, w, h);
      } else {
        rig.camera.clearViewOffset();
      }
    };

    syncFrustumOffset(initialW, initialH);

    const computeScrollProgress = () => {
      const sRect = section.getBoundingClientRect();
      const desktopSticky = window.innerWidth >= 1024 && sRect.height > window.innerHeight + 24;
      if (desktopSticky) {
        const maxScroll = Math.max(sRect.height - window.innerHeight, 1);
        targetProgress = clamp(-sRect.top / maxScroll, 0, 1);
      } else {
        const travel = window.innerHeight + sRect.height;
        targetProgress = clamp((window.innerHeight - sRect.top) / Math.max(travel, 1), 0, 1);
      }
    };

    const renderScene = (elapsed: number) => {
      const reduced = motionQuery.matches;
      const effP = reduced ? 0.35 : currentProgress;

      if (!reduced) {
        rig.shieldOrbitGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.14 + elapsed * 0.08 + effP * 0.5;
        rig.segmentedRingGroup.rotation.y = -elapsed * 0.24 - effP * 0.9;
        rig.particles.rotation.y = elapsed * 0.08 + effP * 0.35;

        const pulse = 0.85 + 0.3 * Math.sin(elapsed * 2.2);
        rig.ledBlueMat.emissiveIntensity = 2.0 * pulse;
        rig.ledCyanMat.emissiveIntensity = 2.2 * (1.15 - 0.15 * pulse);
        rig.ledGreenMat.emissiveIntensity = 2.1 + 0.4 * Math.sin(elapsed * 2.8);
      }

      // Sweep ~105deg around the security sculpture while zooming close
      const orbitT = smoothstep(0, 1, effP);
      const baseAzimuth = THREE.MathUtils.lerp(0.55, 2.25, orbitT);
      const mouseAzimuth = reduced ? 0 : currentMouseX * 0.18;
      const azimuth = baseAzimuth + mouseAzimuth;

      const elevation =
        THREE.MathUtils.lerp(2.45, 1.55, orbitT) - (reduced ? 0 : currentMouseY * 0.28);

      // Compute tight Hero-scale projection radius so sculpture fills screen cleanly without clipping
      const tanHalfV = Math.tan(THREE.MathUtils.degToRad(rig.camera.fov / 2));
      const tanHalfH = tanHalfV * Math.max(currentAspect, 0.4);
      const isDesktopSplit = window.innerWidth >= 1024 && currentAspect >= 1.15;

      const baseRadius = THREE.MathUtils.lerp(4.45, 4.1, Math.sin(orbitT * Math.PI));
      const requiredWidthRadius = (isDesktopSplit ? 3.2 : 2.45) / Math.max(tanHalfH, 0.2);
      const radius = Math.max(baseRadius, requiredWidthRadius);

      rig.rigGroup.position.set(0, isDesktopSplit ? -0.12 : 0, 0);

      rig.camera.position.set(
        Math.sin(azimuth) * radius,
        elevation,
        Math.cos(azimuth) * radius
      );
      rig.camera.lookAt(0, 0, 0);

      renderer.render(rig.scene, rig.camera);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const loop = (timestamp: number) => {
      rafId = 0;
      if (!isInViewport || motionQuery.matches) return;

      timer.update(timestamp);
      const dt = Math.min(timer.getDelta(), 0.05);
      const progressBlend = 1 - Math.exp(-8 * dt);
      const mouseBlend = 1 - Math.exp(-6 * dt);

      currentProgress += (targetProgress - currentProgress) * progressBlend;
      currentMouseX += (targetMouseX - currentMouseX) * mouseBlend;
      currentMouseY += (targetMouseY - currentMouseY) * mouseBlend;

      renderScene(timer.getElapsed());
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (rafId === 0 && isInViewport && !motionQuery.matches) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const handleScroll = () => {
      computeScrollProgress();
      if (motionQuery.matches) {
        timer.update();
        renderScene(0);
      } else {
        startLoop();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (motionQuery.matches || event.pointerType !== "mouse") return;
      targetMouseX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetMouseY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    const handleResize = () => {
      const box = canvas.getBoundingClientRect();
      const w = Math.max(box.width, 320);
      const h = Math.max(box.height, 260);
      if (w === lastViewportW && h === lastViewportH) return;
      lastViewportW = w;
      lastViewportH = h;
      currentAspect = w / h;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      syncFrustumOffset(w, h);
      computeScrollProgress();
      timer.update();
      renderScene(timer.getElapsed());
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stopLoop();
        currentProgress = 0.35;
        currentMouseX = 0;
        currentMouseY = 0;
        timer.update();
        renderScene(0);
      } else {
        computeScrollProgress();
        currentProgress = targetProgress;
        startLoop();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewport = Boolean(entry?.isIntersecting);
        if (isInViewport) {
          computeScrollProgress();
          if (motionQuery.matches) {
            timer.update();
            renderScene(0);
          } else {
            startLoop();
          }
        } else {
          stopLoop();
        }
      },
      { threshold: 0 }
    );
    observer.observe(section);

    computeScrollProgress();
    currentProgress = motionQuery.matches ? 0.35 : targetProgress;
    timer.update();
    renderScene(0);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    section.addEventListener("pointermove", handlePointerMove, { passive: true });
    section.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleMotionChange);
      timer.dispose();
      rig.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="keamanan"
      data-nav-theme="dark"
      className="relative bg-[#09090B] text-white lg:h-[220vh] motion-reduce:lg:h-auto overflow-x-clip scroll-mt-24"
    >
      {/* Full-viewport sticky showcase on desktop, natural responsive flow on mobile */}
      <div className="lg:sticky lg:top-0 w-full lg:h-screen lg:supports-[height:100dvh]:h-[100dvh] motion-reduce:lg:relative motion-reduce:lg:h-auto overflow-hidden bg-[#09090B]">
        {/* Mobile/Tablet: large edge-to-edge 3D stage above cards; Desktop: 100vw x 100vh behind overlay */}
        <div className="relative w-full h-[52vh] min-h-[360px] lg:absolute lg:inset-0 lg:h-full">
          <canvas
            ref={canvasRef}
            aria-label="Model 3D interaktif firewall, anti-DDoS, dan auto-backup YiHosting"
            className="block w-full h-full pointer-events-none"
          />

          {/* Non-WebGL fallback only if WebGL initialization fails */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={fallbackImgRef}
            src="/images/security-3d.png"
            alt="Ilustrasi 3D sistem keamanan dan pemantauan server YiHosting"
            width={2400}
            height={1792}
            className="hidden h-full w-full object-contain mix-blend-lighten pointer-events-none"
          />

          {/* Seamless perimeter fade into #09090B */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_90%_86%_at_50%_50%,transparent_52%,rgba(9,9,11,0.55)_84%,#09090B_100%)]"
          />
        </div>

        {/* Content Overlay (Desktop: anchored right 5 columns leaving huge left/center 3D unobstructed) */}
        <div className="relative lg:absolute lg:inset-0 lg:flex lg:items-center py-12 lg:py-24 px-gutter-md md:px-page-margin pointer-events-none">
          <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-lg">
            <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />

            <div className="lg:col-span-6 flex flex-col gap-gutter-lg pointer-events-auto">
              <Reveal delay={0}>
                <div className="flex flex-col gap-gutter-xs text-center lg:text-left">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
                    Server Dipantau 24/7, Website Tetap Aman
                  </h2>
                  <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] text-pretty">
                    Lapisan keamanan firewall, penyaring DDoS, dan cadangan otomatis berjalan di belakang layar.
                  </p>
                </div>
              </Reveal>

              <div className="flex flex-col gap-gutter-sm">
                {SECURITY_TABS.map((item, index) => {
                  const Icon = TAB_ICONS[item.id];
                  return (
                    <Reveal key={item.id} delay={index * 60 + 60}>
                      <article className="bg-zinc-950/65 backdrop-blur-2xl backdrop-saturate-150 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_32px_rgba(0,0,0,0.4)] card-lift hover:border-white/25 rounded-3xl p-gutter-md sm:p-gutter-lg flex items-start gap-3.5">
                        <span className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 text-[#38BDF8] flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>

                        <div className="flex flex-col gap-1 min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-title text-title-md text-white">
                              {item.title}
                            </h3>
                            <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[#38BDF8] inline-flex items-center gap-1.5 shrink-0">
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse motion-reduce:animate-none"
                                aria-hidden="true"
                              />
                              <span>{item.badge}</span>
                            </span>
                          </div>
                          <p className="font-body text-body-sm text-[#D4D4D8] text-pretty">
                            {item.summary}
                          </p>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
