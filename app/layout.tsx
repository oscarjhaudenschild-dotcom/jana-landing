import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jana — KI-Empfang für Schweizer Zahnarztpraxen | Nie wieder verpasste Anrufe",
  description: "Jana beantwortet jeden Patientenanruf 24/7 — bucht Termine, triagiert Notfälle und klärt Versicherungsfragen. Für Schweizer Zahnarztpraxen. Ab CHF 399/Monat.",
  metadataBase: new URL("https://jana.ch"),
  alternates: { canonical: "https://jana.ch" },
  openGraph: {
    title: "Jana — Nie wieder verpasste Patientenanrufe",
    description: "KI-Empfang für Schweizer Zahnarztpraxen. Antwortet in unter 2 Sekunden, 24/7. Bucht Termine direkt in Ihren Kalender. Ab CHF 399/Monat.",
    url: "https://jana.ch",
    siteName: "Jana",
    locale: "de_CH",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Jana KI-Sprachassistentin für Zahnarztpraxen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jana — KI-Empfang für Zahnarztpraxen",
    description: "Beantwortet jeden Anruf 24/7. Bucht Termine automatisch. Ab CHF 399/Monat.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${dmSans.variable} ${dmSerifDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Jana",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Cloud",
              "description": "KI-Sprachassistentin für Schweizer Zahnarztpraxen.",
              "offers": {
                "@type": "Offer",
                "price": "399",
                "priceCurrency": "CHF"
              },
              "provider": {
                "@type": "Organization",
                "name": "Jana",
                "url": "https://jana.ch",
                "email": "hallo@jana.ch",
                "address": { "@type": "PostalAddress", "addressCountry": "CH" }
              }
            })
          }}
        />
        {children}
      </body>
    </html>
  );
}
