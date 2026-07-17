"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, type ReactNode } from "react";
import { useLimitedMotion } from "@/lib/useMotionPreference";

gsap.registerPlugin(ScrollTrigger);

function LenisBridge() {
  const lenis = useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    if (!lenis) return;

    const onVisibility = () => {
      if (document.hidden) {
        lenis.stop();
      } else {
        lenis.start();
        ScrollTrigger.refresh();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [lenis]);

  return null;
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const limited = useLimitedMotion();

  if (limited) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.05, autoRaf: true, anchors: true }}>
      <LenisBridge />
      {children}
    </ReactLenis>
  );
}
