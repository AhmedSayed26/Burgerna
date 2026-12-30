import Image from "next/image";
import Link from "next/link";
import Button from "@/components/shared/Button";
import { SANDWICHES } from "@/lib/cart";
import { AUTHOR, COPYRIGHT_YEAR, SITE_NAME } from "@/lib/site";
import styles from "./Footer.module.css";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#customize", label: "Build yours" },
  { href: "/menu", label: "Menu" },
];

const { images } = SANDWICHES.find(({ id }) => id === "the-smash");

const linkClass = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

/** @param {{ place: "home" | "menu" }} props The button leads to the page the visitor is not on. */
export default function Footer({ place }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.invite}>
        <h2 className={styles.title}>
          One <br />
          last bite?
        </h2>
        {place === "menu" ? (
          <Button href="/#customize" variant="accent" size="lg">
            Build yours
          </Button>
        ) : (
          <Button href="/menu" variant="accent" size="lg">
            Order now
          </Button>
        )}
      </div>

      <Image {...images.double} alt="" unoptimized className={styles.burger} />

      <div className={styles.end}>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          © {COPYRIGHT_YEAR} {SITE_NAME}. Website by{" "}
          <a
            href={AUTHOR.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-yellow"
          >
            {AUTHOR.name}
            <span className="sr-only"> on GitHub (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
