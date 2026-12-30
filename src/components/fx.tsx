import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";

export const Section = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <motion.section className={"mx-auto max-w-6xl px-6 py-24 " + className}
    initial={{ opacity: 0.2, y: 80, clipPath: "inset(10% 6% 0% 6% round 40px)" }}
    whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 0px)" }}
    viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.section>
);

/** Tilts toward the pointer and springs back. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const x = useSpring(0, { stiffness: 180, damping: 14 }), y = useSpring(0, { stiffness: 180, damping: 14 });
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    y.set(((e.clientX - r.left) / r.width - 0.5) * 10); x.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  };
  return <motion.div className={className} style={{ rotateX: x, rotateY: y, transformPerspective: 900 }} onPointerMove={move}
    onPointerLeave={() => { x.set(0); y.set(0); }} whileTap={{ scale: 0.98 }}>{children}</motion.div>;
}

/** Parallax image slot. Drop the file in public/images; a brand gradient shows until then. */
export function Art({ name, alt }: { name: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const [ok, setOk] = useState(true);
  return <div ref={ref} className="relative aspect-video overflow-hidden rounded-3xl">
    <motion.div style={{ y }} className="absolute -inset-y-[15%] inset-x-0 bg-[radial-gradient(circle_at_30%_30%,#ff5a1f,#3a1405_45%,#0d0f12_75%)]">
      {ok && <img src={`/images/${name}.webp`} alt={alt} onError={() => setOk(false)} className="h-full w-full object-cover" />}
    </motion.div></div>;
}

function RiveDot({ hovering }: { hovering: boolean }) {
  const { rive, RiveComponent } = useRive({ src: "/rive/cursor.riv", stateMachines: "cursor", autoplay: true });
  const input = useStateMachineInput(rive, "cursor", "hover");
  useEffect(() => { if (input) input.value = hovering; }, [input, hovering]);
  return <RiveComponent className="h-16 w-16" />;
}

export function Cursor() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 28 }), sy = useSpring(y, { stiffness: 350, damping: 28 });
  const [hover, setHover] = useState(false), [riv, setRiv] = useState(false), [label, setLabel] = useState("");
  useEffect(() => {
    fetch("/rive/cursor.riv", { method: "HEAD" }).then(r => setRiv(r.ok && !r.headers.get("content-type")?.includes("html"))).catch(() => {});
    const move = (e: globalThis.PointerEvent) => { x.set(e.clientX); y.set(e.clientY); setHover(!!(e.target as Element).closest?.("a,button")); setLabel((e.target as Element).closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? ""); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  if (reduce || !matchMedia("(pointer: fine)").matches) return null;
  return <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-50">
    <div className="-translate-x-1/2 -translate-y-1/2">{riv ? <RiveDot hovering={hover} /> :
      <motion.div animate={{ scale: label ? 2.4 : hover ? 1.8 : 1 }} className="grid h-8 w-8 place-items-center rounded-full border-2 border-hot bg-hot/20 text-[6px] font-bold uppercase text-white">{label}</motion.div>}</div>
  </motion.div>;
}
