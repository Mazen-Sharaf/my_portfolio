import { useEffect, useState } from "react";

function millisecondsUntilNextMidnight(now: Date): number {
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );
  return nextMidnight.getTime() - now.getTime();
}

/**
 * Returns the current date and re-renders at the next local midnight, so
 * date-derived values (like age) stay correct in a tab left open overnight.
 */
export function useToday(): Date {
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => setToday(new Date()),
      millisecondsUntilNextMidnight(today),
    );
    return () => window.clearTimeout(timeoutId);
  }, [today]);

  return today;
}
