import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Applied AI Engineer | Computer Vision & Agentic AI`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} — Engineering portfolio`,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "applied AI",
    "computer vision",
    "agentic AI",
    "AI agents",
    "full-stack engineering",
    "React",
    "Next.js",
    "TypeScript",
    "PyTorch",
    "YOLOv8",
    "FastAPI",
  ],
  alternates: {
    canonical: `${site.basePath}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    siteName: `${site.name} — Engineering portfolio`,
    title: `${site.name} — Applied AI Engineer | Computer Vision & Agentic AI`,
    description: site.description,
    url: `${site.basePath}/`,
    locale: "en_IN",
    images: [
      {
        url: `${site.basePath}/og.png`,
        width: 1200,
        height: 630,
        alt: `${site.name} — Applied AI Engineer, Computer Vision and Agentic AI`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Applied AI Engineer | Computer Vision & Agentic AI`,
    description: site.description,
    images: [`${site.basePath}/og.png`],
  },
};

export const viewport: Viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[100] -translate-y-24 border border-signal bg-ink px-4 py-2 font-mono text-[11px] tracking-[0.12em] text-signal uppercase transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <div aria-hidden="true" className="dot-field pointer-events-none fixed inset-0 z-0" />
        <div className="relative z-10 flex min-h-dvh flex-col">{children}</div>
      </body>
    </html>
  );
}
