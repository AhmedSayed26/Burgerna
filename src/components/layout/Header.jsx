import Link from "next/link";
import CartButton from "@/components/cart/CartButton";
import Button from "@/components/shared/Button";
import { SITE_NAME } from "@/lib/site";

/** @param {{ place?: "hero" | "builder" | "menu" }} props Links to the place the header is in are left out. */
export default function Header({ place = "hero" }) {
  const isHero = place === "hero";

  return (
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-4 py-4 sm:px-10">
      <Link href="/" className="font-display text-h2 leading-none">
        {SITE_NAME}
      </Link>
      <nav aria-label="Main" className="flex items-center gap-2">
        {place !== "builder" && (
          <Button
            href="/#customize"
            variant={isHero ? "ghost" : "outline"}
            size="sm"
            className={isHero ? "max-sm:hidden" : undefined}
          >
            Build yours
          </Button>
        )}
        {place !== "menu" && (
          <Button href="/menu" variant={isHero ? "accent" : "outline"} size="sm">
            Order now
          </Button>
        )}
        <CartButton />
      </nav>
    </header>
  );
}
