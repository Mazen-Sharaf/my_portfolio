import { createBrowserRouter } from "react-router";
import { MainLayout } from "@/layouts/MainLayout/MainLayout";
import { Home } from "@/pages/Home/Home";
import { NotFound } from "@/pages/NotFound/NotFound";
import { ProjectDetail } from "@/pages/ProjectDetail/ProjectDetail";

export const router = createBrowserRouter(
  [
    {
      element: <MainLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "projects/:slug", element: <ProjectDetail /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
