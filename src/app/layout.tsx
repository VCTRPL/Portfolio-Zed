import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, DM_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm-mono", display: "swap" });

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "zed · Websites for local businesses, by Victor Paula",
  description:
    "Victor Paula designs and builds fast, mobile-first websites for local businesses, from the first Figma layout to launch on your domain.",
  openGraph: {
    title: "zed · Websites for local businesses",
    description: "Fast, mobile-first websites designed in Figma and built in Next.js by Victor Paula.",
    type: "website",
    images: ["/work/xcar-hero.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

// "cover": the page reaches under the iPhone status bar, so the fixed nav can cover that strip too (Nav pads it by the safe area)
export const viewport: Viewport = { themeColor: "#0b0d12", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="grain">
        <a className="skip-link" href="#top">Skip to content</a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
