import {
  Container,
  Metric,
  ProjectCard,
  Section,
  SkillGroup,
  Timeline,
  WorkList,
} from "@/components/ds";
import { Certifications } from "@/components/cv/Certifications";
import { HeroSection } from "@/components/cv/HeroSection";
import { SiteNav } from "@/components/cv/SiteNav";
import { cv } from "@/lib/cv";
import type { Project } from "@/lib/cv-types";

function startYear(period: string) {
  const match = period.match(/20\d{2}/);
  return match ? match[0] : "Earlier";
}

function groupProjects(projects: Project[]) {
  const groups: [string, Project[]][] = [];
  for (const project of projects) {
    const year = startYear(project.period);
    const last = groups.at(-1);
    if (last && last[0] === year) last[1].push(project);
    else groups.push([year, [project]]);
  }
  return groups;
}

const FEATURED_CERTS = new Set([
  "Professional Scrum Master I (PSM I)",
  "Microsoft Generative AI Engineering",
  "Machine Learning",
  "Google IT Automation with Python",
  "IBM AI Product Manager",
  "Google Data Analytics",
]);

export function CvPage() {
  const featuredCerts = cv.certifications.filter((cert) => FEATURED_CERTS.has(cert.name));
  const moreCerts = cv.certifications.filter((cert) => !FEATURED_CERTS.has(cert.name));
  const skillEntries = Object.entries(cv.skill_groups).filter(
    ([, skills]) => skills.length > 0,
  );

  return (
    <>
      <SiteNav />
      <main>
        <Container>
          <HeroSection info={cv.personal_info} />

          <Section id="about" title="About">
            <div className="grid gap-8 xl:grid-cols-2 xl:gap-12">
              <div className="space-y-4">
                {cv.summary.split(/\n\n+/).map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="text-sm leading-relaxed text-foreground/90 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cv.highlights.map((h) => (
                  <Metric key={h.label} label={h.label} value={h.value} />
                ))}
              </div>
            </div>
          </Section>

          <Section id="experience" title="Experience">
            <Timeline items={cv.experience} />
          </Section>

          <Section
            id="projects"
            title="Selected systems"
            subtitle="Newest first. Production platforms, data pipelines, and open-source tools I architected and operate."
          >
            <div className="space-y-10">
              {groupProjects(cv.projects).map(([year, items]) => (
                <div key={year}>
                  <h3 className="mb-3 font-mono-data text-xs text-muted-foreground">{year}</h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start">
                    {items.map((project) => (
                      <ProjectCard key={project.id} project={project} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {cv.other_work.length > 0 ? (
            <Section
              id="labs"
              title="Open-source labs & personal systems"
              subtitle="Internal automation portfolio, R&D harnesses, and self-hosted personal lab—kept separate from employer production."
            >
              <WorkList items={cv.other_work} />
            </Section>
          ) : null}

          <Section id="skills" title="Technical stack">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {skillEntries.map(([name, skills]) => (
                <SkillGroup key={name} name={name} skills={skills} />
              ))}
            </div>
          </Section>

          <Section id="education" title="Education & credentials">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
              <div>
                <p className="text-section-title mb-4">Education</p>
                <ul className="space-y-4">
                  {cv.education.map((ed) => (
                    <li key={ed.degree} className="print-break-inside-avoid">
                      <h3 className="text-sm font-medium">{ed.degree}</h3>
                      <p className="text-sm text-muted-foreground">
                        {ed.institution ? `${ed.institution} · ${ed.details}` : ed.details}
                      </p>
                      {ed.honors ? (
                        <p className="mt-1 text-xs text-muted-foreground">{ed.honors}</p>
                      ) : null}
                      {ed.supplementary ? (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {ed.supplementary}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-section-title mb-4">Certifications</p>
                <Certifications items={featuredCerts} />
                {moreCerts.length ? (
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    Also: {moreCerts.map((cert) => cert.name).join(", ")}.
                  </p>
                ) : null}
              </div>
            </div>
            <div className="mt-8">
              <p className="text-section-title mb-3">Languages</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/85">
                {cv.languages.map((lang) => (
                  <li key={lang}>{lang}</li>
                ))}
              </ul>
            </div>
          </Section>
          <div className="pb-16 pt-4">
            <a
              href="/archive"
              className="flex flex-col items-start gap-2 rounded-xl border border-border bg-card px-5 py-6 transition-colors hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium text-foreground">Archive</p>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                  Client sites and catalogs, newest first, plus generative work (p5.js, Processing).
                  Separate from the production systems above.
                </p>
              </div>
              <span className="shrink-0 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background">
                Open archive
              </span>
            </a>
          </div>
        </Container>
      </main>
      <footer className="border-t border-border/60 py-8 text-center text-xs text-muted-foreground">
        <Container>
          © {new Date().getFullYear()} {cv.personal_info.name}
        </Container>
      </footer>
    </>
  );
}
