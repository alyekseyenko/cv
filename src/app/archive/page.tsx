import { ArchiveCard } from "@/components/cv/ArchiveCard";
import { SiteNav } from "@/components/cv/SiteNav";
import { Container } from "@/components/ds";
import { cv } from "@/lib/cv";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Archive · Vadym Alyekseyenko",
  description:
    "Client websites, catalogs, and generative / Processing work kept off the main CV.",
};

export default function ArchivePage() {
  const sites = cv.archive_sites ?? [];
  const generative = cv.archive_generative ?? [];
  return (
    <>
      <SiteNav variant="archive" />
      <main>
        <Container>
          <header className="pt-16 pb-8 sm:pt-20">
            <p className="text-section-title">Archive</p>
            <h1 className="font-heading mt-2 text-3xl text-foreground sm:text-4xl">
              Sites, catalogs, generative work
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Extra page on purpose. The main CV is production AI, data, and field systems.
              This is the web trail (group brands, freelance shops) and the p5.js / Processing /
              ComfyUI work from the old portfolio.
            </p>
          </header>

          {sites.length ? (
            <section className="pb-12" aria-labelledby="archive-sites">
              <h2 id="archive-sites" className="text-section-title mb-4">
                Sites & catalogs
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {sites.map((item) => (
                  <ArchiveCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ) : null}

          {generative.length ? (
            <section className="pb-20" aria-labelledby="archive-gen">
              <h2 id="archive-gen" className="text-section-title mb-4">
                Generative & interactive
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {generative.map((item) => (
                  <ArchiveCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ) : null}
        </Container>
      </main>
      <footer className="border-t border-border/60 py-8 text-center text-xs text-muted-foreground">
        <Container>
          <Link href="/" className="text-foreground underline-offset-4 hover:underline">
            Back to CV
          </Link>
          <p className="mt-3">© {new Date().getFullYear()} {cv.personal_info.name}</p>
        </Container>
      </footer>
    </>
  );
}
