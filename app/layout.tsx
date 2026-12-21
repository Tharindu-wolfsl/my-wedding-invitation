import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Noto_Serif_Sinhala } from "next/font/google";
import "./globals.css";
import { wedding } from "@/lib/config";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const body = Jost({
  subsets: ["latin"],
  variable: "--font-body",
});

const sinhala = Noto_Serif_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "600"],
  variable: "--font-si",
});

const title = "Dinushi & Tharindu | Wedding Invitation";
const description =
  "Dinushi & Tharindu — Friday, 22nd January 2027, The Pharo, Nittambuwa. You are warmly invited.";

export const metadata: Metadata = {
  metadataBase: new URL(wedding.siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f4d45",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${sinhala.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
