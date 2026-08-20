import { useState, useEffect } from "react";

// useWindowSize — memantau ukuran viewport supaya layout dashboard
// bisa berpindah dari grid ke satu kolom di layar sempit.
export default function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}
