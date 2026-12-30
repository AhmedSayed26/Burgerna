import { getSiteUrl } from "@/lib/seo";

// /design-system is not blocked here: crawlers must reach it to see its noindex tag.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
