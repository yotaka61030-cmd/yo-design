import { useEffect, useRef, type HTMLAttributes } from "react";
import { cx } from "../utils/cx";
import "./Scene3D.css";

export interface Scene3DProps extends HTMLAttributes<HTMLDivElement> {
  /** Main colour. Any CSS colour or token. @default "var(--color-action-primary-default)" */
  color?: string;
  /** Shadow-side colour. @default "var(--color-foreground-brand)" */
  colorDeep?: string;
  /** Animation speed multiplier. @default 1 */
  speed?: number;
  /** Rotate the object toward the pointer. @default true */
  interactive?: boolean;
  /** Also turn the object as the page scrolls. @default false */
  scrollLinked?: boolean;
}

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform vec3 uColor;uniform vec3 uDeep;uniform float uScroll;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float map(vec3 p){
  p.xy*=rot(uScroll*1.6);
  p.xz*=rot(uTime*.25+uMouse.x*.9);
  p.yz*=rot(.55+uMouse.y*.6);
  vec2 q=vec2(length(p.xz)-1.,p.y);
  float torus=length(q)-.3;
  float blob=length(p)-.62+.06*sin(4.*p.x+uTime)*sin(4.*p.y+uTime*1.3)*sin(4.*p.z+uTime*.7);
  return smin(torus,blob,.45);
}
vec3 nrm(vec3 p){vec2 e=vec2(.0015,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
  vec3 ro=vec3(0.,0.,5.),rd=normalize(vec3(uv,-1.7));
  float d=0.;bool hit=false;
  for(int i=0;i<96;i++){float h=map(ro+rd*d);if(h<.001){hit=true;break;}d+=h*.85;if(d>9.)break;}
  if(!hit){gl_FragColor=vec4(0.);return;}
  vec3 p=ro+rd*d,n=nrm(p),l=normalize(vec3(.6,.8,.6));
  float dif=clamp(dot(n,l),0.,1.);
  float fre=pow(1.-clamp(dot(n,-rd),0.,1.),3.);
  float spec=pow(clamp(dot(reflect(-l,n),-rd),0.,1.),48.);
  vec3 base=mix(uDeep,uColor,.45+.55*dif);
  vec3 irid=.5+.5*cos(6.2831*(fre*.7+vec3(0.,.33,.67))+uTime*.3);
  vec3 col=base*(.45+.6*dif)+spec*.85+fre*mix(irid,vec3(1.),.35)*.75;
  gl_FragColor=vec4(col,1.);
}`;

/** Resolve any CSS colour (incl. var(--token)) to linear 0–1 RGB. */
function resolve(el: HTMLElement, value: string): [number, number, number] {
  el.style.color = value;
  const m = getComputedStyle(el).color.match(/[\d.]+/g) ?? ["0", "0", "0"];
  return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255];
}

/**
 * Scene3D — a ray-marched, iridescent 3D object rendered with raw WebGL (no dependencies).
 * Colours come from design tokens. Pauses off-screen; renders one still frame under reduced motion.
 */
export function Scene3D({ color = "var(--color-action-primary-default)", colorDeep = "var(--color-foreground-brand)", speed = 1, interactive = true, scrollLinked = false, className, ...props }: Scene3DProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const probe = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const c = canvas.current!, w = wrap.current!, pr = probe.current!;
    const gl = c.getContext("webgl", { premultipliedAlpha: false, antialias: true });
    if (!gl) { w.dataset.fallback = ""; return; }
    const sh = (t: number, src: string) => { const s = gl.createShader(t)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { w.dataset.fallback = ""; return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uMouse = u("uMouse"), uColor = u("uColor"), uDeep = u("uDeep"), uScroll = u("uScroll");

    const setColors = () => { gl.uniform3fv(uColor, resolve(pr, color)); gl.uniform3fv(uDeep, resolve(pr, colorDeep)); };
    setColors();
    const themeObs = new MutationObserver(setColors);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      c.width = Math.max(1, w.clientWidth * dpr);
      c.height = Math.max(1, w.clientHeight * dpr);
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(uRes, c.width, c.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(w);
    resize();

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const scroll = { x: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (interactive) window.addEventListener("pointermove", onMove);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true, t = 0, last = performance.now();
    const frame = (now: number) => {
      t += ((now - last) / 1000) * speed;
      last = now;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      if (scrollLinked) {
        scroll.x += (window.scrollY / window.innerHeight - scroll.x) * 0.08;
        gl.uniform1f(uScroll, scroll.x);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(w);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect(); themeObs.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [color, colorDeep, speed, interactive, scrollLinked]);

  return (
    <div ref={wrap} {...props} className={cx("yo-scene3d", className)} aria-hidden="true">
      <canvas ref={canvas} className="yo-scene3d__canvas" />
      <span ref={probe} className="yo-scene3d__probe" />
    </div>
  );
}
