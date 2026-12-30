import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Grainient from "./Grainient";

export function ShaderBackdrop() {
  const reduce = useReducedMotion();
  if (reduce) return <div className="shader-fallback" aria-hidden />;
  return <div className="shader-backdrop" aria-hidden>
    <Grainient colors={["#141310", "#312016", "#a33e17", "#ff7134", "#312016"]}
      type="radial" speed={0.32} flow={0.55} grainAmount={0.12} dpr={1}
      interactive clickSwirl={false} stir={0.45} intro={false} />
  </div>;
}

export function ScrollScene({children}: {children: ReactNode}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 7]);
  return <div ref={ref} className="scroll-scene"><motion.div style={reduce ? undefined : { y, rotate }}
    initial={reduce ? false : { opacity: 0.85, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.55, ease: "easeOut" }}>{children}</motion.div></div>;
}

export function Reveal({children}: {children: ReactNode}) {
  const reduce = useReducedMotion();
  return <motion.div initial={false} whileInView={reduce ? undefined : { y: [12, 0], opacity: [0.85, 1] }}
    viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, ease: "easeOut" }}>{children}</motion.div>;
}
