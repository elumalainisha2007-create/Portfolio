import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nisha Elumalaiyan — UI/UX Designer & Data Analyst",
  description:
    "Portfolio of Nisha Elumalaiyan — UI/UX Designer and Data Analyst specializing in human-centered design, Figma prototyping, Power BI dashboards, and data visualization.",
  keywords: [
    "UI/UX Designer",
    "Data Analyst",
    "Figma",
    "Power BI",
    "Portfolio",
    "Nisha Elumalaiyan",
    "User Research",
    "Data Visualization",
  ],
  authors: [{ name: "Nisha Elumalaiyan" }],
  openGraph: {
    title: "Nisha Elumalaiyan — UI/UX Designer & Data Analyst",
    description:
      "Designing meaningful user experiences through creativity, research, and data-driven decisions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nisha Elumalaiyan — UI/UX Designer & Data Analyst",
    description:
      "Designing meaningful user experiences through creativity, research, and data-driven decisions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
