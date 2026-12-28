import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getProfile } from "@/data/content";

export const dynamic = "force-static";

// The little picture in the browser tab: your uploaded photo, cropped square.
// Until a photo is uploaded it shows an orange "S".
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

async function photoAsDataUrl(photo?: string) {
  if (!photo) return null;
  try {
    const file = await readFile(path.join(process.cwd(), "public", photo));
    const ext = path.extname(photo).slice(1).toLowerCase().replace("jpg", "jpeg");
    return `data:image/${ext};base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function Icon() {
  const profile = await getProfile();
  const src = await photoAsDataUrl(profile.photo);

  return new ImageResponse(
    src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" width={180} height={180} style={{ width: 180, height: 180, objectFit: "cover", borderRadius: 0 }} />
    ) : (
      <div style={{ width: 180, height: 180, display: "flex", alignItems: "center", justifyContent: "center", background: "#ea580c", color: "#ffffff", fontSize: 120, fontWeight: 900, borderRadius: 0 }}>
        S
      </div>
    ),
    size
  );
}
