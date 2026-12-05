import { Container, ProjectCard, Section, SkillGroup, Timeline, WorkList } from "@/components/ds";
import { HeroSection } from "@/components/cv/HeroSection";
import { SiteNav } from "@/components/cv/SiteNav";
import { ABOUT_PARAGRAPH } from "@/content/about-sales";
import { cv } from "@/lib/cv";

export function CvPage() {
  const skillEntries = Object.entries(cv.skill_groups).filter(
    ([, skills]) => skills.length > 0,
  );
  const selectedProjectIds = [
    "jobfinder_scout",
    "blinds_field_ops_pwa",
    "praxis_alygen",
  ];
  const selectedProjects = selectedProjectIds
    .map((id) => cv.projects.find((project) => project.id === id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <>
      <SiteNav />
      <main>
        <Container>
          <HeroSection info={cv.personal_info} />

          <Section id="about" title="Summary">
            <p className="max-w-3xl text-sm leading-relaxed text-foreground/90 sm:text-base">
              {ABOUT_PARAGRAPH}
            </p>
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

          <Section id="skills" title="Skills">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {skillEntries.map(([name, skills]) => (
                <div
                  key={name}
                  className={
                    name === "AI & Agents" ? "sm:col-span-2 xl:col-span-2" : undefined
                  }
                >
                  <SkillGroup
                    name={name}
                    skills={skills}
                    note={name === "AI & Agents" ? cv.skill_methodology : undefined}
                  />
                </div>
              ))}
            </div>
          </Section>

          {selectedProjects.length > 0 ? (
            <Section id="projects" title="Selected systems" className="print:py-2">
              <div className="grid gap-3 md:grid-cols-1 print:gap-1">
                {selectedProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featured={project.id === "jobfinder_scout"}
                  />
                ))}
              </div>
              {cv.also_built ? (
                <p className="mt-3 text-sm text-muted-foreground print:mt-1">{cv.also_built}</p>
              ) : null}
            </Section>
          ) : null}

          {cv.community.length > 0 ? (
            <Section id="community" title="Community projects">
              <WorkList items={cv.community} />
            </Section>
          ) : null}

          <Section id="certifications" title="Certifications" className="pb-16 print:pb-0">
            <ul className="grid gap-3 sm:grid-cols-2">
              {cv.certifications.map((cert) => (
                <li key={cert.name} className="text-sm text-foreground/85">
                  <span className="font-medium">{cert.name}</span>
                  {cert.issuer ? (
                    <span className="text-muted-foreground">
                      {" "}
                      — {cert.issuer}
                      {cert.issued ? ` (${cert.issued})` : ""}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        </Container>
      </main>
    </>
  );
}
