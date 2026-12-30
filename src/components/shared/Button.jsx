import Link from "next/link";
import { cx } from "@/lib/cx";

const variants = {
  // Main action on white or light surfaces
  primary: "bg-red text-white hover:bg-red-dark",
  // Main action on blue or navy
  accent: "bg-yellow text-navy hover:bg-yellow-dark",
  // Main action on yellow or orange
  dark: "bg-navy text-white hover:bg-brand",
  // Secondary action; takes the text colour around it
  outline: "border-2 border-current hover:bg-current/10",
  ghost: "hover:bg-current/10",
};

const sizes = {
  sm: "min-h-11 px-4 text-small",
  md: "min-h-12 px-6 text-body",
  lg: "min-h-14 px-8 text-h3",
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  ...props
}) {
  const classes = cx(
    "inline-flex w-fit self-start cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition duration-200 ease-out-soft active:scale-97 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) return <Link href={href} className={classes} {...props} />;
  return <button type="button" className={classes} {...props} />;
}
