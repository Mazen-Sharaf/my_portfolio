import { Link } from "react-router";
import { PageMeta } from "@/components/PageMeta/PageMeta";
import "./NotFound.css";

export function NotFound() {
  return (
    <section
      className="not-found container"
      aria-labelledby="not-found-heading"
    >
      <PageMeta
        title="Page not found — Mazen Sharaf"
        description="The requested page could not be found."
        path="/404"
      />
      <p className="mono-label">Error 404</p>
      <h1 id="not-found-heading" className="not-found__title">
        This page does not exist.
      </h1>
      <Link to="/" className="not-found__link">
        Back to the homepage
      </Link>
    </section>
  );
}
