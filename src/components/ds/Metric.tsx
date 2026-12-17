import type { Highlight } from "@/lib/cv-types";
import { ArrowRight } from "lucide-react";

export function MetricValue({ value }: { value: string | number }) {
  const text = String(value).replaceAll("–", "-");
  const parts = text.split(/\s*→\s*/);
  if (parts.length < 2) return <>{text}</>;
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2" aria-label={text.replace(/\s*→\s*/g, " to ")}>
      {parts.map((part, index) => (
        <span key={`${part}-${index}`} className="inline-flex items-center gap-2">
          {index > 0 ? <ArrowRight className="size-[0.7em] shrink-0 translate-y-[0.05em]" aria-hidden /> : null}
          {part}
        </span>
      ))}
    </span>
  );
}

export function Metric({ label, value }: Highlight) {
  return (
    <div className="flex flex-col gap-1 py-4">
      <dt className="text-pretty text-sm text-muted-foreground">{label}</dt>
      <dd className="order-first text-2xl font-medium tracking-tight text-primary tabular-nums">
        <MetricValue value={value} />
      </dd>
    </div>
  );
}
