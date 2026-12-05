import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { cv } from "@/lib/cv";
import "./globals.css";

const jobTitle = "Applied AI & Automation Engineer";
const headline =
  "Sole technology owner of the ERP data platform, CRM, field app, and automation for a four-brand industrial group";
const linkedIn = "https://www.linkedin.com/in/vadym-alyekseyenko-0113b11b0/";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: `${cv.personal_info.name} – ${jobTitle}`,
  description: headline,
  other: {
    google: "notranslate",
  },
  openGraph: {
    title: `${cv.personal_info.name} – ${jobTitle}`,
    description: headline,
    type: "profile",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: cv.personal_info.name,
  jobTitle,
  description: headline,
  email: cv.personal_info.email,
  telephone: cv.personal_info.phone,
  url: linkedIn,
  sameAs: [linkedIn, cv.personal_info.github].filter(Boolean),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" translate="no" className="notranslate">
      <body
        translate="no"
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} notranslate min-h-screen antialiased`}
        style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
