import { useRef, type ReactNode } from "react";
import { Link } from "react-router";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "motion/react";
import { Tilt } from "./fx";
import { products } from "../data";

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

/** Speeds up with your scrolling. */
export function Marquee({ items }: { items: string[] }) {
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const base = useMotionValue(0);
  useAnimationFrame((_, d) => base.set(base.get() - (d / 1000) * (2 + Math.abs(v.get()) / 120)));
  const x = useTransform(base, n => `${n % 50}%`);
  return <div className="marquee"><motion.div style={{ x }}>{[...items, ...items].map((t, i) => <span key={i}>{t} <b>✦</b></span>)}</motion.div></div>;
}

function Word({ p, range, children }: { p: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(p, range, [0.12, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}
export function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return <p ref={ref} className="manifesto">{words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}</p>;
}

const scenes: ReactNode[] = [
  <>{["News", "Tools", "Courses"].map((t, i) => <motion.i key={t} className="chip" style={{ left: `${8 + i * 30}%`, top: i % 2 ? "76%" : "8%" }} animate={{ y: [0, -16, 0] }} transition={loop(3, i * 0.4)}>{t}</motion.i>)}
    <motion.img src="/images/ai-brief-cover.svg" alt="" className="cover" animate={{ rotate: [-5, 3, -5] }} transition={loop(6)} /></>,
  <>{[0, 1, 2].map(i => <motion.i key={i} className="frame" animate={{ x: ["-70%", "0%", "70%"], scale: [0.8, 1.05, 0.8], opacity: [0.3, 1, 0.3] }} transition={{ ...loop(4.5, i * -1.5), ease: "linear" }}>Ad {i + 1}</motion.i>)}</>,
  <>{["Idea", "Plan", "Ship"].map((t, i) => <motion.i key={t} drag dragSnapToOrigin whileDrag={{ scale: 1.15 }} data-cursor="Drag" className="node" style={{ left: `${10 + i * 28}%`, top: `${20 + (i % 2) * 40}%` }}>{t}</motion.i>)}</>,
  <>{[70, 45, 85, 60].map((w, i) => <motion.i key={i} className="line" style={{ top: `${22 + i * 17}%` }} animate={{ width: ["0%", `${w}%`, `${w}%`] }} transition={loop(4, i * 0.3)} />)}</>,
  <><motion.i className="box" animate={{ x: [-110, 110, -110], rotate: [0, 180, 360], borderRadius: ["12%", "50%", "12%"] }} transition={loop(3.6)} />
    <i className="track"><motion.b animate={{ left: ["0%", "100%"] }} transition={{ duration: 3.6, repeat: Infinity, ease: "linear" }} /></i></>,
  <div className="flow">{["Request", "Approve", "Ledger"].map((t, i) => <motion.i key={t} animate={{ backgroundColor: ["#1b1b18", "#ff5a1f", "#1b1b18"] }} transition={loop(2.4, i * 0.8)}>{t}</motion.i>)}</div>,
];

export function Reel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const items = [{ name: "AI Brief", status: "Flagship business", text: "Learn AI. Use AI. Stay ahead. The newsletter and resource hub for students and young professionals.", url: "" }, ...products.slice(0, 5)];
  const n = items.length;
  const x = useTransform(useSpring(scrollYProgress, { stiffness: 120, damping: 28 }), [0, 1], ["0%", `-${((n - 1) * 100) / n}%`]);
  return <div ref={ref} id="featured" className="reel" style={{ height: `${n * 85}vh` }}>
    <div className="reel-view"><motion.div className="reel-track" style={{ x, width: `${n * 100}%` }}>
      {items.map((p, i) => <article key={p.name} className={i ? "panel" : "panel flagship"}>
        <div><small>0{i + 1} / 0{n} · {p.status}</small><h2>{p.name}</h2><p>{p.text}</p><em>Powered by Benjie Engine</em>
          {p.url ? <a data-cursor="Code" href={p.url} target="_blank" rel="noreferrer" className="button primary">View repository ↗</a>
            : <Link data-cursor="Open" to="/ai-brief" className="button primary">Explore AI Brief ↗</Link>}</div>
        <Tilt><div className="scene">{scenes[i]}<span>Illustration</span></div></Tilt>
      </article>)}
    </motion.div><motion.div className="reel-bar" style={{ scaleX: scrollYProgress }} /></div>
  </div>;
}

export function Stack() {
  const steps = [["Understand", "Who it’s for and what it must do."], ["Design", "Flows and screens you can react to early."], ["Build", "Interfaces, APIs and data, in working slices."], ["Ship", "Deploy, watch how it’s used, improve."]];
  return <section className="stack section-wrap"><h2>How we build.</h2>{steps.map(([t, d], i) =>
    <div key={t} className="step" style={{ top: 90 + i * 22 }}><b>0{i + 1}</b><h3>{t}</h3><p>{d}</p></div>)}</section>;
}
