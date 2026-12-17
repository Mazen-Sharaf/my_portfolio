import { screen } from "@testing-library/react";
import { env } from "@/config/env";
import { renderWithRouter } from "@/test/renderWithRouter";
import { MSStackPromo } from "./MSStackPromo";

describe("MSStackPromo", () => {
  it("stays hidden until an MSStack URL is configured", () => {
    renderWithRouter(<MSStackPromo />);

    if (!env.msstackUrl) {
      expect(
        screen.queryByRole("link", { name: /visit msstack/i }),
      ).not.toBeInTheDocument();
      return;
    }

    const link = screen.getByRole("link", { name: /visit msstack/i });
    expect(link).toHaveAttribute("href", env.msstackUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
