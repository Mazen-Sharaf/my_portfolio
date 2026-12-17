import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./styles/reset.css";
import "./styles/theme.css";
import "./styles/global.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { router } from "./router";

// index.html carries static meta tags for crawlers that do not run JavaScript.
// Remove them so the per-page tags rendered by React (PageMeta) are the only ones.
document.head
  .querySelectorAll("[data-static-meta]")
  .forEach((element) => element.remove());

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element #root not found in index.html");
}

createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
