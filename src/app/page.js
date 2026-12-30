import JsonLd from "@/components/shared/JsonLd";
import { getHomeJsonLd, getSiteUrl } from "@/lib/seo";
import HomePage from "@/sections/Home/page";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={getHomeJsonLd(getSiteUrl())} />
      <HomePage />
    </>
  );
}
