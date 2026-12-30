import { cx } from "@/lib/cx";
import { formatPrice } from "@/lib/price";

export default function Price({ value, oldValue, className }) {
  return (
    <span className={cx("inline-flex items-baseline gap-2", className)}>
      <span className="font-display text-h2">{formatPrice(value)}</span>
      {oldValue != null && (
        <del className="text-small text-muted">
          <span className="sr-only">Original price </span>
          {formatPrice(oldValue)}
        </del>
      )}
    </span>
  );
}
