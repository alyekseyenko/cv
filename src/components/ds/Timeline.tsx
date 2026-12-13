import type { Experience } from "@/lib/cv-types";

export function Timeline({ items }: { items: Experience[] }) {
  return (
    <ol className="divide-y">
      {items.map((item, index) => (
        <li key={`${item.company}-${item.period}`} className="cv-row">
          <header>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-data text-xs text-muted-foreground">{item.period}</span>
              {index === 0 && item.period.endsWith("Present") ? (
                <span className="rounded bg-accent px-2 py-1 text-xs font-medium text-primary">Current</span>
              ) : null}
            </div>
            <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight">{item.role}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {item.company}
              {item.location ? ` · ${item.location}` : ""}
            </p>
          </header>
          <ul className="prose-measure list-disc space-y-3 pl-5 text-[0.9375rem] leading-relaxed marker:text-primary">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="break-inside-avoid pl-1">{bullet}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}