"use client";

import type { Project } from "@/lib/cv-types";
import { Badge } from "@/components/ui/badge";
import { ImageLightbox } from "@/components/cv/ImageLightbox";
import { ExternalLink } from "lucide-react";

export function ProjectCard({ project }: { project: Project }) {
  const hasContext = Boolean(project.problem || project.built);

  return (
    <article className="flex h-full flex-col border border-border/80 bg-card print-break-inside-avoid">
      {project.image ? (
        <div className="relative h-24 w-full border-b border-border/70 bg-muted/40 sm:h-28">
          <ImageLightbox
            src={project.image}
            sources={project.images?.length ? project.images : [project.image]}
            alt={project.image_alt || project.title}
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-4 p-5">
        <header className="space-y-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <h3 className="text-base font-medium leading-snug text-foreground">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-accent-link inline-flex items-center gap-1.5 hover:underline"
                >
                  {project.title}
                  <ExternalLink className="size-3.5 shrink-0 opacity-50" aria-hidden />
                </a>
              ) : (
                project.title
              )}
            </h3>
            {project.period ? (
              <span className="font-mono-data text-xs text-muted-foreground">
                {project.period}
              </span>
            ) : null}
          </div>
          {project.company ? (
            <p className="text-xs text-muted-foreground">{project.company}</p>
          ) : null}
        </header>

        {project.impact?.length ? (
          <ul className="space-y-1.5 text-sm leading-relaxed text-foreground/90">
            {project.impact.map((item) => (
              <li
                key={item.slice(0, 48)}
                className="border-l-2 border-primary/30 pl-3 font-medium"
              >
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        {project.decision ? (
          <div>
            <p className="text-section-title mb-1">Key decision</p>
            <p className="text-sm leading-relaxed text-foreground/85">{project.decision}</p>
          </div>
        ) : null}

        {hasContext ? (
          <details className="group mt-auto text-sm">
            <summary className="cursor-pointer list-none text-section-title transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
              <span className="inline-flex items-center gap-1">
                Context
                <span className="font-mono-data text-[10px] font-normal text-muted-foreground group-open:hidden">
                  +
                </span>
                <span className="font-mono-data hidden text-[10px] font-normal text-muted-foreground group-open:inline">
                  −
                </span>
              </span>
            </summary>
            <div className="mt-3 space-y-3 border-t border-border/60 pt-3 leading-relaxed text-foreground/85">
              {project.problem ? (
                <div>
                  <p className="text-section-title mb-1">Problem</p>
                  <p>{project.problem}</p>
                </div>
              ) : null}
              {project.built ? (
                <div>
                  <p className="text-section-title mb-1">Built</p>
                  <p>{project.built}</p>
                </div>
              ) : null}
            </div>
          </details>
        ) : null}

        {!hasContext && project.problem ? (
          <p className="text-sm leading-relaxed text-foreground/85">{project.problem}</p>
        ) : null}

        {project.tech?.length ? (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((t) => (
              <Badge
                key={t}
                variant="secondary"
                className="rounded-md border-0 bg-muted px-2 py-0 font-normal text-muted-foreground"
              >
                {t}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}