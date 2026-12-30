import { getSiteUrl } from "@/lib/seo";

export default function sitemap() {
  const siteUrl = getSiteUrl();
  return [{ url: siteUrl }, { url: `${siteUrl}/menu` }];
}
