# Hocine Bechebil · portfolio

The personal site: a home page and a page per project (Solaris, H-Tech).

## Stack

- **React Router v7** (framework mode) on **Vite**, **React 19**, **TypeScript** (strict).
- Static: every page is pre-rendered to HTML at build time (its own title and link preview), then React takes over in
  the browser. No server runs in production (`ssr: false` + `prerender` in `react-router.config.ts`).
- **Tailwind CSS v4**: the design tokens live in `app/styles/app.css` (`@theme`). The few complex pieces (the 3D hero
  stack, the project panels, the Solaris system maps) have their own CSS files next to it.
- Self-hosted variable fonts (Sora, Inter, JetBrains Mono) in `public/fonts/`; screenshots in `public/images/`.
- **Vercel** hosting and Vercel Analytics.

## Commands

```sh
npm install
npm run dev        # development server
npm run build      # pre-renders every page into build/client
npm run preview    # serves build/client like Vercel does (clean URLs, 404.html), on http://127.0.0.1:4173
npm run check      # lint + type check + build (what CI runs)
```

## Where things are

| Path | What |
|---|---|
| `app/content/` | All text, numbers and links: `site.ts` (name, email, links, menu), `home.ts`, `projects.ts`, `solaris.ts`, `h-tech.ts`. Text may use `` `code` `` and `**bold**`. |
| `app/routes/` | One file per page: `home.tsx`, `solaris.tsx`, `h-tech.tsx`, `not-found.tsx`. |
| `app/components/layout/` | Header (with the phone menu) and footer. |
| `app/components/home/` | The home page's sections: hero (and its 3D stack), experience, project panels, about, contact. |
| `app/components/case-study/` | A project page's blocks; `system-map/` is the animated before/after map of each Solaris problem. |
| `app/components/ui/` | Shared pieces: buttons, section header, icons, screenshot frame, tags, scroll reveal. |
| `app/styles/` | Tokens, fonts and base styles (`app.css`), and the CSS of the complex pieces. |

## Before the first deploy

- Set `site.url` in `app/content/site.ts` to the site's address, so link previews get their URL and image.
- Vercel: `vercel.json` sets the build (`npm run build`, output `build/client`); no dashboard change should be needed.

## Accessibility and motion

- Every page works without JavaScript (pre-rendered), with the keyboard (visible focus, a skip link, the phone menu
  and project panels manage focus) and with reduced motion (everything shown, nothing animates).
- Scroll motion only applies when JavaScript runs (the `js` class on `<html>`).
