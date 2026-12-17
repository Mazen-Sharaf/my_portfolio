import { render, screen } from "@testing-library/react";
import { About } from "./About";

describe("About", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("derives the age from the date of birth instead of hardcoding it", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2030, 3, 2));
    render(<About />);
    expect(screen.getByText("27 years")).toBeInTheDocument();
  });
});
