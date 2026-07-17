"use client";

import Image from "next/image";
import { Building2, Layers3, Wrench } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { media } from "@/lib/content";
import { useLimitedMotion } from "@/lib/useMotionPreference";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  [Layers3, "Remodelación integral", "Coordinación de distintas etapas para renovar un espacio."],
  [Building2, "Construcción y estructuras", "Obra gris, techos y elementos metálicos para el proyecto."],
  [Wrench, "Acabados e instalaciones", "Pisos, carpintería, electricidad, fontanería y gypsum."],
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const limited = useLimitedMotion();

  useEffect(() => {
    if (limited || !sectionRef.current || !imageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(imageRef.current, { yPercent: -5, scale: 1.08 }, {
        yPercent: 5,
        scale: 1.02,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [limited]);

  return (
    <section ref={sectionRef} id="nosotros" className="about section-space">
      <div className="shell about__grid">
        <div className="about__media">
          <Image ref={imageRef} src={media.roofWork.src} alt={media.roofWork.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
          <span>Trabajo publicado por JCD</span>
        </div>
        <div className="about__copy">
          <p className="eyebrow"><span />JCD</p>
          <h2>Un equipo para construir, reparar y transformar</h2>
          <p>JCD Remodelación y Construcción reúne diferentes especialidades para ofrecer soluciones completas en un mismo proyecto. Desde obra gris, estructuras y techos hasta pisos, carpintería, electricidad, fontanería y acabados.</p>
          <p>Nuestro objetivo es facilitar el proceso para que cada cliente pueda coordinar las distintas etapas de su remodelación o construcción con un solo equipo.</p>
          <div className="about__capabilities">
            {capabilities.map(([Icon, title, text]) => (
              <div key={String(title)}><Icon aria-hidden="true" /><div><strong>{String(title)}</strong><span>{String(text)}</span></div></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
