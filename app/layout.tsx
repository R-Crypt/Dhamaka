import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DHAMAKA — Talent Discovery Redefined",
  description:
    "India's most premium talent discovery platform. Discover auditions, submit your reels, and get shortlisted by top production houses.",
  keywords: [
    "auditions india",
    "casting calls",
    "talent discovery",
    "actor auditions",
    "model auditions",
    "bollywood casting",
    "ott casting",
  ],
  openGraph: {
    title: "DHAMAKA — Talent Discovery Redefined",
    description: "Your next big break starts here.",
    type: "website",
    locale: "en_IN",
    siteName: "DHAMAKA",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DHAMAKA",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#050505",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="animated-bg" />
        {children}
      </body>
    </html>
  );
}
