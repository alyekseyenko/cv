import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function Metric({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "border-0 border-l-2 border-primary/25 bg-transparent shadow-none ring-0 print:border print:bg-white print:shadow-none",
        className,
      )}
    >
      <CardContent className="flex flex-col gap-1 p-3 pl-4 sm:p-4">
        <span className="font-mono-data metric-value text-lg font-medium tracking-tight">
          {value}
        </span>
        <span className="text-xs leading-snug text-muted-foreground">{label}</span>
      </CardContent>
    </Card>
  );
}
