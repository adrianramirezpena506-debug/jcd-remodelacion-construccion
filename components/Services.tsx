import Image from "next/image";
import {
  ArrowUpRight, BrickWall, Droplets, Flame, Hammer, House, Layers3,
  PanelsTopLeft, Ruler, TreePine, Zap,
} from "lucide-react";
import { services } from "@/lib/content";
import { buildServiceMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import MotionReveal from "./MotionReveal";
import SectionHeader from "./SectionHeader";

const icons = {
  hammer: Hammer,
  tree: TreePine,
  layers: Layers3,
  zap: Zap,
  droplets: Droplets,
  home: House,
  panels: PanelsTopLeft,
  bricks: BrickWall,
  ruler: Ruler,
  flame: Flame,
};

export default function Services() {
  return (
    <section id="servicios" className="services section-space">
      <div className="shell">
        <MotionReveal>
          <SectionHeader
            eyebrow="Especialidades"
            title="Soluciones para cada etapa de su proyecto"
            text="Desde la estructura hasta el acabado final, JCD reúne las especialidades necesarias para coordinar cada intervención con un solo equipo."
          />
        </MotionReveal>
        <MotionReveal className="services__grid" stagger>
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <article className={`service-card service-card--${(index % 5) + 1}`} key={service.id} data-reveal-item>
                <Image src={service.image.src} alt={service.image.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" className="service-card__image" />
                <div className="service-card__scrim" />
                <div className="service-card__top">
                  <span className="service-card__icon"><Icon aria-hidden="true" /></span>
                  <span className="service-card__number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="service-card__content">
                  {service.image.source === "reference" && <span className="reference-badge">Imagen de referencia</span>}
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <ul aria-label={`Incluye ${service.name}`}>
                    {service.includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a href={buildWhatsAppUrl(buildServiceMessage(service.name))} target="_blank" rel="noreferrer">
                    Cotizar este servicio <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </MotionReveal>
      </div>
    </section>
  );
}
