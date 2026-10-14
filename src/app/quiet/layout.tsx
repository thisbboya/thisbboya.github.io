import type { ReactNode } from "react";
import { Fraunces, Manrope } from "next/font/google";
import { QuietDock } from "@/components/QuietDock";

const fraunces = Fraunces({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-fraunces" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-manrope" });

// Design C, "Quiet": same content as the main site, calmer look.
export default function QuietLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`quiet ${fraunces.variable} ${manrope.variable} min-h-screen pb-36`}>
      {children}
      <QuietDock />
    </div>
  );
}
