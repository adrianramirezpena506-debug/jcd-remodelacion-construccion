"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";
import { useLimitedMotion } from "@/lib/useMotionPreference";

gsap.registerPlugin(ScrollTrigger);

export default function MotionReveal({ children, className = "", stagger = false }: { children: ReactNode; className?: string; stagger?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const limited = useLimitedMotion();

  useEffect(() => {
    if (limited || !ref.current) return;
    const ctx = gsap.context(() => {
      const targets = stagger ? ref.current?.querySelectorAll("[data-reveal-item]") : ref.current;
      gsap.fromTo(
        targets ?? ref.current,
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: stagger ? 0.1 : 0,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 84%", once: true },
        },
      );
    }, ref);
    return () => ctx.revert();
  }, [limited, stagger]);

  return <div ref={ref} className={className}>{children}</div>;
}
