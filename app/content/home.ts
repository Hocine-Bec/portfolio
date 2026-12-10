// The home page's text, numbers and links.

export const hero = {
  chip: { tag: "Latest", text: "H-Tech, an e-commerce backend in Go", href: "/projects/h-tech" },
  headline: { before: "Clean systems, from the ", accent: "database", after: " to the browser." },
  intro: {
    name: "Hocine Bechebil",
    rest: ", a software developer. Backend first, in Go, C# / .NET and PostgreSQL, and the front-end too when the project needs it.",
  },
  cta: { label: "See my work", href: "#projects" },
  /** The three windows of the hero: Solaris's table, its endpoint (typed in on load), and its website. */
  stack: {
    aria: "Solaris in three layers: its database table, its API code and its website.",
    data: {
      file: "schema.sql",
      label: "Data · PostgreSQL",
      sql: `CREATE TABLE leads (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email      text NOT NULL,
  status     text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX leads_open_email
  ON leads (lower(email)) WHERE status = 'new';`,
      keywords: ["CREATE TABLE", "CREATE UNIQUE INDEX", "bigint", "text", "timestamptz", "ON", "WHERE"],
    },
    api: {
      file: "LeadsEndpoint.cs",
      label: "API · ASP.NET Core",
      code: `app.MapPost("/api/leads", async (NewLead req, AppDb db) =>
{
    var lead = Lead.From(req);
    db.Leads.Add(lead);
    db.Outbox.AddRange(Emails.For(lead));   // same transaction
    await db.SaveChangesAsync();
    return Results.Created($"/api/leads/{lead.Id}", new { lead.Id });
});`,
      keywords: ["var", "await", "async", "new", "return"],
    },
    ui: {
      file: "solaris · browser",
      label: "Interface · React",
      image: { src: "/images/solaris-site.webp", width: 2320, height: 1450 },
    },
  },
} as const;

export const experience = {
  index: "01",
  label: "Experience",
  title: "Where I work",
  intro: "My day-to-day job.",
  roles: [
    {
      dates: "Nov 2025 – now",
      company: "RmbTech",
      title: "Software Developer",
      summary: "A next-generation SCADA / industrial data-acquisition platform, built in Go.",
      figures: [
        { value: "40,000 tags/s", label: "sustained, zero errors · 200 devices × 100 tags" },
        { value: "p99 < 50 ms", label: "on a 1 GB RAM / 2 vCPU target" },
      ],
      tags: ["Go", "gRPC", "React", "TypeScript", "Prometheus", "Grafana"],
    },
  ],
} as const;

export const projects = {
  index: "02",
  label: "Projects",
  title: "Things I've built",
  intro: "Beyond the day-to-day.",
} as const;

export const about = {
  index: "03",
  label: "About",
  title: "How I got here",
  intro: "The person behind the code.",
  statement: {
    before: "I came to software from finance, taught myself engineering, and found I like ",
    accent: "the part users never see",
    after: ": services, data, and code the next person can follow.",
  },
  line: "Most of my time goes to APIs and the data behind them; I build the front-end when a project needs one.",
  facts: [
    { label: "Currently studying", value: "Operating systems · networking · storage" },
    { label: "Daily tools", value: "Go · C# / .NET · PostgreSQL · React · TypeScript · Docker · gRPC" },
  ],
  timeline: [
    { dates: "Nov 2025 – now", title: "Software Developer, RmbTech", detail: "Industrial data acquisition, in Go", now: true },
    { dates: "2023 – 2025", title: "Software engineering program", detail: "2,000+ hours, ProgrammingAdvices Academy" },
    { dates: "2019 – 2024", title: "Master's, Audit and Management Control", detail: "Abdelhamid Ibn Badis University, Mostaganem" },
  ],
} as const;

export const contact = {
  index: "04",
  label: "Contact",
  title: "Let's build something together.",
  line: "Feel free to reach out about a project, a question, or just to say hello. Email is the best way to reach me.",
} as const;
