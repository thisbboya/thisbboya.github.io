import { ImageResponse } from "next/og";
import { getProfile, getHeroSlides } from "@/data/content";

export const dynamic = "force-static";

export const alt = "Sadick: building in public from Ghana";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture shown when the site's link is shared (WhatsApp, LinkedIn, X...).
export default async function OgImage() {
  const [profile, slides] = await Promise.all([getProfile(), getHeroSlides()]);
  const [a, b, c] = slides[0]?.title ?? ["19, GHANAIAN", "& BUILDING", "IN PUBLIC"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f4ede0", borderTop: "16px solid #ea580c", padding: 60 }}>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 900, letterSpacing: 2 }}>{profile.name.toUpperCase()}™</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 50, padding: 50, background: "#fbf8f2", border: "4px solid #141210", boxShadow: "16px 16px 0 #2563eb", fontSize: 84, fontWeight: 900, lineHeight: 1 }}>
          <div style={{ display: "flex" }}>{a}</div>
          <div style={{ display: "flex", color: "#2563eb" }}>{b}</div>
          <div style={{ display: "flex", marginTop: 8 }}>
            <span style={{ background: "#ea580c", color: "#fff", padding: "4px 18px" }}>{c}</span>
          </div>
        </div>
      </div>
    ),
    size
  );
}
