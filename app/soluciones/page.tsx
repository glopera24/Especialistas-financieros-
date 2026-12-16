import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { ArrowUpRight, Building2, CarFront, BriefcaseBusiness, Globe2, Landmark } from "lucide-react";
import { soluciones } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Soluciones financieras",
  description: "Crédito hipotecario, vehicular, protección patrimonial e inversión desde el exterior. Encuentra la solución financiera que necesitas.",
  alternates: { canonical: "/soluciones" },
};

const icons = {
  hipotecario: Building2,
  vehicular: CarFront,
  "proteccion-patrimonial": BriefcaseBusiness,
  "colombianos-en-el-exterior": Globe2,
  empresarial: Landmark,
} as const;

export default function SolucionesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#F2EFE8]">
        <section className="relative overflow-hidden bg-[#071321] pb-20 pt-40 text-white lg:pb-28">
          <div aria-hidden className="absolute -right-24 -top-40 h-[34rem] w-[34rem] rounded-full border border-white/[0.07]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[.06] px-4 py-2.5"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-1"><Image src="/icon.png" alt="" width={32} height={32} className="h-full w-full object-contain" /></span><span className="text-[10px] font-semibold uppercase tracking-[.22em] text-white">Especialistas Financieros</span></div>
            <h1 className="mt-5 max-w-3xl text-4xl font-medium leading-tight tracking-tight sm:text-6xl">Estrategia financiera para cada etapa.</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">Conoce nuestras líneas de asesoría y encuentra el acompañamiento que necesitas para avanzar con claridad.</p>
          </div>
        </section>
        <section className="py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            {soluciones.map((s, i) => {
              const Icon = icons[s.slug as keyof typeof icons] ?? Landmark;
              return (
                <Link key={s.slug} href={`/soluciones/${s.slug}`} className="group flex min-h-[230px] flex-col border border-[#D9D5CC] bg-[#FAF9F6] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#A88D5D] hover:shadow-[0_18px_50px_rgba(20,30,40,.08)] sm:p-10">
                  <div className="mb-9 flex items-center justify-between">
                    <Icon className="h-8 w-8 text-[#92784D]" strokeWidth={1.3} />
                    <span className="text-xs tracking-[.2em] text-[#9A958B]">0{i + 1}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-[#13263A]">{s.nombre}</h2>
                  <p className="mt-3 max-w-lg flex-1 text-sm leading-6 text-[#6E747A]">{s.resumen}</p>
                  <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.15em] text-[#80683F]">Explorar solución <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
