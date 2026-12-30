import Image from "next/image";
import { DEFAULT_SIZE_ID, SANDWICHES } from "@/lib/cart";
import { formatPrice } from "@/lib/price";

export default function SandwichPicker({ selectedId, onSelect }) {
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Choose a burger</legend>
      <div className="flex gap-2 overflow-x-auto px-4 py-1.5 sm:justify-center-safe lg:flex-col lg:gap-1.5 lg:overflow-visible lg:p-0">
        {SANDWICHES.map(({ id, name, price, images }) => (
          <label
            key={id}
            className="group relative flex w-22 shrink-0 cursor-pointer flex-col items-center gap-1.5 text-center lg:w-full lg:flex-row-reverse lg:gap-3 lg:text-end"
          >
            <input
              type="radio"
              name="sandwich"
              value={id}
              checked={id === selectedId}
              onChange={() => onSelect(id)}
              className="peer sr-only"
            />
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-white/25 transition duration-200 ease-out-soft group-hover:bg-white/50 peer-checked:bg-white peer-checked:ring-3 peer-checked:ring-navy peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-current lg:size-[clamp(3rem,8.4svh,4.5rem)]">
              {/* The same file as the large picture, so choosing a burger shows it at once. */}
              <Image
                {...images[DEFAULT_SIZE_ID]}
                alt=""
                unoptimized
                loading="eager"
                className="h-3/4 w-3/4 object-contain"
              />
            </span>
            <span className="text-small leading-tight">
              <span className="block font-semibold">{name}</span> {formatPrice(price)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
