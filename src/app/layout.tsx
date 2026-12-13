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
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://wedding-flora-seven.vercel.app";
  const seoTitle =
    homePage.seoTitle ||
    `${cms.site.name} | Top Luxury Indian Wedding & Destination Planner`;
  const seoDescription =
    homePage.seoDescription ||
    "Best Indian destination wedding planner in Jaipur, Udaipur & Jodhpur. Full wedding planning, palace venue booking, fresh floral mandaps & 24/7 guest care.";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: seoTitle,
      template: "%s",
    },
    description: seoDescription,
    keywords: [
      "luxury wedding planner India",
      "destination wedding planner Jaipur",
      "destination wedding planner Udaipur",
      "Rajasthan palace wedding planner",
      "Indian wedding decor mandap designer",
      "full service wedding planner India",
      "Jodhpur palace wedding venues",
      "NRI destination wedding planner India",
    ],
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: siteUrl,
      siteName: cms.site.name,
      title: seoTitle,
      description: seoDescription,
      images: [
        {
          url: "/images/hero/varmala-exchange.jpg",
          width: 1200,
          height: 675,
          alt: `${cms.site.name} — Luxury Destination & Palace Weddings in Rajasthan`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: ["/images/hero/varmala-exchange.jpg"],
    },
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
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://wedding-flora-seven.vercel.app";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EventPlanner",
    name: cmsData.site.name,
    url: siteUrl,
    logo: `${siteUrl}/images/logo-transparent.png`,
    image: `${siteUrl}/images/hero/varmala-exchange.jpg`,
    description:
      "End-to-end luxury Indian wedding planning, palace venue sourcing, floral mandap decor, and 24/7 guest hospitality across Jaipur, Udaipur, Jodhpur, and Rajasthan.",
    telephone: cmsData.site.contact.phone,
    email: cmsData.site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "D-52, Saket Colony, Shopping Centre, Adarsh Nagar",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302004",
      addressCountry: "IN",
    },
    areaServed: [
      "Jaipur",
      "Udaipur",
      "Jodhpur",
      "Bikaner",
      "Pushkar",
      "Ranthambore",
      "Jaisalmer",
      "Jhunjhunu",
      "Goa",
      "Delhi NCR",
    ],
    sameAs: [
      cmsData.site.contact.instagram,
      cmsData.site.contact.youtube,
      cmsData.site.contact.pinterest,
    ].filter(Boolean),
  };

  return (
    <html
      lang="en"
      style={cssVars}
      className={`${cormorant.variable} ${jakarta.variable} ${parisienne.variable} ${playfair.variable} ${cinzel.variable} ${lato.variable}`}
    >
      <body
        className="font-sans min-h-screen flex flex-col selection:bg-[#FF3333] selection:text-[#FAFAFA] relative"
        style={{
          backgroundColor: "var(--wf-paper, #FAFAFA)",
          color: "var(--wf-ink, #000000)",
          fontSize: "var(--wf-body-size, 14px)",
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <CmsProvider initialData={cmsData}>
          <SiteChromeShell>{children}</SiteChromeShell>
        </CmsProvider>
      </body>
    </html>
  );
}
