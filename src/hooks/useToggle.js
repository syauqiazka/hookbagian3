import { useState, useCallback } from "react";

// useToggle — state boolean on/off, dipakai untuk mode gelap/terang.
export default function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => setValue((v) => !v), []);
  return [value, toggle, setValue];
}
