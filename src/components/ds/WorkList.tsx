"use client";

import type { OtherWork } from "@/lib/cv-types";
import { Badge } from "@/components/ui/badge";
import { ImageLightbox } from "@/components/cv/ImageLightbox";
import { ExternalLink } from "lucide-react";

export function WorkList({ items }: { items: OtherWork[] }) {
  return (
    <ul className="space-y-0 border-y border-dashed border-border/90">
      {items.map((item) => (
        <li
          key={item.id}
          className="border-b border-dashed border-border/70 py-5 last:border-b-0 sm:py-6"
        >
          <div className="flex gap-4">
            {item.image ? (
              <div className="hidden h-16 w-28 shrink-0 overflow-hidden rounded-md border border-border/80 bg-muted/30 sm:block">
                <ImageLightbox src={item.image} sources={item.images} alt={item.title} />
              </div>
            ) : null}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="rounded bg-muted/80 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Lab
                </span>
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-accent-link inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                  >
                    {item.title}
                    <ExternalLink className="size-3.5 opacity-50" aria-hidden />
                  </a>
                ) : (
                  <span className="text-sm font-medium text-foreground">{item.title}</span>
                )}
              </div>
              <p className="prose-measure mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
              {item.tech?.length ? (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.tech.map((t) => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="rounded-md border-0 bg-muted px-2 py-0 font-normal text-muted-foreground"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}