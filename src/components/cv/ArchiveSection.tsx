import type { ArchiveItem } from "@/lib/cv-types";
import { ExternalLink } from "lucide-react";

function ArchiveList({ items }: { items: ArchiveItem[] }) {
  return (
    <ul className="divide-y divide-border/60 rounded-xl border border-border bg-card">
      {items.map((item) => (
        <li key={item.id} className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          {item.link ? (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
            >
              {item.title}
              <ExternalLink className="size-3.5 opacity-50" aria-hidden />
            </a>
          ) : (
            <span className="text-sm font-medium">{item.title}</span>
          )}
          <p className="text-xs text-muted-foreground sm:max-w-[58%] sm:text-right">{item.note}</p>
        </li>
      ))}
    </ul>
  );
}

export function ArchiveSection({
  sites,
  generative,
}: {
  sites: ArchiveItem[];
  generative: ArchiveItem[];
}) {
  if (!sites.length && !generative.length) return null;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {sites.length ? (
        <div>
          <p className="text-section-title mb-3">Sites & catalogs</p>
          <ArchiveList items={sites} />
        </div>
      ) : null}
      {generative.length ? (
        <div>
          <p className="text-section-title mb-3">Generative & interactive</p>
          <ArchiveList items={generative} />
        </div>
      ) : null}
    </div>
  );
}
