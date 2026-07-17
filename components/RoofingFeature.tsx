"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { media } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLimitedMotion } from "@/lib/useMotionPreference";

gsap.registerPlugin(ScrollTrigger);

const highlights = ["Construcción", "Reparación", "Sustitución", "Mantenimiento", "Estructuras de soporte"];

export default function RoofingFeature() {
  const ref = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const limited = useLimitedMotion();

  useEffect(() => {
    if (limited || !ref.current || !imageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        scale: 1.12,
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, ref);
    return () => ctx.revert();
  }, [limited]);

  return (
    <section ref={ref} className="roofing">
      <Image ref={imageRef} src={media.metalRoof.src} alt={media.metalRoof.alt} fill sizes="100vw" className="roofing__image" />
      <div className="roofing__scrim" />
      <div className="shell roofing__content">
        <p className="eyebrow"><span />Especialidad destacada</p>
        <h2>Expertos en techos nacionales y norteamericanos</h2>
        <p>Construcción, reparación y mantenimiento de sistemas de techo adaptados a las características de cada propiedad.</p>
        <ul>{highlights.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
        <a className="button button--red button--large" href={buildWhatsAppUrl("Hola, vi la página de JCD Remodelación y Construcción y quisiera cotizar un trabajo de techo.")} target="_blank" rel="noreferrer">
          Cotizar trabajo de techo <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
