"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, CarFront, BriefcaseBusiness, Globe2, Landmark } from "lucide-react";
import { soluciones } from "@/lib/site-config";

const icons = {
  hipotecario: Building2,
  vehicular: CarFront,
  "proteccion-patrimonial": BriefcaseBusiness,
  "colombianos-en-el-exterior": Globe2,
  empresarial: Landmark,
} as const;

export default function NecesidadFinanciera() {
  return (
    <section id="soluciones" className="relative overflow-hidden bg-[#0B1A2B] py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full border border-white/[0.06]" />
      <div aria-hidden className="pointer-events-none absolute -right-20 top-28 h-[24rem] w-[24rem] rounded-full border border-amber-200/[0.08]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[.24em] text-amber-200">Nuestro portafolio</span>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">Soluciones para decisiones importantes.</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">Estructuramos alternativas financieras para tus proyectos personales, familiares y empresariales.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {soluciones.map((s, i) => {
            const Icon = icons[s.slug as keyof typeof icons] ?? Landmark;
            return (
              <motion.div key={s.slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay: i * 0.05 }}>
                <Link href={s.disponible ? `/soluciones/${s.slug}` : "#contacto"} className="group flex h-full min-h-[245px] flex-col border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-amber-200/40 hover:bg-white/[0.07]">
                  <div className="mb-8 flex items-center justify-between">
                    <Icon aria-hidden className="h-7 w-7 text-amber-200" strokeWidth={1.35} />
                    <span className="text-[10px] tracking-[.2em] text-slate-500">0{i + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{s.nombre}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-400">{s.resumen}</p>
                  <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.14em] text-amber-200">
                    {s.disponible ? "Conocer solución" : "Próximamente"}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
