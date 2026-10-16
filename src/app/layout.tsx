import type { Metadata } from "next";
import { Archivo, DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { getProfile, getSettings } from "@/data/content";
import { siteUrl } from "@/lib/site";
import { IntroLoader } from "@/components/IntroLoader";

const archivo = Archivo({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-archivo" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-dm-sans" });

export async function generateMetadata(): Promise<Metadata> {
  const [profile, settings] = await Promise.all([getProfile().catch(() => null), getSettings().catch(() => null)]);
  if (!profile || !settings) return { metadataBase: new URL(siteUrl), title: "Sadick Abbey Quaye" };
  const title = settings.seoTitle || `${profile.name} · Building in public from Ghana`;
  const description = settings.seoDescription || profile.intro;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    openGraph: { title, description, type: "website", siteName: profile.name },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Runs before the page paints so dark-mode visitors never see a white flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Never let a content read take the whole site (or the editor) down.
  const settings = await getSettings().catch(() => null);
  return (
    <html lang="en" className={`${archivo.variable} ${dmSans.variable}`} data-calm={settings?.respectReducedMotion ? "" : undefined} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        {settings?.showIntro && <IntroLoader line1={settings.introLine1} line2={settings.introLine2} />}
        {children}
        <Analytics />
      </body>
    </html>
  );
}
