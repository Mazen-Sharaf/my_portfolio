import { useEffect, useState } from "react";

export function useScrolledPast(offsetPx: number): boolean {
  const [isPast, setIsPast] = useState(false);

  useEffect(() => {
    const update = () => setIsPast(window.scrollY > offsetPx);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [offsetPx]);

  return isPast;
}
