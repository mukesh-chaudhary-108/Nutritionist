import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

const MainLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <Navbar />
      <main className="flex-grow pt-[80px]">
        {" "}
        {/* Offset for sticky navbar */}
        <Outlet />
      </main>
      <Footer />
      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/918876193124?text=Hi%2C%20I%27m%20interested%20in%20a%20free%2015-min%20nutrition%20assessment"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-28 right-4 z-50 bg-[#25D366] hover:bg-[#1da851] text-white p-3 rounded-full shadow-lg flex items-center justify-center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="feather feather-phone"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.86 19.86 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72c.12 1.21.44 2.4.95 3.49a2 2 0 0 1-.45 2.11L9.91 11.09a16 16 0 0 0 6 6l1.77-1.77a2 2 0 0 1 2.11-.45c1.09.51 2.28.83 3.49.95A2 2 0 0 1 22 16.92z"></path>
        </svg>
      </a>

      {/* Sticky Book Free 15-min button: full width on mobile, floating on desktop */}
      <a
        href="/contact"
        className="fixed left-4 right-4 bottom-4 z-50 bg-[#e28e45] hover:bg-[#c97d3a] text-white px-6 py-3 rounded-full shadow-lg font-bold flex items-center justify-center sm:mx-auto sm:w-auto sm:right-6 sm:left:auto"
      >
        Book Free 15‑Min Assessment
      </a>

      <ScrollToTop />
    </div>
  );
};

export default MainLayout;
