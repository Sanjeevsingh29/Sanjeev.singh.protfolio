import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const pageTitle =
  "Sanjeev Singh | Cybersecurity & Blockchain, Entrepreneur, AI & Full-Stack";
const pageDescription =
  "Official portfolio of Sanjeev Singh — B.Tech CSE (Cybersecurity & Blockchain) at Lovely Professional University, Entrepreneur (CorporateSaathi, Spotwon), AI Developer, and Full-Stack Developer.";

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.siteUrl),
  title: {
    default: pageTitle,
    template: `%s | ${portfolioData.profile.name}`,
  },
  description: pageDescription,
  keywords: [
    "Sanjeev Singh",
    "Sanjeev Singh portfolio",
    "Sanjeev Singh LPU",
    "Sanjeev Singh Lovely Professional University",
    "Sanjeev Singh Cybersecurity",
    "Sanjeev Singh Blockchain",
    "Sanjeev Singh CorporateSaathi",
    "Sanjeev Singh Spotwon",
    "Sanjeev Singh AI Developer",
    "Sanjeev Singh Full-Stack Developer",
  ],
  authors: [{ name: portfolioData.profile.name, url: portfolioData.siteUrl }],
  creator: portfolioData.profile.name,
  publisher: portfolioData.profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Sanjeev",
    lastName: "Singh",
    url: portfolioData.siteUrl,
    siteName: portfolioData.profile.name,
    title: pageTitle,
    description: pageDescription,
    locale: "en_IN",
    images: [
      {
        url: portfolioData.profile.avatar,
        width: 800,
        height: 800,
        alt: `${portfolioData.profile.name} — ${portfolioData.profile.headline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [portfolioData.profile.avatar],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body className={`${inter.className} antialiased bg-white text-slate-900`}>
        {children}
      </body>
    </html>
  );
}
