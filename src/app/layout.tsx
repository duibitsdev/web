import type { Metadata } from "next";
import { Courier_Prime, IBM_Plex_Mono, Oswald } from "next/font/google";
import "./globals.css";
import { AGENCY_CONFIG } from "@/data/agency-config";
import { ThemePolarityProvider } from "@/components/theme-polarity";
import { SmoothScrollProvider } from "@/components/smooth-scroll";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-condensed",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-vintage",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(AGENCY_CONFIG.siteUrl),
  title: `${AGENCY_CONFIG.name} — Bold Websites, Brands & Interactive Experiences`,
  description: AGENCY_CONFIG.tagline,
  openGraph: {
    title: `${AGENCY_CONFIG.name} — Bold Websites, Brands & Interactive Experiences`,
    description: AGENCY_CONFIG.tagline,
    url: AGENCY_CONFIG.siteUrl,
    siteName: AGENCY_CONFIG.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${ibmPlexMono.variable} ${courierPrime.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemePolarityProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemePolarityProvider>
      </body>
    </html>
  );
}
