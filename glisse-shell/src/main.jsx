import { createRoot } from "react-dom/client";
import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import "./shell.css";

document.documentElement.classList.add("has-glisse-shell");

const headerRoot = document.getElementById("glisse-header-root");
const footerRoot = document.getElementById("glisse-footer-root");

if (headerRoot) {
  createRoot(headerRoot).render(<Header />);
}

if (footerRoot) {
  let mounted = false;
  const mountFooter = () => {
    if (mounted) return;
    mounted = true;
    createRoot(footerRoot).render(<Footer />);
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          mountFooter();
          io.disconnect();
        }
      },
      { rootMargin: "480px 0px" }
    );
    io.observe(footerRoot);
    // Fallback if the footer is already in view on short pages.
    requestAnimationFrame(() => {
      const r = footerRoot.getBoundingClientRect();
      if (r.top < window.innerHeight + 480) mountFooter();
    });
  } else {
    mountFooter();
  }
}
