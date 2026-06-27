import type { Metadata } from "next";
import { Inter, Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SS Dental Care | Best Dental Clinic in Tamil Nadu",
    template: "%s | SS Dental Care",
  },
  description:
    "SS Dental Care – Premium dental clinic in Tamil Nadu. Expert dental treatments by Dr. S. Gowtham BDS. Serving P K Pudur & Ammapettai. Book your appointment today!",
  keywords: [
    "dental clinic Tamil Nadu",
    "SS Dental Care",
    "Dr Gowtham BDS",
    "teeth whitening",
    "dental implants",
    "braces",
    "root canal",
    "P K Pudur dental",
    "Ammapettai dental",
    "best dentist Tamil Nadu",
  ],
  authors: [{ name: "SS Dental Care" }],
  creator: "SS Dental Care",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://ssdentalcare.in",
    siteName: "SS Dental Care",
    title: "SS Dental Care | Creating Healthy & Beautiful Smiles",
    description:
      "Expert dental care with Dr. S. Gowtham BDS. Modern equipment, gentle care, beautiful results. Two locations in Tamil Nadu.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SS Dental Care",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Dental Care | Best Dental Clinic Tamil Nadu",
    description: "Creating Healthy & Beautiful Smiles | Dr. S. Gowtham BDS",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0F62FE" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: "SS Dental Care",
              description: "Creating Healthy & Beautiful Smiles",
              url: "https://ssdentalcare.in",
              telephone: "+919003626781",
              address: [
                {
                  "@type": "PostalAddress",
                  streetAddress: "Bus Stop, P K Pudur, Kannapalli",
                  addressLocality: "Tamil Nadu",
                  postalCode: "638504",
                  addressCountry: "IN",
                },
                {
                  "@type": "PostalAddress",
                  streetAddress: "JPGW+J2H, Ammapettai",
                  addressLocality: "Tamil Nadu",
                  postalCode: "638311",
                  addressCountry: "IN",
                },
              ],
              openingHours: "Mo-Sa 09:30-20:00",
              priceRange: "₹₹",
              medicalSpecialty: "Dentistry",
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} ${outfit.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
