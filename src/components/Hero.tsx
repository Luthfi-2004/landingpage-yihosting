"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ArrowDown } from "lucide-react";
import { createHeroServerRig, type HeroServerRig } from "@/lib/heroScene";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackImgRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const midCardRef = useRef<HTMLDivElement>(null);
  const endCardRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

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
    const initialH = Math.max(rect.height, window.innerHeight, 1);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialW, initialH, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const rig: HeroServerRig = createHeroServerRig(renderer, initialW / initialH);
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = new THREE.Timer();
    timer.connect(document);

    let targetProgress = 0;
    let currentProgress = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let isInViewport = true;
    let rafId = 0;
    let currentAspect = initialW / initialH;

    const computeScrollProgress = () => {
      const sRect = section.getBoundingClientRect();
      const maxScroll = Math.max(sRect.height - window.innerHeight, 1);
      targetProgress = clamp(-sRect.top / maxScroll, 0, 1);
    };

    const applyStageOverlays = (p: number) => {
      const reduced = motionQuery.matches;
      const effectiveProgress = reduced ? 0 : p;

      if (headlineRef.current) {
        const fadeOut = reduced ? 0 : smoothstep(0.08, 0.22, effectiveProgress);
        const opacity = 1 - fadeOut;
        const translateY = -60 * fadeOut;
        headlineRef.current.style.opacity = opacity.toFixed(3);
        headlineRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        headlineRef.current.style.pointerEvents = opacity < 0.05 ? "none" : "auto";
      }

      if (midCardRef.current) {
        const enter = smoothstep(0.24, 0.32, effectiveProgress);
        const exit = 1 - smoothstep(0.56, 0.64, effectiveProgress);
        const opacity = reduced ? 0 : enter * exit;
        const translateY = 24 * (1 - enter) - 18 * (1 - exit);
        midCardRef.current.style.opacity = opacity.toFixed(3);
        midCardRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
      }

      if (endCardRef.current) {
        const enter = smoothstep(0.65, 0.72, effectiveProgress);
        const exit = 1 - smoothstep(0.92, 0.99, effectiveProgress);
        const opacity = reduced ? 0 : enter * exit;
        const translateY = 24 * (1 - enter) - 16 * (1 - exit);
        endCardRef.current.style.opacity = opacity.toFixed(3);
        endCardRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
      }

      if (scrollHintRef.current) {
        const hintOpacity = reduced ? 0 : 1 - smoothstep(0.0, 0.04, effectiveProgress);
        scrollHintRef.current.style.opacity = hintOpacity.toFixed(3);
        scrollHintRef.current.style.transform = `translate3d(0, ${(-14 * (1 - hintOpacity)).toFixed(1)}px, 0)`;
      }
    };

    const applySceneTransforms = (p: number, elapsed: number) => {
      const reduced = motionQuery.matches;
      const effP = reduced ? 0 : p;

      // Exploded View (30% - 70% scroll): separates 5 blade decks & frosted glass panels
      const explodePhase = smoothstep(0.28, 0.72, effP);
      const explodeAmount = reduced ? 0 : Math.sin(explodePhase * Math.PI);

      rig.blades.forEach((blade, idx) => {
        blade.group.position.y = THREE.MathUtils.lerp(
          blade.baseY,
          blade.explodedY,
          explodeAmount
        );
        if (!reduced) {
          const pulse = 0.85 + 0.3 * Math.sin(elapsed * 2.2 + idx * 0.9);
          blade.ledBlueMat.emissiveIntensity = 2.0 * pulse;
          blade.ledCyanMat.emissiveIntensity = 2.2 * (1.15 - 0.15 * pulse);
          blade.ledGreenMat.emissiveIntensity = 2.1 + 0.45 * Math.sin(elapsed * 3.0 + idx);
        }
      });

      rig.glassPanels.forEach((panel, idx) => {
        panel.group.position
          .copy(panel.basePos)
          .addScaledVector(panel.radialOffset, explodeAmount);
        if (!reduced) {
          panel.group.position.y += Math.sin(elapsed * 1.1 + idx * 1.8) * 0.05;
        }
      });

      if (!reduced) {
        rig.ringOne.rotation.z = 0.28 + elapsed * 0.08 + effP * 0.8;
        rig.ringTwo.rotation.z = -0.24 - elapsed * 0.06 - effP * 0.65;
        rig.particles.rotation.y = elapsed * 0.03 + effP * 0.45;
      }

      // Camera orbit choreography across 0% - 30% - 70% - 100% scroll
      let azimuth = -0.48;
      let elevationY = 1.2;
      let radius = 5.55;

      if (effP < 0.3) {
        const t = smoothstep(0.0, 0.3, effP);
        azimuth = THREE.MathUtils.lerp(-0.48, 0.12, t);
        elevationY = THREE.MathUtils.lerp(1.2, 1.48, t);
        radius = THREE.MathUtils.lerp(5.55, 6.25, t);
      } else if (effP < 0.7) {
        const t = smoothstep(0.3, 0.7, effP);
        // Wide ~135deg orbit sweep during Exploded View
        azimuth = THREE.MathUtils.lerp(0.12, 1.88, t);
        elevationY = THREE.MathUtils.lerp(1.48, 1.62, Math.sin(t * Math.PI));
        radius = THREE.MathUtils.lerp(6.25, 7.25, Math.sin(t * Math.PI));
      } else {
        const t = smoothstep(0.7, 1.0, effP);
        azimuth = THREE.MathUtils.lerp(1.88, 2.48, t);
        elevationY = THREE.MathUtils.lerp(1.48, 0.85, t);
        radius = THREE.MathUtils.lerp(6.25, 5.7, t);
      }

      // Responsive distance margin so portrait mobile frames never clip the side glass slabs
      const mobileExtraDistance = currentAspect < 1 ? (1 - currentAspect) * 4.2 : 0;
      const finalRadius = radius + mobileExtraDistance;
      const finalAzimuth = azimuth + (reduced ? 0 : currentMouseX * 0.16);
      const finalElevation = elevationY - (reduced ? 0 : currentMouseY * 0.28);

      rig.camera.position.set(
        Math.sin(finalAzimuth) * finalRadius,
        finalElevation,
        Math.cos(finalAzimuth) * finalRadius
      );
      rig.camera.lookAt(0, 0.05, 0);

      rig.rigGroup.rotation.x = reduced ? 0 : currentMouseY * 0.04;
    };

    const renderFrame = (timestamp?: number) => {
      timer.update(timestamp);
      const elapsed = timer.getElapsed();
      applyStageOverlays(currentProgress);
      applySceneTransforms(currentProgress, elapsed);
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

      const elapsed = timer.getElapsed();
      applyStageOverlays(currentProgress);
      applySceneTransforms(currentProgress, elapsed);
      renderer.render(rig.scene, rig.camera);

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
        currentProgress = 0;
        renderFrame();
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
      const nextRect = canvas.getBoundingClientRect();
      const w = Math.max(nextRect.width, window.innerWidth, 1);
      const h = Math.max(nextRect.height, window.innerHeight, 1);
      currentAspect = w / h;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      rig.camera.aspect = currentAspect;
      rig.camera.updateProjectionMatrix();
      computeScrollProgress();
      renderFrame();
    };

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stopLoop();
        currentProgress = 0;
        currentMouseX = 0;
        currentMouseY = 0;
        renderFrame();
      } else {
        computeScrollProgress();
        currentProgress = targetProgress;
        startLoop();
      }
    };

    // Pause WebGL render loop cleanly whenever Hero exits the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewport = Boolean(entry?.isIntersecting);
        if (isInViewport) {
          computeScrollProgress();
          if (motionQuery.matches) {
            renderFrame();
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
    currentProgress = motionQuery.matches ? 0 : targetProgress;
    renderFrame();
    if (!motionQuery.matches) {
      startLoop();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleMotionChange);
      timer.dispose();
      rig.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      data-nav-theme="dark"
      className="relative bg-[#09090B] text-white h-[400vh] motion-reduce:h-auto overflow-x-clip"
    >
      <div className="sticky top-0 w-full h-screen supports-[height:100dvh]:h-[100dvh] motion-reduce:relative motion-reduce:h-auto motion-reduce:min-h-[85vh] overflow-hidden bg-[#09090B]">
        <canvas
          ref={canvasRef}
          aria-label="Model 3D interaktif server Cloud Hosting dan VPS YiHosting"
          className="absolute inset-0 block w-full h-full pointer-events-none"
        />

        {/* Non-WebGL static fallback only revealed if WebGL initialization fails */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={fallbackImgRef}
          src="/images/hero-3d-server.png"
          alt="Ilustrasi 3D server Cloud Hosting dan VPS YiHosting"
          width={2624}
          height={1632}
          className="hidden absolute inset-0 h-full w-full object-contain mix-blend-lighten pointer-events-none"
        />

        {/* Subtle radial edge vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_90%_86%_at_50%_50%,transparent_52%,rgba(9,9,11,0.55)_84%,#09090B_100%)]"
        />

        {/* Stage 1 (0% - 22%): Cinematic floating headline */}
        <div
          ref={headlineRef}
          className="absolute inset-0 flex flex-col items-center justify-center pt-16 pb-16 px-gutter-md md:px-page-margin text-center will-change-[opacity,transform]"
        >
          <div className="max-w-4xl mx-auto px-6 py-8 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(9,9,11,0.72)_0%,rgba(9,9,11,0.34)_60%,transparent_100%)] flex flex-col items-center gap-4">
            <h1 className="font-headline text-display-lg-mobile sm:text-[46px] sm:leading-[52px] md:text-[60px] md:leading-[66px] font-extrabold tracking-[-0.03em] text-white text-balance">
              Cloud Hosting &amp; VPS Ngebut.
              <span className="block text-[#38BDF8] mt-1">
                Rp 100.000 / 3 Bulan.
              </span>
            </h1>

            <p className="font-body text-body-md sm:text-body-lg text-[#D4D4D8] max-w-xl text-pretty">
              Mulai Rp 50rb/bln dengan penyimpanan NVMe Gen4, resource lega, &amp; opsi jasa bantu deploy.
            </p>
          </div>
        </div>

        {/* Stage 2 (28% - 62%): Left-bottom Apple frosted glass HUD */}
        <div
          ref={midCardRef}
          style={{ opacity: 0 }}
          className="absolute bottom-8 md:bottom-14 left-4 right-4 md:right-auto md:left-12 max-w-md pointer-events-none will-change-[opacity,transform]"
        >
          <div className="bg-zinc-950/65 backdrop-blur-2xl backdrop-saturate-150 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_40px_rgba(0,0,0,0.45)] rounded-3xl px-6 py-5 flex flex-col gap-1.5 text-left">
            <p className="font-headline text-title-lg text-white">
              NVMe Gen4 Murni • Performa Tinggi Tanpa Beban Lisensi
            </p>
            <p className="font-body text-body-sm text-[#D4D4D8]">
              Kecepatan baca-tulis tinggi agar website, API, dan database tetap responsif tanpa potongan biaya lisensi tambahan.
            </p>
          </div>
        </div>

        {/* Stage 3 (68% - 95%): Right-bottom Apple frosted glass HUD */}
        <div
          ref={endCardRef}
          style={{ opacity: 0 }}
          className="absolute bottom-8 md:bottom-14 left-4 right-4 md:left-auto md:right-12 max-w-md pointer-events-none will-change-[opacity,transform]"
        >
          <div className="bg-zinc-950/65 backdrop-blur-2xl backdrop-saturate-150 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_40px_rgba(0,0,0,0.45)] rounded-3xl px-6 py-5 flex flex-col gap-1.5 text-left">
            <p className="font-headline text-title-lg text-white">
              Resource Dedicated + Jasa Bantu Deploy Terima Beres
            </p>
            <p className="font-body text-body-sm text-[#D4D4D8]">
              Alokasi CPU dan RAM tetap utuh untuk proyekmu, atau serahkan proses setup hingga online ke tim kami.
            </p>
          </div>
        </div>

        {/* Minimalist scroll indicator */}
        <div
          ref={scrollHintRef}
          className="absolute bottom-6 inset-x-0 flex justify-center pointer-events-none motion-reduce:hidden will-change-[opacity,transform]"
        >
          <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-[#A1A1AA] whitespace-nowrap">
            <span>Scroll untuk melihat arsitektur</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}
