"use client";

import { Download, Menu, X } from "lucide-react";
import { Container } from "@/components/ds/Container";

const HOME_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#labs", label: "Labs" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Credentials" },
];

export function SiteNav({
  variant = "home",
  pdfHref = "/Vadym_Alyekseyenko_CV.pdf",
}: {
  variant?: "home" | "archive";
  pdfHref?: string;
}) {
  const home = variant === "home";
  const links = (
    <>
      {HOME_LINKS.map(({ href, label }) => (
        <a key={href} href={home ? href : `/${href}`} className="nav-link">
          {label}
        </a>
      ))}
      <a href="/archive" aria-current={home ? undefined : "page"} className="nav-link text-muted-foreground">
        Archive
      </a>
    </>
  );

  return (
    <header className="no-print sticky top-0 z-50 border-b bg-background">
      <Container className="flex h-16 items-center justify-between gap-3">
        <a
          href={home ? "#top" : "/"}
          aria-label={home ? "Back to top" : "Back to CV"}
          className="font-heading text-3xl tracking-tighter text-primary hover:underline"
        >
          VA
        </a>
        <nav className="hidden gap-6 lg:flex" aria-label="Primary">
          {links}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={pdfHref}
            download="Vadym_Alyekseyenko_CV.pdf"
            className="inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-foreground"
          >
            <Download className="size-4" aria-hidden />
            <span>Download PDF<span className="sr-only"> — 2-page product CV with photo</span></span>
          </a>
          <button type="button" popoverTarget="cv-menu" aria-label="Navigation menu"
            className="grid size-11 place-items-center rounded-md hover:bg-muted lg:hidden">
            <Menu className="size-5" aria-hidden />
          </button>
          <nav
            id="cv-menu"
            popover="auto"
            aria-label="Mobile navigation"
            className="fixed bottom-auto left-auto right-3 top-2 m-0 max-h-[calc(100dvh-1rem)] w-64 overflow-auto overscroll-contain rounded-lg border bg-background px-5 pb-3 text-foreground shadow-lg lg:hidden"
            onClick={(event) => {
              if (event.target instanceof HTMLAnchorElement) event.currentTarget.hidePopover();
            }}
          >
            <button type="button" popoverTarget="cv-menu" popoverTargetAction="hide" aria-label="Close menu"
              className="ml-auto grid size-11 place-items-center rounded-md hover:bg-muted">
              <X className="size-5" aria-hidden />
            </button>
            {links}
          </nav>
        </div>
      </Container>
    </header>
  );
}
