import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Badge } from "../Badge/Badge";
import { Radio, RadioGroup } from "../RadioGroup/RadioGroup";
import "./JourneyMap.css";

export type ScreenKind = "landing" | "list" | "detail" | "form" | "picker" | "upload" | "success" | "error" | "email";

export interface JourneyStep {
  id: string;
  title: string;
  description?: string;
  kind: ScreenKind;
}

export interface JourneyBranch extends JourneyStep {
  /** Happy-path step this failure branches off. */
  from: string;
  /** Happy-path step the user gets back to. */
  recoverTo: string;
  /** Label on the recovery arrow, e.g. "Pick another date". */
  recoverLabel: string;
}

export interface Journey {
  id: string;
  title: string;
  goal?: string;
  steps: JourneyStep[];
  branches: JourneyBranch[];
}

export interface JourneyMapProps {
  journeys: Journey[];
  title?: ReactNode;
}

type PathDef = { id: string; journey: string; label: string; unhappy: boolean; nodes: Set<string>; edges: Set<string> };

/** Every selectable path: one happy path per journey plus one per unhappy branch. */
function buildPaths(journeys: Journey[]): PathDef[] {
  return journeys.flatMap((j) => {
    const ids = j.steps.map((s) => s.id);
    const chain = (list: string[]) => list.slice(1).map((id, i) => `${list[i]}>${id}`);
    const happy: PathDef = { id: `${j.id}:happy`, journey: j.id, label: "Happy path", unhappy: false, nodes: new Set(ids), edges: new Set(chain(ids)) };
    const branches = j.branches.map<PathDef>((b) => {
      const before = ids.slice(0, ids.indexOf(b.from) + 1);
      const after = ids.slice(ids.indexOf(b.recoverTo));
      return {
        id: `${j.id}:${b.id}`, journey: j.id, label: b.title, unhappy: true,
        nodes: new Set([...before, b.id, ...after]),
        edges: new Set([...chain(before), `${b.from}>${b.id}`, `${b.id}>${b.recoverTo}`, ...chain(after)]),
      };
    });
    return [happy, ...branches];
  });
}

/** A tiny token-coloured wireframe so each card reads as a screen. */
function Thumb({ kind }: { kind: ScreenKind }) {
  const bars = (n: number, w = ["90%", "70%", "80%", "60%"]) => Array.from({ length: n }, (_, i) => <i key={i} style={{ width: w[i % w.length] }} />);
  return (
    <div className="yo-journey__thumb" data-kind={kind} aria-hidden="true">
      <b className="yo-journey__thumb-nav" />
      {kind === "landing" && (<><b className="yo-journey__thumb-hero" />{bars(2)}</>)}
      {kind === "list" && (<div className="yo-journey__thumb-grid"><b /><b /><b /><b /></div>)}
      {kind === "detail" && (<><b className="yo-journey__thumb-media" />{bars(3)}</>)}
      {(kind === "form" || kind === "upload") && (<>{bars(1)}<b className="yo-journey__thumb-field" /><b className="yo-journey__thumb-field" />{kind === "upload" && <b className="yo-journey__thumb-drop" />}<b className="yo-journey__thumb-btn" /></>)}
      {kind === "picker" && (<div className="yo-journey__thumb-cal">{Array.from({ length: 14 }, (_, i) => <b key={i} />)}</div>)}
      {kind === "email" && (<><b className="yo-journey__thumb-env" />{bars(2)}</>)}
      {(kind === "success" || kind === "error") && (<><b className="yo-journey__thumb-icon" />{bars(2, ["60%", "40%"])}<b className="yo-journey__thumb-btn" /></>)}
    </div>
  );
}

type Arrow = { key: string; d: string; kind: "next" | "branch" | "recover" };

function JourneyRow({ journey, index, active }: { journey: Journey; index: number; active: PathDef | null }) {
  const box = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<Arrow[]>([]);

  // Stack branches that leave the same step.
  const placed = useMemo(() => {
    const perCol = new Map<string, number>();
    return journey.branches.map((b) => {
      const k = perCol.get(b.from) ?? 0;
      perCol.set(b.from, k + 1);
      return { ...b, col: journey.steps.findIndex((s) => s.id === b.from) + 1, row: k + 2 };
    });
  }, [journey]);

  useLayoutEffect(() => {
    const el = box.current!;
    const measure = () => {
      const o = el.getBoundingClientRect();
      const r = (id: string) => {
        const n = el.querySelector<HTMLElement>(`[data-node="${id}"]`)!.getBoundingClientRect();
        return { l: n.left - o.left, r: n.right - o.left, t: n.top - o.top, b: n.bottom - o.top, w: n.width, h: n.height };
      };
      const next: Arrow[] = [];
      journey.steps.slice(1).forEach((s, i) => {
        const a = r(journey.steps[i].id), b = r(s.id), y = a.t + a.h * 0.42;
        next.push({ key: `${journey.steps[i].id}>${s.id}`, kind: "next", d: `M${a.r + 6},${y} L${b.l - 8},${y}` });
      });
      placed.forEach((br) => {
        const f = r(br.from), c = r(br.id), t = r(br.recoverTo);
        const x1 = f.l + f.w * 0.3;
        next.push({ key: `${br.from}>${br.id}`, kind: "branch", d: `M${x1},${f.b + 4} L${x1},${c.t - 8}` });
        const back = t.r < c.l; // recovery target sits to the left
        const sx = back ? c.l - 4 : c.r + 4, sy = c.t + c.h * 0.4;
        const ex = t.l + t.w * (back ? 0.5 : 0.72), ey = t.b + 8;
        const bend = (back ? -1 : 1) * Math.max(60, Math.abs(ex - sx) * 0.5);
        next.push({
          key: `${br.id}>${br.recoverTo}`, kind: "recover",
          d: `M${sx},${sy} C${sx + bend},${sy} ${ex},${ey + Math.abs(bend) * 0.8} ${ex},${ey}`,
          
        });
      });
      setArrows(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [journey, placed]);

  const inPath = active && active.journey === journey.id ? active : null;
  const dimNode = (id: string) => (active ? !inPath || !inPath.nodes.has(id) : false);
  const dimEdge = (k: string) => (active ? !inPath || !inPath.edges.has(k) : false);

  const stepNo = (id: string) => journey.steps.findIndex((x) => x.id === id) + 1;
  const card = (s: JourneyStep, step: string, unhappy: boolean, style: React.CSSProperties, recover?: JourneyBranch) => (
    <article key={s.id} data-node={s.id} data-unhappy={unhappy || undefined} data-dim={dimNode(s.id) || undefined} className="yo-journey__card" style={style}>
      <Thumb kind={s.kind} />
      <div className="yo-journey__meta">
        <span className="yo-journey__step">{step}</span>
        <Badge variant={unhappy ? "danger" : "success"} dot>{unhappy ? "Unhappy" : "Happy"}</Badge>
      </div>
      <h4 className="yo-journey__card-title">{s.title}</h4>
      {s.description && <p className="yo-journey__card-desc">{s.description}</p>}
      {recover && <p className="yo-journey__recover">↺ Back to step {stepNo(recover.recoverTo)} · {recover.recoverLabel}</p>}
    </article>
  );

  return (
    <section className="yo-journey__row" data-dim={(active && !inPath) || undefined} aria-label={journey.title}>
      <header className="yo-journey__row-head">
        <span className="yo-journey__row-index">Journey {index + 1}</span>
        <h3>{journey.title}</h3>
        {journey.goal && <p>{journey.goal}</p>}
      </header>
      <div className="yo-journey__scroll">
        <div ref={box} className="yo-journey__grid" style={{ gridTemplateColumns: `repeat(${journey.steps.length}, var(--journey-card-width))` }}>
          <svg className="yo-journey__arrows" aria-hidden="true">
            <defs>
              {(["next", "branch", "recover"] as const).map((k) => (
                <marker key={k} id={`yo-arrow-${journey.id}-${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0,0 L10,5 L0,10 z" className={`yo-journey__head yo-journey__head--${k}`} />
                </marker>
              ))}
            </defs>
            {arrows.map((a) => (
              <g key={a.key} data-kind={a.kind} data-dim={dimEdge(a.key) || undefined} className="yo-journey__arrow">
                <path d={a.d} markerEnd={`url(#yo-arrow-${journey.id}-${a.kind})`} />
              </g>
            ))}
          </svg>
          {journey.steps.map((s, i) => card(s, `Step ${i + 1}`, false, { gridColumn: i + 1, gridRow: 1 }))}
          {placed.map((b) => card(b, `Fails at step ${b.col}`, true, { gridColumn: b.col, gridRow: b.row }, b))}
        </div>
      </div>
    </section>
  );
}

/**
 * JourneyMap — a whole-system user-journey map: one row per journey, screens in walking order,
 * unhappy branches under the step they fail at, and recovery arrows back to where the user can continue.
 * Pick a path in the sidebar to highlight it; everything else fades.
 */
export function JourneyMap({ journeys, title = "User journeys" }: JourneyMapProps) {
  const paths = useMemo(() => buildPaths(journeys), [journeys]);
  const [selected, setSelected] = useState("all");
  const active = paths.find((p) => p.id === selected) ?? null;

  return (
    <div className="yo-journey">
      <aside className="yo-journey__side">
        <h2 className="yo-journey__title">{title}</h2>
        <p className="yo-journey__hint">Choose a path to highlight it.</p>
        <RadioGroup aria-label="Path" value={selected} onChange={setSelected}>
          <Radio value="all">All journeys</Radio>
          {journeys.map((j, i) => (
            <div key={j.id} className="yo-journey__group">
              <span className="yo-journey__group-title">{i + 1}. {j.title}</span>
              {paths.filter((p) => p.journey === j.id).map((p) => (
                <Radio key={p.id} value={p.id} className="yo-journey__option">
                  <span className="yo-journey__dot" data-unhappy={p.unhappy || undefined} aria-hidden="true" />
                  {p.label}
                </Radio>
              ))}
            </div>
          ))}
        </RadioGroup>
        <dl className="yo-journey__legend">
          <div><dt data-kind="next" /><dd>Next step</dd></div>
          <div><dt data-kind="branch" /><dd>Fails here</dd></div>
          <div><dt data-kind="recover" /><dd>Recovers to</dd></div>
        </dl>
      </aside>
      <main className="yo-journey__canvas">
        {journeys.map((j, i) => <JourneyRow key={j.id} journey={j} index={i} active={active} />)}
      </main>
    </div>
  );
}
