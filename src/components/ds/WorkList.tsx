"use client";

import type { OtherWork } from "@/lib/cv-types";
import { Badge } from "@/components/ui/badge";
import { ImageLightbox } from "@/components/cv/ImageLightbox";
import { ExternalLink } from "lucide-react";

export function WorkList({ items }: { items: OtherWork[] }) {
  return (
    <ul className="divide-y divide-border/70 rounded-xl border border-border bg-card">
      {items.map((item) => (
        <li key={item.id} className="flex gap-4 px-5 py-4">
          {item.image ? (
            <div className="hidden h-16 w-28 shrink-0 overflow-hidden rounded-md border border-border sm:block">
              <ImageLightbox src={item.image} sources={item.images} alt={item.title} />
            </div>
          ) : null}
          <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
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
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {item.summary}
          </p>
          {item.tech?.length ? (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <Badge
                  key={t}
                  variant="secondary"
                  className="rounded-md px-2 py-0 font-normal text-muted-foreground"
                >
                  {t}
                </Badge>
              ))}
            </div>
          ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
