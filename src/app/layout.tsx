import type { Metadata, Viewport } from "next";
import { Fraunces, Mukta } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const mukta = Mukta({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mukta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VEDAVERBA – Fun, interactive French classes",
  description:
    "Welcome to VEDAVERBA, a French language academy where you sing, act, play and talk your way to fluency. Join live online classes for every level, from your first words to TEF / TCF Canada and DELF exam preparation.",
  applicationName: "VEDAVERBA",
  keywords: [
    "VEDAVERBA",
    "French classes",
    "online French academy",
    "TEF Canada",
    "TCF Canada",
    "DELF preparation",
    "learn French online",
  ],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "VEDAVERBA – Fun, interactive French classes",
    description:
      "Fun, interactive online French classes for every level, from A1 beginners to TEF / TCF Canada and DELF exam preparation.",
    siteName: "VEDAVERBA",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "VEDAVERBA – Fun, interactive French classes",
    description:
      "Fun, interactive online French classes for every level, from A1 beginners to TEF / TCF Canada and DELF exam preparation.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${mukta.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
