import { cx } from "@/lib/cx";
import styles from "./CurtainPage.module.css";
import Footer from "./Footer";

/** Page content that lifts like a curtain at the end of the scroll and uncovers the footer behind it. */
export default function CurtainPage({ place, className, children }) {
  return (
    <>
      <main className={cx(styles.curtain, className)}>{children}</main>
      <Footer place={place} />
    </>
  );
}
