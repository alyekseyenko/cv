"use client";

import type { Certification } from "@/lib/cv-types";
import { ImageLightbox } from "@/components/cv/ImageLightbox";
import { ExternalLink } from "lucide-react";

export function Certifications({ items }: { items: Certification[] }) {
  return (
    <ul className="space-y-2.5 text-sm">
      {items.map((cert) => (
        <li key={cert.name} className="flex items-start gap-3 break-inside-avoid">
          {cert.image ? (
            <div className="h-12 w-16 shrink-0 overflow-hidden rounded border border-border bg-muted">
              <ImageLightbox
                src={cert.image}
                alt={`${cert.name} certificate`}
                imgClassName="size-full object-cover object-top"
              />
            </div>
          ) : null}
          <div className="min-w-0 pt-0.5 text-foreground/85">
            {cert.url ? (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium hover:underline"
              >
                {cert.name}
                <ExternalLink className="size-3 shrink-0 opacity-50" aria-hidden />
              </a>
            ) : (
              <span className="font-medium">{cert.name}</span>
            )}
            <span className="text-muted-foreground">
              {" "}
              · {cert.issuer}
              {cert.issued ? ` (${cert.issued})` : ""}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
