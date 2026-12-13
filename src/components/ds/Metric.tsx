import type { Highlight } from "@/lib/cv-types";

export function Metric({ label, value }: Highlight) {
  return (
    <div className="flex flex-col gap-1 py-4">
      <dt className="text-pretty text-sm text-muted-foreground">{label}</dt>
      <dd className="order-first text-2xl font-medium tracking-tight text-primary tabular-nums">{value}</dd>
    </div>
  );
}
