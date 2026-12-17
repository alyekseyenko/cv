import { SiteNav } from "@/components/cv/SiteNav";
import { Container } from "@/components/ds/Container";
import { cv } from "@/lib/cv";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Full portfolio · Vadym Alyekseyenko",
  description:
    "The public product CV, the two-page PDF, and where role-specific CVs are generated.",
};

export default function PortfolioPage() {
  const pdf = cv.personal_info.pdf_url || "/Vadym_Alyekseyenko_CV.pdf";

  return (
    <>
      <SiteNav variant="archive" pdfHref={pdf} />
      <main id="main-content">
        <Container>
          <header className="pt-16 pb-8 sm:pt-20">
            <p className="text-section-title">Portfolio</p>
            <h1 className="font-heading mt-2 text-3xl text-foreground sm:text-4xl">
              Full portfolio
            </h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              The public CV is this site. Role-specific CVs are generated in the
              job finder, on the ATS page, and are not published here because
              each one names an employer.
            </p>
          </header>
          <ul className="divide-y border-t">
            <li className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h2 className="text-lg text-foreground">Product CV</h2>
                <p className="text-muted-foreground">
                  The page at cv-p7m1.vercel.app, with projects and decisions.
                </p>
              </div>
              <Link href="/" className="text-primary hover:underline">
                Open this site
              </Link>
            </li>
            <li className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h2 className="text-lg text-foreground">Two-page PDF</h2>
                <p className="text-muted-foreground">
                  The same public story, with photo, for download.
                </p>
              </div>
              <a href={pdf} className="text-primary hover:underline" download>
                Download PDF
              </a>
            </li>
            <li className="flex flex-col gap-2 py-6">
              <h2 className="text-lg text-foreground">Role-specific CVs</h2>
              <p className="max-w-2xl text-muted-foreground">
                Generated locally in the LinkedIn job finder at /ats. Open that
                app on this machine to preview and download them.
              </p>
            </li>
          </ul>
        </Container>
      </main>
    </>
  );
}
