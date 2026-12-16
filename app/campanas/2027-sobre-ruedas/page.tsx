import type { Metadata } from "next";
import CampaignLanding from "./CampaignLanding";

export const metadata: Metadata = {
  title: "Financiación de vehículos en Bogotá | 2027 Sobre Ruedas",
  description:
    "¿Quieres estrenar vehículo nuevo o usado? Recibe asesoría personalizada para conocer alternativas de financiación en Bogotá y otras ciudades de Colombia.",
  alternates: {
    canonical: "https://especialistasfinancieros.com/campanas/2027-sobre-ruedas",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "2027 Sobre Ruedas | Especialistas Financieros",
    description:
      "Tu próximo vehículo puede estar más cerca. Solicita asesoría personalizada.",
    url: "https://especialistasfinancieros.com/campanas/2027-sobre-ruedas",
    type: "website",
    images: [
      {
        url: "https://especialistasfinancieros.com/campanas/2027-sobre-ruedas/hero-vehiculos.jpg",
        width: 1200,
        height: 800,
        alt: "Campaña de financiación de vehículos de Especialistas Financieros",
      },
    ],
  },
};

export default function Page() {
  return <CampaignLanding />;
}
