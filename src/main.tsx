import { createRoot } from "react-dom/client";
import { useEffect, useState, lazy, Suspense } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useScroll } from "motion/react";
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
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
    <motion.main key={location.pathname} initial="enter" animate="show" exit="leave">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/ai-brief" element={<AiBrief />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<div className="page-shell"><h1>Page not found.</h1><Link className="button primary" to="/">Back to home <ArrowUpRight size={18}/></Link></div>} />
      </Routes>
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-40" style={{ background: "#ff5a1f" }} variants={{ enter: { y: "0%" }, show: { y: "-101%" }, leave: { y: ["101%", "0%"] } }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }} />
    </motion.main>
    </AnimatePresence>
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

