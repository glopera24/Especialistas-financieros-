import { ImageResponse } from "next/og";
import logo from "./icon.png";

export const runtime = "edge";
export const alt = "Especialistas Financieros — Asesoría, financiación e inversión";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 82px", background: "#081827", color: "#F5F3EE", fontFamily: "Inter, Arial, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <img src={logo.src} width="76" height="76" style={{ objectFit: "contain" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 31, fontWeight: 600, letterSpacing: "-0.8px" }}>Especialistas Financieros</div>
            <div style={{ marginTop: 7, fontSize: 13, letterSpacing: 3.8, color: "#176B78" }}>ASESORÍA · FINANCIACIÓN · INVERSIÓN</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 950 }}>
          <div style={{ fontSize: 60, fontWeight: 500, letterSpacing: "-2px", lineHeight: 1.12 }}>Decisiones financieras</div>
          <div style={{ fontSize: 60, fontWeight: 500, letterSpacing: "-2px", lineHeight: 1.12, color: "#9BC5C9" }}>con visión de futuro.</div>
          <div style={{ width: 76, height: 3, background: "#176B78", marginTop: 30, marginBottom: 22 }} />
          <div style={{ fontSize: 24, lineHeight: 1.45, color: "#D3D9DE", maxWidth: 850 }}>
            Acompañamos tus proyectos con soluciones de crédito, inversión y protección patrimonial.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #344453", paddingTop: 20, fontSize: 17, color: "#D8DDE1" }}>
          <span>Hipotecario</span><span style={{ color: "#9B8057" }}>·</span><span>Vehicular</span><span style={{ color: "#9B8057" }}>·</span><span>Empresarial</span><span style={{ color: "#9B8057" }}>·</span><span>Patrimonial</span>
          <span style={{ color: "#176B78" }}>www.especialistasfinancieros.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
