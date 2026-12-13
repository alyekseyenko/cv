import type { Experience } from "@/lib/cv-types";
import { cn } from "@/lib/utils";

export function Timeline({ items }: { items: Experience[] }) {
  return (
    <ol className="space-y-12 lg:space-y-14">
      {items.map((item, idx) => {
        const current = idx === 0;
        return (
          <li
            key={`${item.company}-${item.period}`}
            className="print-break-inside-avoid border-t border-border/80 pt-8 first:border-t-0 first:pt-0"
          >
            <div className="lg:grid lg:grid-cols-[10.5rem_minmax(0,1fr)] lg:gap-x-10 xl:grid-cols-[11.5rem_minmax(0,1fr)]">
              <div className="mb-3 lg:mb-0 lg:pt-0.5">
                <time
                  className="font-mono-data block text-xs text-muted-foreground"
                  dateTime={item.period}
                >
                  {item.period}
                </time>
                {current ? (
                  <span className="mt-2 inline-block text-[10px] font-semibold uppercase tracking-wider text-primary">
                    Current
                  </span>
                ) : null}
              </div>
              <div>
                <h3
                  className={cn(
                    "font-heading text-lg leading-snug text-foreground",
                    current && "text-[1.2rem]",
                  )}
                >
                  {item.role}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.company}
                  {item.location ? ` · ${item.location}` : ""}
                </p>
                <ul className="mt-4 max-w-[42rem] list-none space-y-2.5 text-sm leading-relaxed text-foreground/88">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet.slice(0, 48)}
                      className="relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:h-px before:w-2.5 before:bg-border"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}