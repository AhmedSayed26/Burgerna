import { cx } from "@/lib/cx";

const variants = {
  sale: "bg-red text-white",
  popular: "bg-yellow text-navy",
  spicy: "bg-orange text-navy",
  info: "bg-brand text-white",
};

export default function Badge({ variant = "popular", className, ...props }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full px-3 py-1 text-small font-semibold",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
