import { cx } from "@/lib/cx";

const buttonClass =
  "grid size-11 cursor-pointer place-items-center rounded-full bg-surface text-h3 font-semibold text-navy transition hover:bg-line disabled:pointer-events-none disabled:opacity-40";

export default function QuantityStepper({
  label,
  value,
  min = 1,
  max = 20,
  onChange,
  className,
}) {
  return (
    <div role="group" aria-label={label} className={cx("inline-flex items-center gap-1", className)}>
      <button
        type="button"
        aria-label={`Remove one: ${label}`}
        className={buttonClass}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <output className="min-w-8 text-center font-semibold">{value}</output>
      <button
        type="button"
        aria-label={`Add one: ${label}`}
        className={buttonClass}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}
