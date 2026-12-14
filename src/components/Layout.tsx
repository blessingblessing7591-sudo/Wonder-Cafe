import { Outlet } from "react-router-dom";
import { Footer } from "./Footer.tsx";
import { Header } from "./Header.tsx";
import { ScrollToTop } from "./ScrollToTop.tsx";
import { Toast } from "./Toast.tsx";

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-cream focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main" className="page-enter flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
