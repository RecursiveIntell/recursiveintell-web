import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./business.css";
import "./studio.css";
import "./editorial.css";
import "./consulting.css";
import { SiteEffects } from "./components/SiteEffects";
import { site } from "./config/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// The site is permanently dark-first; browser UI and native controls match its canvas.
export const viewport: Viewport = {
  themeColor: "#100e16",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  ...(process.env.RI_PRICE_MODE === "owner-review"
    ? { robots: { index: false, follow: false } }
    : {}),
  title: {
    default: "RecursiveIntell | Independent AI Systems Engineering",
    template: "%s · RecursiveIntell",
  },
  description: site.description,
  keywords: [
    "custom AI systems",
    "workflow automation",
    "AI consulting",
    "business knowledge",
    "Ares Agent",
    "Hermes-compatible agent",
    "local-first AI",
    "RecursiveIntell",
  ],
  metadataBase: new URL("https://recursiveintell.com"),
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "AI systems. Built to be understood.",
    description:
      "Agent runtimes, local memory, and Rust infrastructure by Josh Stevenson.",
    url: "/",
    siteName: "RecursiveIntell",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "RecursiveIntell AI systems by Josh Stevenson",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI systems. Built to be understood.",
    description:
      "Independent AI systems engineering: agents, memory, and infrastructure.",
    images: ["/opengraph-image"],
  },
  other: { "codex-preview": "development" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <SiteEffects />
        {process.env.RI_PRICE_MODE === "owner-review" && (
          <div className="review-ribbon">
            Owner review only · Proposed prices and scopes · No offers or
            commitments
          </div>
        )}
        {children}
      </body>
    </html>
  );
}
