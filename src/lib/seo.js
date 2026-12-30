import { SANDWICHES, SIZES } from "./cart.js";
import { SITE_DESCRIPTION, SITE_NAME } from "./site.js";

const CURRENCY = "EGP";

/**
 * The public origin of the site, without a trailing slash.
 * SITE_URL wins, then the production domain that Vercel provides at build time.
 */
export function getSiteUrl(env = process.env) {
  if (env.SITE_URL) return new URL(env.SITE_URL).origin;
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export function getHomeJsonLd(siteUrl) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: SITE_NAME, url: siteUrl },
      {
        "@type": "Restaurant",
        "@id": `${siteUrl}/#restaurant`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        url: siteUrl,
        image: `${siteUrl}${SANDWICHES.find(({ id }) => id === "the-smash").images.double.src}`,
        servesCuisine: "Burgers",
        hasMenu: `${siteUrl}/menu`,
      },
    ],
  };
}

export function getMenuJsonLd(siteUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${SITE_NAME} menu`,
    url: `${siteUrl}/menu`,
    inLanguage: "en",
    hasMenuSection: {
      "@type": "MenuSection",
      name: "Burgers",
      hasMenuItem: SANDWICHES.map(({ name, description, price, tag, images }) => ({
        "@type": "MenuItem",
        name,
        description,
        image: `${siteUrl}${images.single.src}`,
        ...(tag === "vegetarian" && { suitableForDiet: "https://schema.org/VegetarianDiet" }),
        offers: SIZES.map((size) => ({
          "@type": "Offer",
          name: size.name,
          price: price + size.price,
          priceCurrency: CURRENCY,
        })),
      })),
    },
  };
}
