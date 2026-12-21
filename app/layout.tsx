import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { RouteTransitionProvider } from "@/components/layout/RouteTransitionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { SITE_CONFIG } from "@/data/siteConfig";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07070A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.agencyName} — Two-Developer Web Studio`,
    template: `%s | ${SITE_CONFIG.agencyName}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.agencyName,
    title: `${SITE_CONFIG.agencyName} — Websites & Web Apps Built by Two Developers`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.agencyName} — Two-Developer Web Studio`,
    description: SITE_CONFIG.description,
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#07070A] font-sans text-[#F5F5F7] antialiased">
        {/* Persistent full-viewport interactive 3D WebGL canvas */}
        <SceneCanvas />

        {/* Subtle kinetic intro (skippable, runs once per session) */}
        <Preloader />

        {/* Desktop custom cursor follower & scroll progress bar */}
        <CustomCursor />
        <ScrollProgress />

        <SmoothScrollProvider>
          <RouteTransitionProvider>
            <div className="relative z-10 flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </RouteTransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
