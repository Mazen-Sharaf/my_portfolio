import { Outlet } from "react-router";
import { Footer } from "@/components/Footer/Footer";
import { Navbar } from "@/components/Navbar/Navbar";
import { ScrollManager } from "@/components/ScrollManager/ScrollManager";
import "./MainLayout.css";

export function MainLayout() {
  return (
    <div className="main-layout">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main-content" className="main-layout__content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
