import { MetaRow } from "@/components/ds";
import type { Highlight, PersonalInfo } from "@/lib/cv-types";
import { Download, Mail } from "lucide-react";
import Image from "next/image";

export function HeroSection({
  info,
  snapshotMetrics = [],
}: {
  info: PersonalInfo;
  snapshotMetrics?: Highlight[];
}) {
  const photoSrc = info.photo ?? "/profile.jpeg";
  const pdfHref = info.pdf_url ?? "/Vadym_Alyekseyenko_CV.pdf";

  return (
    <header id="top" className="pt-10 pb-6 sm:pt-16 sm:pb-8">
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,7rem)_1fr] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,7.5rem)_1fr_minmax(0,15rem)] xl:gap-10">
        {photoSrc ? (
          <div className="order-2 mx-auto w-full max-w-[5.5rem] sm:max-w-[7rem] lg:order-1 lg:mx-0">
            <div className="overflow-hidden rounded-lg border border-border/80 bg-muted/30">
              <Image
                src={photoSrc}
                alt={info.name}
                width={480}
                height={600}
                priority
                sizes="120px"
                className="aspect-[4/5] max-h-28 w-full object-cover object-[center_18%] sm:max-h-36 lg:max-h-40"
              />
            </div>
          </div>
        ) : null}
        <div className="order-1 min-w-0 text-center lg:order-2 lg:col-span-1 lg:text-left xl:col-start-2">
          <p className="text-section-title">{info.location}</p>
          <h1 className="font-heading text-display mt-2 text-foreground">{info.name}</h1>
          <p className="mt-2 text-base font-medium text-foreground/90 sm:text-lg">{info.title}</p>
          {info.tagline ? (
            <p className="prose-measure mx-auto mt-4 text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem] lg:mx-0">
              {info.tagline}
            </p>
          ) : null}
          <div className="no-print mt-4 flex flex-wrap items-center justify-center gap-3 lg:hidden">
            <a
              href={`mailto:${info.email}`}
              className="no-accent-link inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
            >
              <Mail className="size-3.5 opacity-70" aria-hidden />
              Email
            </a>
            <a
              href={pdfHref}
              download="Vadym_Alyekseyenko_CV.pdf"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Download className="size-3.5" aria-hidden />
              PDF
            </a>
          </div>
          {snapshotMetrics.length > 0 ? (
            <dl className="mt-6 grid grid-cols-1 gap-2 border-t border-border/70 pt-6 sm:grid-cols-3 sm:gap-3">
              {snapshotMetrics.map((m) => (
                <div key={m.label} className="border-l-2 border-primary/35 py-1 pl-3 text-left">
                  <dt className="text-[11px] font-medium leading-snug text-muted-foreground">
                    {m.label}
                  </dt>
                  <dd className="font-mono-data metric-value mt-0.5 text-lg font-medium sm:text-xl">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
        <div className="order-3 hidden flex-col gap-2.5 lg:flex xl:col-start-3">
          <MetaRow
            label="Email"
            value={
              <a
                href={`mailto:${info.email}`}
                className="no-accent-link inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
              >
                <Mail className="size-3.5 opacity-60" aria-hidden />
                {info.email}
              </a>
            }
          />
          <MetaRow
            label="LinkedIn"
            value={
              <a
                href={info.website}
                target="_blank"
                rel="noopener noreferrer"
                className="no-accent-link inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
              >
                Profile ↗
              </a>
            }
          />
          {info.github ? (
            <MetaRow
              label="GitHub"
              value={
                <a
                  href={info.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-accent-link inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                >
                  alyekseyenko ↗
                </a>
              }
            />
          ) : null}
          <a
            href={pdfHref}
            download="Vadym_Alyekseyenko_CV.pdf"
            className="no-print no-accent-link mt-1 inline-flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Download className="size-3.5" aria-hidden />
            Download 2-Page ATS CV (PDF)
          </a>
        </div>
      </div>
      <hr className="mt-8 border-border/80" />
    </header>
  );
}