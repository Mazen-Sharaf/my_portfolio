import { calculateAge } from "./calculateAge";

describe("calculateAge", () => {
  it("counts the birthday itself as the new age", () => {
    expect(calculateAge("2003-04-02", new Date(2026, 3, 2))).toBe(23);
  });

  it("does not increment the age the day before the birthday", () => {
    expect(calculateAge("2003-04-02", new Date(2026, 3, 1))).toBe(22);
  });

  it("handles dates later in the year", () => {
    expect(calculateAge("2003-04-02", new Date(2026, 11, 16))).toBe(23);
  });

  it("handles leap-day birthdays in non-leap years", () => {
    expect(calculateAge("2004-02-29", new Date(2025, 1, 28))).toBe(20);
    expect(calculateAge("2004-02-29", new Date(2025, 2, 1))).toBe(21);
  });

  it("rejects malformed dates", () => {
    expect(() => calculateAge("02/04/2003")).toThrow();
  });
});
