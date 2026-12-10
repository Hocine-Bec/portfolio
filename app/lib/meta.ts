import { site } from "~/content/site";

/** A page's title, description and link-preview tags. The tags that need a full URL wait for site.url. */
export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }) {
  const tags = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:site_name", content: site.name },
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
  ];
  if (site.url) {
    tags.push({ property: "og:url", content: site.url + path });
    if (image) tags.push({ property: "og:image", content: site.url + image });
  }
  return tags;
}
