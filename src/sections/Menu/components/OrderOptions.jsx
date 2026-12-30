import { EXTRAS, SIZES } from "@/lib/cart";
import { cx } from "@/lib/cx";
import ExtraIcon from "./ExtraIcon";

const pillClass =
  "relative inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full text-small font-semibold whitespace-nowrap transition duration-200 ease-out-soft has-checked:bg-white has-checked:text-navy has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-current";

export function SizePicker({ selectedId, onSelect }) {
  return (
    <fieldset className="max-sm:w-full">
      <legend className="sr-only">Size</legend>
      <div className="flex rounded-full border-2 border-current p-0.5">
        {SIZES.map(({ id, name, price }) => (
          <label key={id} className={cx(pillClass, "grow px-3.5")}>
            <input
              type="radio"
              name="size"
              value={id}
              checked={id === selectedId}
              onChange={() => onSelect(id)}
              className="sr-only"
            />
            {name}
            {price > 0 && <span className="font-normal">+{price}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ExtrasPicker({ selectedIds, onChange }) {
  function handleToggle(extraId) {
    onChange(
      selectedIds.includes(extraId)
        ? selectedIds.filter((id) => id !== extraId)
        : [...selectedIds, extraId],
    );
  }

  return (
    <fieldset>
      <legend className="sr-only">Extras</legend>
      <div className="flex flex-wrap justify-center gap-2">
        {EXTRAS.map(({ id, name, price }) => (
          <label
            key={id}
            className={cx(
              pillClass,
              "border-2 border-current ps-2 pe-3.5 hover:bg-white/20 has-checked:border-white",
            )}
          >
            <input
              type="checkbox"
              checked={selectedIds.includes(id)}
              onChange={() => handleToggle(id)}
              className="sr-only"
            />
            <ExtraIcon extraId={id} />
            {name}
            <span className="font-normal">+{price}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
