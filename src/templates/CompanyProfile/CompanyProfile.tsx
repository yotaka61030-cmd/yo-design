import {
  Accordion, AccordionItem, Badge, Button, Card, CardDescription, CardFooter, CardHeader, CardTitle,
  CursorTrail, GridFrame, Icon, IsoMachine, Preloader, InlineChip, Link, Marquee, Reveal, Scene3D, Stat, TiltCard, type IconName,
} from "../../components";
import hero from "./assets/hero.png";
import "./company-profile.css";

const nav = ["About", "Services", "Work", "FAQ"];

const capabilities = ["Cloud", "Government Cloud", "DevSecOps", "Zero Trust", "Managed Services", "Data Platform", "Cybersecurity"];

const pillars = [
  { k: "Vision", t: "Infrastructure every system can depend on." },
  { k: "Mission", t: "Design, migrate and operate end to end, with one accountable team." },
  { k: "Values", t: "Security by default. Audited, measured, international standard." },
];

const services: { icon: IconName; t: string; d: string; tags: string[] }[] = [
  { icon: "copy", t: "Cloud & Government Cloud", d: "Hybrid, multi-cloud and GDCC platforms designed for compliance and scale.", tags: ["OCI", "Azure", "GDCC"] },
  { icon: "edit", t: "DevSecOps Platform", d: "Automated pipelines that build, scan and ship code safely, every release.", tags: ["CI/CD", "GitLab"] },
  { icon: "info", t: "Cybersecurity", d: "Virtual patching, monitoring and incident response that keep systems online.", tags: ["Zero Trust", "SOC"] },
];

const stats = [
  { v: "20+", l: "Years in business" },
  { v: "300+", l: "Projects delivered" },
  { v: "120+", l: "Certified engineers" },
  { v: "99.95%", l: "Platform uptime" },
];

const cases = [
  { who: "Government agency", what: "Government cloud foundation on GDCC with Zero Trust routing.", metric: "110 TB", label: "Three core system groups on one platform" },
  { who: "National retailer", what: "Hybrid cloud migration for e-commerce and ERP workloads.", metric: "−40%", label: "Infrastructure spend in year one" },
];

const certs = ["ISO/IEC 27001", "ISO/IEC 20000-1", "CSA STAR", "Oracle Partner", "Microsoft Partner", "Red Hat Partner", "Google Cloud Partner"];

const faqs = [
  { q: "Which industries do you work with?", a: "Government, financial services, retail, healthcare and manufacturing, from mid-size teams to national agencies." },
  { q: "Can you run our systems after go-live?", a: "Yes. Our managed services team provides 24/7 monitoring, patching and support under agreed SLAs." },
  { q: "How does a project start?", a: "A free discovery workshop. We review your current setup, goals and constraints, then propose a phased plan." },
];

/** Scroll to a section without touching the URL hash (the docs app uses hash routing). */
const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export interface CompanyProfileProps {
  /** Show the 0→100 intro counter. @default true */
  intro?: boolean;
}

export function CompanyProfile({ intro = true }: CompanyProfileProps) {
  return (
    <div className="cp-page">
      {intro && <Preloader label="Yo/Tech — Loading reality" />}
      <CursorTrail />
      <header className="cp-header">
        <div className="cp-wrap cp-header__inner">
          <Link onPress={() => jump("top")} className="cp-logo">Yo<span>/</span>Tech</Link>
          <nav aria-label="Main" className="cp-nav">
            {nav.map((n, i) => (
              <Link key={n} onPress={() => jump(n.toLowerCase())} variant="standalone">
                <span className="cp-mono">0{i + 1}</span> {n}
              </Link>
            ))}
          </nav>
          <Button size="sm" onPress={() => jump("contact")}>Start a project</Button>
        </div>
      </header>

      <main id="top">
        {/* Hero — immersive isometric machine, scroll moves the camera down through it */}
        <GridFrame className="cp-hero" data-scroll-track label="Yo/Tech — Est. 2005" meta="13.7563° N, 100.5018° E">
          <div className="cp-hero__sticky">
          <IsoMachine className="cp-hero__scene" />
          <div className="cp-wrap cp-hero__grid">
            <Reveal className="cp-hero__copy">
              <h1 className="cp-hero__title">
                We engineer <InlineChip visual={<img src={hero} alt="" />}>infrastructure</InlineChip> that connects{" "}
                <InlineChip solid visual={<Icon name="check" />}>humans</InlineChip> and machines.
              </h1>
              <p className="cp-lead">Cloud, DevSecOps and cybersecurity for enterprises and the public sector, designed, built and run by one team.</p>
              <div className="cp-actions">
                <Button size="lg" onPress={() => jump("contact")}>Talk to an expert</Button>
                <Button size="lg" variant="outline" className="cp-on-dark" onPress={() => jump("work")}>See our work</Button>
              </div>
            </Reveal>
          </div>
          <div className="cp-wrap cp-hero__foot cp-mono">
            <span>[ Scroll to explore · drag to paint ]</span>
            <span>Reality, by design</span>
          </div>
          </div>
        </GridFrame>

        <Marquee className="cp-ticker" duration={40}>
          {capabilities.map((c) => <span key={c}>{c} <span className="cp-ticker__star" aria-hidden="true">✦</span></span>)}
        </Marquee>

        <GridFrame id="about" className="cp-section" label="01 — About" meta="Who we are">
          <div className="cp-wrap cp-stack">
            <Reveal>
              <p className="cp-statement">
                For twenty years we've built the <InlineChip>foundations</InlineChip> that keep Thailand's critical systems{" "}
                <InlineChip solid>online</InlineChip>, so your teams can build what's next.
              </p>
            </Reveal>
            <div className="cp-pillars">
              {pillars.map((p, i) => (
                <Reveal key={p.k} delay={i * 120} className="cp-pillar">
                  <span className="cp-mono">0{i + 1} / {p.k}</span>
                  <p>{p.t}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </GridFrame>

        <GridFrame id="services" className="cp-section cp-section--subtle" label="02 — Services" meta={`${services.length} capabilities`} columns={3}>
          <div className="cp-wrap cp-stack">
            <Reveal><h2 className="cp-h2">What we do</h2></Reveal>
            <div className="cp-grid">
              {services.map((s, i) => (
                <Reveal key={s.t} delay={i * 120}>
                  <TiltCard>
                    <Card className="cp-card">
                      <div className="cp-card__top">
                        <span className="cp-icon"><Icon name={s.icon} /></span>
                        <span className="cp-mono">S—0{i + 1}</span>
                      </div>
                      <CardHeader>
                        <CardTitle>{s.t}</CardTitle>
                        <CardDescription>{s.d}</CardDescription>
                      </CardHeader>
                      <CardFooter>{s.tags.map((t) => <Badge key={t}>{t}</Badge>)}</CardFooter>
                    </Card>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </GridFrame>

        <GridFrame data-theme="light" className="cp-section cp-section--inverse" label="03 — In numbers" meta="2005 → 2026">
          <div className="cp-wrap cp-stats">
            {stats.map((s, i) => <Reveal key={s.l} delay={i * 100}><Stat inverse value={s.v} label={s.l} /></Reveal>)}
          </div>
        </GridFrame>

        <GridFrame id="work" className="cp-section" label="04 — Selected work" meta="Case studies">
          <div className="cp-wrap cp-stack">
            <Reveal><h2 className="cp-h2">Results our clients <InlineChip>measure</InlineChip></h2></Reveal>
            <div className="cp-grid cp-grid--2">
              {cases.map((c, i) => (
                <Reveal key={c.who} delay={i * 120}>
                  <TiltCard max={5}>
                    <Card className="cp-case">
                      <span className="cp-mono">Case 0{i + 1} — {c.who}</span>
                      <span className="cp-case__metric">{c.metric}</span>
                      <CardHeader>
                        <CardTitle>{c.label}</CardTitle>
                        <CardDescription>{c.what}</CardDescription>
                      </CardHeader>
                    </Card>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </GridFrame>

        <Marquee className="cp-partners" duration={35} reverse aria-label="Certifications and partners">
          {certs.map((c) => <Badge key={c} variant="success" dot>{c}</Badge>)}
        </Marquee>

        <GridFrame id="faq" className="cp-section cp-section--subtle" label="05 — FAQ" meta="Answers">
          <div className="cp-wrap cp-faq">
            <Reveal>
              <h2 className="cp-h2">Common questions</h2>
              <p className="cp-lead">Can't find an answer? We reply within one business day.</p>
            </Reveal>
            <Reveal delay={120}>
              <Accordion defaultExpandedKeys={["0"]}>
                {faqs.map((f, i) => <AccordionItem key={i} id={String(i)} title={f.q}><p>{f.a}</p></AccordionItem>)}
              </Accordion>
            </Reveal>
          </div>
        </GridFrame>

        <GridFrame id="contact" data-theme="light" className="cp-section cp-section--inverse cp-cta" label="06 — Contact" meta="hello@yotech.example">
          <div className="cp-wrap cp-cta__grid">
            <Reveal>
              <h2 className="cp-cta__title">Let's build what's <InlineChip solid>next</InlineChip></h2>
              <p className="cp-lead">Book a free discovery workshop with our architects.</p>
              <div className="cp-actions">
                <Button size="lg">Book a workshop</Button>
                <Button size="lg" variant="outline" className="cp-on-dark">hello@yotech.example</Button>
              </div>
            </Reveal>
            <Scene3D className="cp-cta__scene" speed={0.6} />
          </div>
        </GridFrame>
      </main>

      <footer className="cp-footer">
        <div className="cp-wrap cp-footer__grid">
          <span className="cp-footer__word">Yo<span>/</span>Tech</span>
          <div className="cp-footer__meta cp-mono">
            <span>99 Rama IX Road, Bangkok 10310</span>
            <nav aria-label="Footer">{nav.map((n) => <Link key={n} onPress={() => jump(n.toLowerCase())} variant="standalone">{n}</Link>)}</nav>
            <span>© 2026 Yo Technology Co., Ltd.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
