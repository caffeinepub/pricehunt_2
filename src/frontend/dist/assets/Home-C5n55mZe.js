import { c as createLucideIcon, u as useNavigate, r as reactExports, a as useFeaturedProducts, b as useAuth, j as jsxRuntimeExports, S as Search, B as Button, H as Heart, L as LoginButton } from "./index-BNJFHAVt.js";
import { L as LoadingGrid } from "./LoadingGrid-IfJ2jVuM.js";
import { F as Flame, P as ProductCard } from "./ProductCard-Ci-L37hk.js";
import { m as motion } from "./index-Dx184KWE.js";
import { A as ArrowRight } from "./arrow-right-CgY1B-3L.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
];
const IndianRupee = createLucideIcon("indian-rupee", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7", key: "ztvudi" }],
  ["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", key: "1b2hhj" }],
  ["path", { d: "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4", key: "2ebpfo" }],
  ["path", { d: "M2 7h20", key: "1fcdvo" }],
  [
    "path",
    {
      d: "M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",
      key: "6c3vgh"
    }
  ]
];
const Store = createLucideIcon("store", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const TRENDING_SEARCHES = [
  "Sony WH-1000XM5",
  "iPhone 15 Pro",
  "Samsung Galaxy S24",
  "Nike Air Max",
  "Instant Pot"
];
const STATS = [
  { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { className: "w-5 h-5" }), value: "50+", label: "Retailers" },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-5 h-5" }),
    value: "10M+",
    label: "Products"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5" }),
    value: "40%",
    label: "Avg. Savings"
  }
];
const RETAILERS = [
  { name: "Amazon", color: "oklch(0.72 0.14 55)" },
  { name: "Flipkart", color: "oklch(0.55 0.18 260)" },
  { name: "Myntra", color: "oklch(0.55 0.2 330)" },
  { name: "Croma", color: "oklch(0.52 0.18 152)" },
  { name: "Meesho", color: "oklch(0.55 0.2 300)" },
  { name: "Reliance Digital", color: "oklch(0.55 0.22 25)" }
];
const FEATURES = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-6 h-6" }),
    iconBg: "linear-gradient(135deg, oklch(0.75 0.16 95) 0%, oklch(0.72 0.14 55) 100%)",
    title: "Real-time prices",
    desc: "Live prices from all major Indian e-commerce platforms updated every hour."
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-6 h-6" }),
    iconBg: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.58 0.2 162) 100%)",
    title: "Maximum savings",
    desc: "We highlight the best deal automatically so you always buy at the lowest price."
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-6 h-6" }),
    iconBg: "linear-gradient(135deg, oklch(0.55 0.18 260) 0%, oklch(0.52 0.16 240) 100%)",
    title: "Trusted & secure",
    desc: "Login with Internet Identity — no passwords, no personal data stored on servers."
  }
];
function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const { data: featured, isLoading } = useFeaturedProducts();
  const { isAuthenticated } = useAuth();
  function handleSearch(e) {
    e.preventDefault();
    if (query.trim()) {
      navigate({ to: "/search", search: { q: query.trim(), category: "" } });
    }
  }
  function handleTrendingClick(term) {
    navigate({ to: "/search", search: { q: term, category: "" } });
  }
  function handleProductClick(id) {
    navigate({ to: "/product/$id", params: { id } });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden",
        style: {
          background: "radial-gradient(ellipse 90% 70% at 50% -5%, oklch(0.52 0.18 152 / 0.22) 0%, transparent 65%), radial-gradient(ellipse 50% 50% at 85% 60%, oklch(0.68 0.16 55 / 0.12) 0%, transparent 60%), oklch(0.11 0.016 260)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none",
              style: {
                background: "oklch(0.52 0.18 152 / 0.12)",
                transform: "translate(-50%, -50%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 right-1/4 w-64 h-64 rounded-full blur-3xl pointer-events-none",
              style: { background: "oklch(0.68 0.16 55 / 0.1)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-16 md:py-24 relative z-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5 },
                className: "text-center max-w-3xl mx-auto",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, scale: 0.9 },
                      animate: { opacity: 1, scale: 1 },
                      transition: { delay: 0.1 },
                      className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-7 border",
                      style: {
                        background: "oklch(0.52 0.18 152 / 0.15)",
                        borderColor: "oklch(0.52 0.18 152 / 0.3)",
                        color: "oklch(0.72 0.16 152)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3.5 h-3.5" }),
                        "Compare prices across 50+ Indian retailers"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight mb-5", children: [
                    "Find the ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "best price" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                    "on anything, instantly"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed font-body", children: "Search any product and compare prices across Amazon, Flipkart, Myntra, Croma, and dozens more — all in one place." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.form,
                    {
                      onSubmit: handleSearch,
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.2, duration: 0.4 },
                      className: "relative max-w-2xl mx-auto",
                      "data-ocid": "hero-search-form",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center rounded-2xl overflow-hidden transition-smooth",
                          style: {
                            background: "oklch(1 0 0 / 0.08)",
                            border: "1px solid oklch(1 0 0 / 0.15)",
                            backdropFilter: "blur(12px)",
                            boxShadow: "0 8px 40px oklch(0 0 0 / 0.3), 0 0 0 1px oklch(1 0 0 / 0.05)"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Search,
                              {
                                className: "w-5 h-5 ml-5 flex-shrink-0",
                                style: { color: "oklch(1 0 0 / 0.5)" }
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "input",
                              {
                                ref: inputRef,
                                type: "search",
                                value: query,
                                onChange: (e) => setQuery(e.target.value),
                                placeholder: "Search for headphones, mobiles, shoes...",
                                className: "search-input-hero flex-1 bg-transparent border-none outline-none px-4 py-4 text-white placeholder-white/40",
                                "data-ocid": "hero-search-input"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              Button,
                              {
                                type: "submit",
                                disabled: !query.trim(),
                                className: "px-6 py-2.5 rounded-xl font-semibold text-sm",
                                style: {
                                  background: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
                                  color: "white",
                                  boxShadow: "0 2px 12px oklch(0.52 0.18 152 / 0.5)",
                                  border: "none"
                                },
                                "data-ocid": "hero-search-submit",
                                children: [
                                  "Search",
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-1.5" })
                                ]
                              }
                            ) })
                          ]
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: { delay: 0.35 },
                      className: "flex flex-wrap items-center justify-center gap-2 mt-5",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-white/40 flex items-center gap-1.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5" }),
                          "Trending:"
                        ] }),
                        TRENDING_SEARCHES.map((term) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => handleTrendingClick(term),
                            className: "text-xs px-3 py-1 rounded-full border transition-smooth hover:scale-105",
                            style: {
                              background: "oklch(1 0 0 / 0.06)",
                              borderColor: "oklch(1 0 0 / 0.15)",
                              color: "oklch(1 0 0 / 0.65)"
                            },
                            "data-ocid": `trending-${term.replace(/\s+/g, "-").toLowerCase()}`,
                            children: term
                          },
                          term
                        ))
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.4, duration: 0.4 },
                className: "flex items-center justify-center gap-8 md:gap-14 mt-14",
                children: STATS.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 10 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.45 + i * 0.08 },
                    className: "flex flex-col items-center gap-1 text-center",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-10 h-10 rounded-xl flex items-center justify-center mb-1",
                          style: {
                            background: "oklch(1 0 0 / 0.08)",
                            border: "1px solid oklch(1 0 0 / 0.12)",
                            color: "oklch(0.72 0.16 152)"
                          },
                          children: stat.icon
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xl text-white", children: stat.value }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/45 font-medium", children: stat.label })
                    ]
                  },
                  stat.label
                ))
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/50 border-b border-border py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-3 md:gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wider", children: "Prices from" }),
      RETAILERS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card transition-smooth hover-lift",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-2 h-2 rounded-full",
                style: { background: r.color }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: r.name })
          ]
        },
        r.name
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground px-2 py-1 rounded-full bg-muted border border-dashed border-border", children: "+ 44 more" })
    ] }) }) }),
    !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.section,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.1 },
        className: "relative overflow-hidden border-b border-border",
        style: {
          background: "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.1) 0%, oklch(0.68 0.16 55 / 0.06) 100%)"
        },
        "data-ocid": "signin-prompt-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: {
                background: "radial-gradient(ellipse 50% 120% at 0% 50%, oklch(0.52 0.18 152 / 0.08) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-4 relative", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.60 0.18 162) 100%)",
                    boxShadow: "0 2px 10px oklch(0.52 0.18 152 / 0.35)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-4 h-4 text-white" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm leading-tight", children: "Sign in to save products & track prices" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: "Add items to your wishlist and get notified on price drops — free, no password needed." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              LoginButton,
              {
                variant: "prominent",
                size: "sm",
                showLabel: true,
                className: "flex-shrink-0 font-semibold px-5"
              }
            )
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "flex items-end justify-between mb-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-1 h-6 rounded-full",
                    style: {
                      background: "linear-gradient(180deg, oklch(0.52 0.18 152) 0%, oklch(0.68 0.16 55) 100%)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-primary", children: "Hot deals" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title", children: "Popular right now" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Top products with the best deals today" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => navigate({ to: "/search", search: { q: "", category: "" } }),
                className: "hidden sm:flex items-center gap-1.5 hover:border-primary/50 hover:text-primary transition-smooth",
                "data-ocid": "view-all-products-btn",
                children: [
                  "View all",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingGrid, { count: 6 }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-grid", children: (featured ?? []).map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.07, duration: 0.35 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProductCard,
            {
              product,
              onClick: () => handleProductClick(product.id),
              isLowestPrice: i === 0
            }
          )
        },
        product.id
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mt-8 sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          onClick: () => navigate({ to: "/search", search: { q: "", category: "" } }),
          className: "w-full max-w-xs",
          "data-ocid": "view-all-mobile-btn",
          children: [
            "View all products",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5 ml-1" })
          ]
        }
      ) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-14 border-t border-border",
        style: {
          background: "linear-gradient(180deg, oklch(0.96 0.008 260) 0%, oklch(0.98 0.005 260) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: true },
              className: "text-center mb-10",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-2", children: "Why PriceHunt?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-md mx-auto", children: "The smartest way to shop online in India." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-6", children: FEATURES.map((feat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 14 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              className: "flex flex-col items-start gap-4 p-6 bg-card rounded-2xl border border-border hover-lift",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "p-3 rounded-xl text-white",
                    style: { background: feat.iconBg },
                    children: feat.icon
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "subsection-title mb-1.5", children: feat.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: feat.desc })
                ] })
              ]
            },
            feat.title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        transition: { duration: 0.4 },
        className: "relative overflow-hidden rounded-2xl px-8 py-10 text-center",
        style: {
          background: "linear-gradient(135deg, oklch(0.11 0.016 260) 0%, oklch(0.16 0.02 260) 100%)",
          border: "1px solid oklch(1 0 0 / 0.08)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: {
                background: "radial-gradient(ellipse 60% 80% at 50% 50%, oklch(0.52 0.18 152 / 0.12) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl md:text-3xl font-bold text-white mb-3 relative", children: "Start saving money today" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/55 text-sm mb-6 relative max-w-md mx-auto", children: "Search any product and instantly find the best price across all major Indian platforms." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => {
                var _a;
                (_a = inputRef.current) == null ? void 0 : _a.focus();
                window.scrollTo({ top: 0, behavior: "smooth" });
              },
              className: "relative text-white font-semibold px-8 py-3 rounded-xl",
              style: {
                background: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.68 0.16 55) 100%)",
                boxShadow: "0 4px 20px oklch(0.52 0.18 152 / 0.4)",
                border: "none"
              },
              "data-ocid": "cta-start-search-btn",
              children: [
                "Search now",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-1.5" })
              ]
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  Home as default
};
