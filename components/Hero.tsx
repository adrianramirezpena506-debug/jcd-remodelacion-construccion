"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { media } from "@/lib/content";
import { buildWhatsAppUrl, defaultMessage } from "@/lib/whatsapp";
import { useLimitedMotion } from "@/lib/useMotionPreference";
import MagneticLink from "./MagneticLink";

const cards = ["Remodelaciones generales", "Techos y estructuras", "Acabados e instalaciones"];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const limited = useLimitedMotion();

  useEffect(() => {
    if (limited || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
      timeline
        .fromTo(".hero__eyebrow", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 })
        .fromTo(".hero__word:not(.hero__word--lead)", { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.1, duration: 1.1 }, "-=.35")
        .fromTo(".hero__support", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.75 }, "-=.6")
        .fromTo(".hero__actions", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.75 }, "-=.5")
        .fromTo(".hero__card", { opacity: 0, x: 50 }, { opacity: 1, x: 0, stagger: 0.12, duration: 0.7 }, "-=.7");
    }, sectionRef);
    return () => ctx.revert();
  }, [limited]);

  return (
    <section ref={sectionRef} id="home" className="hero">
      <Image src={media.roofWork.src} alt={media.roofWork.alt} fill priority sizes="100vw" className="hero__image" />
      <div className="hero__scrim" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__content shell">
        <div className="hero__main">
          <p className="eyebrow hero__eyebrow"><span /> Mercedes Norte · Heredia</p>
          <h1>
            <span className="hero__line"><span className="hero__word hero__word--lead">Construimos.</span></span>
            <span className="hero__line"><span className="hero__word">Remodelamos.</span></span>
            <span className="hero__line hero__line--red"><span className="hero__word">Transformamos.</span></span>
          </h1>
          <p className="hero__support">Soluciones completas en remodelación, construcción, techos, pisos, carpintería, electricidad, fontanería y estructuras metálicas.</p>
          <div className="hero__actions">
            <MagneticLink className="button button--red button--large" href={buildWhatsAppUrl(defaultMessage)} target="_blank">
              <MessageCircle aria-hidden="true" /> Solicitar cotización
            </MagneticLink>
            <a className="button button--glass button--large" href="#proyectos">Ver proyectos <ArrowDown aria-hidden="true" /></a>
          </div>
          <p className="hero__note"><span /> Un solo equipo para coordinar todo su proyecto.</p>
        </div>
        <div className="hero__cards" aria-label="Capacidades principales">
          {cards.map((card, index) => <div className="hero__card" key={card}><span>0{index + 1}</span><strong>{card}</strong><ArrowUpRight aria-hidden="true" /></div>)}
        </div>
      </div>
      <a href="#servicios" className="hero__scroll" aria-label="Ir a servicios"><span>Descubrir</span><ArrowDown aria-hidden="true" /></a>
    </section>
  );
}
