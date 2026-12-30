const egpFormat = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "EGP",
  minimumFractionDigits: 0,
});

export function formatPrice(amount) {
  return egpFormat.format(amount);
}
