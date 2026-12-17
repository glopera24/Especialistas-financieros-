import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Especialistas Financieros — Decisiones financieras con visión de futuro";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "linear-gradient(112deg, #061426 0%, #0b2340 58%, #172e49 100%)", color: "#f8f5ee", fontFamily: "Arial, sans-serif" }}>
        <div style={{ position: "absolute", right: -70, top: -70, width: 650, height: 780, display: "flex", transform: "skewY(-12deg)", background: "linear-gradient(135deg, rgba(239,190,104,.08), rgba(8,22,39,.1))", borderLeft: "3px solid rgba(225,181,105,.55)" }} />
        <div style={{ position: "absolute", right: 55, top: 0, width: 420, height: 630, display: "flex", background: "linear-gradient(90deg, rgba(225,181,105,.08), rgba(255,255,255,.02))", borderLeft: "1px solid rgba(255,255,255,.16)" }} />
        <div style={{ position: "absolute", right: 85, top: 0, width: 2, height: 630, display: "flex", background: "rgba(230,190,123,.28)" }} />
        <div style={{ position: "absolute", right: 135, top: 0, width: 2, height: 630, display: "flex", background: "rgba(230,190,123,.18)" }} />
        <div style={{ position: "absolute", right: 0, bottom: 0, width: 570, height: 230, display: "flex", background: "linear-gradient(160deg, rgba(234,184,102,.22), rgba(5,17,31,.0))", borderTop: "2px solid rgba(234,184,102,.6)" }} />
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 1200, height: 14, display: "flex", background: "linear-gradient(90deg, #b9843f, #f3d79e, #a87532, #f4d89c)" }} />
        <div style={{ display: "flex", flexDirection: "column", padding: "58px 70px", width: "100%", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 58, borderBottom: "4px solid #d6ad68", padding: "0 7px 5px 0" }}>
              <div style={{ width: 15, height: 25, background: "#c99b55" }} />
              <div style={{ width: 15, height: 40, background: "#e0bd7d" }} />
              <div style={{ width: 15, height: 56, background: "#f1d9a5" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 37, fontWeight: 700, letterSpacing: "-1px" }}>Especialistas</div>
              <div style={{ fontSize: 37, fontWeight: 700, letterSpacing: "-1px" }}>Financieros</div>
              <div style={{ fontSize: 12, letterSpacing: 5, color: "#d8c29b", marginTop: 8 }}>ASESORÍA · FINANCIACIÓN · INVERSIÓN</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 58, maxWidth: 850 }}>
            <div style={{ fontSize: 58, lineHeight: 1.08, fontWeight: 700, letterSpacing: "-2px" }}>Decisiones financieras</div>
            <div style={{ fontSize: 62, lineHeight: 1.08, fontWeight: 700, fontStyle: "italic", color: "#e8c88f" }}>con visión de futuro.</div>
            <div style={{ display: "flex", marginTop: 25, borderLeft: "4px solid #d7a85f", paddingLeft: 20, fontSize: 25, lineHeight: 1.35, color: "#e9edf2", maxWidth: 800 }}>
              Crédito hipotecario, vehicular y soluciones patrimoniales con asesoría profesional en Colombia.
            </div>
          </div>
          <div style={{ display: "flex", marginTop: "auto", gap: 28, alignItems: "center", fontSize: 18, color: "#f0d5a0", letterSpacing: 1 }}>
            <span>CRÉDITO HIPOTECARIO</span><span style={{ color: "#9b7848" }}>│</span><span>CRÉDITO VEHICULAR</span><span style={{ color: "#9b7848" }}>│</span><span>INVERSIÓN Y PROTECCIÓN</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
