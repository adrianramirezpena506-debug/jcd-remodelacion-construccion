"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { useLimitedMotion } from "@/lib/useMotionPreference";

export default function MagneticLink({ href, children, className = "", target }: { href: string; children: ReactNode; className?: string; target?: "_blank" }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const limited = useLimitedMotion();

  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (limited || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18;
    event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  };

  return <a ref={ref} href={href} target={target} rel={target ? "noreferrer" : undefined} className={className} onPointerMove={move} onPointerLeave={reset}>{children}</a>;
}
