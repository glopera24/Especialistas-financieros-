"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const NAV_LINKS = [
  { label: "Soluciones", href: "/soluciones" },
  { label: "Herramientas", href: "/herramientas/simulador" },
  { label: "Cómo trabajamos", href: "/#metodologia" },
  { label: "Nosotros", href: "/#nosotros" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <div className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 md:px-8 lg:px-12">
      <header className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/70 bg-[#fbfcfd]/95 px-4 py-3 shadow-[0_12px_40px_rgba(2,12,27,.12)] backdrop-blur-2xl sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="Especialistas Financieros, inicio">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-[#D8D3C9]"><Image src="/icon.png" alt="" width={40} height={40} priority className="h-full w-full object-contain" /></span>
          <span className="leading-none">
            <span className="block text-[13px] font-bold tracking-[.015em] text-[#0b1a2b] sm:text-sm">ESPECIALISTAS</span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[.25em] text-slate-500">Financieros</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-lg px-3.5 py-2.5 text-[13px] font-medium text-slate-600 transition hover:bg-slate-100 hover:text-[#0b1a2b]">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#contacto" className="hidden items-center gap-2 rounded-full bg-[#0b1a2b] px-5 py-3 text-[12px] font-semibold text-white transition hover:bg-[#18324d] sm:inline-flex">
            Hablar con un especialista <ArrowUpRight className="h-3.5 w-3.5 text-amber-200" />
          </Link>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-xl p-2.5 text-slate-700 transition hover:bg-slate-100 md:hidden" aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={mobileOpen}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="rounded-lg px-3.5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                {link.label}
              </Link>
            ))}
            <a href={siteConfig.whatsapp.link} target="_blank" rel="noopener noreferrer" onClick={() => setMobileOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#0b1a2b] px-6 py-3 text-sm font-semibold text-white">
              <MessageCircle className="h-4 w-4 text-amber-200" /> Hablar con un especialista
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
