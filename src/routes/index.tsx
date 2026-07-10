import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Brush,
  Code2,
  Download,
  ExternalLink,
  Figma,
  Github,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  Send,
  Sparkles,
  Trophy,
} from "lucide-react";

import heroOrb from "@/assets/hero-orb.png";
import portrait from "../../Nisha image.jpeg";
import resumePdf from "../../Nisha_Resume.pdf";
import projUiux from "@/assets/project-uiux.jpg";
import projDashboard from "@/assets/project-dashboard.jpg";
import projFlutter from "@/assets/project-flutter.jpg";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* ---------------- Loader ---------------- */
function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 1800;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 350);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-mesh"
    >
      {/* sparkles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-white/80 animate-sparkle"
          style={{
            top: `${(i * 53) % 100}%`,
            left: `${(i * 37) % 100}%`,
            animationDelay: `${i * 0.15}s`,
            boxShadow: "0 0 10px rgba(255,255,255,0.9)",
          }}
        />
      ))}
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="font-display text-7xl md:text-8xl text-gradient-brand"
        >
          Nisha
        </motion.div>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-3 text-sm tracking-[0.35em] uppercase text-muted-foreground"
        >
          Designing Experiences
        </motion.p>
        <div className="mt-8 h-[3px] w-64 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-brand transition-[width] duration-100 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-3 text-xs tabular-nums text-muted-foreground">{pct}%</div>
      </div>
    </motion.div>
  );
}

/* ---------------- Cursor Glow ---------------- */
function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!ref.current) return;
      ref.current.style.transform = `translate3d(${e.clientX - 200}px, ${e.clientY - 200}px, 0)`;
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[400px] w-[400px] rounded-full opacity-40 blur-3xl"
      style={{ background: "radial-gradient(circle, rgba(168,85,247,0.35), transparent 60%)" }}
    />
  );
}

/* ---------------- Nav ---------------- */
const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#analytics", label: "Analytics" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all ${
          scrolled ? "glass-strong shadow-soft" : "glass"
        }`}
      >
        <a href="#top" className="flex items-center gap-2 pl-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-brand text-white text-sm font-semibold shadow-glow">
            N
          </span>
          <span className="font-display text-lg">Nisha</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden rounded-full bg-gradient-brand px-4 py-2 text-sm font-medium text-white shadow-glow md:inline-flex"
        >
          Let's talk
        </a>
        <button
          className="md:hidden rounded-full glass px-3 py-2 text-sm"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-16 mx-4 w-[calc(100%-2rem)] max-w-5xl md:hidden"
          >
            <ul className="glass-strong flex flex-col gap-1 p-3">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm hover:bg-white/10"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------- Reveal helper ---------------- */
function Reveal({ children, delay = 0, y = 24 }: { children: ReactNode; delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <Reveal>
        <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <Sparkles className="h-3 w-3 text-primary" />
          {eyebrow}
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-5 font-display text-4xl md:text-5xl text-gradient">{title}</h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-muted-foreground">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-mesh pt-32">
      {/* floating blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-float-slow" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-secondary/25 blur-3xl animate-float-slower" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent/25 blur-3xl animate-float-slow" />
      </div>
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-24 lg:grid-cols-2">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available for internships & freelance
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] md:text-7xl">
              Hi, I'm <span className="text-gradient-brand">Nisha</span>{" "}
              <span className="inline-block"></span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg md:text-xl text-muted-foreground">
              UI/UX Designer <span className="text-foreground/60">·</span> Data Analyst
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              I craft intuitive digital experiences backed by user research and
              transform raw data into meaningful business insights — with a soft
              spot for beautiful, human-centered design.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-white shadow-glow transition hover:scale-[1.03]"
              >
                <Heart className="h-4 w-4" /> View My Work
              </a>
              <a
                href={resumePdf}
                download
                className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium transition hover:bg-white/10"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span>Figma</span>
              <span>·</span>
              <span>Power BI</span>
              <span>·</span>
              <span>FlutterFlow</span>
              <span>·</span>
              <span>SQL</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} y={0}>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-6 rounded-full bg-gradient-brand opacity-30 blur-3xl" />
            <motion.img
              src={heroOrb}
              alt="Iridescent glass orb"
              width={1024}
              height={1024}
              className="relative z-10 h-full w-full object-contain drop-shadow-[0_30px_60px_rgba(168,85,247,0.35)]"
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* orbiting sparkle */}
            <div className="absolute inset-0 animate-spin-slow">
              <span className="absolute left-1/2 top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
const timeline = [
  { year: "2022 — 2026", title: "B.E. Computer Science", place: "Anna University" },
  { year: "2024", title: "UI/UX Design Intern", place: "Product studio" },
  { year: "2024", title: "Power BI Analytics Intern", place: "Data team" },
  { year: "2023", title: "Graphic Design Intern", place: "Creative agency" },
  { year: "2023 — 2025", title: "National Hackathons", place: "Multiple finalist runs" },
];

function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="About" title="A little story about me" />
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[380px_1fr]">
          <Reveal>
            <div className="group relative mx-auto w-full max-w-xs">
              <div className="absolute -inset-2 rounded-[2rem] bg-gradient-brand opacity-40 blur-2xl transition group-hover:opacity-70" />
              <div className="relative overflow-hidden rounded-[2rem] glass-strong p-1">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/40">
                  <img
                    src={portrait}
                    alt="Nisha portrait"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl glass px-3 py-2 text-xs">
                    <div className="font-medium">Nisha Elumalaiyan</div>
                    <div className="text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> Tamil Nadu, India
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal>
              <p className="text-lg leading-relaxed text-foreground/90">
                I'm a curious designer who believes the best products are born
                from empathy and evidence. My days move between{" "}
                <span className="text-gradient-brand font-medium">Figma canvases</span>{" "}
                — sketching flows and prototypes — and{" "}
                <span className="text-gradient-brand font-medium">Power BI dashboards</span>{" "}
                where numbers turn into stories.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="leading-relaxed text-muted-foreground">
                I love the small moments in a product: a considered micro-interaction,
                a chart that reveals a hidden pattern, a form that just feels right.
                My north star is creating experiences that are calm, clear, and quietly delightful.
              </p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {timeline.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.05}>
                  <div className="glass group flex items-start gap-4 p-5 transition hover:bg-white/10">
                    <div className="mt-1 h-2 w-2 rounded-full bg-gradient-brand shadow-glow" />
                    <div className="flex-1">
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">
                        {t.year}
                      </div>
                      <div className="mt-1 font-medium">{t.title}</div>
                      <div className="text-sm text-muted-foreground">{t.place}</div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Skills ---------------- */
const skillGroups = [
  {
    icon: Palette,
    label: "UI/UX Design",
    items: ["Figma", "User Research", "Wireframing", "Prototyping", "Design Systems", "Usability Testing"],
  },
  {
    icon: BarChart3,
    label: "Data Analytics",
    items: ["Power BI", "Data Visualization", "Dashboard Design", "KPI Analysis", "Data Cleaning", "Excel"],
  },
  {
    icon: Code2,
    label: "Supporting",
    items: ["FlutterFlow", "Python", "Java", "SQL", "Canva", "HTML / CSS"],
  },
];

function Skills() {
  return (
    <section id="skills" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Skills"
          title="A toolkit for design & data"
          sub="Things I reach for when I'm shaping ideas into shipped experiences."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.08}>
              <div className="group relative h-full glass p-7 transition hover:-translate-y-1 hover:bg-white/10 hover:shadow-glow">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-glow">
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl">{g.label}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-foreground/85 transition group-hover:border-white/20"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */
const projects = [
  {
    tag: "UI/UX Case Study",
    title: "Serene — Mindful habits app",
    desc: "A calming habit tracker built around gentle nudges and beautiful streak visuals.",
    problem: "Users abandon habit apps within two weeks due to overwhelm.",
    solution: "Micro-goals, soft feedback loops and delightful reward states.",
    tools: ["Figma", "Prototyping", "User Research"],
    results: "+38% habit completion rate in usability testing.",
    img: projUiux,
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    tag: "Power BI",
    title: "Retail sales analytics",
    desc: "Interactive dashboard turning 12 months of sales into clear regional insights.",
    problem: "Leadership lacked a single source of truth across stores.",
    solution: "Unified data model, drill-through KPIs and forecast view.",
    tools: ["Power BI", "DAX", "SQL"],
    results: "Cut weekly reporting time by 6 hours.",
    img: projDashboard,
    span: "lg:col-span-2",
  },
  {
    tag: "FlutterFlow",
    title: "PocketPantry mobile app",
    desc: "Grocery + recipe companion designed for busy students.",
    problem: "Wasted groceries and repeated meals mid-semester.",
    solution: "Pantry-aware suggestions with 3-tap logging.",
    tools: ["FlutterFlow", "Figma", "Firebase"],
    results: "Shipped MVP in 4 weeks with 200+ beta users.",
    img: projFlutter,
    span: "lg:col-span-2",
  },
];

function Projects() {
  return (
    <section id="work" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Selected work"
          title="Projects made with care"
          sub="A blend of design case studies and data storytelling."
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:auto-rows-[280px]">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <article className={`group relative h-full overflow-hidden glass-strong transition hover:shadow-glow ${p.span}`}>
                <div className="absolute inset-0">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/10" />
                </div>
                <div className="relative flex h-full flex-col justify-end p-6">
                  <div className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full glass px-2.5 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                    <Sparkles className="h-3 w-3 text-primary" />
                    {p.tag}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl">{p.title}</h3>
                  <p className="mt-2 max-w-lg text-sm text-muted-foreground">{p.desc}</p>
                  <div className="mt-4 grid gap-2 text-xs text-muted-foreground opacity-0 transition-all duration-500 group-hover:opacity-100 md:grid-cols-2">
                    <div><span className="text-foreground/70">Problem · </span>{p.problem}</div>
                    <div><span className="text-foreground/70">Solution · </span>{p.solution}</div>
                    <div><span className="text-foreground/70">Tools · </span>{p.tools.join(", ")}</div>
                    <div><span className="text-foreground/70">Result · </span>{p.results}</div>
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    <button className="inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-3.5 py-1.5 text-xs font-medium text-white shadow-glow">
                      <ExternalLink className="h-3 w-3" /> Live
                    </button>
                    <button className="inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-1.5 text-xs font-medium hover:bg-white/10">
                      Case study
                    </button>
                    <button className="inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-1.5 text-xs font-medium hover:bg-white/10">
                      <Github className="h-3 w-3" /> GitHub
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Analytics ---------------- */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const start = performance.now();
            const dur = 1400;
            const tick = (t: number) => {
              const p = Math.min(1, (t - start) / dur);
              setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

function Analytics() {
  const kpis = [
    { label: "Projects shipped", value: 12, suffix: "+" },
    { label: "Dashboards built", value: 8, suffix: "" },
    { label: "Hackathons", value: 6, suffix: "" },
    { label: "Cups of chai", value: 999, suffix: "+" },
  ];
  const bars = [40, 62, 55, 78, 66, 88, 74, 92];
  return (
    <section id="analytics" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Analytics"
          title="Numbers, gently visualized"
          sub="A quick peek at what my design & data practice looks like."
        />
        <Reveal>
          <div className="glass-strong overflow-hidden p-6 md:p-10">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {kpis.map((k) => (
                <div key={k.label} className="glass p-5">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{k.label}</div>
                  <div className="mt-2 font-display text-4xl text-gradient-brand">
                    <Counter to={k.value} suffix={k.suffix} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="glass p-6 lg:col-span-2">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground">Design output over time</div>
                    <div className="font-display text-2xl">Momentum</div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full glass px-2.5 py-1 text-xs text-emerald-300">
                    ▲ +24%
                  </div>
                </div>
                <div className="flex h-48 items-end gap-3">
                  {bars.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      className="flex-1 rounded-t-lg bg-gradient-to-t from-primary/80 via-secondary/70 to-accent/60"
                    />
                  ))}
                </div>
              </div>
              <div className="glass p-6">
                <div className="text-sm text-muted-foreground">Focus split</div>
                <div className="font-display text-2xl">This year</div>
                <div className="mt-6 space-y-4">
                  {[
                    { l: "UI/UX design", v: 55 },
                    { l: "Data analytics", v: 30 },
                    { l: "Learning & side quests", v: 15 },
                  ].map((row) => (
                    <div key={row.l}>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{row.l}</span>
                        <span className="tabular-nums">{row.v}%</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${row.v}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-brand"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
const processSteps = [
  { n: "01", label: "Research" },
  { n: "02", label: "Empathize" },
  { n: "03", label: "Wireframe" },
  { n: "04", label: "Prototype" },
  { n: "05", label: "Test" },
  { n: "06", label: "Improve" },
];

function Process() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Process" title="How I move from idea to interface" />
        <div className="relative">
          <div className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent md:block" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
            {processSteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="glass relative flex flex-col items-center p-5 text-center">
                  <div className="text-xs tracking-widest text-muted-foreground">{s.n}</div>
                  <div className="mt-2 font-display text-lg">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */
const experiences = [
  {
    role: "UI/UX Design Intern",
    org: "Product Studio",
    time: "2024",
    desc: "Owned research, wireframes and prototypes for two mobile app features. Ran usability tests with 12+ users.",
  },
  {
    role: "Power BI Analytics Intern",
    org: "Data Team",
    time: "2024",
    desc: "Built interactive dashboards on sales & operations data, translating KPIs into actionable stories.",
  },
  {
    role: "Graphic Design Intern",
    org: "Creative Agency",
    time: "2023",
    desc: "Delivered social media systems and event branding across print and digital touch-points.",
  },
];

function Experience() {
  return (
    <section id="experience" className="relative py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader eyebrow="Experience" title="Where I've been learning" />
        <div className="relative">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/50 to-transparent md:block" />
          <div className="space-y-8">
            {experiences.map((e, i) => (
              <Reveal key={e.role} delay={i * 0.08}>
                <div className={`md:grid md:grid-cols-2 md:gap-10 ${i % 2 ? "" : "md:[&>*:first-child]:col-start-2"}`}>
                  <div className={`glass p-6 ${i % 2 === 0 ? "md:text-right" : ""}`}>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{e.time}</div>
                    <div className="mt-1 font-display text-xl">{e.role}</div>
                    <div className="text-sm text-primary">{e.org}</div>
                    <p className="mt-3 text-sm text-muted-foreground">{e.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Certifications & Achievements ---------------- */
const certs = [
  "Microsoft Azure DP-900",
  "IBM Enterprise Design Thinking",
  "Oracle Foundations Associate",
  "Introduction to Artificial Intelligence",
];

const achievements = [
  { icon: Trophy, title: "Gold Medal", sub: "Badminton" },
  { icon: Award, title: "Anna University", sub: "Tournament Winner" },
  { icon: Sparkles, title: "National Hackathons", sub: "Multiple finalist runs" },
  { icon: Brush, title: "Design Recognition", sub: "College showcase" },
];

function Recognitions() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-6xl px-6 space-y-24">
        <div>
          <SectionHeader eyebrow="Certifications" title="Always learning" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {certs.map((c, i) => (
              <Reveal key={c} delay={i * 0.06}>
                <div className="group relative overflow-hidden glass p-6 transition hover:-translate-y-1 hover:bg-white/10 hover:shadow-glow">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand text-white shadow-glow">
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="font-medium">{c}</div>
                  <div className="mt-1 text-xs text-muted-foreground">Verified certificate</div>
                  <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-gradient-brand opacity-0 blur-3xl transition group-hover:opacity-40" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionHeader eyebrow="Achievements" title="Little wins that keep me going" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06}>
                <div className="glass p-6 text-center transition hover:-translate-y-1 hover:shadow-glow">
                  <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-glow">
                    <a.icon className="h-5 w-5" />
                  </div>
                  <div className="font-display text-lg">{a.title}</div>
                  <div className="text-sm text-muted-foreground">{a.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's create something together"
          sub="Have a project, an internship, or just a friendly hello? My inbox is open."
        />
        <Reveal>
          <div className="glass-strong grid gap-8 p-8 md:grid-cols-[1fr_1.2fr] md:p-10">
            <div className="space-y-5">
              <div className="font-display text-2xl">Contact me</div>
              <p className="text-sm text-muted-foreground">
                I usually reply within a day. For quicker chats, find me on LinkedIn.
              </p>
              <div className="space-y-3 text-sm">
                <a href="mailto:hello@nisha.design" className="flex items-center gap-3 rounded-xl glass px-4 py-3 transition hover:bg-white/10">
                  <Mail className="h-4 w-4 text-primary" />
                  hello@nisha.design
                </a>
                <a href="#" className="flex items-center gap-3 rounded-xl glass px-4 py-3 transition hover:bg-white/10">
                  <Linkedin className="h-4 w-4 text-primary" />
                  linkedin.com/in/nisha
                </a>
                <a href="#" className="flex items-center gap-3 rounded-xl glass px-4 py-3 transition hover:bg-white/10">
                  <Github className="h-4 w-4 text-primary" />
                  github.com/nisha
                </a>
                <a href="#" className="flex items-center gap-3 rounded-xl glass px-4 py-3 transition hover:bg-white/10">
                  <Figma className="h-4 w-4 text-primary" />
                  Figma community
                </a>
              </div>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-4"
            >
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Name</label>
                <input
                  required
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
                <input
                  required
                  type="email"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-muted-foreground">Message</label>
                <textarea
                  required
                  rows={4}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:bg-white/10"
                  placeholder="Tell me a little about your project…"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-medium text-white shadow-glow transition hover:scale-[1.03]"
                >
                  <Send className="h-4 w-4" /> {sent ? "Sent — talk soon!" : "Send message"}
                </button>
                <a
                  href={resumePdf}
                  download
                  className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-medium hover:bg-white/10"
                >
                  <Download className="h-4 w-4" /> Resume
                </a>
              </div>
            </form>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-10 text-center font-display text-xl text-gradient">
            "Let's create thoughtful digital experiences together."
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-brand text-white text-sm font-semibold shadow-glow">
            N
          </span>
          <div>
            <div className="font-display">Nisha Elumalaiyan</div>
            <div className="text-xs text-muted-foreground">Design with empathy. Build with purpose.</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {[Linkedin, Github, Mail, Figma].map((Icon, i) => (
            <a key={i} href="#" className="inline-flex h-9 w-9 items-center justify-center rounded-full glass transition hover:bg-white/10">
              <Icon className="h-4 w-4" />
            </a>
          ))}
          <a href="#top" className="ml-2 rounded-full bg-gradient-brand px-4 py-2 text-xs font-medium text-white shadow-glow">
            Back to top ↑
          </a>
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Nisha Elumalaiyan · Crafted with care.
      </div>
    </footer>
  );
}

/* ---------------- Scroll progress ---------------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  const opacity = useTransform(scrollYProgress, [0, 0.02, 1], [0, 1, 1]);
  return (
    <motion.div
      style={{ scaleX, opacity, transformOrigin: "0% 50%" }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-brand"
    />
  );
}

/* ---------------- Root Portfolio ---------------- */
function Portfolio() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) document.body.style.overflow = "";
    else document.body.style.overflow = "hidden";
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-mesh">
      <AnimatePresence>{loading && <Loader onDone={() => setLoading(false)} />}</AnimatePresence>
      <ScrollProgress />
      <CursorGlow />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Analytics />
        <Process />
        <Experience />
        <Recognitions />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
