import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

// Image d'aperçu affichée quand le site est partagé (LinkedIn, WhatsApp, Google…).
export const alt = "Kahina HINNI — Ingénieure Data & Intelligence Artificielle à Marseille";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo-kh.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "white",
          background:
            "radial-gradient(circle at 85% 15%, rgba(234,60,156,0.45), transparent 45%), radial-gradient(circle at 10% 95%, rgba(139,63,217,0.45), transparent 50%), #0c0311",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse n'accepte que <img> */}
        <img src={logoSrc} alt="" height={96} style={{ objectFit: "contain", alignSelf: "flex-start" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -2 }}>Kahina HINNI</div>
          <div style={{ fontSize: 44, marginTop: 12, color: "#f9a8d4" }}>{siteConfig.jobTitle}</div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#c3aecd" }}>
            IA générative · RAG · Machine Learning · Python — Marseille
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#9a84a6" }}>{siteConfig.url.replace(/^https?:\/\//, "")}</div>
      </div>
    ),
    size,
  );
}
