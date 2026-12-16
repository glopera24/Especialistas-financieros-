import type { Metadata } from "next";
import MortgageLanding from "./MortgageLanding";

export const metadata: Metadata = {
  title: "Crédito hipotecario para vivienda nueva o usada | Especialistas Financieros",
  description:
    "¿Quieres comprar casa o apartamento nuevo o usado? Recibe asesoría para explorar alternativas de crédito hipotecario y leasing habitacional en Bogotá, alrededores y principales ciudades de Colombia.",
  alternates: {
    canonical: "https://especialistasfinancieros.com/campanas/tu-vivienda-si-es-posible",
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Tu vivienda, sí es posible | Especialistas Financieros",
    description:
      "Encuentra orientación para financiar la compra de tu vivienda nueva o usada.",
    url: "https://especialistasfinancieros.com/campanas/tu-vivienda-si-es-posible",
    type: "website",
  },
};

export default function Page() {
  return <MortgageLanding />;
}
