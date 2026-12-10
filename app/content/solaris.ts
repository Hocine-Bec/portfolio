// The Solaris case study. Text uses two light markers, rendered by <Rich>: `code` and **bold**.
// Every figure is the measured one (dev laptop, median of 3 runs); see the repo's docs/measurements.md.

import type { SceneId } from "~/components/case-study/system-map/scenes";

export const solarisCase = {
  meta: {
    title: "Solaris · case study · Hocine Bechebil",
    description:
      "Solaris: a CRM and marketing site for a fictional solar installer, built solo in ASP.NET Core, PostgreSQL and React, then load-tested and measured.",
    image: "/images/solaris-site.webp",
  },
  opening: {
    kicker: "Case study · 01 · Finished · deployed",
    title: "Solaris",
    lede: "A CRM and marketing site for a fictional solar installer, built solo from the database up, then load-tested and measured.",
    facts: [
      { label: "Role", value: "Solo: design, build, tests and deployment" },
      { label: "Backend", value: "ASP.NET Core (.NET 10) · EF Core 10 · PostgreSQL 18 · Hangfire" },
      { label: "Frontend", value: "React 19 · TypeScript · Vite · Tailwind v4 · TanStack Query" },
      { label: "Tested with", value: "xUnit v3 · Testcontainers · Vitest · k6" },
      { label: "Runs on", value: "Render · Aiven · Vercel · Docker · GitHub Actions" },
    ],
    links: [
      { label: "Live site ↗", href: "https://solaris-clean.vercel.app", primary: true },
      { label: "Staff app demo ↗", href: "https://solaris-crm.onrender.com/crm/" },
      { label: "Code ↗", href: "https://github.com/Hocine-Bec/solaris" },
    ],
    shot: {
      bar: "solaris-clean.vercel.app",
      src: "/images/solaris-site.webp",
      width: 2320,
      height: 1450,
      alt: "The Solaris marketing site: Solar for your office, with a quote button.",
    },
    glanceLabel: "Results at a glance",
    glance: [
      { from: 1, to: 0, decimals: 0, unit: "", label: "emails lost across 9 fault-injection runs", was: "was 1" },
      { from: 4031, to: 23.6, decimals: 1, unit: " ms", label: "quote request, p95, in k6 load tests", was: "was 4,031 ms" },
      { from: 20, to: 0, decimals: 0, unit: "", label: "duplicate leads under concurrent submissions", was: "was 20 of 20 rounds" },
      { from: 53203, to: 57.0, decimals: 1, unit: " ms", label: "fleet dashboard p95, over 11.4 million readings", was: "was 53,203 ms" },
    ],
  },

  project: {
    index: "01",
    label: "The project",
    title: "What Solaris does",
    intro: "Three parts, one business.",
    paragraphs: [
      "Solaris is a CRM for a **fictional US solar installer**. A homeowner asks for a quote on the marketing site; the office turns that lead into a customer, then runs the installation through every stage until the system is switched on.",
      "After switch-on, each system sends a reading every 15 minutes. The API stores them and shows each system's daily production **against the rest of the fleet**, so a cloudy week doesn't flag everyone.",
      "The demo runs on 150 switched-on systems with a year of simulated readings. There are no real customers: it is a deployed demo with invented data.",
    ],
    stagesLabel: "An installation, from survey to switch-on",
    stages: ["Survey", "Design", "Permits", "Installation", "Inspection", "Switch-on"],
    stagesNote: "Each stage has conditions: no permits before a recorded design. Every status change is kept in an audit history.",
    parts: [
      { label: "Marketing site", title: "Brings the leads in", text: "A three-step quote form, on Vercel." },
      { label: "Staff app", title: "Runs the business", text: "Leads, customers, installations, a technician's own work, notifications and production dashboards drawn in SVG." },
      { label: "API", title: "Holds it together", text: "ASP.NET Core on PostgreSQL: the rules, the emails, and the readings from every system." },
    ],
    galleryLabel: "The staff app",
    gallery: [
      {
        bar: "Staff app · Production",
        src: "/images/solaris-production.webp",
        width: 2320,
        height: 1314,
        alt: "The production dashboard: the fleet's output for the day, its pace, each system's health, and a map of the states.",
        caption: "The fleet on the last day that has ended everywhere: what it made, its health, and where the problems are.",
        wide: true,
      },
      {
        bar: "Staff app · Installation",
        src: "/images/solaris-installation.webp",
        width: 1400,
        height: 659,
        alt: "An installation at Inspection: its stages, and why it can't be switched on yet.",
        caption: "An installation's stages, and what the next one is waiting for.",
      },
      {
        bar: "Staff app · A system's month",
        src: "/images/solaris-month.webp",
        width: 1400,
        height: 1211,
        alt: "A system's month: each day's production against its target, and the running total.",
        caption: "A system's month: each day against its target, and the running total.",
      },
    ],
  },

  method: {
    index: "02",
    label: "The method",
    title: "Build it simple, then measure",
    intro: "Four problems, each solved twice.",
    steps: [
      { title: "Build the simple version", text: "The way most first versions are written. Each is tagged in git (`p1-before` … `p4-before`)." },
      { title: "Measure it", text: "A script per problem starts its own database and API, generates the data and runs k6 or a fault scenario." },
      { title: "Fix it", text: "Change the design where the measurement points, not where a guess would." },
      { title: "Measure again", text: "Same script, same conditions. Both results are kept in the repo." },
    ],
    conditions:
      "A dev laptop (i7-13620H, mains power), the API in Release, PostgreSQL 18 in Docker. Median of 3 runs. Not production: the method and raw results are in the repo's `docs/measurements.md` and `perf/results/`.",
  },

  problems: {
    index: "03",
    label: "The problems",
    title: "Before and after",
    intro: "What went wrong, what changed, and the numbers.",
    items: [
      {
        id: "p1" as SceneId,
        title: "A slow quote form",
        question: "A homeowner waited for the emails to be sent before the form answered.",
        before: "The request sent two emails before answering. At 2 s an email, every quote took seconds.",
        after: "The request only saves the lead and its emails. Sending happens later, outside the request.",
        measures: [
          { label: "Quote request, p95", context: "k6 · 10 requests/s · mail server simulated at 2 s an email", before: { value: "4,031 ms", share: 100 }, after: { value: "23.6 ms", share: 0.6 } },
        ],
      },
      {
        id: "p2" as SceneId,
        title: "Emails that could vanish",
        question: "A crash at the wrong moment could save a lead and lose its emails.",
        before: "A fire-and-forget background job. If the API crashed between saving the lead and queueing the job, the emails were gone.",
        after: "A transactional outbox: the lead and its emails are saved together, so a saved lead always has its emails waiting.",
        measures: [
          { label: "Emails lost", context: "9 fault runs: a 10-minute mail-server outage, a `kill -9` of the API mid-burst, and both, 3 runs each", before: { value: "1", share: 100 }, after: { value: "0", share: 0 } },
        ],
        note: "The old design lost one email, not many. The point is that the loss was possible, and the outbox makes it impossible. Delivery is at least once, not exactly once.",
      },
      {
        id: "p3" as SceneId,
        title: "Two requests at once",
        question: "The same form sent twice, or two staff editing one installation at the same time.",
        before: "Simultaneous identical submissions created duplicate leads; two conflicting edits silently overwrote each other.",
        after: "A partial unique index answers with the existing lead. Optimistic concurrency (`xmin`, `ETag` / `If-Match`) refuses a stale edit with a 409.",
        measures: [
          { label: "Rounds with duplicate leads", context: "20 rounds of 50 simultaneous identical submissions", before: { value: "20 of 20", share: 100 }, after: { value: "0", share: 0 } },
          { label: "Lost updates", context: "200 installations, each hit by two conflicting changes at once", before: { value: "200", share: 100 }, after: { value: "0", share: 0 } },
        ],
      },
      {
        id: "p4" as SceneId,
        title: "Readings at fleet scale",
        question: "Every system reports every 15 minutes, and the dashboards read all of it.",
        before: "Readings saved one row at a time through EF Core; the fleet view computed every system's day from raw readings on each request.",
        after: "Set-based `INSERT … ON CONFLICT DO NOTHING` on a composite key. Daily rollups kept up to date by a background job (a dirty-day queue with `SKIP LOCKED`).",
        measures: [
          { label: "Readings stored per second", context: "a simulated backfill storm from 1,000 devices", before: { value: "9,640/s", share: 25.3 }, after: { value: "38,145/s", share: 100 } },
          { label: "Duplicate readings stored", context: "same storm", before: { value: "502", share: 100 }, after: { value: "0", share: 0 } },
          { label: "Fleet dashboard, p95", context: "11.4 million readings · 10 requests/s · benchmarked locally", before: { value: "53,203 ms", share: 100 }, after: { value: "57.0 ms", share: 0.2 } },
        ],
        note: "Before, the fleet view could serve about 4.5 requests a second, so most of its 53 s was queueing. The target was p95 under 100 ms.",
      },
    ],
  },

  regression: {
    index: "04",
    label: "Re-measuring",
    title: "A regression, caught",
    intro: "Why every fix is measured twice.",
    kicker: "After a feature change",
    heading: "A system's month and year views slowed past the target",
    paragraphs: [
      "A later change pushed both views over their 50 ms target. Re-running the same script caught it.",
      "The fix: the rollup job now also keeps each date's fleet median, through a second dirty-date queue with deadlock-safe ordering. Both runs are recorded.",
    ],
    columns: ["p95", "Target", "After the change", "After the fix"],
    rows: [
      { name: "Month view", target: "50 ms", slow: "93.3 ms", fixed: "19.6 ms" },
      { name: "Year view", target: "50 ms", slow: "177.6 ms", fixed: "25.1 ms" },
    ],
  },

  built: {
    index: "05",
    label: "How it's built",
    title: "Layers, rules and tests",
    intro: "Dependencies point inward.",
    layers: [
      { name: "WebAPI", text: "Endpoints, auth, rate limits." },
      { name: "Infrastructure", text: "EF Core, PostgreSQL, Hangfire, email." },
      { name: "Application", text: "Use cases: services and repositories." },
      { name: "Domain", text: "State machines, stage rules, health against the fleet, all unit-tested." },
    ],
    layersNote: "An architecture test fails if Domain or Application references EF Core, Npgsql, Hangfire or MimeKit.",
    paragraphs: [
      "**Domain rules live in the domain.** Leads and installations are state machines; every pair of statuses is tested, and each stage has its conditions.",
      "**Closed by default.** Staff sign in with PBKDF2-hashed passwords and a JWT in an HttpOnly cookie; Admin and Technician roles are enforced on every endpoint, and a test fails if an endpoint is public without being listed. Devices use their own keys for the telemetry endpoint. The quote form and sign-in are rate limited.",
    ],
    cards: [
      { label: "Tests", big: "373 + 607", text: "Unit and integration tests. The integration tests run on real PostgreSQL 18 (Testcontainers), including concurrency tests that release parallel requests at the same moment." },
      { label: "CI", title: "Every pull request", text: "GitHub Actions builds, tests and builds the Docker images." },
      { label: "Deployed", title: "Free plans, one origin", text: "The API and staff app as one Render service, PostgreSQL on Aiven, the marketing site on Vercel; email through Gmail's API." },
    ],
    stack: [".NET 10", "EF Core 10", "PostgreSQL 18", "Hangfire", "FluentValidation", "Serilog", "React 19", "TypeScript", "TanStack Query", "React Hook Form + Zod", "xUnit v3", "Testcontainers", "Vitest", "k6", "Docker", "Caddy"],
  },

  deploying: {
    index: "06",
    label: "Deploying",
    title: "What going live found",
    intro: "Four bugs no local test had caught.",
    items: [
      { title: "The uptime monitor got a 401", text: "Its `HEAD` request hit health endpoints that only answered `GET`." },
      { title: "A pasted connection string leaked its password", text: "A `postgres://` URL crashed the API, which printed it, password included. It's now refused at startup, naming only the setting." },
      { title: "The simulator spoke too early", text: "The readings simulator sent its first round before the API was listening." },
      { title: "Held-back emails were invisible", text: "During a mail outage, the Admin couldn't see the emails waiting to retry. The Notifications page now lists them." },
    ],
    fix: "Fixed, with a test",
  },

  limits: {
    index: "07",
    label: "Limits",
    title: "What these numbers are not",
    intro: "So they can be trusted.",
    items: [
      { title: "A laptop, not production", text: "Every figure is from a dev laptop, median of 3 runs. None of it is production traffic." },
      { title: "A demo, not a business", text: "The deployed site runs on free plans with invented data. There are no real users." },
      { title: "At least once", text: "An email can be sent twice in rare failures; it is never lost. Not exactly once." },
      { title: "A national median", text: "Health is judged against the whole fleet that day, so a regional storm can flag that region's systems for a day." },
    ],
  },
} as const;
