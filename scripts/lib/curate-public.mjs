import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  syncHighlightsFromRaw,
  syncTaglineFromRaw,
  buildRecruiterSummary,
} from "./merge-live-context.mjs";
import { dedupeExperienceBullets } from "./dedupe-public.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));

const SKILL_GROUPS = {
  AI: [
    "LangGraph",
    "CrewAI",
    "Model Context Protocol (MCP)",
    "Agent skills",
    "Spec-driven development",
    "Spec Kit",
    "Docling",
    "Qdrant",
    "ColPali",
    "Ollama",
    "Langfuse",
    "Claude",
    "Antigravity",
    "Vertex AI",
  ],
  Engineering: [
    "Python",
    "TypeScript",
    "FastAPI",
    "Pydantic",
    "React",
    "Next.js",
    "GraphQL",
    "Celery",
    "Vitest",
    "Playwright",
  ],
  "Data Engineering & Governance": [
    "PostgreSQL",
    "pgvector",
    "dbt",
    "SQL Server",
    "Redis",
    "Metabase",
    "ELT",
    "Data warehousing",
  ],
  "Cloud & Ops": [
    "Docker",
    "Docker Compose",
    "Linux",
    "GitHub Actions",
    "Hetzner Cloud",
    "Google Cloud Platform (GCP)",
    "Google Cloud Platform",
    "Prometheus",
    "Grafana",
    "Loki",
    "Alertmanager",
  ],
  "Automation & CRM": [
    "n8n",
    "Make.com",
    "Zoho Bigin",
    "Zoho Flow",
    "Twenty CRM",
    "PHC ERP",
    "Process Automation",
  ],
};

const BULLET_BLOCK_RE =
  /2x nominal|2,890|2890%|2409%|€814|814k|396h|33-person|€6,100|€11,100|€6m|€7m|98% match|ragas|innovation_hub_roi|not audited|internal figures|growth not profit|local path:|this repo|rute carreira|rute c\.|rutecarreira|asuaessencia|oseuplanob|snapshot \(11:21\)|habitarmos_revenue|4 direct reports|lead 4 people|4-person|habitarmos-phc-replica|ssh tunnel|~8\.9\s*gb/i;

const COPY_FIXES = [
  [
    /WordPress for corporate \(faster editorial\) and hand-built HTML for ARKITEK\/SKUBA/gi,
    "custom HTML/CSS for habitarmos.com and estoresrainha.com and WordPress catalogs on arkitek.pt and skuba.com.pt",
  ],
  [/BA in Graphic and Multimedia Design/gi, "BA in Multimedia Design"],
];

function normalizePeriod(text) {
  if (typeof text !== "string") return text;
  return text.replace(/\s*[\u2013\u2014·-]\s*/g, " – ").replace(/\s+/g, " ").trim();
}

export function normalizeCopy(text) {
  if (typeof text !== "string") return text;
  let s = text
    .replace(/(\d)\s*[\u2013\u2014]\s*(\d)/g, "$1-$2")
    .replace(/\u2014|\u2013/g, " · ")
    .replace(/\)\s*—\s*/g, "), ")
    .replace(/\s*—\s*/g, " · ");
  for (const [pattern, replacement] of COPY_FIXES) {
    s = s.replace(pattern, replacement);
  }
  return s.replace(/\s+/g, " ").trim();
}

function flattenTechStack(tech) {
  if (!tech) return [];
  if (Array.isArray(tech)) return tech;
  return Object.values(tech).flatMap((v) =>
    Array.isArray(v) ? v : typeof v === "string" ? [v] : [],
  );
}

const TECH_DENY = /dashboard|SQLite catalog|CEO\/SRE|visit summaries|optional_profiles/i;

function pickTech(techStack, limit = 6) {
  return flattenTechStack(techStack)
    .filter((t) => typeof t === "string" && t.length < 40 && !TECH_DENY.test(t))
    .slice(0, limit);
}

function curateExperience(experience) {
  return (experience ?? []).map((role) => ({
    company: role.company,
    location: role.location,
    role: role.role,
    period: normalizePeriod(role.period),
    bullets: (role.bullets ?? [])
      .map((b) => normalizeCopy(b))
      .filter((b) => b && !BULLET_BLOCK_RE.test(b))
      .slice(0, 7),
  }));
}

function applyExperienceOverlays(experience, overlays, edits) {
  return experience.map((role) => {
    // Scope public copy to a specific role, not to every job at the same company.
    const pdfLines = edits?.[role.role]?.__pdf;
    const pdf_bullets = Array.isArray(pdfLines)
      ? pdfLines.map((b) => normalizeCopy(b)).filter(Boolean)
      : undefined;
    const replacements = Object.entries(edits?.[role.role] ?? {}).filter(([prefix]) => !prefix.startsWith("__"));
    if (role.bullets.length && replacements.length) {
      const bullets = role.bullets.map((bullet) => {
        const match = replacements.find(([prefix]) => prefix !== "__append" && bullet.startsWith(prefix));
        return match ? normalizeCopy(match[1]) : bullet;
      });
      const appends = edits?.[role.role]?.__append;
      const extra = Array.isArray(appends) ? appends.map((b) => normalizeCopy(b)) : [];
      return { ...role, ...(pdf_bullets ? { pdf_bullets } : {}), bullets: [...bullets, ...extra] };
    }
    const extra = overlays?.[role.company];
    if (!extra?.length) return pdf_bullets ? { ...role, pdf_bullets } : role;
    if (role.bullets?.length) return pdf_bullets ? { ...role, pdf_bullets } : role;
    return { ...role, ...(pdf_bullets ? { pdf_bullets } : {}), bullets: extra.map((b) => normalizeCopy(b)).slice(0, 3) };
  });
}

function buildSkillGroups(hardSkills, practiceGroups = {}) {
  const hardSet = new Set(hardSkills ?? []);
  const practices = new Set(Object.values(practiceGroups).flat());
  const groups = Object.fromEntries(
    Object.entries(SKILL_GROUPS).map(([name, skills]) => [
      name,
      skills.filter((s) => {
        const plain = s.replace(" (GCP)", "");
        return !practices.has(plain) && (hardSet.has(s) || hardSet.has(plain));
      }),
    ]),
  );
  for (const [name, list] of Object.entries(groups)) {
    groups[name] = [
      ...new Set(list.map((s) => s.replace("Google Cloud Platform (GCP)", "Google Cloud Platform"))),
    ];
  }
  for (const [name, additions] of Object.entries(practiceGroups)) {
    groups[name] = [...(groups[name] ?? []), ...additions];
  }
  return groups;
}

const CREDENTIAL_URLS = {
  DY8V2U7C4YC4: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/DY8V2U7C4YC4",
  T95U1EXCHTHQ: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/T95U1EXCHTHQ",
  "1QBOR80C182E": "https://www.coursera.org/account/accomplishments/specialization/1QBOR80C182E",
  VYO26WQBYLLS: "https://www.coursera.org/account/accomplishments/specialization/certificate/VYO26WQBYLLS",
  "4PJL24V5WC3R": "https://www.coursera.org/account/accomplishments/professional-cert/certificate/4PJL24V5WC3R",
  VW6KM7YWY1OT: "https://www.coursera.org/account/accomplishments/specialization/certificate/VW6KM7YWY1OT",
  "6MWDOUY9JBN1": "https://www.coursera.org/account/accomplishments/specialization/6MWDOUY9JBN1",
  "2AE8A541NFG4": "https://www.coursera.org/account/accomplishments/records/2AE8A541NFG4",
  PJH1QHH4LNEH: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/PJH1QHH4LNEH",
  BNCZQ23R6FMT: "https://www.coursera.org/account/accomplishments/specialization/certificate/BNCZQ23R6FMT",
  CXLF09XAY7XC: "https://www.coursera.org/account/accomplishments/specialization/certificate/CXLF09XAY7XC",
  H7AIO8L1508N: "https://www.coursera.org/account/accomplishments/specialization/certificate/H7AIO8L1508N",
  X3UAFUW0SE13: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/X3UAFUW0SE13",
  "46HBG6LCN03M": "https://www.coursera.org/account/accomplishments/specialization/certificate/46HBG6LCN03M",
  "8OPQ72ETCEOY": "https://www.coursera.org/account/accomplishments/professional-cert/certificate/8OPQ72ETCEOY",
  OPWZF0JR4LI4: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/OPWZF0JR4LI4",
};

function credentialUrl(cert) {
  if (cert.name?.includes("PSM I")) {
    return "https://www.credly.com/badges/179d7159-315d-4631-9a48-0a57d972e0d8";
  }
  const id = String(cert.credential_id ?? "").trim();
  return CREDENTIAL_URLS[id];
}

function curateCertifications(certs, allowlist, images = {}) {
  const allowed = new Set(allowlist);
  const seen = new Set();
  return (certs ?? [])
    .filter((c) => allowed.has(c.name))
    .filter((c) => {
      const key = String(c.name || "").trim().toLowerCase();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((c) => ({
      name: c.name,
      issuer: c.issuer,
      issued: c.issued ? String(c.issued).slice(0, 4) : undefined,
      url: credentialUrl(c),
      image: images[c.name] || undefined,
      _sort: c.issued ? String(c.issued) : "0000-00",
    }))
    .sort((a, b) => (a._sort < b._sort ? 1 : a._sort > b._sort ? -1 : 0))
    .map(({ _sort, ...rest }) => rest);
}

function safePublicLink(rawProject, overlay) {
  const candidate = overlay.link ?? rawProject.link ?? "";
  return /^https?:\/\//i.test(String(candidate).trim()) ? String(candidate).trim() : undefined;
}

function mapFeaturedProject(rawProject, overlay) {
  const fromRaw = (rawProject.edges_outcomes ?? [])
    .map((o) => normalizeCopy(o))
    .filter((o) => o && !BULLET_BLOCK_RE.test(o))
    .slice(0, 3);
  const impact =
    overlay.impact?.length
      ? overlay.impact.map((o) => normalizeCopy(o))
      : fromRaw.length
        ? fromRaw
        : [normalizeCopy(rawProject.context || "").slice(0, 160)];

  const tech =
    overlay.tech?.length
      ? overlay.tech
      : overlay.edges_skills?.length
        ? overlay.edges_skills.slice(0, 6)
        : pickTech(rawProject.tech_stack);

  return {
    id: rawProject.id,
    title: overlay.title || normalizeCopy(rawProject.title),
    period: normalizePeriod(rawProject.period),
    company: normalizeCopy(rawProject.company),
    link: safePublicLink(rawProject, overlay),
    image: overlay.image || overlay.images?.[0] || undefined,
    images: overlay.images?.length ? overlay.images : undefined,
    image_alt: overlay.image_alt || undefined,
    problem: overlay.problem || normalizeCopy(rawProject.context?.split(/(?<=[.!?])\s+/)[0] || ""),
    built:
      overlay.built ||
      normalizeCopy(rawProject.role || rawProject.context?.split(/(?<=[.!?])\s+/)[1] || ""),
    decision: overlay.decision ? normalizeCopy(overlay.decision) : undefined,
    quality: overlay.quality ? normalizeCopy(overlay.quality) : undefined,
    impact,
    tech,
  };
}

function buildPublicProjectList(raw, baseline, projectsById) {
  const order = baseline.featured_project_ids ?? [];
  const exclude = new Set(baseline.exclude_project_ids ?? []);
  const includeAll = baseline.include_all_master_projects === true;

  const orderedIds = [];
  const seen = new Set();

  for (const id of order) {
    if (exclude.has(id) || !projectsById[id]) continue;
    orderedIds.push(id);
    seen.add(id);
  }

  if (includeAll) {
    for (const p of raw.projects ?? []) {
      if (!p?.id || exclude.has(p.id) || seen.has(p.id)) continue;
      orderedIds.push(p.id);
      seen.add(p.id);
    }
  }

  return orderedIds.map((id) =>
    mapFeaturedProject(projectsById[id], baseline.project_overlays[id] ?? {}),
  );
}

export function buildPublicCv(raw, baselinePath) {
  const baseline = JSON.parse(
    readFileSync(baselinePath ?? join(__dirname, "..", "cv-public-baseline.json"), "utf8"),
  );

  const highlights = syncHighlightsFromRaw(raw, baseline.highlights);
  const tagline = syncTaglineFromRaw(raw, baseline.personal_info.tagline);

  const projectsById = Object.fromEntries((raw.projects ?? []).map((p) => [p.id, p]));
  const featured = buildPublicProjectList(raw, baseline, projectsById);

  const summary =
    typeof baseline.summary === "string" && baseline.summary.trim()
      ? baseline.summary.trim()
      : buildRecruiterSummary(raw, highlights);

  const experience = applyExperienceOverlays(
    dedupeExperienceBullets(curateExperience(raw.experience)),
    baseline.experience_overlays,
    baseline.experience_edits,
  );

  const info = raw.personal_info ?? {};

  return {
    personal_info: {
      name: info.name || "Vadym Alyekseyenko",
      title: baseline.personal_info.title || info.title || "AI & Automation Engineer · Digital Transformation Lead",
      tagline,
      email: info.email,
      phone: info.phone,
      location: baseline.personal_info.location,
      website: info.website,
      github: baseline.personal_info.github,
      photo: baseline.personal_info.photo,
      pdf_url: baseline.personal_info.pdf_url,
    },
    summary,
    highlights,
    experience,
    projects: featured,
    other_work: baseline.other_work ?? [],
    archive_sites: baseline.archive_sites ?? [],
    archive_generative: baseline.archive_generative ?? [],
    archive_labs: baseline.archive_labs ?? [],
    skill_groups: buildSkillGroups(raw.hard_skills, baseline.practice_groups),
    languages: raw.languages ?? [],
    education: (raw.education ?? []).map((ed) => ({
      degree: normalizeCopy(ed.degree),
      institution: ed.institution,
      details: normalizeCopy(ed.details),
      honors: ed.honors ? normalizeCopy(ed.honors) : undefined,
      supplementary: ed.supplementary ? normalizeCopy(ed.supplementary) : undefined,
    })),
    certifications: curateCertifications(
      raw.certifications,
      baseline.certification_allowlist,
      baseline.certification_images,
    ),
  };
}
