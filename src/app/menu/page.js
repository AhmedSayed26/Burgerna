import JsonLd from "@/components/shared/JsonLd";
import { getMenuJsonLd, getSiteUrl } from "@/lib/seo";
import MenuPage from "@/sections/Menu/page";

export const metadata = {
  title: "Burger menu and prices",
  description:
    "Seven burgers, from a grilled veggie stack to smoky beef bacon. Make yours a single, double or triple, add fries, Pepsi and sauce, and fill your cart.",
  alternates: { canonical: "/menu" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={getMenuJsonLd(getSiteUrl())} />
      <MenuPage />
    </>
  );
}
