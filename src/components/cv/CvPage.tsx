import { Container } from "@/components/ds/Container";
import { Metric } from "@/components/ds/Metric";
import { ProjectCard } from "@/components/ds/ProjectCard";
import { Section } from "@/components/ds/Section";
import { SkillGroup } from "@/components/ds/SkillGroup";
import { Timeline } from "@/components/ds/Timeline";
import { WorkList } from "@/components/ds/WorkList";
import { Certifications } from "@/components/cv/Certifications";
import { HeroSection } from "@/components/cv/HeroSection";
import { SiteNav } from "@/components/cv/SiteNav";
import { cv } from "@/lib/cv";

const HERO_HIGHLIGHT_COUNT = 3;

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
  const skillEntries = Object.entries(cv.skill_groups).filter(
    ([, skills]) => skills.length > 0,
  );
  const snapshotMetrics = cv.highlights.slice(0, HERO_HIGHLIGHT_COUNT);
  const aboutMetrics = cv.highlights.slice(HERO_HIGHLIGHT_COUNT);

  return (
    <>
      <SiteNav pdfHref={cv.personal_info.pdf_url} />
      <main id="main-content">
        <Container>
          <HeroSection info={cv.personal_info} snapshotMetrics={snapshotMetrics} />

          <Section id="about" title="About">
            <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr] lg:gap-16 print:grid-cols-[1fr_14rem]">
              <div className="prose-measure space-y-4 leading-relaxed">
                {cv.summary.split(/\n\n+/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {aboutMetrics.length > 0 ? (
                <dl className="grid content-start divide-y border-t sm:grid-cols-3 sm:gap-6 sm:divide-y-0 lg:grid-cols-1 lg:gap-0 lg:divide-y">
                  {aboutMetrics.map((h) => (
                    <Metric key={h.label} label={h.label} value={h.value} />
                  ))}
                </dl>
              ) : null}
            </div>
          </Section>

          <Section id="experience" title="Experience">
            <Timeline items={cv.experience} />
          </Section>

          <Section
            id="projects"
            title="Selected Systems"
            subtitle="Production systems I built and operate, with the decisions behind them."
          >
            <div className="divide-y">
              {cv.projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </Section>

          {cv.other_work.length > 0 ? (
            <Section
              id="labs"
              title="Labs & Personal Systems"
              subtitle="Open-source projects and personal experiments outside employer production."
            >
              <WorkList items={cv.other_work} />
            </Section>
          ) : null}

          <Section id="skills" title="Technical Stack">
            <div className="divide-y">
              {skillEntries.map(([name, skills]) => (
                <SkillGroup key={name} name={name} skills={skills} />
              ))}
            </div>
          </Section>

          <Section id="education" title="Education & Credentials">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 print:grid-cols-2">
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
        </Container>
      </main>
      <footer className="no-print border-t py-8 text-sm">
        <Container className="flex flex-wrap items-center justify-between gap-x-6">
          <a className="contact-link font-medium" href={`mailto:${cv.personal_info.email}`}>
            {cv.personal_info.email}
          </a>
          <a className="contact-link" href="/archive">Archive: Sites, Art & Labs</a>
          <a className="contact-link" href="#top">Back to Top ↑</a>
        </Container>
      </footer>
    </>
  );
}
