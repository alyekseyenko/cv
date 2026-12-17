import type { Highlight, PersonalInfo } from "@/lib/cv-types";
import { MetricValue } from "@/components/ds/Metric";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Image from "next/image";

export function HeroSection({
  info,
  snapshotMetrics = [],
}: {
  info: PersonalInfo;
  snapshotMetrics?: Highlight[];
}) {
  const photoSrc = info.photo ?? "/profile.jpeg";

  return (
    <header id="top" className="pt-8 sm:pt-12 lg:pt-16">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 sm:gap-x-8">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.13em] text-primary">
            <MapPin className="size-4" aria-hidden />
            {info.location}
          </p>
          <h1 translate="no" className="font-heading text-display mt-3">{info.name}</h1>
        </div>
        {photoSrc ? (
          <Image
            src={photoSrc}
            alt=""
            width={480}
            height={600}
            priority
            sizes="(min-width: 1024px) 220px, (min-width: 768px) 160px, 80px"
            className="col-start-2 row-start-1 aspect-[4/5] w-[20vw] max-w-24 rounded-md object-cover md:row-span-2 md:w-40 md:max-w-none lg:w-[13.75rem]"
          />
        ) : null}
        <div className="col-span-full md:col-span-1">
          <p className="mt-4 text-balance text-lg font-medium leading-snug text-primary sm:text-xl lg:text-2xl">
            {info.title.split(" · ").map((role, index) => (
              <span key={role} className="block sm:inline">
                {index > 0 ? <span className="sr-only sm:not-sr-only"> · </span> : null}
                {role}
              </span>
            ))}
          </p>
          {info.tagline ? (
            <p className="mt-4 max-w-[60ch] text-pretty leading-relaxed text-muted-foreground lg:text-lg">
              {info.tagline}
            </p>
          ) : null}
          <address className="mt-3 flex flex-wrap items-center gap-x-6 text-sm font-medium not-italic lg:mt-5">
            <a href={`mailto:${info.email}`} className="contact-link">
              <Mail className="size-4 shrink-0" aria-hidden />
              {info.email}
            </a>
            <a href={info.website} target="_blank" rel="noopener noreferrer" className="contact-link">
              LinkedIn <ArrowUpRight className="size-4" aria-hidden />
            </a>
            {info.github ? (
              <a href={info.github} target="_blank" rel="noopener noreferrer" className="contact-link">
                GitHub <ArrowUpRight className="size-4" aria-hidden />
              </a>
            ) : null}
          </address>
        </div>
      </div>
      {snapshotMetrics.length > 0 ? (
        <dl className="mt-6 grid divide-y border-y border-primary py-1 sm:mt-10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-6">
          {snapshotMetrics.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-2 items-center gap-3 py-4 sm:flex sm:flex-col sm:items-start sm:gap-2 sm:px-5 sm:py-0 sm:first:pl-0 sm:last:pr-0 lg:px-9">
              <dt className="max-w-[31ch] text-pretty text-[0.8125rem] leading-snug text-muted-foreground lg:text-sm">{label}</dt>
              <dd className="order-first text-[clamp(1.125rem,5.4vw,1.5rem)] font-medium leading-tight tracking-tight text-primary tabular-nums sm:text-[clamp(1.25rem,3.1vw,2.375rem)]">
                <MetricValue value={value} />
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </header>
  );
}