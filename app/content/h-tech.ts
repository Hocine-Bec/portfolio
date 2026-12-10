// The H-Tech project page. From H-Tech's own docs (owner-brief.md, requirements.md, nfr.md, ADR 0001), its API routes
// and its git history. Text uses `code` and **bold** (see <Rich>).
// TODO(H-Tech session): confirm the role line; say whether the owner and store are fictional; keep "progress" current.

export const hTechCase = {
  meta: {
    title: "H-Tech · project · Hocine Bechebil",
    description: "H-Tech: an e-commerce backend in Go for a store that sells computer hardware. Ongoing.",
    image: "/images/h-tech-shop-mockup.webp",
  },
  opening: {
    kicker: "Project · 02 · Ongoing",
    title: "H-Tech",
    lede: "An e-commerce backend in Go for a store that sells computer hardware: monitors, keyboards, CPUs, RAM, motherboards and more.",
    facts: [
      { label: "Role", value: "Solo: requirements, backend, frontend" },
      { label: "Backend", value: "Go 1.25 · net/http · PostgreSQL · versioned migrations" },
      { label: "Frontend", value: "React 19 · TypeScript · Vite · Tailwind · TanStack Router and Query · Zod" },
      { label: "CI", value: "GitHub Actions: build, tests, golangci-lint" },
      { label: "Status", value: "The catalogue is served from PostgreSQL; the storefront is being built page by page" },
    ],
    links: [
      { label: "Code ↗", href: "https://github.com/Hocine-Bec/h-tech", primary: true },
      { label: "What's built so far", href: "#progress" },
    ],
    shot: {
      bar: "Design mockup · the shop page",
      src: "/images/h-tech-shop-mockup.webp",
      width: 1440,
      height: 900,
      alt: "Design mockup of the H-Tech shop page: categories, brand filters and product cards with prices in dinars and stock left.",
      caption: "The approved design for the shop page, with sample data. The live page is being built against it.",
    },
    glanceLabel: "Targets from the brief",
    glance: [
      { value: "1,500", label: "products at launch, 15–20 thousand within a year", was: "from the brief" },
      { value: "10×", label: "normal traffic during promotions, for days", was: "from the brief" },
      { value: "0", label: "lost orders, under any failure", was: "the one rule that can't bend" },
      { value: "< 200 ms", label: "p95 for the product list", was: "a target, not measured yet" },
    ],
  },

  brief: {
    index: "01",
    label: "The brief",
    title: "What the store needs",
    intro: "An owner's wishes, turned into rules.",
    paragraphs: [
      "An online store for **computer parts and peripherals**, starting with about 1,500 products from two distributors whose prices change weekly, sometimes overnight.",
      "Customers pay **cash on delivery**: they place an order, the shop confirms it by phone, and the courier collects the money. So an order that is placed must **never be lost**, and the price shown when it's placed is the price paid, even if the distributor changes it an hour later.",
      "Two non-technical people run the shop from an admin panel, often both at once during a promotion. It runs on modest hosting until revenue says otherwise.",
    ],
    stagesLabel: "An order's life",
    stages: ["Placed", "Confirmed", "In delivery", "Delivered"],
    stagesNote:
      "An order can also be **cancelled** before dispatch (stock released), **refused** at the door (stock restored), or **returned** within 7 days. Only these moves are allowed, and every change records who made it and when.",
    parts: [
      { label: "Stock", title: "Never sell what isn't there", text: "Stock is reserved when an order is placed. Two customers can't both buy the last unit." },
      { label: "Prices", title: "Locked at the order", text: "Each order keeps a copy of the name and price at that moment; a changed price must be confirmed at checkout." },
      { label: "Admins", title: "Two at once", text: "Two people editing products and prices at the same time must not overwrite each other." },
    ],
  },

  targets: {
    index: "02",
    label: "The targets",
    title: "Numbers to hold it to",
    intro: "Written before any code. None measured yet.",
    columns: ["What", "Target", "Source"],
    rows: [
      { what: "Product list, paginated", target: "p95 < 200 ms · p99 < 500 ms", source: "guess" },
      { what: "One product", target: "p95 < 150 ms", source: "guess" },
      { what: "Placing an order", target: "p95 < 800 ms", source: "guess" },
      { what: "Ordering and browsing up", target: "99.5% a month", source: "brief" },
      { what: "Reviews and other reads up", target: "99% a month", source: "brief" },
      { what: "Placed orders lost", target: "0, under any failure", source: "brief" },
      { what: "Oversold units, lost admin edits", target: "0", source: "brief" },
    ] as { what: string; target: string; source: "brief" | "guess" }[],
    note: '"Brief" means it comes from what the owner asked for; "guess" is my own assumption until a load test says otherwise. They\'ll be measured the way Solaris was: a script, before and after, median of 3 runs.',
  },

  progress: {
    index: "03",
    label: "Progress",
    title: "What's built so far",
    intro: "One page at a time, backend first.",
    items: [
      { title: "Requirements and targets", text: "The pages, the business rules and the targets, agreed before the code.", done: true },
      { title: "The catalogue, from PostgreSQL", text: "Products, a product by its slug, its reviews, and bundles, with versioned migrations and seed data.", done: true },
      { title: "CI", text: "Build, tests and lint on GitHub Actions.", done: true },
      { title: "The design", text: "Approved mockups for every page of the store and the admin panel.", done: true },
      { title: "The storefront's base", text: "The app scaffolded, and the shop page built on mock data.", done: true },
      { title: "Next", text: "The shop page on the real API, then the product page, cart and checkout.", done: false },
    ],
    terminal: [
      { prompt: true, text: "curl -s localhost:8080/api/health" },
      { prompt: true, text: "curl -s localhost:8080/api/products?page=1" },
      { text: '{ "items": [ … ], "page": 1, "pageSize": 20 }' },
      { prompt: true, text: "curl -s localhost:8080/api/products/{slug}" },
      { prompt: true, text: "curl -s localhost:8080/api/products/{slug}/reviews" },
      { prompt: true, text: "curl -s localhost:8080/api/bundles" },
    ],
  },

  ahead: {
    index: "04",
    label: "Ahead",
    title: "The hard parts",
    intro: "Where the brief gets difficult.",
    items: [
      { title: "An order that is never lost", text: "Placing an order has to survive a crash at any moment, on modest hosting." },
      { title: "The last unit", text: "Two customers ordering the last one at the same moment: only one can get it." },
      { title: "Prices that move overnight", text: "Distributor prices change while carts are open; the customer confirms any change, and the placed price never moves." },
      { title: "Ten times the traffic", text: "Promotions bring spikes for days, and browsing still has to feel instant." },
    ],
  },

  decisions: {
    index: "05",
    label: "Decisions",
    title: "Chosen, and why",
    intro: "From ADR 0001, the frontend stack.",
    columns: ["Concern", "Chosen", "Not chosen"],
    rows: [
      ["Framework", "React 19 + TypeScript", "Preact, Solid"],
      ["Build tool", "Vite", "Next.js: too much for a client app with a separate Go API"],
      ["Styling", "Tailwind + CSS variables", "CSS-in-JS: runtime cost"],
      ["Router", "TanStack Router", "React Router v7"],
      ["Server data", "TanStack Query", "SWR: weaker mutations"],
      ["Forms", "react-hook-form + Zod", "TanStack Form"],
    ],
    note: "The backend owns the API; the frontend adapts to it. Each page's endpoints are built first, then the page is built against the real API.",
  },
} as const;
