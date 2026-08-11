import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { COMPANY } from "@/data/constants";

const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "../fonts/poppins-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "../fonts/poppins-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/poppins-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/poppins-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
});

const playfair = localFont({
  variable: "--font-playfair",
  display: "swap",
  src: [
    { path: "../fonts/playfair-display-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/playfair-display-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/playfair-display-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
});

const description =
  "Government empanelled civil contractor in Bettiah, West Champaran, Bihar. Repair, renovation, maintenance, civil construction and tiles installation for government institutions.";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: `${COMPANY.name} | Government Empanelled Civil Contractor`,
    template: `%s | ${COMPANY.shortName}`,
  },
  description,
  keywords: [
    "civil contractor Bihar",
    "government school repair",
    "school renovation West Champaran",
    "civil construction Bettiah",
    "tiles installation contractor",
    "BSEIDC contractor",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY.siteUrl,
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Government Empanelled Civil Contractor`,
    description,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: COMPANY.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Civil Contractor`,
    description,
    images: ["/images/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "GeneralContractor"],
      "@id": `${COMPANY.siteUrl}/#business`,
      name: COMPANY.name,
      description,
      telephone: COMPANY.phone,
      email: COMPANY.email,
      url: COMPANY.siteUrl,
      image: `${COMPANY.siteUrl}/images/og-image.jpg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sagar Pokhara, Ujjain Tola, Ward No. 23",
        addressLocality: COMPANY.address.city,
        addressRegion: COMPANY.address.state,
        postalCode: COMPANY.address.pin,
        addressCountry: COMPANY.address.country,
      },
      areaServed: "West Champaran, Bihar",
      priceRange: "₹₹",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
