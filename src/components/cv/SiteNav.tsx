"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Download, Menu } from "lucide-react";
import { useState } from "react";

const HOME_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#labs", label: "Labs" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Credentials" },
];

const PDF_HREF = "/Vadym_Alyekseyenko_CV.pdf";

function NavLinks({
  className,
  onNavigate,
  home,
}: {
  className?: string;
  onNavigate?: () => void;
  home: boolean;
}) {
  const links = home
    ? HOME_LINKS
    : HOME_LINKS.map((l) => ({ ...l, href: `/${l.href}` }));
  return (
    <ul className={cn("flex gap-1", className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            onClick={onNavigate}
            className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SiteNav({ variant = "home" }: { variant?: "home" | "archive" }) {
  const [open, setOpen] = useState(false);
  const home = variant === "home";

  return (
    <header className="no-print sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[72.5rem] items-center justify-between gap-2 px-5 sm:px-8 lg:px-10">
        <a
          href={home ? "#top" : "/"}
          className="font-heading text-sm text-foreground hover:opacity-80"
        >
          VA
        </a>
        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
          <NavLinks className="flex-row" home={home} />
          <a
            href="/archive"
            className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            Archive
          </a>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={PDF_HREF}
            download="Vadym_Alyekseyenko_CV.pdf"
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:gap-1.5 sm:px-3 print:hidden"
          >
            <Download className="size-3.5 opacity-80" aria-hidden />
            <span className="sm:hidden">PDF</span>
            <span className="hidden sm:inline">2-Page PDF</span>
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="md:hidden"
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <SheetHeader>
                <SheetTitle className="font-heading text-left">Menu</SheetTitle>
              </SheetHeader>
              <NavLinks
                className="mt-6 flex-col items-stretch"
                onNavigate={() => setOpen(false)}
                home={home}
              />
              <a
                href="/archive"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-md bg-foreground px-4 text-sm font-medium text-background"
              >
                Archive
              </a>
              <a
                href={PDF_HREF}
                download="Vadym_Alyekseyenko_CV.pdf"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex h-9 w-full items-center justify-center gap-2 rounded-md bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
              >
                <Download className="size-4 opacity-70" aria-hidden />
                Download 2-Page PDF
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
