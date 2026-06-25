import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://clinicadomarmore.pt"),
  title: {
    default: "Clínica do Mármore — Pedra Natural de Luxo",
    template: "%s | Clínica do Mármore",
  },
  description:
    "Restauro, polimento, tratamento e manutenção de mármore, granito e pedras naturais. Lisboa, Portugal.",
  keywords: [
    "mármore",
    "granito",
    "pedra natural",
    "polimento",
    "restauro",
    "tratamento pedra",
    "Lisboa",
  ],
  authors: [{ name: "Clínica do Mármore" }],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "Clínica do Mármore",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Clínica do Mármore",
  description: "Restauro, polimento e tratamento de pedra natural",
  url: "https://clinicadomarmore.pt",
  telephone: "+351213256829",
  email: "geral@clinicadomarmore.pt",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua dos Industriais, 29A",
    addressLocality: "Lisboa",
    postalCode: "1200-685",
    addressCountry: "PT",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 38.710426,
    longitude: -9.1544549,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  priceRange: "€€€",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${manrope.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
