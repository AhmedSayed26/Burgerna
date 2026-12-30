import { cx } from "@/lib/cx";

export default function Card({ className, ...props }) {
  return (
    <div
      className={cx("rounded-card bg-white p-5 text-navy shadow-card", className)}
      {...props}
    />
  );
}
