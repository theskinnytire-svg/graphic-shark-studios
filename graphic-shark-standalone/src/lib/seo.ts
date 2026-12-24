import { site } from "@/content/site";

/** Title, description, share tags and canonical link for one page. */
export function seo({
  title,
  description = site.description,
  path,
}: {
  title?: string;
  description?: string;
  path: string;
}) {
  const full = title ? `${title} | ${site.name}` : site.title;
  const url = `${site.url}${path === "/" ? "/" : path}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Structured data for search engines, as an entry for a route's `scripts`. */
export const jsonLd = (data: object) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", ...data }),
});
