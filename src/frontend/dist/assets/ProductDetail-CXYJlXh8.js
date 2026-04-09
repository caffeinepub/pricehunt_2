import { c as createLucideIcon, g as useParams, u as useNavigate, b as useAuth, h as useProduct, i as useIsInWishlist, k as useAddToWishlist, l as useRemoveFromWishlist, j as jsxRuntimeExports, B as Button, m as motion, n as Badge, H as Heart, o as cn } from "./index-C5ujSOpg.js";
import { S as Skeleton } from "./skeleton-BnhMSuRu.js";
import { g as getLowestPrice, S as Star, f as formatPrice, E as ExternalLink } from "./index-ciHoIFg-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506"
    }
  ]
];
const ShoppingCart = createLucideIcon("shopping-cart", __iconNode);
function RetailerRow({
  name,
  price,
  currency,
  url,
  availability,
  isLowest,
  rank
}) {
  const inStock = availability.toLowerCase().includes("stock") || availability === "In Stock";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -8 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: rank * 0.05 },
      className: cn(
        "flex items-center gap-3 md:gap-4 rounded-xl px-4 py-3.5 transition-smooth",
        isLowest ? "retailer-row-best" : "border border-transparent hover:bg-muted/25 hover:border-border"
      ),
      "data-ocid": `retailer-row-${name.toLowerCase().replace(/\s+/g, "-")}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0",
              isLowest ? "text-white" : "bg-muted/60 text-muted-foreground"
            ),
            style: isLowest ? {
              background: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)"
            } : {},
            children: isLowest ? /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "w-3 h-3" }) : rank + 1
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground", children: name }),
            isLowest && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "best-deal-badge", children: "Best Price" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 mt-0.5", children: inStock ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-primary flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3" }),
            " In Stock"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3" }),
            " ",
            availability
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: cn(
              "font-display font-bold text-lg flex-shrink-0",
              isLowest ? "price-highlight-accent" : "text-foreground"
            ),
            children: formatPrice(price, currency)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: url,
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (e) => e.stopPropagation(),
            className: cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-smooth flex-shrink-0",
              isLowest ? "text-white hover:opacity-90 hover:shadow-accent" : "bg-muted text-foreground hover:bg-muted/70 border border-border"
            ),
            style: isLowest ? {
              background: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
              boxShadow: "0 2px 10px oklch(0.52 0.18 152 / 0.3)"
            } : {},
            "data-ocid": `buy-btn-${name.toLowerCase().replace(/\s+/g, "-")}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-3.5 h-3.5" }),
              "Buy",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" })
            ]
          }
        )
      ]
    }
  );
}
function ProductDetail() {
  var _a;
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const { data: product, isLoading } = useProduct(id);
  const { data: isWishlisted } = useIsInWishlist(id, isAuthenticated);
  const addMutation = useAddToWishlist();
  const removeMutation = useRemoveFromWishlist();
  const lowest = product ? getLowestPrice(product) : null;
  function handleWishlistToggle() {
    if (!isAuthenticated) {
      login();
      return;
    }
    if (isWishlisted) {
      removeMutation.mutate(id);
    } else {
      addMutation.mutate(id);
    }
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48 mb-6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-80 rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-3/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-xl" })
        ] })
      ] })
    ] });
  }
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "container mx-auto px-4 py-20 text-center",
        "data-ocid": "product-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5",
              style: {
                background: "linear-gradient(135deg, oklch(0.94 0.008 260) 0%, oklch(0.92 0.012 260) 100%)",
                border: "1px solid oklch(var(--border))"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-9 h-9 text-muted-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-2", children: "Product not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "This product may have been removed or the link is invalid." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: () => navigate({ to: "/" }), "data-ocid": "go-home-btn", children: "Go to Homepage" })
        ]
      }
    );
  }
  const sorted = [...product.retailerPrices].sort((a, b) => a.price - b.price);
  const highestPrice = ((_a = sorted[sorted.length - 1]) == null ? void 0 : _a.price) ?? 0;
  const savings = lowest ? highestPrice - lowest.price : 0;
  const savingsPct = highestPrice > 0 && savings > 0 ? Math.round(savings / highestPrice * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "border-b border-border",
        style: {
          background: "linear-gradient(135deg, oklch(0.97 0.008 260) 0%, oklch(0.975 0.012 152 / 0.2) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => navigate({ to: -1 }),
            className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth",
            "data-ocid": "back-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              "Back to results"
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8 mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -16 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.4 },
            className: "rounded-2xl overflow-hidden bg-muted/20 border border-border relative group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.image,
                  alt: product.name,
                  className: "w-full h-80 md:h-96 object-cover transition-smooth group-hover:scale-102",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none",
                  style: {
                    background: "linear-gradient(180deg, transparent 50%, oklch(0.52 0.18 152 / 0.08) 100%)"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 16 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.4, delay: 0.1 },
            className: "flex flex-col gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "mb-2.5 text-xs font-medium", children: product.category }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl md:text-3xl font-bold text-foreground leading-tight", children: product.name })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg",
                    style: {
                      background: "linear-gradient(135deg, oklch(0.68 0.16 55 / 0.12) 0%, oklch(0.68 0.16 55 / 0.06) 100%)",
                      border: "1px solid oklch(0.68 0.16 55 / 0.25)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-accent text-accent" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-foreground", children: product.rating.toFixed(1) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                  product.reviewCount.toLocaleString("en-IN"),
                  " reviews"
                ] }),
                savingsPct > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "savings-badge", children: [
                  "Save ",
                  savingsPct,
                  "%"
                ] })
              ] }),
              lowest && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-5 rounded-2xl",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.08) 0%, oklch(0.52 0.18 152 / 0.03) 100%)",
                    border: "1px solid oklch(0.52 0.18 152 / 0.2)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1.5 font-medium uppercase tracking-wide", children: "Best available price" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-4xl font-bold price-highlight-accent mb-1", children: formatPrice(lowest.price) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                      "at",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary", children: lowest.name })
                    ] }),
                    savings > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
                      "You save",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent", children: formatPrice(savings) }),
                      " ",
                      "vs highest price"
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: product.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-1", children: [
                lowest && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: lowest.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm text-white transition-smooth hover:opacity-90",
                    style: {
                      background: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
                      boxShadow: "0 4px 16px oklch(0.52 0.18 152 / 0.35)"
                    },
                    "data-ocid": "buy-best-price-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4" }),
                      "Buy at ",
                      lowest.name,
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    onClick: handleWishlistToggle,
                    "aria-label": isWishlisted ? "Remove from wishlist" : "Add to wishlist",
                    className: cn(
                      "h-12 w-12 flex-shrink-0 rounded-xl border-2 transition-smooth",
                      isWishlisted && "border-primary/50 bg-primary/5"
                    ),
                    "data-ocid": "product-wishlist-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Heart,
                      {
                        className: cn(
                          "w-5 h-5",
                          isWishlisted ? "wishlist-icon-filled" : ""
                        )
                      }
                    )
                  }
                )
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.3 },
          className: "bg-card rounded-2xl border border-border overflow-hidden",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "px-5 py-4 border-b border-border",
                style: {
                  background: "linear-gradient(135deg, oklch(0.97 0.008 260) 0%, oklch(0.975 0.01 152 / 0.15) 100%)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-bold text-foreground", children: [
                    "Price comparison across ",
                    sorted.length,
                    " platforms"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: 'Prices update periodically. Click "Buy" to check live price at the retailer.' })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", "data-ocid": "price-comparison-table", children: sorted.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              RetailerRow,
              {
                ...r,
                isLowest: r.name === (lowest == null ? void 0 : lowest.name),
                rank: i
              },
              r.name
            )) })
          ]
        }
      ),
      lowest && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "fixed bottom-0 left-0 right-0 p-4 md:hidden z-50",
          style: {
            background: "oklch(var(--card) / 0.95)",
            backdropFilter: "blur(12px)",
            borderTop: "1px solid oklch(var(--border))",
            boxShadow: "0 -4px 20px oklch(0 0 0 / 0.1)"
          },
          "data-ocid": "mobile-sticky-cta",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: lowest.url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm text-white",
              style: {
                background: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
                boxShadow: "0 4px 16px oklch(0.52 0.18 152 / 0.4)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4" }),
                "Buy at Lowest Price — ",
                formatPrice(lowest.price),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        }
      )
    ] })
  ] });
}
export {
  ProductDetail as default
};
