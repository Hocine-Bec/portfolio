import type { Config } from "@react-router/dev/config";

// A static site: every page is rendered to HTML at build time (its own title and link preview),
// then React takes over in the browser. No server runs in production.
export default {
  ssr: false,
  prerender: ["/", "/projects/solaris", "/projects/h-tech", "/404"],
} satisfies Config;
