import type { Metadata } from "next";
import { SupportPage } from "@/components/SupportPage";

export const metadata: Metadata = { title: "Support my work" };

export default function Page() {
  return <SupportPage look="akwaaba" home="/akwaaba" />;
}
