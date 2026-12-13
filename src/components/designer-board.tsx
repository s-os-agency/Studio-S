import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Crosshair,
  Eye,
  Gem,
  Heart,
  Layers,
  Sparkles,
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";

const STORAGE_KEY = "designer-upgrade-adopted";

const pillars = [
  {
    id: "vision",
    title: "Vision Level",
    line: "From decorating to designing with purpose and impact.",
    note: "Stop filling space. Start deciding what the work must change.",
    Icon: Eye,
  },
  {
    id: "strategy",
    title: "Strategy First",
    line: "Every design solves a problem, delivers value, and drives results.",
    note: "A layout is an argument. If it cannot name the result, it is decoration.",
    Icon: Crosshair,
  },
  {
    id: "systems",
    title: "System Thinking",
    line: "Consistent, scalable, and future-proof design systems.",
    note: "One standard, repeated with discipline, outlasts a hundred one-off screens.",
    Icon: Layers,
  },
  {
    id: "mastery",
    title: "AI + Human Mastery",
    line: "The perfect blend of creative intuition and intelligent tools.",
    note: "Tools accelerate. Taste decides. The upgrade is knowing which is which.",
    Icon: Sparkles,
  },
  {
    id: "experience",
    title: "Experience Design",
    line: "Design that feels, connects, and leaves a lasting impression.",
    note: "People remember the feeling of being understood, not the gradient.",
    Icon: Heart,
  },
  {
    id: "details",
    title: "Details That Matter",
    line: "Precision in every pixel. Excellence in every touch.",
    note: "The last two percent is where a standard becomes a signature.",
    Icon: Gem,
  },
] as const;

const outcomes = [
  "Designs that stand out and stand the test of time.",
  "Stronger brand presence and recognition.",
  "Better user experience and engagement.",
  "Higher conversions and measurable impact.",
  "A design ecosystem that grows with you.",
];

const beforeSeries = [
  { m: "01", v: 22 },
  { m: "02", v: 28 },
  { m: "03", v: 24 },
  { m: "04", v: 31 },
  { m: "05", v: 29 },
  { m: "06", v: 36 },
  { m: "07", v: 34 },
  { m: "08", v: 41 },
];

const afterSeries = [
  { m: "01", v: 38 },
  { m: "02", v: 46 },
  { m: "03", v: 52 },
  { m: "04", v: 61 },
  { m: "05", v: 74 },
  { m: "06", v: 88 },
  { m: "07", v: 104 },
  { m: "08", v: 120 },
];

const metrics = {
  before: [
    { k: "48", l: "Reach" },
    { k: "61%", l: "Clarity" },
    { k: "40+", l: "Assets" },
    { k: "9–5", l: "Cadence" },
  ],
  after: [
    { k: "120", l: "Reach" },
    { k: "98%", l: "Clarity" },
    { k: "320+", l: "Assets" },
    { k: "24/7", l: "Cadence" },
  ],
};

function readAdopted(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function DesignerBoard() {
  const [active, setActive] = useState<(typeof pillars)[number]["id"]>("vision");
  const [mode, setMode] = useState<"before" | "after">("after");
  const [adopted, setAdopted] = useState<string[]>([]);

  useEffect(() => {
    setAdopted(readAdopted());
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(adopted));
  }, [adopted]);

  const pillar = pillars.find((item) => item.id === active) ?? pillars[0];
  const series = mode === "after" ? afterSeries : beforeSeries;
  const stats = metrics[mode];
  const complete = adopted.length === outcomes.length;

  const progress = useMemo(
    () => Math.round((adopted.length / outcomes.length) * 100),
    [adopted.length],
  );

  function toggle(item: string) {
    setAdopted((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item],
    );
  }

  function applyUpgrade() {
    setAdopted([...outcomes]);
    setMode("after");
    document.getElementById("outcome")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-stage px-3 py-4 text-ivory sm:px-6 sm:py-8">
      <article className="board-shadow mx-auto w-full max-w-5xl bg-ink px-4 py-5 sm:px-8 sm:py-8">
        <header className="rise flex items-center gap-3">
          <p className="kicker shrink-0">The Designer of Designers</p>
          <span className="h-px flex-1 bg-gold/40" />
          <p className="kicker shrink-0">Upgrade 1.0</p>
        </header>

        <nav className="rise rise-2 sticky top-0 z-10 -mx-4 mt-5 flex gap-2 overflow-x-auto bg-ink/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
          {[
            ["brief", "Brief"],
            ["upgraded", "Upgraded"],
            ["studio", "Studio"],
            ["outcome", "Outcome"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="kicker inline-flex min-h-11 shrink-0 items-center border border-gold/30 px-4 transition-colors duration-200 hover:border-gold hover:bg-gold/10"
            >
              {label}
            </a>
          ))}
        </nav>

        <section id="brief" className="scroll-mt-16 mt-2 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div className="rise rise-2">
            <p className="font-display text-5xl leading-none text-gold italic sm:text-6xl">
              S <span className="not-italic font-light">/</span>
            </p>
            <h1 className="mt-5 font-display text-5xl leading-display font-medium tracking-wide text-gold sm:text-6xl">
              Designer
              <br />
              of Designers
            </h1>
            <p className="kicker mt-4">Upgrade</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed font-light text-mist">
              A higher standard. A new mindset. An upgrade that transforms how design is imagined,
              crafted, and experienced.
            </p>
            <span className="mt-6 block font-display text-3xl text-gold/80">/</span>
            <button
              type="button"
              onClick={applyUpgrade}
              className="mt-6 inline-flex min-h-11 items-center bg-gold px-5 text-sm font-medium tracking-wide text-ink transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              {complete ? "Upgrade applied" : "Apply the upgrade"}
            </button>
          </div>

          <div className="foil rise rise-3 relative min-h-72 overflow-hidden border border-gold/25 p-8 sm:min-h-80">
            <div className="absolute inset-6 border border-gold/15" />
            <div className="relative flex h-full min-h-64 flex-col items-center justify-center text-center">
              <p className="font-display text-7xl text-gold italic sm:text-8xl">S</p>
              <p className="kicker mt-2 max-w-48">Designer of Designers</p>
              <span className="mt-4 block h-8 w-px bg-gold/70" />
            </div>
          </div>
        </section>

        <section id="upgraded" className="scroll-mt-16 mt-12">
          <div className="flex items-center gap-3">
            <h2 className="kicker shrink-0">What’s upgraded</h2>
            <span className="h-px flex-1 bg-gold/40" />
          </div>
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <ul className="grid gap-1">
              {pillars.map((item) => {
                const selected = item.id === active;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActive(item.id)}
                      className={
                        "flex w-full min-h-11 items-start gap-3 px-2 py-3 text-left transition-colors duration-200 " +
                        (selected ? "bg-gold/10" : "hover:bg-ivory/5")
                      }
                    >
                      <item.Icon className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.25} />
                      <span>
                        <span className="kicker block tracking-widest">{item.title}</span>
                        <span className="mt-1 block text-sm font-light text-mist">{item.line}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <aside className="border border-gold/30 p-5">
              <p className="kicker">{pillar.title}</p>
              <p className="mt-4 font-display text-3xl leading-snug text-ivory">{pillar.note}</p>
              <p className="mt-4 text-sm font-light text-mist">{pillar.line}</p>
            </aside>
          </div>
        </section>

        <section id="studio" className="scroll-mt-16 mt-12 grid gap-4 lg:grid-cols-2">
          <div className="border border-gold/25 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-lg text-gold italic">S</p>
              <div className="flex border border-gold/30">
                {(["before", "after"] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={mode === value}
                    onClick={() => setMode(value)}
                    className={
                      "min-h-11 px-3 text-xs tracking-widest uppercase transition-colors duration-200 " +
                      (mode === value ? "bg-gold text-ink" : "text-gold")
                    }
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-4 gap-2">
              {stats.map((stat) => (
                <div key={stat.l}>
                  <dt className="kicker">{stat.l}</dt>
                  <dd className="font-display text-2xl text-ivory tabular-nums">{stat.k}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 h-28">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={series} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-gold)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="var(--color-gold)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="v"
                    stroke="var(--color-gold)"
                    fill="url(#goldFill)"
                    strokeWidth={1.5}
                    dot={false}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex flex-col justify-between border border-gold/25 p-5">
            <div>
              <p className="kicker">Studio</p>
              <h2 className="mt-3 font-display text-4xl leading-display text-ivory">
                Design that defines the future
              </h2>
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <p className="max-w-48 text-sm font-light text-mist">
                {mode === "after"
                  ? "Purpose, system, and detail — measured, not guessed."
                  : "Decoration without a standard. Pretty, and forgettable."}
              </p>
              <div className="orb size-24 shrink-0 rounded-full sm:size-28" />
            </div>
          </div>
        </section>

        <section id="outcome" className="scroll-mt-16 mt-12 grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="kicker shrink-0">The outcome</h2>
              <span className="h-px flex-1 bg-gold/40" />
              <p className="kicker tabular-nums">{progress}%</p>
            </div>
            <ul className="mt-4">
              {outcomes.map((item) => {
                const on = adopted.includes(item);
                return (
                  <li key={item}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(item)}
                      className="flex w-full min-h-11 items-center gap-3 py-2 text-left"
                    >
                      <span
                        className={
                          "flex size-5 shrink-0 items-center justify-center rounded-full border " +
                          (on ? "border-gold bg-gold text-ink" : "border-gold/50 text-transparent")
                        }
                      >
                        <Check className="size-3" strokeWidth={2} />
                      </span>
                      <span className={"text-sm font-light " + (on ? "text-ivory" : "text-mist")}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <blockquote className="flex flex-col justify-between border border-gold/40 p-5">
            <p className="font-display text-2xl leading-snug text-ivory sm:text-3xl">
              “We don’t just design. We design credibility, experiences, and the future.”
            </p>
            <p className="mt-6 self-end font-display text-2xl text-gold italic">S /</p>
          </blockquote>
        </section>

        <footer className="mt-10 flex items-center gap-3">
          <span className="h-px flex-1 bg-gold/40" />
          <p className="kicker text-center">Designed to inspire. Built to lead.</p>
          <span className="h-px flex-1 bg-gold/40" />
        </footer>
      </article>
    </div>
  );
}
