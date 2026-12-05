import {
  Container,
  Metric,
  ProjectCard,
  Section,
  SkillGroup,
  Timeline,
  WorkList,
} from "@/components/ds";
import { HeroSection } from "@/components/cv/HeroSection";
import { SiteNav } from "@/components/cv/SiteNav";
import { ABOUT_PARAGRAPH } from "@/content/about-sales";
import { cv } from "@/lib/cv";

export function CvPage() {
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
              <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                {ABOUT_PARAGRAPH}
              </p>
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

          {cv.leadership.length > 0 ? (
            <Section id="leadership" title="Leadership & process">
              <ul className="max-w-4xl list-none space-y-2 text-sm leading-relaxed text-foreground/85">
                {cv.leadership.map((item) => (
                  <li
                    key={item.slice(0, 48)}
                    className="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/50"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          <Section
            id="projects"
            title="Selected systems"
            subtitle="Production platforms and data pipelines I architected and operate."
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start">
              {cv.projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            {cv.also_built ? (
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                {cv.also_built}
              </p>
            ) : null}
          </Section>

          {cv.community.length > 0 ? (
            <Section id="community" title="Community projects">
              <WorkList items={cv.community} />
            </Section>
          ) : null}

          <Section id="skills" title="Technical stack">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {skillEntries.map(([name, skills]) => (
                <SkillGroup key={name} name={name} skills={skills} />
              ))}
            </div>
          </Section>

          <Section id="education" title="Education" className="pb-0">
            <ul className="space-y-4">
              {cv.education.map((ed) => (
                <li key={ed.degree} className="print-break-inside-avoid">
                  <h3 className="text-sm font-medium">{ed.degree}</h3>
                  <p className="text-sm text-muted-foreground">
                    {ed.institution} · {ed.details}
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
          </Section>

          <Section id="certifications" title="Certifications">
            <ul className="space-y-2 text-sm">
              {cv.certifications.map((cert) => (
                <li key={cert.name} className="break-inside-avoid text-foreground/85">
                  <span className="font-medium">{cert.name}</span>
                  {cert.issuer ? (
                    <span className="text-muted-foreground">
                      {" "}
                      · {cert.issuer}
                      {cert.issued ? ` (${cert.issued})` : ""}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="languages" title="Languages" className="pb-20">
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/85">
              {cv.languages.map((lang) => (
                <li key={lang}>{lang}</li>
              ))}
            </ul>
          </Section>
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
