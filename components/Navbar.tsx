"use client";

import Image from "next/image";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl, defaultMessage } from "@/lib/whatsapp";

const links = [
  ["home", "Inicio"],
  ["servicios", "Servicios"],
  ["proyectos", "Proyectos"],
  ["nosotros", "Nosotros"],
  ["proceso", "Proceso"],
  ["contacto", "Contacto"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 50);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) requestAnimationFrame(() => menuRef.current?.querySelector<HTMLElement>("a")?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (event.key === "Tab" && open && menuRef.current) {
        const focusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`navbar ${scrolled || open ? "navbar--glass" : ""} ${open ? "navbar--menu-open" : ""}`}>
      <nav className="navbar__inner" aria-label="Navegación principal">
        <a href="#home" className="brand">
          <Image src="/images/logo/jcd-logo.webp" width={150} height={84} alt="" className="brand__logo" priority />
          <span className="brand__copy"><strong>JCD</strong><small>Remodelación y construcción</small></span>
        </a>
        <div className="navbar__links">
          {links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
        <a className="button button--red navbar__cta" href={buildWhatsAppUrl(defaultMessage)} target="_blank" rel="noreferrer">
          Solicitar cotización <ArrowUpRight aria-hidden="true" size={17} />
        </a>
        <button ref={buttonRef} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen((value) => !value)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>
      <div id="mobile-menu" ref={menuRef} className={`mobile-menu ${open ? "mobile-menu--open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu__panel">
          <p>Explore JCD</p>
          {links.map(([id, label], index) => (
            <a key={id} href={`#${id}`} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>{label}<ArrowUpRight aria-hidden="true" />
            </a>
          ))}
          <a tabIndex={open ? 0 : -1} className="button button--red" href={buildWhatsAppUrl(defaultMessage)} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> Solicitar cotización
          </a>
        </div>
      </div>
    </header>
  );
}
