import { useEffect, useRef } from "react";
import { animate, onScroll, stagger, svg } from "animejs";
/** Anime.js line drawing: once on load, or tied to scroll. */
export default function DrawnLogo({ scroll = false, className = "" }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = animate(svg.createDrawable(ref.current!.querySelectorAll<SVGGeometryElement>("path,circle")), {
      draw: ["0 0", "0 1"], duration: 1600, delay: stagger(200), ease: "inOutQuad",
      autoplay: scroll ? onScroll({ target: ref.current!, sync: true, enter: "bottom top", leave: "center center" }) : true,
    });
    return () => { a.revert(); };
  }, [scroll]);
  return <svg ref={ref} viewBox="0 0 100 100" className={className} fill="none" stroke="#ff5a1f" strokeWidth="1.5" aria-hidden>
    <path d="M16 10h18v80H16z" /><path d="M40 10h17a19 19 0 010 38H40z" /><path d="M40 52h22a19 19 0 010 38H40z" /><circle cx="56" cy="29" r="6" /><circle cx="61" cy="71" r="8" /></svg>;
}
