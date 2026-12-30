export function clamp(number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, number));
}

export function lerp(from, to, amount) {
  return from + (to - from) * amount;
}

export function smoothstep(amount) {
  return amount * amount * (3 - 2 * amount);
}

/** Eased 0 to 1 progress of `progress` through the [start, end] window. */
export function easedRange(progress, start, end) {
  return smoothstep(clamp((progress - start) / (end - start)));
}
