import Image from "next/image";
import { ArrowUp, Facebook, MapPin, MessageCircle } from "lucide-react";
import { business } from "@/lib/content";
import { buildWhatsAppUrl, floatingMessage } from "@/lib/whatsapp";

const services = ["Remodelaciones", "Techos", "Pisos", "Carpintería", "Obra gris", "Soldadura"];
const company = [["home", "Inicio"], ["proyectos", "Proyectos"], ["nosotros", "Nosotros"], ["proceso", "Proceso"], ["contacto", "Contacto"]];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__grid">
        <div className="footer__brand">
          <Image src="/images/logo/jcd-logo.webp" width={240} height={135} alt="JCD Remodelación y Construcción" />
          <p>Soluciones completas en remodelación, construcción, techos, acabados y estructuras metálicas.</p>
        </div>
        <div><h2>Servicios</h2><ul>{services.map((service) => <li key={service}><a href="#servicios">{service}</a></li>)}</ul></div>
        <div><h2>Empresa</h2><ul>{company.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul></div>
        <div><h2>Contacto</h2><ul className="footer__contact"><li><a href={buildWhatsAppUrl(floatingMessage)} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" />{business.phoneDisplay}</a></li><li><a href={business.facebook} target="_blank" rel="noreferrer"><Facebook aria-hidden="true" />Facebook</a></li><li><span><MapPin aria-hidden="true" />Heredia, Costa Rica</span></li></ul></div>
      </div>
      <div className="shell footer__bottom"><p>© {new Date().getFullYear()} JCD Remodelación y Construcción.</p><p>Sitio informativo · No se reciben pagos en esta página.</p><a href="#home" aria-label="Volver al inicio"><ArrowUp aria-hidden="true" /></a></div>
    </footer>
  );
}
