import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar.tsx";
import { Footer } from "./Footer.tsx";

export function Layout() {
  return (
    <div className="font-sans antialiased selection:bg-mtaani-terracotta selection:text-mtaani-black uppercase-headings-only scroll-smooth bg-mtaani-black min-h-screen flex flex-col">
      <div className="texture-overlay"></div>
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
