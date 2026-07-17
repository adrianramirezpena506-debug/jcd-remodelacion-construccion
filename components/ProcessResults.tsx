"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { media } from "@/lib/content";
import { useLimitedMotion } from "@/lib/useMotionPreference";
import SectionHeader from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const stages = [
  ["01", "Preparación estructural", "Cimentación con refuerzo visible durante la etapa inicial.", media.foundation],
  ["02", "Obra gris", "Muro de bloques levantado como parte de una intervención constructiva.", media.blockWall],
  ["03", "Estructura y cubierta", "Sistema metálico de soporte con cubierta instalada.", media.metalRoof],
  ["04", "Acabado interior", "Espacio terminado con piso y superficies renovadas.", media.interior],
] as const;

export default function ProcessResults() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const limited = useLimitedMotion();

  useEffect(() => {
    if (limited || !sectionRef.current || !trackRef.current || window.innerWidth < 1024) return;
    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, trackRef.current!.scrollWidth - window.innerWidth + 72);
      gsap.to(trackRef.current, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${distance() + window.innerHeight * 0.6}`,
          scrub: 0.8,
          pin: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [limited]);

  return (
    <section ref={sectionRef} className="results section-space">
      <div className="shell results__heading">
        <SectionHeader eyebrow="Evidencia de trabajo" title="Proceso y resultados" text="Secuencia representativa construida con distintos trabajos publicados por JCD; no corresponde a un único proyecto antes y después." />
        <p className="results__hint">Deslice para explorar <ArrowRight aria-hidden="true" /></p>
      </div>
      <div ref={trackRef} className="results__track">
        {stages.map(([number, title, text, image]) => (
          <article key={number} className="result-panel">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1023px) 100vw, 70vw" />
            <div className="result-panel__scrim" />
            <span className="result-panel__number">{number}</span>
            <div className="result-panel__content"><small>Trabajo real de JCD</small><h3>{title}</h3><p>{text}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
