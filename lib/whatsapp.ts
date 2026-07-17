import type { QuoteFormData } from "./types";

export const WHATSAPP_NUMBER = "50664688598";

export const defaultMessage =
  "Hola, vi la página de JCD Remodelación y Construcción y quisiera solicitar una cotización para un proyecto.";

export const floatingMessage =
  "Hola, vi la página de JCD Remodelación y Construcción y quisiera información para realizar un proyecto.";

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildServiceMessage(service: string) {
  return `Hola, vi el servicio de ${service} en la página de JCD Remodelación y Construcción y quisiera solicitar una cotización.`;
}

export function buildQuoteMessage(data: QuoteFormData) {
  return [
    "Hola, deseo solicitar una cotización con JCD Remodelación y Construcción.",
    "",
    `Nombre: ${data.name}`,
    `Número de WhatsApp: ${data.whatsapp}`,
    `Ubicación: ${data.location}`,
    `Servicio requerido: ${data.service}`,
    `Tipo de propiedad: ${data.propertyType}`,
    `Descripción: ${data.description}`,
  ].join("\n");
}
