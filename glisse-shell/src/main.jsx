import { createRoot } from "react-dom/client";
import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import "./shell.css";

const headerRoot = document.getElementById("glisse-header-root");
const footerRoot = document.getElementById("glisse-footer-root");

if (headerRoot) {
  createRoot(headerRoot).render(<Header />);
}

if (footerRoot) {
  createRoot(footerRoot).render(<Footer />);
}

document.documentElement.classList.add("has-glisse-shell");
