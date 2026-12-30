import { createRoot } from "react-dom/client";
import { useEffect, useState, lazy, Suspense } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MotionConfig, motion, useScroll } from "motion/react";
import Home from "./pages/Home";
import Products from "./pages/Products";
import AiBrief from "./pages/AiBrief";
import Contact from "./pages/Contact";
import "./index.css";

const StudioCursor = lazy(() => import("./components/fx").then(m => ({ default: m.Cursor })));
const links = [["/products", "Products"], ["/ai-brief", "AI Brief"], ["/contact", "Contact"]];
function App() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
    const title = links.find(([path]) => path === location.pathname)?.[1];
    document.title = title ? title + " — Benjie Engine" : "Benjie Engine — Digital product studio";
  }, [location.pathname]);
  return <>
    <motion.div aria-hidden className="scroll-progress" style={{ scaleX: scrollYProgress }} />
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Benjie Engine home">
          <img src="/benjie-engine-icon.svg" alt="" />
          <span>Benjie<span className="brand-light"> Engine</span></span>
        </Link>
        <nav className={menuOpen ? "navigation is-open" : "navigation"} aria-label="Main navigation">
          {links.map(([path, label]) => <NavLink key={path} to={path} className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>{label}</NavLink>)}
        </nav>
        <Link className="header-cta" to="/contact">Start a project <ArrowUpRight size={16} /></Link>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>
    <main key={location.pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/ai-brief" element={<AiBrief />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<div className="page-shell"><h1>Page not found.</h1><Link className="button primary" to="/">Back to home <ArrowUpRight size={18}/></Link></div>} />
      </Routes>
    </main>
    <Suspense fallback={null}><StudioCursor /></Suspense>
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="brand" to="/"><img src="/benjie-engine-icon.svg" alt="" /><span>Benjie Engine</span></Link>
        <span>Digital product studio · Lagos, Nigeria</span>
        <span>© {new Date().getFullYear()} Benjie Engine Ltd</span>
      </div>
    </footer>
  </>;
}
createRoot(document.getElementById("root")!).render(<MotionConfig reducedMotion="user"><BrowserRouter><App /></BrowserRouter></MotionConfig>);

