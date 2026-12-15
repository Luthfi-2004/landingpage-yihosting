"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const CustomerNotificationListener = dynamic(
  () =>
    import("./CustomerNotificationListener").then(
      (m) => m.CustomerNotificationListener
    ),
  { ssr: false }
);

const Toaster = dynamic(
  () => import("./ui/sonner").then((m) => m.Toaster),
  { ssr: false }
);

export function DeferredGlobalChrome() {
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const [idleReady, setIdleReady] = useState(false);

  useEffect(() => {
    if (!isLanding || idleReady) return undefined;

    let idleId: number | null = null;
    const timerId = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setIdleReady(true), {
          timeout: 1500,
        });
      } else {
        setIdleReady(true);
      }
    }, 800);

    return () => {
      window.clearTimeout(timerId);
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [idleReady, isLanding]);

  if (isLanding && !idleReady) return null;

  return (
    <>
      <CustomerNotificationListener />
      <Toaster
        theme="dark"
        position="top-center"
        expand
        offset={20}
        duration={3000}
      />
    </>
  );
}
