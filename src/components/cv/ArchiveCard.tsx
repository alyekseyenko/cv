import type { ArchiveItem } from "@/lib/cv-types";
import { ImageLightbox } from "@/components/cv/ImageLightbox";
import { ExternalLink } from "lucide-react";

export function ArchiveCard({ item }: { item: ArchiveItem }) {
  const cover = item.image || item.images?.[0];
  const gallery = item.images?.length ? item.images : cover ? [cover] : [];
  return (
    <article id={item.id} className="flex h-full flex-col overflow-hidden rounded-xl border-2 border-foreground/25 bg-card shadow-sm">
      {cover ? (
        <div className="relative aspect-[5/3] w-full overflow-hidden border-b-2 border-foreground/20 bg-muted">
          <ImageLightbox
            src={cover}
            sources={gallery}
            alt={item.title}
            className="absolute inset-0 block cursor-zoom-in text-left hover:opacity-90 focus-visible:-outline-offset-4"
            imgClassName="size-full object-cover object-top"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-2 p-4">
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
          <h3 className="text-sm font-medium">{item.title}</h3>
        )}
        <p className="text-xs text-muted-foreground">{item.note}</p>
        {item.description ? (
          <p className="text-sm leading-relaxed text-foreground/85">{item.description}</p>
        ) : null}
        {item.tech?.length ? (
          <ul className="mt-auto grid grid-cols-2 gap-x-3 gap-y-1 pt-2 text-xs text-muted-foreground">
            {item.tech.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
