"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, floatingMessage } from "@/lib/whatsapp";

export default function FloatingWhatsapp() {
  return <a className="floating-whatsapp" href={buildWhatsAppUrl(floatingMessage)} target="_blank" rel="noreferrer" aria-label="Solicitar cotización por WhatsApp"><span className="floating-whatsapp__icon"><MessageCircle aria-hidden="true" /></span><span className="floating-whatsapp__text">Solicitar cotización</span></a>;
}
