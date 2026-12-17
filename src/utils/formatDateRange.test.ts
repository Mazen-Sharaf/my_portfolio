import { formatDateRange, toDateTimeAttribute } from "./formatDateRange";

describe("formatDateRange", () => {
  it("formats year-only ranges", () => {
    expect(formatDateRange({ year: 2017 }, { year: 2021 })).toBe("2017 – 2021");
  });

  it("formats month ranges", () => {
    expect(
      formatDateRange({ year: 2026, month: 6 }, { year: 2026, month: 8 }),
    ).toBe("Jun 2026 – Aug 2026");
  });

  it("marks expected end dates", () => {
    expect(
      formatDateRange({ year: 2024 }, { year: 2028, month: 1 }, true),
    ).toBe("2024 – Jan 2028 (expected)");
  });

  it("produces ISO-style datetime attributes", () => {
    expect(toDateTimeAttribute({ year: 2026, month: 6 })).toBe("2026-06");
  });
});
