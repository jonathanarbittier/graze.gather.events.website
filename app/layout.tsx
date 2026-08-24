import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1e271d",
};

export const metadata: Metadata = {
  title: "Graze & Gather Events Homepage Concept",
  description: "A mobile charcuterie experience for weddings, showers, corporate events, and celebrations across the Greater Houston area.",
  openGraph: {
    title: "Graze & Gather Events",
    description: "Let every guest build their perfect bite.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Graze & Gather Events" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Graze & Gather Events",
    description: "A mobile charcuterie experience made for mingling.",
    images: ["/og.png"],
  },
  icons: { icon: "/images/logo.webp", shortcut: "/images/logo.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
