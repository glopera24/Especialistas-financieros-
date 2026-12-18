"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowRight, ShieldCheck, Building2, CarFront, Globe2 } from "lucide-react";
import { FadeIn } from "@/components/animation/fade-in";

const focusAreas = [
  { icon: Building2, label: "Financiación de vivienda" },
  { icon: CarFront, label: "Soluciones vehiculares" },
  { icon: Globe2, label: "Estrategias patrimoniales" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071321] pt-28 text-white sm:pt-32">
      <div className="absolute inset-0 -z-20">
        <img
          src="/images/asesoria.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-35"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,15,28,.98)_0%,rgba(5,15,28,.91)_43%,rgba(5,15,28,.48)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#071321_0%,transparent_42%)]" />
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[34rem] w-[34rem] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-20 top-20 -z-10 h-[26rem] w-[26rem] rounded-full border border-[#9BC5C9]/10" />

      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:px-12 lg:pb-28">
        <div className="relative z-10 max-w-3xl">
          <FadeIn>
            <div className="mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.24em] text-[#9BC5C9]">
              <span className="h-px w-9 bg-[#9BC5C9]/80" />
              Asesoría financiera estratégica
            </div>
          </FadeIn>
          <h1 className="max-w-3xl text-[2.65rem] font-medium leading-[1.06] tracking-[-.045em] text-white sm:text-5xl lg:text-[4.35rem]">
            Decisiones financieras
            <span className="mt-1 block font-sans font-semibold not-italic text-[#9BC5C9]">con visión de futuro.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Estructuramos alternativas de financiación y acompañamos tus decisiones patrimoniales con análisis, estrategia y atención personalizada.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/soluciones" className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#9BC5C9] px-7 py-4 text-sm font-semibold text-[#101b29] transition hover:-translate-y-0.5 hover:bg-[#B9D9DC]">
              Explorar soluciones <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/#contacto" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10">
              Hablar con un especialista <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/15 pt-6">
            {focusAreas.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-slate-300">
                <Icon className="h-4 w-4 text-[#9BC5C9]" strokeWidth={1.6} />
                {label}
              </div>
            ))}
          </div>
        </div>

        <FadeIn delay={180} className="relative hidden lg:block">
          <div className="relative ml-auto max-w-[470px]">
            <div className="absolute -inset-5 rounded-[2rem] border border-white/15" />
            <div className="relative overflow-hidden rounded-[1.7rem] border border-white/15 bg-white/5 p-3 shadow-2xl shadow-black/30 backdrop-blur-sm">
              <img src="/images/asesoria.jpg" alt="Asesoría financiera personalizada" className="h-[430px] w-full rounded-[1.2rem] object-cover object-center" />
              <div className="absolute inset-x-3 bottom-3 rounded-b-[1.2rem] bg-gradient-to-t from-[#071321]/95 via-[#071321]/70 to-transparent px-7 pb-7 pt-16">
                <p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#9BC5C9]">Una visión integral</p>
                <p className="mt-2 max-w-xs text-2xl font-medium leading-tight text-white">Tu proyecto merece una estrategia a su medida.</p>
              </div>
            </div>
            <div className="absolute -left-14 top-14 max-w-[210px] rounded-2xl border border-white/15 bg-[#102338]/90 p-4 shadow-xl backdrop-blur-xl">
              <ShieldCheck className="h-5 w-5 text-[#9BC5C9]" />
              <p className="mt-3 text-sm font-semibold text-white">Acompañamiento especializado</p>
              <p className="mt-1 text-xs leading-5 text-slate-300">Claridad y seguimiento en cada etapa.</p>
            </div>
          </div>
        </FadeIn>
      </div>

      <div className="border-t border-white/10 bg-[#0b1a2b]/85">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12">
          <div className="py-5 sm:pr-8"><p className="text-sm font-semibold text-white">Personas y familias</p><p className="mt-1 text-xs text-slate-400">Proyectos de vida y patrimonio.</p></div>
          <div className="py-5 sm:px-8"><p className="text-sm font-semibold text-white">Empresas</p><p className="mt-1 text-xs text-slate-400">Capital, activos y crecimiento.</p></div>
          <div className="py-5 sm:pl-8"><p className="text-sm font-semibold text-white">Colombianos en el exterior</p><p className="mt-1 text-xs text-slate-400">Alternativas para invertir en Colombia.</p></div>
        </div>
      </div>
    </section>
  );
}
