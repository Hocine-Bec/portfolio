// The projects as the home page shows them (the panels) and as the case studies point to each other.

export type Figure = { value: string; label: string; context: string };

export type ProjectSummary = {
  slug: string;
  number: string;
  name: string;
  status: string;
  shortStatus: string;
  summary: string;
  href: string;
  cta: string;
  code: string;
  live?: string;
  visual: { kind: "image"; src: string; width: number; height: number; alt: string } | { kind: "terminal"; lines: { prompt?: boolean; text: string }[] };
  figures?: Figure[];
  meta?: { label: string; value: string }[];
};

export const solaris: ProjectSummary = {
  slug: "solaris",
  number: "01",
  name: "Solaris",
  status: "Finished · deployed",
  shortStatus: "Finished",
  summary: "A CRM and marketing site for a fictional solar installer, built solo from the database up, then load-tested and measured.",
  href: "/projects/solaris",
  cta: "Read the case study",
  code: "https://github.com/Hocine-Bec/solaris",
  live: "https://solaris-clean.vercel.app",
  visual: { kind: "image", src: "/images/solaris-site.webp", width: 2320, height: 1450, alt: "The Solaris marketing site's first screen." },
  figures: [
    { value: "23.6 ms", label: "Quote request, p95", context: "was 4,031 ms · k6, 10 requests/s" },
    { value: "0", label: "Emails lost in 9 fault runs", context: "was 1 · mail outages and API crashes" },
    { value: "38,145/s", label: "Telemetry readings stored", context: "was 9,640/s · 1,000 simulated devices" },
  ],
};

export const hTech: ProjectSummary = {
  slug: "h-tech",
  number: "02",
  name: "H-Tech",
  status: "Ongoing",
  shortStatus: "Ongoing",
  summary: "An e-commerce backend in Go for a store that sells computer hardware: monitors, keyboards, CPUs, RAM, motherboards and more.",
  href: "/projects/h-tech",
  cta: "Follow the build",
  code: "https://github.com/Hocine-Bec/h-tech",
  visual: {
    kind: "terminal",
    lines: [
      { prompt: true, text: "make up" },
      { prompt: true, text: "curl -s localhost:8080/api/products?page=1" },
      { text: '{ "items": [ … ], "page": 1, "pageSize": 20 }' },
      { prompt: true, text: "make test" },
      { text: "ok   h-tech (catalog)" },
    ],
  },
  meta: [
    { label: "Built with", value: "Go · PostgreSQL · Docker" },
    { label: "Status", value: "Still being built" },
  ],
};

export const allProjects = [solaris, hTech];
