import { ArrowUpRight, Camera, MapPin, NotebookPen } from "lucide-react";
import { buildWhatsAppUrl, floatingMessage } from "@/lib/whatsapp";
import MotionReveal from "./MotionReveal";

const items = [
  [MapPin, "Ubicación", "Indique dónde se realizará el trabajo."],
  [Camera, "Fotografías", "Comparta imágenes del espacio o problema."],
  [NotebookPen, "Descripción", "Explique qué desea reparar, construir o transformar."],
];

export default function ProjectCta() {
  return (
    <section className="project-cta section-space">
      <div className="shell">
        <MotionReveal className="project-cta__box">
          <div className="project-cta__copy"><p className="eyebrow"><span />Hablemos</p><h2>¿Tiene un proyecto en mente?</h2><p>Envíenos la información inicial por WhatsApp para conocer mejor el trabajo que necesita.</p></div>
          <div className="project-cta__items">
            {items.map(([Icon, title, text]) => <div key={String(title)}><Icon aria-hidden="true" /><strong>{String(title)}</strong><span>{String(text)}</span></div>)}
          </div>
          <a className="button button--red button--large" href={buildWhatsAppUrl(floatingMessage)} target="_blank" rel="noreferrer">Conversar por WhatsApp <ArrowUpRight aria-hidden="true" /></a>
        </MotionReveal>
      </div>
    </section>
  );
}
