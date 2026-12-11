import type { Metadata } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Lato,
  Parisienne,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { getPublishedCmsData } from "@/lib/cms/server";
import { buildThemeCssVars } from "@/lib/cms/theme";
import { CmsProvider } from "@/components/cms/CmsProvider";
import { SiteChromeShell } from "@/components/layout/SiteChromeShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const parisienne = Parisienne({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-parisienne",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cinzel",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getPublishedCmsData();
  const homePage = cms.pages.home;

  return {
    title: homePage.seoTitle || `${cms.site.name} | ${cms.site.tagline}`,
    description: homePage.seoDescription || cms.site.description,
    icons: {
      icon: cms.site.logoEmblemUrl || "/images/logo-transparent.png",
      shortcut: cms.site.logoEmblemUrl || "/images/logo-transparent.png",
      apple: cms.site.logoEmblemUrl || "/images/logo-transparent.png",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cmsData = await getPublishedCmsData();
  const cssVars = buildThemeCssVars(cmsData.theme) as React.CSSProperties;

  return (
    <html
      lang="en"
      style={cssVars}
      className={`${cormorant.variable} ${jakarta.variable} ${parisienne.variable} ${playfair.variable} ${cinzel.variable} ${lato.variable}`}
    >
      <head>
        <link rel="preload" href="/videos/hero-bg.mp4" as="video" type="video/mp4" />
      </head>
      <body
        className="font-sans min-h-screen flex flex-col selection:bg-[#FF3333] selection:text-[#FAFAFA] relative"
        style={{
          backgroundColor: "var(--wf-paper, #FAFAFA)",
          color: "var(--wf-ink, #000000)",
          fontSize: "var(--wf-body-size, 14px)",
        }}
      >
        <CmsProvider initialData={cmsData}>
          <SiteChromeShell>{children}</SiteChromeShell>
        </CmsProvider>
      </body>
    </html>
  );
}
