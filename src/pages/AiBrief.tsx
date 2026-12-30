import { ArrowUpRight, BookOpen, Newspaper, Sparkles } from "lucide-react";
import { brief } from "../data";
import LiquidGlassButton from "../components/liquid-glass-button";
import { Globe, Camera, MessageCircle } from "lucide-react";

export default function AiBrief() {
  return <div className="page-shell">
    <div className="brief-layout">
      <div className="page-intro"><div className="eyebrow"><span className="status-dot"/> Flagship product</div>
        <h1>AI Brief.</h1><p>The AI newsletter and resource hub for students and young professionals.</p>
        <div className="hero-actions"><a className="button primary" href={brief.site} target="_blank" rel="noreferrer">Visit AI Brief <ArrowUpRight size={19}/></a></div>
      </div>
      <div className="feature-art brief-poster" aria-hidden="true"><img className="brief-cover" src="/images/ai-brief-cover.svg" alt="" /><div className="art-caption">AI BRIEF / FIELD NOTES</div></div>
    </div>
    <section className="brief-section"><h2>Inside AI Brief.</h2>
      <div className="service-grid">
        {[{icon: Newspaper, title: "News", text: "Follow developments in AI and the ideas shaping the field."},
          {icon: BookOpen, title: "Learning", text: "Explore courses, tutorials and resources for getting started."},
          {icon: Sparkles, title: "Tools", text: "Discover AI tools, benchmarks and student showcases."}].map(({icon: Icon, title, text}) =>
            <article className="service" key={title}><Icon size={26}/><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
    <section className="brief-section"><h2>Follow along.</h2><div className="glass-menu"><LiquidGlassButton label="Explore AI Brief" side="bottom" actions={[{id:"site",label:"Website",icon:Globe},{id:"instagram",label:"Instagram",icon:Camera},{id:"whatsapp",label:"WhatsApp",icon:MessageCircle}]} onSelect={id => window.open(brief[id as keyof typeof brief], "_blank", "noopener,noreferrer")} /></div><div className="hero-actions">
      <a className="button secondary" href={brief.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={18}/></a>
      <a className="button secondary" href={brief.whatsapp} target="_blank" rel="noreferrer">WhatsApp channel <ArrowUpRight size={18}/></a>
    </div></section>
  </div>;
}


