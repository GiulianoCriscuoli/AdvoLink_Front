import { ImageResponse } from "next/og";

// Imagem que aparece ao compartilhar o link no WhatsApp, LinkedIn, X etc.
export const alt = "ADvoLink — Link na bio para advogados";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1e2470 0%, #3e47aa 60%, #0e7490 100%)",
          color: "#ffffff",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 56, fontWeight: 700 }}>
          ADvo<span style={{ color: "#22d3ee" }}>Link</span>
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 72, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
          O link na bio feito para advogados
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 32, color: "#cbd5e1", maxWidth: 900 }}>
          WhatsApp, agendamento, site e redes sociais em uma página profissional.
        </div>
      </div>
    ),
    size
  );
}
