import { useEffect, useRef, useState } from "react";

const ADDED_MESSAGE_MS = 1800;

/** Confirms "Added to cart" for a moment after each add. */
export function useAddedMessage() {
  const [isJustAdded, setIsJustAdded] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function hideAdded() {
    clearTimeout(timerRef.current);
    setIsJustAdded(false);
  }

  function showAdded() {
    clearTimeout(timerRef.current);
    setIsJustAdded(true);
    timerRef.current = setTimeout(() => setIsJustAdded(false), ADDED_MESSAGE_MS);
  }

  return { isJustAdded, showAdded, hideAdded };
}
