import type { Metadata, Viewport } from "next";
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
  title: "Vadym Alyekseyenko · Senior Product Engineer | Applied AI & Automation",
  description:
    "Senior Product Engineer for applied AI and automation. Governed ERP read replicas, CRM AI, read-only MCP tools, n8n workflows, and production field and quoting apps on Hetzner and Google Cloud. Based in Portugal.",
  openGraph: {
    title: "Vadym Alyekseyenko · Senior Product Engineer | Applied AI & Automation",
    description:
      "Production ERP data platforms, AI workflows, CRM systems, and field apps. 5M+ governed rows, 80+ production workflows, open-source builds.",
    type: "profile",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf9f5",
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
        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
