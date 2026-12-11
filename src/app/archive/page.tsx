import { ArchiveCard } from "@/components/cv/ArchiveCard";
import { SiteNav } from "@/components/cv/SiteNav";
import { Container } from "@/components/ds";
import { cv } from "@/lib/cv";
import type { ArchiveItem } from "@/lib/cv-types";
import type { Metadata } from "next";
import Link from "next/link";

function byYear(items: ArchiveItem[]) {
  const sorted = [...items].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const groups: [string, ArchiveItem[]][] = [];
  for (const item of sorted) {
    const year = (item.date ?? item.note).match(/20\d{2}/)?.[0] ?? "Earlier";
    const last = groups.at(-1);
    if (last && last[0] === year) last[1].push(item);
    else groups.push([year, [item]]);
  }
  return groups;
}

export const metadata: Metadata = {
  title: "Archive · Vadym Alyekseyenko",
  description:
    "Client websites, catalogs, and generative p5.js / Processing work kept off the main CV.",
};

export default function ArchivePage() {
  const groups = byYear([...(cv.archive_sites ?? []), ...(cv.archive_generative ?? [])]);
  return (
    <>
      <SiteNav variant="archive" />
      <main>
        <Container>
          <header className="pt-16 pb-8 sm:pt-20">
            <p className="text-section-title">Archive</p>
            <h1 className="font-heading mt-2 text-3xl text-foreground sm:text-4xl">
              Web, catalogs, generative code
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Newest first, one list. Copy and tools come from the Ohio portfolio fields.
              The main CV stays on production AI, data, and field systems.
            </p>
          </header>

          {groups.map(([year, items], index) => (
            <section
              key={year}
              className={index === groups.length - 1 ? "pb-20" : "pb-12"}
              aria-labelledby={`archive-${year}`}
            >
              <h2 id={`archive-${year}`} className="text-section-title mb-4">
                {year}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((item) => (
                  <ArchiveCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ))}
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
