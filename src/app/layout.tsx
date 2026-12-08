import type { Metadata } from "next";
import { Geist, Geist_Mono, LXGW_WenKai_TC } from "next/font/google";
import "./globals.css";

// Same typeface as the app. Google serves the Chinese glyphs in
// unicode-range slices, so a page only downloads the characters it uses.
const wenKai = LXGW_WenKai_TC({
  variable: "--font-wenkai",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ThetaCoach — Belief Coach & Meditation Companion",
  description:
    "Transform your beliefs, transform your life. ThetaCoach guides you through voice-guided belief digging, 7th Plane meditation, and daily belief downloads.",
  keywords: [
    "belief transformation",
    "meditation",
    "belief work",
    "spiritual growth",
    "belief coaching",
    "信念轉化",
    "冥想",
  ],
  openGraph: {
    title: "ThetaCoach — Belief Coach & Meditation Companion",
    description:
      "Transform your beliefs, transform your life. Voice-guided belief digging, 7th Plane meditation, and daily downloads.",
    type: "website",
    url: "https://thetacoach.quakr.dev",
    siteName: "ThetaCoach",
  },
  twitter: {
    card: "summary_large_image",
    title: "ThetaCoach — Belief Coach & Meditation Companion",
    description:
      "Transform your beliefs, transform your life.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${wenKai.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
