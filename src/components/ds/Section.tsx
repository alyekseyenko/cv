import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  subtitle,
  className,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("border-b py-10 last:border-0 sm:py-12 print:py-5", className)}
      aria-labelledby={`${id}-heading`}
    >
      <div className="mb-6">
        <h2
          id={`${id}-heading`}
          className="font-heading text-4xl tracking-tight sm:text-[2.75rem] sm:leading-tight"
        >
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 text-pretty text-sm text-muted-foreground sm:text-base">{subtitle}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
