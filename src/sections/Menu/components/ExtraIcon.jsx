const ICONS = {
  pepsi: (
    <>
      <path d="M11 4h10l3 4v19l-3 3H11l-3-3V8z" className="fill-brand stroke-white" />
      <path d="M11 4h10l2.2 3H8.8zM8.5 27h15L21 30H11z" className="fill-line" />
      <path d="M8.5 19q4-4 7.5-1.5T23.5 16v4q-4 3-7.5 1T8.5 23z" className="fill-white" />
    </>
  ),
  fries: (
    <>
      <path
        d="M8 6h3v14H8zM12.5 3h3v17h-3zM17 5h3v15h-3zM21.5 7h3v13h-3z"
        className="fill-yellow stroke-orange"
      />
      <path d="M5 14q11 6 22 0l-2.5 16h-17z" className="fill-red" />
    </>
  ),
  sauce: (
    <>
      <path d="M4 13h24l-3.5 13q-8.5 3-17 0z" className="fill-white stroke-line" />
      <ellipse cx="16" cy="13" rx="12" ry="4" className="fill-white stroke-line" />
      <ellipse cx="16" cy="13" rx="9.5" ry="2.7" className="fill-orange" />
    </>
  ),
};

export default function ExtraIcon({ extraId }) {
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
      {ICONS[extraId]}
    </svg>
  );
}
