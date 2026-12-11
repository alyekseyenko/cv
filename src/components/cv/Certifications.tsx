"use client";

import type { Certification } from "@/lib/cv-types";
import { ImageLightbox } from "@/components/cv/ImageLightbox";

export function Certifications({ items }: { items: Certification[] }) {
  return (
    <ul className="space-y-3 text-sm">
      {items.map((cert) => (
        <li key={cert.name} className="flex items-start gap-3 break-inside-avoid">
          {cert.image ? (
            <div className="h-14 w-20 shrink-0 overflow-hidden rounded border border-border bg-muted">
              <ImageLightbox
                src={cert.image}
                alt={`${cert.name} certificate`}
                imgClassName="size-full object-cover object-top"
              />
            </div>
          ) : null}
          <div className="min-w-0 pt-0.5 text-foreground/85">
            <span className="font-medium">{cert.name}</span>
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
