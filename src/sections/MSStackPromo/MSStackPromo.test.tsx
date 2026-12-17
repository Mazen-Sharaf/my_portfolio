import { screen } from "@testing-library/react";
import { env } from "@/config/env";
import { renderWithRouter } from "@/test/renderWithRouter";
import { MSStackPromo } from "./MSStackPromo";

describe("MSStackPromo", () => {
  it("links to the configured, externally hosted MSStack site in a new tab", () => {
    renderWithRouter(<MSStackPromo />);
    const link = screen.getByRole("link", { name: /visit msstack/i });
    expect(link).toHaveAttribute("href", env.msstackUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
