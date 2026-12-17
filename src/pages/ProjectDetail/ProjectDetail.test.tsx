import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router";
import { renderWithRouter } from "@/test/renderWithRouter";
import { ProjectDetail } from "./ProjectDetail";

function renderAt(path: string) {
  return renderWithRouter(
    <Routes>
      <Route path="/projects/:slug" element={<ProjectDetail />} />
    </Routes>,
    path,
  );
}

describe("ProjectDetail", () => {
  it("shows a pending state rather than invented details", () => {
    renderAt("/projects/distributed-system");
    expect(
      screen.getByRole("heading", { level: 1, name: "Project 3" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      /coming soon|will be published/i,
    );
  });

  it("renders the not-found page for unknown slugs", () => {
    renderAt("/projects/does-not-exist");
    expect(
      screen.getByRole("heading", { name: /does not exist/i }),
    ).toBeInTheDocument();
  });
});
