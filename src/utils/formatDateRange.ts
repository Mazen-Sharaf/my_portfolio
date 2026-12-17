import type { YearMonth } from "@/types/content.types";

const monthFormatter = new Intl.DateTimeFormat("en-GB", { month: "short" });

export function formatYearMonth({ year, month }: YearMonth): string {
  if (month === undefined) {
    return String(year);
  }
  return `${monthFormatter.format(new Date(year, month - 1, 1))} ${year}`;
}

export function formatDateRange(
  start: YearMonth,
  end?: YearMonth,
  endIsExpected = false,
): string {
  const startLabel = formatYearMonth(start);
  if (!end) {
    return `${startLabel} – Present`;
  }
  const endLabel = formatYearMonth(end);
  return `${startLabel} – ${endIsExpected ? `${endLabel} (expected)` : endLabel}`;
}

export function toDateTimeAttribute({ year, month }: YearMonth): string {
  return month === undefined
    ? String(year)
    : `${year}-${String(month).padStart(2, "0")}`;
}
