import { useEffect, useRef, type RefObject } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

const vertex = `attribute vec2 position; void main(){ gl_Position=vec4(position,0.,1.); }`;
const fragment = `precision highp float;
uniform vec2 uRes; uniform float uT;
float part(vec3 p,float d){ vec2 q=vec2(d,abs(p.z)-.22)+.035; return length(max(q,0.))+min(max(q.x,q.y),0.)-.035; }
float bar(vec3 p){ vec2 q=abs(p.xy-vec2(-.625,0.))-vec2(.225,1.); return part(p,length(max(q,0.))+min(max(q.x,q.y),0.)); }
float bowl(vec3 p,float cx,float cy,float hx,float hr){
  float d=length(vec2(max(p.x-cx,0.),p.y-cy))-.475;
  return part(p,max(max(d,-.25-p.x),hr-length(p.xy-vec2(hx,cy)))); }
float gear(vec3 p){ float r=length(p.xy), a=atan(p.y,p.x)+uT*1.6;
  float d=abs(r-1.85)-.09-.09*clamp(sin(a*28.)*3.,0.,1.)*step(1.85,r);
  return max(d,abs(p.z+.6)-.07)*.7; }
float logo(vec3 p){ float e=pow(1.-min(uT/.8,1.),3.);
  return min(bar(p-vec3(-1.3,.3,1.1)*e), min(bowl(p-vec3(.9,1.,-.9)*e,.175,.525,.15,.15), bowl(p-vec3(1.1,-1.,.8)*e,.3,-.525,.275,.2))); }
float scene(vec3 p){ return min(logo(p),gear(p)); }
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  float yaw=-1.1+1.45*min(uT/.85,1.), pitch=.35-.25*uT, dist=6.2-.6*uT;
  vec3 fwd=-vec3(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)), right=vec3(cos(yaw),0.,-sin(yaw)), up=cross(right,fwd);
  vec3 ro=-fwd*dist, rd=normalize(fwd*2.1*min(1.,uRes.x/uRes.y*.75)+uv.x*right+uv.y*up);
  float t=max(dist-3.2,0.), glow=9.; bool hit=false;
  for(int i=0;i<90;i++){ vec3 p=ro+rd*t; float l=logo(p), d=min(l,gear(p)); glow=min(glow,l);
    if(d<.0015){hit=true;break;} t+=d; if(t>dist+4.) break; }
  vec3 col=vec3(13,15,18)/255.+vec3(1,.35,.12)*.22*exp(-dot(uv-vec2(.15,0.),uv-vec2(.15,0.))*3.5);
  col+=vec3(1,.36,.1)*.35*exp(-max(glow,0.)*14.);
  if(hit){ vec3 p=ro+rd*t; vec2 k=vec2(1,-1)*.0025;
    vec3 n=normalize(k.xyy*scene(p+k.xyy)+k.yyx*scene(p+k.yyx)+k.yxy*scene(p+k.yxy)+k.xxx*scene(p+k.xxx));
    vec3 r=reflect(rd,n), L=normalize(vec3(-.5,.8,.6));
    vec3 base=logo(p)<gear(p)?vec3(1,.33,.1):vec3(.2,.21,.24);
    float spec=pow(clamp(dot(r,L),0.,1.),40.)+.6*pow(clamp(dot(r,normalize(vec3(.9,.1,.4))),0.,1.),12.);
    col=base*(.22+.8*clamp(dot(n,L),0.,1.))+spec*vec3(1,.85,.7)+pow(1.-clamp(dot(n,-rd),0.,1.),3.)*vec3(1,.45,.15); }
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(col,1.);
}`;

/** Draws the mark live. Eases toward the target, sharpens when it rests, and lowers resolution on slow GPUs. */
function useEngine(host: RefObject<HTMLDivElement | null>, target: (seconds: number) => number) {
  useEffect(() => {
    const el = host.current!;
    let renderer: Renderer;
    try { renderer = new Renderer({ dpr: 1 }); } catch { return; } // the CSS poster stays
    const gl = renderer.gl;
    el.appendChild(gl.canvas);
    const program = new Program(gl, { vertex, fragment, uniforms: { uT: { value: 0 }, uRes: { value: [1, 1] } } });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
    let raf = 0, last = 0, t = target(0), drawn = -1, sharp = false, quality = 1, seen = false, size = "";
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.1); last = now;
      if (!seen) return;
      const goal = target(now / 1000);
      t += (goal - t) * (1 - Math.exp(-dt * 9));
      const resting = Math.abs(goal - t) < 0.0004 && Math.abs(t - drawn) < 0.0004;
      const resized = size !== `${el.clientWidth}x${el.clientHeight}`;
      if (resting && sharp && !resized) return;
      if (!resting && dt > 0.028) quality = Math.max(0.6, quality - 0.05);
      const scale = resting ? Math.max(devicePixelRatio, 2) : Math.min(devicePixelRatio, 1.5) * quality;
      size = `${el.clientWidth}x${el.clientHeight}`;
      renderer.dpr = scale;
      renderer.setSize(el.clientWidth, el.clientHeight);
      program.uniforms.uRes.value = [gl.canvas.width, gl.canvas.height];
      program.uniforms.uT.value = t;
      renderer.render({ scene: mesh });
      drawn = t; sharp = resting;
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(el); raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); gl.canvas.remove(); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
  }, []);
}

function Caption({ p, i, text }: { p: MotionValue<number>; i: number; text: string }) {
  const a = 0.14 + i * 0.21;
  const opacity = useTransform(p, [a, a + 0.05, a + 0.16, a + 0.21], [0, 1, 1, i === 3 ? 1 : 0]);
  const y = useTransform(p, [a, a + 0.21], [60, -20]);
  return <motion.h2 style={{ opacity, y }}>{text}</motion.h2>;
}

export function ScrollFilm() {
  const box = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });
  const clipPath = useTransform(scrollYProgress, [0, 0.18], ["inset(18% 14% round 40px)", "inset(0% 0% round 0px)"]);
  useEngine(host, () => (reduce ? 1 : scrollYProgress.get()));
  return <section ref={box} className="film" aria-label="The Benjie Engine mark assembling"><div className="film-view">
    <motion.div className="film-screen" style={reduce ? undefined : { clipPath }}><div ref={host} className="engine" />
      {!reduce && <div className="film-words">{["Idea.", "Design.", "Build.", "Ship."].map((t, i) => <Caption key={t} p={scrollYProgress} i={i} text={t} />)}</div>}
    </motion.div></div></section>;
}

export function VideoBackdrop() {
  const host = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEngine(host, s => (reduce ? 1 : 0.5 - 0.5 * Math.cos(s * 0.5)));
  return <div ref={host} className="engine video-bg" aria-hidden />;
}
