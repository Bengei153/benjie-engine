import { ScrollFilm, VideoBackdrop } from "../components/Film";
import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { ScrollScene, Reveal } from "../components/StudioEffects";
import DrawnLogo from "../components/DrawnLogo";
import { ArrowDown, ArrowRight, ArrowUpRight, Blocks, Layers3, Sparkles } from "lucide-react";
import EngineVisual from "../components/EngineVisual";
import { Marquee, ScrollWords, Reel, Stack } from "../components/Showcase";

const services = [
  { icon: Blocks, title: "Web platforms", text: "Web experiences and admin tools built around real workflows." },
  { icon: Layers3, title: "APIs & backends", text: "Reliable .NET services that connect products and data." },
  { icon: Sparkles, title: "AI experiences", text: "Practical AI features for learning, planning and creation." }
];
export default function Home() {
  const reducedMotion = useReducedMotion();
  return <>
    <section className="hero">
      <div className="hero-inner">
        <motion.div className="hero-copy" initial={reducedMotion ? false : { opacity: 0.85, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}>
          <div className="eyebrow"><span className="status-dot"/> Independent digital product studio</div>
          <h1>Ideas in.<br/><span>Products out.</span></h1>
          <p>We build web, mobile and AI products with thoughtful design and solid engineering.</p>
          <div className="hero-actions">
            <Link to="/products" className="button primary">Explore our work <ArrowUpRight size={19}/></Link>
            <Link to="/contact" className="button secondary">Start a project <ArrowRight size={18}/></Link>
          </div>
        </motion.div><ScrollScene><EngineVisual /></ScrollScene>
      </div>
      <div className="hero-bottom"><a href="#featured"><ArrowDown size={16}/> Scroll to explore</a><span>Lagos, Nigeria <i/> Working globally</span></div>
    </section>
    <Marquee items={["AI Brief", "Web platforms", "APIs", "Mobile", "AI features"]} />
    <ScrollWords text="We’re a product studio with our own business in market. AI Brief is our proof: we design it, build it and run it. Bring us the idea and we’ll bring the engine." />
    <ScrollFilm />
    <Reel />
    <Stack />
    <section className="capabilities"><div className="section-wrap">
      <DrawnLogo scroll className="drawn-mark"/><div className="eyebrow"><span className="status-dot"/> Capabilities</div><h2>From concept to release.</h2>
      <div className="service-grid">{services.map(({icon: Icon, title, text}) => <Reveal key={title}><article className="service"><Icon size={27} strokeWidth={1.5}/><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div>
    </div></section>
    <section className="closing"><VideoBackdrop /><div><h2>Have a project in mind?</h2><p>Tell us what you want to build.</p></div><Link to="/contact" className="button primary">Get in touch <ArrowUpRight size={18}/></Link></section>
  </>;
}




