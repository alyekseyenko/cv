import type { OtherWork } from "@/lib/cv-types";
import { ImageLightbox } from "@/components/cv/ImageLightbox";
import { ExternalLink } from "lucide-react";

export function WorkList({ items }: { items: OtherWork[] }) {
  return (
    <ul className="divide-y divide-dashed">
      {items.map((item) => (
        <li key={item.id} className="cv-row print-break-inside-avoid">
          <div>
            <span className="text-section-title">Lab</span>
            <h3 className="mt-2 text-xl font-medium leading-snug tracking-tight">
              {item.link ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                  {item.title} <ExternalLink className="inline size-4" aria-hidden />
                </a>
              ) : item.title}
            </h3>
            {item.image ? (
              <div className="no-print mt-4 aspect-video max-w-sm rounded-md border bg-muted">
                <ImageLightbox src={item.image} sources={item.images} alt={item.title} />
              </div>
            ) : null}
          </div>
          <div className="prose-measure text-[0.9375rem] leading-relaxed">
            <p>{item.summary}</p>
            {item.tech?.length ? (
              <ul className="tech-list mt-4" translate="no">
                {item.tech.map((t) => <li key={t}>{t}</li>)}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}