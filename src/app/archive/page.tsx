import { ArchiveCard } from "@/components/cv/ArchiveCard";
import { SiteNav } from "@/components/cv/SiteNav";
import { Container } from "@/components/ds/Container";
import { cv } from "@/lib/cv";
import type { ArchiveItem } from "@/lib/cv-types";
import type { Metadata } from "next";
import Link from "next/link";

const FEATURED_WEB = [
  "asuaessencia",
  "skuba",
  "arkitek",
  "oseuplanob",
  "estoresrainha",
  "habitarmos",
];
const FEATURED_GEN = ["echoes", "facilita", "humanity"];

function byDate(items: ArchiveItem[]) {
  return [...items].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}

function pick(items: ArchiveItem[], ids: string[]) {
  const allowed = new Set(ids);
  return byDate(items.filter((item) => allowed.has(item.id)));
}

export const metadata: Metadata = {
  title: "Archive · Vadym Alyekseyenko",
  description:
    "Sites designed and shipped end to end, and generative work shown at Processing Community Day.",
};

export default function ArchivePage() {
  const all = [...(cv.archive_sites ?? []), ...(cv.archive_generative ?? [])];
  const web = pick(all, FEATURED_WEB);
  const shows = pick(all, FEATURED_GEN);
  const labs = byDate(cv.archive_labs ?? []);
  const shown = new Set([...FEATURED_WEB, ...FEATURED_GEN]);
  const more = byDate(all.filter((item) => !shown.has(item.id)));

  return (
    <>
      <SiteNav variant="archive" pdfHref={cv.personal_info.pdf_url} />
      <main id="main-content">
        <Container>
          <header className="pt-16 pb-8 sm:pt-20">
            <p className="text-section-title">Archive</p>
            <h1 className="font-heading mt-2 text-3xl text-foreground sm:text-4xl">
              Sites and exhibitions
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Work the main CV does not carry: sites I designed and shipped, generative
              pieces shown at Processing Community Day, and architecture labs.
            </p>
          </header>

          <section className="pb-12" aria-labelledby="archive-web">
            <h2 id="archive-web" className="text-section-title mb-4">
              Web and e-commerce
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {web.map((item) => (
                <ArchiveCard key={item.id} item={item} />
              ))}
            </div>
          </section>

          <section className="pb-12" aria-labelledby="archive-shows">
            <h2 id="archive-shows" className="text-section-title mb-4">
              Generative work and exhibitions
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {shows.map((item) => (
                <ArchiveCard key={item.id} item={item} />
              ))}
            </div>
          </section>

          {labs.length ? (
            <section className="pb-12" aria-labelledby="archive-labs">
              <h2 id="archive-labs" className="text-section-title mb-4">
                Architecture labs
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {labs.map((item) => (
                  <ArchiveCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ) : null}

          {more.length ? (
            <details className="pb-20">
              <summary className="cursor-pointer text-sm font-medium text-foreground">
                See {more.length} more
              </summary>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {more.map((item) => (
                  <ArchiveCard key={item.id} item={item} />
                ))}
              </div>
            </details>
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
