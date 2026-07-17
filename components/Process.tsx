import { ArrowDownRight } from "lucide-react";
import { processSteps } from "@/lib/content";
import MotionReveal from "./MotionReveal";
import SectionHeader from "./SectionHeader";

export default function Process() {
  return (
    <section id="proceso" className="process section-space">
      <div className="process__grid-bg" aria-hidden="true" />
      <div className="shell">
        <MotionReveal>
          <SectionHeader eyebrow="Cómo trabajamos" title="Un proceso claro de principio a fin" text="Cada proyecto parte de la información disponible y se define de acuerdo con su alcance real." light />
        </MotionReveal>
        <MotionReveal className="process__steps" stagger>
          {processSteps.map((step) => (
            <article key={step.number} data-reveal-item>
              <div className="process__number"><span>{step.number}</span><ArrowDownRight aria-hidden="true" /></div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}
