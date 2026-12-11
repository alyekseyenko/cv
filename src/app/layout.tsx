import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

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
  title: "Vadym Alyekseyenko · AI & Automation Engineer · Digital Transformation Lead",
  description:
    "AI & Automation Engineer and Digital Transformation Lead. Governed ERP read replicas, CRM AI, read-only MCP tools, n8n workflows, and production field and quoting apps. Based in Portugal.",
  openGraph: {
    title: "Vadym Alyekseyenko · AI & Automation Engineer · Digital Transformation Lead",
    description:
      "Production ERP data platforms, AI workflows, CRM systems, and field apps. 5M+ governed rows, 80+ production workflows, open-source builds.",
    type: "profile",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} min-h-screen antialiased`}
        style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
