// Who the site is about, and how to reach him. Used by the header, footer, contact section and page metadata.

export const site = {
  name: "Hocine Bechebil",
  initials: "HB",
  role: "Software Developer",
  location: "Mostaganem, Algeria",
  email: "hocinebechebil.dev@gmail.com",
  github: "https://github.com/Hocine-Bec",
  linkedin: "https://linkedin.com/in/hocine-bechebil",
  /** The site's public address, without a trailing slash. Needed for link previews (og:url, og:image).
   *  Empty until the domain is known: pages then skip the tags that need it. */
  url: "",
  description:
    "Software Developer @RmbTech | Go Backend Engineer | gRPC · PostgreSQL · Prometheus | High-throughput, low-latency systems",
} as const;

/** The main menu. On the home page these scroll to the section; elsewhere they lead back to it. */
export const nav = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;
