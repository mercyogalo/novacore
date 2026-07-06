import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";
import { BRAND } from "@/lib/constants";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND.name} | ${BRAND.tagline}`,
  description:
    "Nova Core Technologies is a premium software development and creative digital agency specializing in custom software, websites, payment integrations, UI/UX design, and branding.",
  keywords: [
    "software development",
    "web development",
    "UI/UX design",
    "payment integration",
    "branding",
    "digital agency",
  ],
  openGraph: {
    title: BRAND.name,
    description: BRAND.tagline,
    type: "website",
  },
  icons: {
    icon: BRAND.logo,
    apple: BRAND.logo,
  },
  verification: {
    google: "Ylogy93HeWz1E02zZY612edhI4fpJWCwkdXkZqqZR0w", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white font-body text-black antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
