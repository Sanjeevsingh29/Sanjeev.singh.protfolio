import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanjeev Singh | Cybersecurity & Blockchain, Entrepreneur, AI & Full-Stack",
  description:
    "Portfolio of Sanjeev Singh — B.Tech CSE (Cybersecurity & Blockchain) at Lovely Professional University, Entrepreneur, AI Developer, and Full-Stack Developer.",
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
