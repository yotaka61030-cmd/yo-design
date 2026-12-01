import { useEffect, useRef, type HTMLAttributes } from "react";
import * as THREE from "three";
import { cx } from "../utils/cx";
import "./IsoMachine.css";

export interface IsoMachineProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Scroll drives the glowing orb: out of the cube, around the conveyor, into the funnel and down.
   * Progress is measured on the closest ancestor with `data-scroll-track` (make it taller than the
   * viewport and pin the scene with `position: sticky`), otherwise on the scene itself. @default true
   */
  scrollLinked?: boolean;
  /** Tilt the scene toward the pointer. @default true */
  interactive?: boolean;
  /** Zoom; larger shows the machine bigger. @default 1 */
  zoom?: number;
}

const TOKENS = ["--scene-block", "--scene-block-deep", "--scene-accent", "--scene-glow", "--scene-line", "--scene-background"] as const;

/**
 * IsoMachine — an isometric 3D machine (three.js): blocks, a running conveyor, a funnel,
 * pipes, a spinning flange and a glowing core inside a wireframe cube.
 * All colours come from the --scene-* tokens. Pauses off-screen; static under reduced motion.
 */
export function IsoMachine({ scrollLinked = true, interactive = true, zoom = 1, className, ...props }: IsoMachineProps) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    const css = getComputedStyle(el);
    const probe = document.createElement("span");
    el.appendChild(probe);
    const col = (name: (typeof TOKENS)[number]) => {
      probe.style.color = css.getPropertyValue(name) || "#888";
      return new THREE.Color(getComputedStyle(probe).color);
    };
    const C = { block: col("--scene-block"), deep: col("--scene-block-deep"), accent: col("--scene-accent"), glow: col("--scene-glow"), line: col("--scene-line"), bg: col("--scene-background") };
    probe.remove();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      el.dataset.fallback = "";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(C.bg, 22, 42);
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    const camBase = new THREE.Vector3(14, 14, 14);

    // Lights: cool sky / deep ground, a key light and the warm core.
    scene.add(new THREE.HemisphereLight(C.line, C.deep, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 1.1);
    key.position.set(-6, 12, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(C.accent, 0.45);
    rim.position.set(8, 2, -6);
    scene.add(rim);

    const machine = new THREE.Group();
    machine.position.y = 1.8;
    scene.add(machine);
    const mat = (c: THREE.Color, rough = 0.75, extra: THREE.MeshStandardMaterialParameters = {}) =>
      new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0.15, ...extra });
    const mBlock = mat(C.block), mDeep = mat(C.deep), mMix = mat(C.block.clone().lerp(C.accent, 0.12));
    const box = (w: number, h: number, d: number, x: number, y: number, z: number, m = mBlock) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      mesh.position.set(x, y + h / 2, z);
      machine.add(mesh);
      return mesh;
    };

    // Body blocks
    box(9, 1.2, 9, 0, -6, 0, mDeep);
    box(7, 4.8, 7, 0, -4.8, 0, mBlock);
    box(2.4, 7.5, 2.4, -3.6, -4.8, -2.6, mMix);   // tower
    box(1.6, 1.2, 1.6, -3.6, 2.7, -2.6, mDeep);   // tower cap
    box(2.2, 5.4, 2.2, 3.9, -4.8, 2.4, mMix);     // side column
    box(2.8, 1.8, 1.6, -2.2, -1.2, 3.8, mDeep);   // front step

    // Funnel (open cone) sunk into the deck
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 0.5, 2.2, 48, 1, true), mat(C.deep, 0.6, { side: THREE.DoubleSide }));
    funnel.position.set(0.6, -0.9, 0.4);
    machine.add(funnel);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.08, 12, 64), mBlock);
    lip.rotation.x = Math.PI / 2;
    lip.position.set(0.6, 0.2, 0.4);
    machine.add(lip);

    // Conveyor: slats running around a square loop
    const loop = 2.6, slatCount = 64, slats: THREE.Mesh[] = [];
    const slatGeo = new THREE.BoxGeometry(0.16, 0.08, 0.9);
    const mSlat = mat(C.block.clone().lerp(C.glow, 0.25), 0.5);
    for (let i = 0; i < slatCount; i++) { const s = new THREE.Mesh(slatGeo, mSlat); machine.add(s); slats.push(s); }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(loop * 2 + 1.2, 0.2, loop * 2 + 1.2), mDeep);
    rail.position.set(0.6, 0.0, 0.4);
    machine.add(rail);
    const hole = new THREE.Mesh(new THREE.BoxGeometry(loop * 2 - 1, 0.24, loop * 2 - 1), mat(C.deep.clone().multiplyScalar(0.6)));
    hole.position.copy(rail.position);
    machine.add(hole);
    const placeSlats = (offset: number) => {
      const per = loop * 8;
      slats.forEach((s, i) => {
        let d = ((i / slatCount) * per + offset) % per;
        const side = Math.floor(d / (loop * 2));
        d -= side * loop * 2;
        const a = -loop + d;
        const [x, z, rot] = side === 0 ? [a, -loop, 0] : side === 1 ? [loop, a, Math.PI / 2] : side === 2 ? [-a, loop, 0] : [-loop, -a, Math.PI / 2];
        s.position.set(0.6 + x, 0.15, 0.4 + z);
        s.rotation.y = rot + Math.PI / 2;
      });
    };

    /** Point on the conveyor loop at perimeter distance d (same parametrisation as the slats). */
    const loopPoint = (d: number) => {
      const per = loop * 8;
      d = ((d % per) + per) % per;
      const side = Math.floor(d / (loop * 2));
      const a = -loop + (d - side * loop * 2);
      const [x, z] = side === 0 ? [a, -loop] : side === 1 ? [loop, a] : side === 2 ? [-a, loop] : [-loop, -a];
      return new THREE.Vector3(0.6 + x, 0.62, 0.4 + z);
    };
    const ease = (x: number) => x * x * (3 - 2 * x);
    const seg = (p: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (p - a) / (b - a))));
    const funnelTop = new THREE.Vector3(0.6, 0.6, 0.4), funnelBottom = new THREE.Vector3(0.6, -1.6, 0.4);
    const deep = new THREE.Vector3(0.6, -9, 0.4);
    const rollStart = 1.4, rollLen = loop * 5; // ~2.5 sides of the loop

    /** Orb position for scroll progress p ∈ [0, 1]. */
    const orbAt = (p: number) => {
      const start = loopPoint(rollStart), end = loopPoint(rollStart + rollLen);
      if (p < 0.12) return orbHome.clone().add(new THREE.Vector3(0, seg(p, 0, 0.12) * 0.5, 0));              // lift in the cube
      if (p < 0.24) return orbHome.clone().add(new THREE.Vector3(0, 0.5, 0)).lerp(start, seg(p, 0.12, 0.24)); // drop to the belt
      if (p < 0.68) return loopPoint(rollStart + rollLen * seg(p, 0.24, 0.68));                                // ride the conveyor
      if (p < 0.78) return end.clone().lerp(funnelTop, seg(p, 0.68, 0.78));                                     // roll to the funnel
      if (p < 0.88) return funnelTop.clone().lerp(funnelBottom, seg(p, 0.78, 0.88));                            // spiral down
      return funnelBottom.clone().lerp(deep, seg(p, 0.88, 1));                                                  // fall through
    };
    const camY = { v: 0 };

    // Core: wireframe cube + glowing orb
    const pedestal = box(1.8, 0.4, 1.8, -0.6, 2.7, -3.2, mDeep);
    const cube = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 2, 2)), new THREE.LineBasicMaterial({ color: C.line, transparent: true, opacity: 0.85 }));
    cube.position.set(-0.6, pedestal.position.y + 1.2, -3.2);
    machine.add(cube);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), new THREE.MeshStandardMaterial({ color: C.glow, emissive: C.glow, emissiveIntensity: 2.2 }));
    orb.position.copy(cube.position).add(new THREE.Vector3(0, -0.4, 0));
    machine.add(orb);
    const orbHome = orb.position.clone();
    const halo = new THREE.Mesh(new THREE.SphereGeometry(1.1, 24, 24), new THREE.MeshBasicMaterial({ color: C.glow, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.position.copy(orb.position);
    machine.add(halo);
    const core = new THREE.PointLight(C.glow, 30, 9, 1.6);
    core.position.copy(orb.position);
    machine.add(core);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.08, 40, 1, true), mat(C.glow, 0.3, { metalness: 0.6, side: THREE.DoubleSide }));
    disc.rotation.z = Math.PI / 3;
    disc.position.copy(orb.position).add(new THREE.Vector3(-0.5, 0.2, 0));
    machine.add(disc);

    // Pipes
    const pipeMat = mat(C.block.clone().lerp(C.line, 0.2), 0.45);
    const pipe = (len: number, x: number, y: number, z: number, axis: "x" | "y" | "z") => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, len, 28), pipeMat);
      p.position.set(x, y, z);
      if (axis === "x") p.rotation.z = Math.PI / 2;
      if (axis === "z") p.rotation.x = Math.PI / 2;
      machine.add(p);
    };
    pipe(4, -3.6, 4.4, -0.6, "z");
    const elbow = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.42, 20, 32, Math.PI / 2), pipeMat);
    elbow.position.set(-3.6, 3.5, -2.6);
    elbow.rotation.y = Math.PI / 2;
    machine.add(elbow);
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.42, 0.7, 32, 1, true), mat(C.block, 0.5, { side: THREE.DoubleSide }));
    bell.position.set(-3.6, 4.4, 1.6);
    bell.rotation.x = Math.PI / 2;
    machine.add(bell);
    pipe(6, 4.4, -2, 4.4, "y");

    // Flange wheel on the side, spinning
    const flange = new THREE.Group();
    flange.add(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.35, 48), mMix));
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.6, 24), mDeep);
    flange.add(hub);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.04, 8, 48), new THREE.MeshBasicMaterial({ color: C.accent }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.19;
    flange.add(ring);
    for (let i = 0; i < 10; i++) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.42, 8), mDeep);
      const a = (i / 10) * Math.PI * 2;
      bolt.position.set(Math.cos(a) * 1.25, 0, Math.sin(a) * 1.25);
      flange.add(bolt);
    }
    flange.rotation.x = Math.PI / 2;
    flange.position.set(2.2, -2.2, 3.7);
    machine.add(flange);

    // Accent strips
    const strip = new THREE.MeshBasicMaterial({ color: C.accent });
    [[-3.5, -1, 3.52], [3.52, -3, -1.5]].forEach(([x, y, z], i) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(i ? 0.04 : 2, 0.06, i ? 2 : 0.04), strip);
      s.position.set(x, y, z);
      machine.add(s);
    });

    // Sizing
    const resize = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1, a = w / h, size = 9 / zoom;
      camera.left = -size * a; camera.right = size * a; camera.top = size; camera.bottom = -size;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    // Input
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => { mouse.tx = e.clientX / window.innerWidth - 0.5; mouse.ty = e.clientY / window.innerHeight - 0.5; };
    if (interactive) window.addEventListener("pointermove", onMove);
    let sc = 0;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let raf = 0, visible = true, t = 0;
    const frame = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      t += dt;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      if (scrollLinked) {
        const track = (el.closest("[data-scroll-track]") as HTMLElement | null) ?? el;
        const r = track.getBoundingClientRect();
        const range = track === el ? r.height : r.height - window.innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, range)));
        sc += (p - sc) * 0.08;
      }
      placeSlats(t * 0.9);
      flange.rotation.y = t * 0.6;
      const pulse = 1 + Math.sin(t * 2.2) * 0.08;
      const pos = orbAt(sc);
      if (sc > 0.78 && sc < 0.88) { const k = seg(sc, 0.78, 0.88) * Math.PI * 4; pos.x += Math.cos(k) * 0.6 * (1 - seg(sc, 0.78, 0.88)); pos.z += Math.sin(k) * 0.6 * (1 - seg(sc, 0.78, 0.88)); }
      const fade = 1 - seg(sc, 0.9, 1);
      orb.position.copy(pos);
      orb.scale.setScalar(pulse * (0.4 + 0.6 * fade));
      orb.rotation.x = sc * 30;
      halo.position.copy(pos);
      halo.scale.setScalar(pulse * (1 + Math.sin(t * 3) * 0.1));
      core.position.copy(pos);
      core.intensity = (26 + Math.sin(t * 2.2) * 8) * (0.3 + 0.7 * fade);
      disc.rotation.y = t * 0.8;
      machine.rotation.y = mouse.x * 0.35 + sc * 0.5;
      camY.v += (Math.min(0, pos.y) * 0.7 - camY.v) * 0.1;   // camera follows the orb down
      camera.position.copy(camBase).add(new THREE.Vector3(0, -mouse.y * 2 + camY.v, 0));
      camera.lookAt(0, camY.v, 0);
      renderer.render(scene, camera);
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { clock.getDelta(); raf = requestAnimationFrame(frame); }
    });
    io.observe(el);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        (Array.isArray(m.material) ? m.material : m.material ? [m.material] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [scrollLinked, interactive, zoom]);

  return <div ref={wrap} {...props} aria-hidden="true" className={cx("yo-iso-machine", className)} />;
}
