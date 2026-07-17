import type { ReactNode } from "react";

export default function SectionHeader({ eyebrow, title, text, action, light = false }: { eyebrow: string; title: string; text?: string; action?: ReactNode; light?: boolean }) {
  return (
    <div className={`section-header ${light ? "section-header--light" : ""}`}>
      <div>
        <p className="eyebrow"><span />{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className="section-header__aside">
        {text && <p>{text}</p>}
        {action}
      </div>
    </div>
  );
}
