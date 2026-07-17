"use client";

import { Facebook, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { business } from "@/lib/content";
import type { QuoteFormData } from "@/lib/types";
import { buildQuoteMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const initialData: QuoteFormData = { name: "", whatsapp: "", location: "", service: "", propertyType: "", description: "" };
const labels: Record<keyof QuoteFormData, string> = {
  name: "Nombre",
  whatsapp: "Número de WhatsApp",
  location: "Ubicación del proyecto",
  service: "Servicio requerido",
  propertyType: "Tipo de propiedad",
  description: "Descripción del trabajo",
};

const serviceOptions = ["Remodelación general", "Carpintería", "Pisos", "Electricidad", "Fontanería", "Techos", "Gypsum", "Fibra de vidrio", "Obra gris", "Estructuras en hierro", "Soldadura", "Otro"];

export default function Contact() {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState<Partial<Record<keyof QuoteFormData, string>>>({});
  const [formError, setFormError] = useState("");

  const change = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const key = event.target.name as keyof QuoteFormData;
    setData((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setFormError("");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof QuoteFormData, string>> = {};
    for (const key of Object.keys(data) as (keyof QuoteFormData)[]) {
      if (!data[key].trim()) nextErrors[key] = `${labels[key]} es obligatorio.`;
    }
    if (data.whatsapp && !/^[+\d][\d\s-]{7,18}$/.test(data.whatsapp)) nextErrors.whatsapp = "Ingrese un número de WhatsApp válido.";
    if (data.description && data.description.trim().length < 12) nextErrors.description = "Describa el trabajo con al menos 12 caracteres.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    const opened = window.open(buildWhatsAppUrl(buildQuoteMessage(data)), "_blank");
    if (opened) {
      opened.opener = null;
      setFormError("");
    } else {
      setFormError("El navegador bloqueó la apertura de WhatsApp. Habilite ventanas emergentes e intente de nuevo.");
    }
  };

  return (
    <section id="contacto" className="contact section-space">
      <div className="shell contact__grid">
        <div className="contact__info">
          <p className="eyebrow"><span />Cotización</p>
          <h2>Cuéntenos sobre su proyecto</h2>
          <p>Comparta los datos principales del trabajo. El formulario preparará la información para abrirla en WhatsApp; no envía datos a ningún servidor.</p>
          <div className="contact__lines">
            <a href={buildWhatsAppUrl("Hola, deseo información sobre los servicios de JCD Remodelación y Construcción.")} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /><span><small>WhatsApp</small>{business.phoneDisplay}</span></a>
            <a href={`tel:+${business.phone}`}><Phone aria-hidden="true" /><span><small>Teléfono</small>{business.phoneDisplay}</span></a>
            <div><MapPin aria-hidden="true" /><span><small>Ubicación</small>{business.location}</span></div>
            <a href={business.facebook} target="_blank" rel="noreferrer"><Facebook aria-hidden="true" /><span><small>Facebook</small>JCD Remodelación y Construcción</span></a>
          </div>
        </div>
        <form className="quote-form" onSubmit={submit} noValidate>
          <div className="quote-form__heading"><span>Solicitud de cotización</span><p>Complete todos los campos para preparar su mensaje.</p></div>
          <div className="field-row">
            <Field label="Nombre" name="name" value={data.name} error={errors.name} onChange={change} />
            <Field label="Número de WhatsApp" name="whatsapp" value={data.whatsapp} error={errors.whatsapp} onChange={change} inputMode="tel" />
          </div>
          <Field label="Ubicación del proyecto" name="location" value={data.location} error={errors.location} onChange={change} />
          <div className="field-row">
            <SelectField label="Servicio requerido" name="service" value={data.service} error={errors.service} onChange={change} options={serviceOptions} />
            <SelectField label="Tipo de propiedad" name="propertyType" value={data.propertyType} error={errors.propertyType} onChange={change} options={["Residencial", "Comercial", "Otro"]} />
          </div>
          <label className="field"><span>Descripción del trabajo</span><textarea name="description" rows={5} value={data.description} onChange={change} aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "description-error" : undefined} placeholder="Cuéntenos qué desea construir, reparar o transformar." />{errors.description && <small id="description-error" role="alert">{errors.description}</small>}</label>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <button className="button button--red button--large" type="submit">Preparar mensaje <Send aria-hidden="true" /></button>
          <p className="quote-form__privacy">Al continuar, WhatsApp se abrirá con los datos que usted escribió.</p>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, value, error, onChange, inputMode }: { label: string; name: keyof QuoteFormData; value: string; error?: string; onChange: (event: ChangeEvent<HTMLInputElement>) => void; inputMode?: "tel" }) {
  const errorId = `${name}-error`;
  return <label className="field"><span>{label}</span><input name={name} value={value} onChange={onChange} inputMode={inputMode} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />{error && <small id={errorId} role="alert">{error}</small>}</label>;
}

function SelectField({ label, name, value, error, onChange, options }: { label: string; name: keyof QuoteFormData; value: string; error?: string; onChange: (event: ChangeEvent<HTMLSelectElement>) => void; options: string[] }) {
  const errorId = `${name}-error`;
  return <label className="field"><span>{label}</span><select name={name} value={value} onChange={onChange} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined}><option value="">Seleccione</option>{options.map((option) => <option key={option}>{option}</option>)}</select>{error && <small id={errorId} role="alert">{error}</small>}</label>;
}
