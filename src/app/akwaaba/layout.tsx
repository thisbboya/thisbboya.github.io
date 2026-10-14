import type { ReactNode } from "react";
import { AkwaabaDock } from "@/components/AkwaabaDock";
import { getMoments } from "@/data/content";

// The Akwaaba design: cream and ink, Ghana green and gold, same content as the main site.
export default async function AkwaabaLayout({ children }: { children: ReactNode }) {
  const moments = await getMoments();
  return (
    <div className="akwaaba min-h-screen pb-32">
      {children}
      <AkwaabaDock hasGallery={moments.length > 0} />
    </div>
  );
}
