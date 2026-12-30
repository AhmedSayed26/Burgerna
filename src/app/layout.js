import { ReactLenis } from "lenis/react";
import { Lalezar, Readex_Pro } from "next/font/google";
import { getSiteUrl } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const readex = Readex_Pro({
  variable: "--font-readex",
  subsets: ["latin"],
});

const lalezar = Lalezar({
  variable: "--font-lalezar",
  weight: "400",
  subsets: ["latin"],
});

const SMOOTH_SCROLL_OPTIONS = {
  // Links jump at once: leftover wheel inertia must not pull the page back.
  anchors: { immediate: true },
  stopInertiaOnNavigate: true,
};

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_NAME} | Smash burgers, stacked your way`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  // No title or description here: each page's own ones are used when it is shared.
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    url: "./",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${readex.variable} ${lalezar.variable} h-full font-sans antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ReactLenis root options={SMOOTH_SCROLL_OPTIONS}>
          {children}
        </ReactLenis>
      </body>
    </html>
  );
}
