import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PERSONAL_INFO } from "@/data/portfolioData";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ritik Kumar | Data Science Student & Developer",
  description:
    "Portfolio of Ritik Kumar — a BCA student exploring Data Science, Python, Machine Learning, Web Development, and modern technology.",
  keywords: [
    "Ritik Kumar",
    "Data Science Student",
    "BCA MATS University",
    "Python Developer",
    "Machine Learning Portfolio",
    "Full-Stack Developer",
    "SQL DBMS",
    "Ritik Chauhan",
  ],
  authors: [{ name: "Ritik Kumar", url: PERSONAL_INFO.github }],
  creator: "Ritik Kumar",
  metadataBase: new URL("https://ritik-kumar-portfolio.vercel.app"),
  openGraph: {
    title: "Ritik Kumar | Data Science Student & Developer",
    description:
      "Learning. Building. Solving real-world problems with code and data. Explore projects, skills, and resume.",
    url: "https://ritik-kumar-portfolio.vercel.app",
    siteName: "Ritik Kumar Portfolio",
    images: [
      {
        url: "/images/ritik_profile.jpg",
        width: 800,
        height: 800,
        alt: "Ritik Kumar - Data Science Student & Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ritik Kumar | Data Science Student & Developer",
    description:
      "Learning. Building. Solving real-world problems with code and data.",
    images: ["/images/ritik_profile.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} font-sans bg-[#030712] text-slate-100 min-h-screen selection:bg-sky-500/30 selection:text-sky-300 relative`}
      >
        {children}
      </body>
    </html>
  );
}
