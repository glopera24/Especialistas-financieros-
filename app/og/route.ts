import { createElement as h } from "react";
import { ImageResponse } from "next/og";
import logo from "../icon.png";

export const runtime = "edge";

export async function GET() {
  const gold = "#C7A46A";
  const muted = "#D3D9DE";
  const line = "#344453";

  const logoRow = h("div", {
    style: { display: "flex", alignItems: "center", gap: 22 },
  },
    h("img", { src: logo.src, width: 76, height: 76, alt: "Logo de Especialistas Financieros", style: { objectFit: "contain" } }),
    h("div", { style: { display: "flex", flexDirection: "column" } },
      h("div", { style: { fontSize: 31, fontWeight: 600, letterSpacing: "-0.8px" } }, "Especialistas Financieros"),
      h("div", { style: { marginTop: 7, fontSize: 13, letterSpacing: 3.8, color: gold } }, "ASESORÍA · FINANCIACIÓN · INVERSIÓN")
    )
  );

  const headline = h("div", { style: { display: "flex", flexDirection: "column", maxWidth: 950 } },
    h("div", { style: { fontSize: 60, fontWeight: 500, letterSpacing: "-2px", lineHeight: 1.12 } }, "Decisiones financieras"),
    h("div", { style: { fontSize: 60, fontWeight: 500, letterSpacing: "-2px", lineHeight: 1.12, color: "#D8BD8B" } }, "con visión de futuro."),
    h("div", { style: { width: 76, height: 3, background: gold, marginTop: 30, marginBottom: 22 } }),
    h("div", { style: { fontSize: 24, lineHeight: 1.45, color: muted, maxWidth: 850 } },
      "Acompañamos tus proyectos con soluciones de crédito, inversión y protección patrimonial."
    )
  );

  const footer = h("div", {
    style: { display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${line}`, paddingTop: 20, fontSize: 17, color: "#D8DDE1" },
  },
    h("span", null, "Hipotecario"),
    h("span", { style: { color: "#9B8057" } }, "·"),
    h("span", null, "Vehicular"),
    h("span", { style: { color: "#9B8057" } }, "·"),
    h("span", null, "Empresarial"),
    h("span", { style: { color: "#9B8057" } }, "·"),
    h("span", null, "Patrimonial"),
    h("span", { style: { color: gold } }, "www.especialistasfinancieros.com")
  );

  const card = h("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "68px 82px",
      background: "#081827",
      color: "#F5F3EE",
      fontFamily: "Arial, sans-serif",
    },
  }, logoRow, headline, footer);

  return new ImageResponse(card, { width: 1200, height: 630 });
}
