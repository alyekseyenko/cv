import type { Project } from "@/lib/cv-types";
import { ImageLightbox } from "@/components/cv/ImageLightbox";
import { ChevronDown, ExternalLink } from "lucide-react";

export function ProjectCard({ project }: { project: Project }) {
  const [outcome, ...moreResults] = project.impact;
  const hasContext = project.problem || project.built || project.quality || moreResults.length > 0;

  return (
    <article id={project.id} className="cv-row print-break-inside-avoid">
      <header>
        <p className="font-mono-data text-xs text-muted-foreground">{project.period}</p>
        <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight">
          {project.link ? (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              {project.title} <ExternalLink className="inline size-4" aria-hidden />
            </a>
          ) : project.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{project.company}</p>
        {project.image ? (
          <div className="no-print mt-4 aspect-video max-w-sm rounded-md border bg-muted">
            <ImageLightbox src={project.image} sources={project.images} alt={project.image_alt || project.title} />
          </div>
        ) : null}
      </header>
      <div className="prose-measure space-y-4 text-[0.9375rem] leading-relaxed">
        {outcome ? <p className="text-lg font-medium leading-snug text-primary">{outcome}</p> : null}
        {project.decision ? (
          <div>
            <p className="text-section-title mb-1">Key decision</p>
            <p>{project.decision}</p>
          </div>
        ) : null}
        {project.tech?.length ? (
          <ul className="tech-list" translate="no">
            {project.tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
        ) : null}
        {hasContext ? (
          <details className="group text-sm">
            <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 font-medium text-primary underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              Project Details<span className="sr-only">: {project.title}</span>
              <ChevronDown className="size-4 group-open:rotate-180" aria-hidden />
            </summary>
            <div className="space-y-4 border-l-2 pl-4 leading-relaxed">
              {moreResults.length ? (
                <ul className="list-disc space-y-1 pl-4">
                  {moreResults.map((result) => <li key={result}>{result}</li>)}
                </ul>
              ) : null}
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
              {project.quality ? (
                <div>
                  <h4 className="text-section-title mb-1">Engineering &amp; Quality</h4>
                  <p>{project.quality}</p>
                </div>
              ) : null}
            </div>
          </details>
        ) : null}
      </div>
    </article>
  );
}