import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Gem, c as Check, i as Heart, n as Sparkles, o as Eye, r as Layers, s as Crosshair } from "../_libs/lucide-react.mjs";
import { n as Area, r as ResponsiveContainer, t as AreaChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DEN6Bep7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "designer-upgrade-adopted";
var pillars = [
	{
		id: "vision",
		title: "Vision Level",
		line: "From decorating to designing with purpose and impact.",
		note: "Stop filling space. Start deciding what the work must change.",
		Icon: Eye
	},
	{
		id: "strategy",
		title: "Strategy First",
		line: "Every design solves a problem, delivers value, and drives results.",
		note: "A layout is an argument. If it cannot name the result, it is decoration.",
		Icon: Crosshair
	},
	{
		id: "systems",
		title: "System Thinking",
		line: "Consistent, scalable, and future-proof design systems.",
		note: "One standard, repeated with discipline, outlasts a hundred one-off screens.",
		Icon: Layers
	},
	{
		id: "mastery",
		title: "AI + Human Mastery",
		line: "The perfect blend of creative intuition and intelligent tools.",
		note: "Tools accelerate. Taste decides. The upgrade is knowing which is which.",
		Icon: Sparkles
	},
	{
		id: "experience",
		title: "Experience Design",
		line: "Design that feels, connects, and leaves a lasting impression.",
		note: "People remember the feeling of being understood, not the gradient.",
		Icon: Heart
	},
	{
		id: "details",
		title: "Details That Matter",
		line: "Precision in every pixel. Excellence in every touch.",
		note: "The last two percent is where a standard becomes a signature.",
		Icon: Gem
	}
];
var outcomes = [
	"Designs that stand out and stand the test of time.",
	"Stronger brand presence and recognition.",
	"Better user experience and engagement.",
	"Higher conversions and measurable impact.",
	"A design ecosystem that grows with you."
];
var beforeSeries = [
	{
		m: "01",
		v: 22
	},
	{
		m: "02",
		v: 28
	},
	{
		m: "03",
		v: 24
	},
	{
		m: "04",
		v: 31
	},
	{
		m: "05",
		v: 29
	},
	{
		m: "06",
		v: 36
	},
	{
		m: "07",
		v: 34
	},
	{
		m: "08",
		v: 41
	}
];
var afterSeries = [
	{
		m: "01",
		v: 38
	},
	{
		m: "02",
		v: 46
	},
	{
		m: "03",
		v: 52
	},
	{
		m: "04",
		v: 61
	},
	{
		m: "05",
		v: 74
	},
	{
		m: "06",
		v: 88
	},
	{
		m: "07",
		v: 104
	},
	{
		m: "08",
		v: 120
	}
];
var metrics = {
	before: [
		{
			k: "48",
			l: "Reach"
		},
		{
			k: "61%",
			l: "Clarity"
		},
		{
			k: "40+",
			l: "Assets"
		},
		{
			k: "9–5",
			l: "Cadence"
		}
	],
	after: [
		{
			k: "120",
			l: "Reach"
		},
		{
			k: "98%",
			l: "Clarity"
		},
		{
			k: "320+",
			l: "Assets"
		},
		{
			k: "24/7",
			l: "Cadence"
		}
	]
};
function readAdopted() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter((item) => typeof item === "string");
	} catch {
		return [];
	}
}
function DesignerBoard() {
	const [active, setActive] = (0, import_react.useState)("vision");
	const [mode, setMode] = (0, import_react.useState)("after");
	const [adopted, setAdopted] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		setAdopted(readAdopted());
	}, []);
	(0, import_react.useEffect)(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(adopted));
	}, [adopted]);
	const pillar = pillars.find((item) => item.id === active) ?? pillars[0];
	const series = mode === "after" ? afterSeries : beforeSeries;
	const stats = metrics[mode];
	const complete = adopted.length === outcomes.length;
	const progress = (0, import_react.useMemo)(() => Math.round(adopted.length / outcomes.length * 100), [adopted.length]);
	function toggle(item) {
		setAdopted((current) => current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]);
	}
	function applyUpgrade() {
		setAdopted([...outcomes]);
		setMode("after");
		document.getElementById("outcome")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-stage px-3 py-4 text-ivory sm:px-6 sm:py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "board-shadow mx-auto w-full max-w-5xl bg-ink px-4 py-5 sm:px-8 sm:py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "rise flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "kicker shrink-0",
							children: "The Designer of Designers"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gold/40" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "kicker shrink-0",
							children: "Upgrade 1.0"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "rise rise-2 sticky top-0 z-10 -mx-4 mt-5 flex gap-2 overflow-x-auto bg-ink/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8",
					children: [
						["brief", "Brief"],
						["upgraded", "Upgraded"],
						["studio", "Studio"],
						["outcome", "Outcome"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `#${id}`,
						className: "kicker inline-flex min-h-11 shrink-0 items-center border border-gold/30 px-4 transition-colors duration-200 hover:border-gold hover:bg-gold/10",
						children: label
					}, id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "brief",
					className: "scroll-mt-16 mt-2 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rise rise-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-5xl leading-none text-gold italic sm:text-6xl",
								children: ["S ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "not-italic font-light",
									children: "/"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-5 font-display text-5xl leading-display font-medium tracking-wide text-gold sm:text-6xl",
								children: [
									"Designer",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"of Designers"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "kicker mt-4",
								children: "Upgrade"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-sm text-sm leading-relaxed font-light text-mist",
								children: "A higher standard. A new mindset. An upgrade that transforms how design is imagined, crafted, and experienced."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-6 block font-display text-3xl text-gold/80",
								children: "/"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: applyUpgrade,
								className: "mt-6 inline-flex min-h-11 items-center bg-gold px-5 text-sm font-medium tracking-wide text-ink transition-transform duration-150 ease-out active:scale-[0.96]",
								children: complete ? "Upgrade applied" : "Apply the upgrade"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "foil rise rise-3 relative min-h-72 overflow-hidden border border-gold/25 p-8 sm:min-h-80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-6 border border-gold/15" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex h-full min-h-64 flex-col items-center justify-center text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-7xl text-gold italic sm:text-8xl",
									children: "S"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "kicker mt-2 max-w-48",
									children: "Designer of Designers"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-4 block h-8 w-px bg-gold/70" })
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "upgraded",
					className: "scroll-mt-16 mt-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "kicker shrink-0",
							children: "What’s upgraded"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gold/40" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid gap-1",
							children: pillars.map((item) => {
								const selected = item.id === active;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": selected,
									onClick: () => setActive(item.id),
									className: "flex w-full min-h-11 items-start gap-3 px-2 py-3 text-left transition-colors duration-200 " + (selected ? "bg-gold/10" : "hover:bg-ivory/5"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.Icon, {
										className: "mt-0.5 size-4 shrink-0 text-gold",
										strokeWidth: 1.25
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "kicker block tracking-widest",
										children: item.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1 block text-sm font-light text-mist",
										children: item.line
									})] })]
								}) }, item.id);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "border border-gold/30 p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "kicker",
									children: pillar.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 font-display text-3xl leading-snug text-ivory",
									children: pillar.note
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm font-light text-mist",
									children: pillar.line
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "studio",
					className: "scroll-mt-16 mt-12 grid gap-4 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border border-gold/25 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-lg text-gold italic",
									children: "S"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex border border-gold/30",
									children: ["before", "after"].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": mode === value,
										onClick: () => setMode(value),
										className: "min-h-11 px-3 text-xs tracking-widest uppercase transition-colors duration-200 " + (mode === value ? "bg-gold text-ink" : "text-gold"),
										children: value
									}, value))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "mt-4 grid grid-cols-4 gap-2",
								children: stats.map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "kicker",
									children: stat.l
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "font-display text-2xl text-ivory tabular-nums",
									children: stat.k
								})] }, stat.l))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 h-28",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
										data: series,
										margin: {
											top: 8,
											right: 0,
											left: 0,
											bottom: 0
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: "goldFill",
											x1: "0",
											y1: "0",
											x2: "0",
											y2: "1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "0%",
												stopColor: "var(--color-gold)",
												stopOpacity: .4
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "100%",
												stopColor: "var(--color-gold)",
												stopOpacity: 0
											})]
										}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
											type: "monotone",
											dataKey: "v",
											stroke: "var(--color-gold)",
											fill: "url(#goldFill)",
											strokeWidth: 1.5,
											dot: false,
											isAnimationActive: false
										})]
									})
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between border border-gold/25 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "kicker",
							children: "Studio"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-4xl leading-display text-ivory",
							children: "Design that defines the future"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex items-end justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-48 text-sm font-light text-mist",
								children: mode === "after" ? "Purpose, system, and detail — measured, not guessed." : "Decoration without a standard. Pretty, and forgettable."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "orb size-24 shrink-0 rounded-full sm:size-28" })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "outcome",
					className: "scroll-mt-16 mt-12 grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "kicker shrink-0",
								children: "The outcome"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gold/40" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "kicker tabular-nums",
								children: [progress, "%"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4",
						children: outcomes.map((item) => {
							const on = adopted.includes(item);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": on,
								onClick: () => toggle(item),
								className: "flex w-full min-h-11 items-center gap-3 py-2 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex size-5 shrink-0 items-center justify-center rounded-full border " + (on ? "border-gold bg-gold text-ink" : "border-gold/50 text-transparent"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										className: "size-3",
										strokeWidth: 2
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-light " + (on ? "text-ivory" : "text-mist"),
									children: item
								})]
							}) }, item);
						})
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
						className: "flex flex-col justify-between border border-gold/40 p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl leading-snug text-ivory sm:text-3xl",
							children: "“We don’t just design. We design credibility, experiences, and the future.”"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 self-end font-display text-2xl text-gold italic",
							children: "S /"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "mt-10 flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gold/40" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "kicker text-center",
							children: "Designed to inspire. Built to lead."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-gold/40" })
					]
				})
			]
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesignerBoard, {});
}
//#endregion
export { Home as component };
