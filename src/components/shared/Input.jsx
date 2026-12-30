import { useId } from "react";
import { cx } from "@/lib/cx";

export default function Input({ label, hint, error, id, className, ...props }) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const message = error || hint;

  return (
    <div className={cx("grid gap-1.5", className)}>
      <label htmlFor={inputId} className="font-semibold">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? `${inputId}-message` : undefined}
        className={cx(
          "min-h-12 w-full rounded-control border-2 bg-white px-4 text-body text-navy placeholder:text-muted",
          error ? "border-red" : "border-brand-light",
        )}
        {...props}
      />
      {message && (
        <p
          id={`${inputId}-message`}
          className={cx("text-small", error ? "text-red" : "text-muted")}
        >
          {message}
        </p>
      )}
    </div>
  );
}
