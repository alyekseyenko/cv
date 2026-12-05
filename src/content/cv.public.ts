import type { CvData } from "@/lib/cv-types";

export const cvPublic: CvData = {
  personal_info: {
    name: "Vadym Alyekseyenko",
    title: "Applied AI & Automation Engineer",
    tagline:
      "Sole technology owner of the ERP data platform, CRM, field app and automation for a four-brand industrial group",
    email: "vadymalyekseyenko@gmail.com",
    phone: "+351910799500",
    location: "Portugal",
    website: "https://www.linkedin.com/in/vadym-alyekseyenko-0113b11b0/",
    github: "https://github.com/alyekseyenko",
  },
  summary:
    "Sole technology owner at a four-brand industrial group. Built the ERP data platform, CRM and automation behind HabitArmos' sales growth from €2.8M to ~€8.7–8.9M since 2020; now extending the stack to EstoresRainha, the group's second company.",
  leadership: [
    "Introduced Agile/Kanban in 2020 and trained the technical team on end-to-end pipeline work.",
    "Rolled the same Kanban model out to the HabitArmos sales team (Zoho Bigin CRM pipelines) and to the design and marketing team.",
    "Coordinate and support a UX/UI designer working with marketing and the CEO; track the graphic and UX/UI designers' projects in Trello, including status and time between pipeline stages.",
    "Review junior developers' code and coach ~40 operators on CRM, BI and daily tools.",
  ],
  also_built:
    "Also built: Container Risk Radar (fleet observability with Slack and Telegram alerts) and Alygen CRM (personal project).",
  community: [
    {
      id: "lfg-valorant",
      title: "LFG Valorant · ~13k members",
      link: "https://github.com/alyekseyenko/lfgbot",
      summary:
        "Portugal's largest Valorant LFG community (~13k members). Owner and builder of the Discord server and its bot: FastAPI, PostgreSQL lobby state machine, React OAuth PWA; 380k+ LFG requests processed.",
    },
  ],
  other_work: [],
  highlights: [],
  experience: [
    {
      company: "HABITARMOS / ESTORESRAINHA GROUP",
      location: "Portugal",
      role: "Digital Transformation Lead & AI/Automation Engineer",
      period: "Jun 2020 – Present",
      bullets: [
        "Own the group digital roadmap across four brands: CRM, automation, field systems, and executive visibility.",
        "Built a production read replica of two on-prem PHC ERPs (Microsoft SQL Server): a secure tunnel and incremental sync feed cloud PostgreSQL every 15 minutes (5M+ rows, 46 allowlisted tables, 99.1% sync success over 7 days), with dbt semantic marts, Metabase dashboards and read-only MCP metric tools. While building it, surfaced deleted source records and a 200× currency error in PHC invoicing data, and fixed both before any dashboard used them.",
        "Architected HABITAI, a LangGraph agent platform over the PHC ERP read replica and Zoho Bigin: rule-validation node, numeric cross-checks against tool outputs, self-healing SQL retries and a multi-provider LLM layer (Gemini/Vertex, Claude, Ollama), behind 11 operational dashboards.",
        "Scaled production automation (n8n, Zoho Flow, Make.com) and ran a 55-project Innovation Hub with about 465 hours saved per month and roughly 28-day average delivery.",
        "Introduced Agile/Kanban in 2020 and trained the technical team on end-to-end pipeline work.",
        "Rolled the same Kanban model out to the HabitArmos sales team (Zoho Bigin CRM pipelines) and to the design and marketing team.",
        "Coordinate and support a UX/UI designer working with marketing and the CEO; track the graphic and UX/UI designers' projects in Trello, including status and time between pipeline stages.",
      ],
    },
    {
      company: "HABITARMOS / ESTORESRAINHA GROUP",
      location: "Portugal",
      role: "Senior AI Systems and Automation Engineer",
      period: "Jan 2024 – Dec 2025",
      bullets: [
        "Connected PHC ERP to Zoho Bigin for the HabitArmos network of ~500 distributors (architects, builders and freelance installers) whose size moves with sales targets, with accounts, contacts, and pipeline visibility for sales.",
        "Led the ESTORESRAINHA digital turnaround: scheduling, catalog, service tracking, and CRM ingestion for ~15k customers registered in PHC; 20+ distributors.",
        "Shipped Cyber Blind, the field PWA for technicians and warehouse teams: offline-first sync, maps, and CRM integration.",
        "Built a multi-supplier quoting core (FastAPI, React, Postgres/pgvector) with deterministic price-grid lookups so tool-using LLMs cannot invent prices; Docling/Celery PDF ingestion loaded 236k price cells, covered by 60 test files. (alpha)",
      ],
    },
    {
      company: "HABITARMOS / ESTORESRAINHA GROUP",
      location: "Portugal",
      role: "Software and Automation Developer",
      period: "Jun 2020 – Dec 2023",
      bullets: [
        "Created the group web presence across four brands on WordPress, including ARKITEK and SKUBA catalog sites with strong SEO.",
        "Introduced automation for catalog visuals and SKU matching using generative and computer-vision pipelines.",
        "Partnered with marketing and operations to replace manual processes with measurable digital channels.",
      ],
    },
    {
      company: "ALYGEN (freelance B2B practice)",
      location: "Portugal",
      role: "Freelance B2B Automation & Digital Services Consultant",
      period: "2021 – Present",
      bullets: [
        "Run ALYGEN: web, automation, and digital operations for SMB clients with a focus on measurable leads and revenue.",
        "Built Alygen CRM (personal project), a sales stack with automated audits, lead scoring, and multi-channel outreach.",
        "Long-term delivery for coaching and wellness clients: WordPress/WooCommerce properties, SEO, and event ticketing in production.",
      ],
    },
  ],
  projects: [
    {
      id: "habitai",
      title: "HABITAI · Unified Operations Platform",
      period: "2023 – Present",
      company: "HABITARMOS / ESTORESRAINHA GROUP",
      problem:
        "Operations data lived in ERP, CRM, logistics, and spreadsheets with no single place for owners or field teams to act.",
      built:
        "Operations cockpit tying PHC data, CRM sync, automation, inventory signals, and agent-assisted Q&A on governed metrics.",
      impact: [
        "One surface for leadership KPIs and day-to-day ops across four brands.",
        "Grounded agent workflows instead of guessing from raw LAN databases.",
        "Foundation for field apps, quoting, and observability built on the same data layer.",
      ],
      tech: ["Python", "FastAPI", "PostgreSQL", "n8n", "MCP", "Metabase", "Docker"],
    },
    {
      id: "phc_replica",
      title: "PHC ERP · Synced Cloud Replica",
      period: "2024 – Present",
      company: "HABITARMOS / ESTORESRAINHA GROUP",
      problem:
        "CRM and automations could not safely use live ERP data without exposing on-prem SQL or copying numbers by hand.",
      built:
        "Built a production read replica of two on-prem PHC ERPs (Microsoft SQL Server): a secure tunnel and incremental sync feed cloud PostgreSQL every 15 minutes (5M+ rows, 46 allowlisted tables, 99.1% sync success over 7 days), with dbt semantic marts, Metabase dashboards and read-only MCP metric tools. While building it, surfaced deleted source records and a 200× currency error in PHC invoicing data, and fixed both before any dashboard used them.",
      impact: [
        "5M+ rows available for CRM, alerts, and BI without opening ERP to the internet.",
        "Leadership dashboards on governed metrics instead of one-off exports.",
        "Decoupled integrations from fragile LAN dependencies.",
      ],
      tech: ["PostgreSQL", "dbt", "Docker", "SQL Server", "Metabase", "Python"],
    },
    {
      id: "app_tecnicos",
      title: "Cyber Blind · Field Operations PWA",
      period: "2024 – Present",
      company: "ESTORESRAINHA GROUP",
      link: "https://github.com/alyekseyenko/services-blinds",
      problem:
        "Field service ran on paper: slow customer updates, lost technician time, and no shared schedule when clients called.",
      built:
        "Production PWA with offline queue, maps and routing, warehouse module, and Twenty CRM sync on Hetzner.",
      impact: [
        "Rolling out to 40 field technicians, plus warehouse and sales teams.",
        "Measurements and visit status replay safely when connectivity returns.",
        "Single operational picture when customers ask who is scheduled and where.",
      ],
      tech: ["Next.js", "TypeScript", "PWA", "Dexie", "GraphQL", "Docker"],
    },
    {
      id: "orcamentos_ia",
      title: "orcamentos-ia · Multi-supplier quoting core (alpha)",
      period: "2024 – Present",
      company: "HABITARMOS / ESTORESRAINHA GROUP",
      problem:
        "Quotes depended on manual PDF and spreadsheet work; sales waited days while prices had to stay auditable.",
      built:
        "FastAPI and React platform with supplier plug-ins, deterministic pricing tiers, PDF ingestion, and CRM handoff.",
      impact: [
        "Quote cycles moved from days to minutes with frozen unit prices at proposal time.",
        "20+ supplier catalogs with human review on ingested price lists.",
        "Pairs with field measurements from the technician app.",
      ],
      tech: ["FastAPI", "React", "PostgreSQL", "Celery", "Redis", "Docling"],
    },
    {
      id: "alygen_crm",
      title: "Alygen CRM · B2B Outreach Stack",
      period: "2025 – Present",
      company: "ALYGEN",
      link: "https://github.com/alyekseyenko/alygen",
      problem:
        "Freelance prospecting meant hours of manual site audits and slow, generic proposals per lead.",
      built:
        "Personal-project CRM with automated technical audits, ML lead scoring, agent-assisted copy, and email and messaging dispatch.",
      impact: [
        "Scaled outreach from a handful to hundreds of qualified leads per day.",
        "Sub-minute proposals grounded in real site signals instead of templates alone.",
        "Polyglot stack designed for a solo builder budget.",
      ],
      tech: ["React", "Node.js", "FastAPI", "PostgreSQL", "pgvector", "Playwright"],
    },
    {
      id: "risk_radar",
      title: "Container Risk Radar · Fleet Observability",
      period: "2026 – Present",
      company: "HABITARMOS / ESTORESRAINHA GROUP",
      problem:
        "Websites, VPS hosts, containers, and automations were monitored in separate tools with no shared risk picture.",
      built:
        "Docker Compose observability stack with Prometheus, Loki, Grafana, scoring engine, and a Next.js control dashboard.",
      impact: [
        "One place to see drift, failing jobs, SSL gaps, and host pressure before customers notice.",
        "Explainable risk scores per workload instead of alert noise.",
        "Slack and Telegram notifications for on-call visibility.",
      ],
      tech: ["Prometheus", "Grafana", "Loki", "Next.js", "Python", "Docker Compose"],
    },
  ],
  skill_methodology:
    "Spec-driven development with AI coding agents (Grok Build): specs and AGENTS.md drive implementation, review and tests.",
  skill_groups: {
    "AI & Agents": [
      "Production AI agents",
      "RAG",
      "LLMs",
      "MCP (Model Context Protocol)",
      "LLM observability (Arize Phoenix / OpenTelemetry)",
      "LLM-as-judge evals",
      "Grok Bot (voice & AI assistant; MCP connectors & routines — used and configured daily)",
    ],
    Data: ["Data pipelines", "dbt", "Metabase", "PostgreSQL", "SQL Server"],
    "Automation & Integration": ["n8n automations", "Mattermost", "Trello"],
    "Infra & Cloud": [
      "Google Cloud (Vertex AI, Speech-to-Text, Google APIs) in production",
      "Hetzner",
      "S3",
      "Docker",
      "GitHub",
      "Vercel",
    ],
    "Business systems": ["PHC ERP", "SuiteCRM (evaluated/tested, not deployed)"],
  },
  languages: [
    "Portuguese (native)",
    "Ukrainian (native)",
    "Russian (native)",
    "English (full professional proficiency)",
  ],
  education: [
    {
      degree: "BA in Graphic and Multimedia Design",
      institution: "ESAD.CR",
      details: "2017 – 2020",
      honors: "Best student / top graduate (class recognition)",
      supplementary: "Guest sessions on Arduino and programming (2020)",
    },
    {
      degree: "BSc studies in Computer Engineering",
      institution: "ESTG Leiria",
      details: "2014 – 2017",
    },
  ],
  certifications: [
    {
      name: "Microsoft Generative AI Engineering",
      issuer: "Microsoft",
      issued: "2026",
    },
    {
      name: "Machine Learning",
      issuer: "DeepLearning.AI",
      issued: "2026",
    },
    {
      name: "Generative AI Leader",
      issuer: "Google Cloud",
    },
    {
      name: "Professional Scrum Master I (PSM I)",
    },
    {
      name: "Google Advanced Data Analytics",
      issuer: "Google",
    },
    {
      name: "Google IT Automation with Python",
      issuer: "Google",
      issued: "2026",
    },
    {
      name: "IBM AI Product Manager",
      issuer: "IBM",
      issued: "2025",
    },
    {
      name: "Google UX Design",
      issuer: "Google",
      issued: "2025",
    },
  ],
};
