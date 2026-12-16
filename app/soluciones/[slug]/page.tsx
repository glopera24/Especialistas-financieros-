import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { LeadForm } from "@/components/forms/lead-form";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { soluciones, siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return soluciones.map((s) => ({ slug: s.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const solucion = soluciones.find((s) => s.slug === slug);
  if (!solucion) return {};
  return {
    title: solucion.hero.titulo,
    description: solucion.hero.descripcion,
    alternates: { canonical: `/soluciones/${solucion.slug}` },
    openGraph: { title: `${solucion.hero.titulo} | Especialistas Financieros`, description: solucion.hero.descripcion },
  };
}

export default async function SolucionPage({ params }: { params: Params }) {
  const { slug } = await params;
  const solucion = soluciones.find((s) => s.slug === slug);
  if (!solucion) notFound();

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@position": 1, "@type": "ListItem", name: "Inicio", item: siteConfig.url },
      { "@position": 2, "@type": "ListItem", name: solucion.nombreCorto, item: `${siteConfig.url}/soluciones/${solucion.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Navbar />
      <main className="bg-[#F2EFE8]">
        <section className="relative isolate flex min-h-[680px] items-end overflow-hidden bg-[#071321] pb-20 pt-40 text-white lg:min-h-[760px] lg:pb-28">
          {solucion.imagen && (
            <div className="absolute inset-0 -z-20">
              <Image src={solucion.imagen} alt="" fill priority sizes="100vw" className="object-cover object-center opacity-45" />
            </div>
          )}
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,15,28,.96)_0%,rgba(5,15,28,.78)_55%,rgba(5,15,28,.35)_100%)]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#071321_0%,transparent_65%)]" />
          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#071321]/45 px-4 py-2.5 backdrop-blur-sm"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-1"><Image src="/icon.png" alt="" width={32} height={32} className="h-full w-full object-contain" /></span><span className="text-[10px] font-semibold uppercase tracking-[.22em] text-white">Especialistas Financieros</span></div>
              <p className="text-sm font-semibold uppercase tracking-[.16em] text-amber-100/80">{solucion.hero.titulo}</p>
              <h1 className="mt-4 text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">{solucion.hero.subtitulo}</h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">{solucion.hero.descripcion}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg"><Link href="#asesoria">Solicitar asesoría <ArrowRight className="h-4 w-4" /></Link></Button>
                <Button asChild size="lg" variant="outline-white"><a href={siteConfig.whatsapp.link} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" /> WhatsApp directo</a></Button>
              </div>
              <div className="mt-12 flex items-center gap-3 border-t border-white/20 pt-6 text-sm text-slate-300"><ShieldCheck className="h-5 w-5 text-amber-200" strokeWidth={1.4} /> Acompañamiento personalizado durante el proceso.</div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {solucion.imagen && (
              <div className="mb-16 grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#92784D]">Nuestra especialidad</span>
                  <h2 className="mt-4 text-3xl font-medium leading-tight text-[#13263A] sm:text-4xl">Un proceso estructurado. Una estrategia pensada para ti.</h2>
                </div>
                <div className="relative aspect-[16/8] overflow-hidden">
                  <Image src={solucion.imagen} alt={solucion.nombre} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
                </div>
              </div>
            )}
            <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#D8D3C9] pb-7 sm:flex-row sm:items-end">
              <div><span className="text-[11px] font-semibold uppercase tracking-[.22em] text-[#92784D]">Alternativas disponibles</span><h2 className="mt-3 text-3xl font-medium text-[#13263A] sm:text-4xl">Opciones para tu necesidad</h2></div>
              <p className="max-w-md text-sm leading-6 text-[#73777A]">Revisamos tu perfil y te orientamos sobre las alternativas que pueden ajustarse a tus objetivos.</p>
            </div>
            <div className="grid gap-px border border-[#D8D3C9] bg-[#D8D3C9] sm:grid-cols-2">
              {solucion.opciones.map((op, i) => (
                <div key={op.titulo} className="min-h-[190px] bg-[#F8F6F1] p-7 sm:p-9">
                  <span className="text-xs font-semibold tracking-[.2em] text-[#A18A61]">0{i + 1}</span>
                  <h3 className="mt-6 text-lg font-semibold text-[#13263A]">{op.titulo}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#70767B]">{op.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="asesoria" className="bg-[#0B1A2B] py-20 text-white lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
            <div className="max-w-md">
              <span className="text-[11px] font-semibold uppercase tracking-[.22em] text-amber-200">Hablemos de tu proyecto</span>
              <h2 className="mt-4 text-3xl font-medium leading-tight sm:text-4xl">Una conversación puede ser el primer paso.</h2>
              <p className="mt-5 text-sm leading-7 text-slate-300">Cuéntanos qué estás buscando. Nuestro equipo revisará tu solicitud y te orientará sobre los siguientes pasos.</p>
              <a href={siteConfig.whatsapp.link} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-amber-200">Contactar por WhatsApp <ArrowUpRight className="h-4 w-4" /></a>
            </div>
            <div className="bg-[#F8F6F1] p-5 text-[#13263A] sm:p-8"><h3 className="mb-6 text-xl font-semibold">Solicita asesoría</h3><LeadForm productoDefault={solucion.leadValue} origen={`vertical:${solucion.slug}`} /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
