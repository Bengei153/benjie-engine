import { useId } from "react";
import { ShaderBackdrop } from "./StudioEffects";

function point(radius: number, angle: number) {
  const a = angle * Math.PI / 180;
  return [radius * Math.cos(a), radius * Math.sin(a)];
}
function p(radius: number, angle: number) { return point(radius, angle).map(n => n.toFixed(2)).join(","); }

export default function EngineVisual() {
  const id = useId().replace(/:/g, "");
  const grad = (name: string) => "url(#" + id + name + ")";
  return <div className="engine-visual" aria-label="Illustration of a precision turbine engine" role="img">
    <ShaderBackdrop /><div className="visual-grid" />
    <span className="visual-label visual-top"><i /> ENGINE STUDY / 001</span>
    <span className="visual-label visual-bottom">BE — MECHANICAL SERIES</span>
    <svg viewBox="0 0 600 520" className="turbine" aria-hidden="true">
      <defs>
        <linearGradient id={id+"metal"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e6ded0"/><stop offset=".18" stopColor="#66655e"/><stop offset=".36" stopColor="#242625"/><stop offset=".53" stopColor="#aaa395"/><stop offset=".7" stopColor="#393a37"/><stop offset="1" stopColor="#b3aa99"/></linearGradient>
        <linearGradient id={id+"blade"} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#d1c4ae"/><stop offset=".22" stopColor="#777467"/><stop offset=".52" stopColor="#30322e"/><stop offset="1" stopColor="#0e1110"/></linearGradient>
        <radialGradient id={id+"hub"} cx=".32" cy=".24"><stop stopColor="#ddd3bc"/><stop offset=".25" stopColor="#89806e"/><stop offset=".6" stopColor="#3a3932"/><stop offset="1" stopColor="#101211"/></radialGradient>
        <linearGradient id={id+"orange"} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffd398"/><stop offset=".25" stopColor="#ff7730"/><stop offset=".65" stopColor="#a62d08"/><stop offset="1" stopColor="#ff5a1f"/></linearGradient>
        <radialGradient id={id+"shadow"}><stop stopColor="#050605" stopOpacity=".8"/><stop offset="1" stopColor="#050605" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="316" cy="443" rx="225" ry="55" fill={grad("shadow")} />
      <g transform="translate(300 253) rotate(-24) scale(1 .86)">
        <circle cy="20" r="208" fill="#171916" stroke="#47483f" strokeWidth="4"/>
        <circle cy="13" r="207" fill={grad("metal")} stroke="#777469" strokeWidth="2"/>
        {[5,10,15].map(y => <circle key={y} cy={y} r="204" fill="none" stroke="#181a17" strokeWidth="1.5"/>)}
        <circle r="208" fill={grad("metal")} stroke="#aba391" strokeWidth="2"/>
        <circle r="195" fill="#282a26" stroke="#171916" strokeWidth="3"/>
        <circle r="190" fill={grad("orange")}/>
        <circle r="181" fill="#181a17" stroke="#713514" strokeWidth="2"/>
        <circle r="174" fill="#101210" stroke="#5e5b4e" strokeWidth="4"/>
        {Array.from({length: 34}, (_, i) => {
          const a = i * 360 / 34;
          return <g key={i}>
            <path d={"M"+p(66,a-6)+" Q"+p(113,a-2)+" "+p(173,a+5)+" L"+p(172,a+13)+" Q"+p(118,a+8)+" "+p(69,a+1)+" Z"} fill={grad("blade")} stroke="#161814" strokeWidth="1.1"/>
            <path d={"M"+p(75,a-3)+" Q"+p(124,a+1)+" "+p(171,a+6)} stroke="#a79b82" strokeOpacity=".55" fill="none" strokeWidth="1"/>
          </g>;
        })}
        <circle r="72" fill={grad("metal")} stroke="#151713" strokeWidth="3"/>
        <circle r="61" fill={grad("orange")}/>
        <circle r="55" fill={grad("hub")} stroke="#b8aa90" strokeWidth="2"/>
        <circle r="40" fill={grad("hub")} stroke="#5a5649" strokeWidth="2"/>
        <circle r="18" fill="#252722" stroke="#9b907a" strokeWidth="3"/>
        {Array.from({length: 16}, (_,i) => {
          const [x,y] = point(201, i*22.5);
          return <g key={i}><circle cx={x} cy={y} r="3.6" fill="#24251f" stroke="#b4a994" strokeWidth="1"/><path d={`M${x-1.6},${y}h3.2`} stroke="#91846c" strokeWidth=".8"/></g>;
        })}
        {Array.from({length: 8}, (_,i) => {const [x,y] = point(48,i*45); return <circle key={i} cx={x} cy={y} r="2.6" fill="#191b16" stroke="#b6a78c"/>;})}
      </g>
    </svg>
    <div className="visual-cross cross-a">+</div><div className="visual-cross cross-b">+</div>
  </div>;
}

