"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLimitedMotion } from "@/lib/useMotionPreference";
import SectionHeader from "./SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const limited = useLimitedMotion();

  useEffect(() => {
    if (limited || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".project-card", { y: 55, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".projects__grid", start: "top 80%", once: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [limited]);

  return (
    <section ref={ref} id="proyectos" className="projects section-space">
      <div className="shell">
        <SectionHeader
          eyebrow="Portafolio real"
          title="Proyectos que hablan por nuestro trabajo"
          text="Imágenes publicadas por JCD. Las descripciones se limitan a los elementos visibles y no atribuyen ubicaciones ni datos de clientes."
          light
        />
        <div className="projects__grid">
          {projects.map((project, index) => (
            <a
              className={`project-card ${index === 0 || index === 3 ? "project-card--wide" : ""}`}
              key={project.title}
              href={buildWhatsAppUrl(`Hola, vi el proyecto “${project.title}” en la página de JCD Remodelación y Construcción y quisiera consultar por un trabajo similar.`)}
              target="_blank"
              rel="noreferrer"
            >
              <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" className="project-card__image" />
              <div className="project-card__scrim" />
              <div className="project-card__arrow"><ArrowUpRight aria-hidden="true" /></div>
              <div className="project-card__content">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
