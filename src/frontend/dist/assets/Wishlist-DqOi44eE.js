import { c as createLucideIcon, g as useAuth, j as jsxRuntimeExports, B as Button, L as LogIn, o as useWishlist, H as Heart, u as useNavigate, a as useFeaturedProducts, l as useRemoveFromWishlist, p as ShoppingBag } from "./index-kmUXg3UY.js";
import { S as Skeleton } from "./skeleton-v9j4WhdD.js";
import { a as ProductCardCompact } from "./ProductCard-BUPCSatg.js";
import { m as motion, g as getLowestPrice, f as formatPrice } from "./index-ZFBDMmCJ.js";
import { A as ArrowRight } from "./arrow-right-FdH5HeXN.js";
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function ProtectedRoute({ children }) {
  const { isAuthenticated, isInitializing, login } = useAuth();
  if (isInitializing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm", children: "Checking authentication..." })
    ] }) });
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center min-h-[60vh]",
        "data-ocid": "protected-route-gate",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center max-w-md px-6 py-12 bg-card rounded-xl border border-border shadow-sm animate-fade-in", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-7 h-7 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Login Required" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body text-sm mb-6 leading-relaxed", children: "You need to be logged in to access your wishlist. Login with Internet Identity — it's free, fast, and completely secure." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: login,
              className: "w-full",
              size: "lg",
              "data-ocid": "protected-route-login-cta",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-4 h-4 mr-2" }),
                "Login with Internet Identity"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-4", children: "No password required. No personal data stored." })
        ] })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
function WishlistContent() {
  const navigate = useNavigate();
  const { data: wishlist, isLoading } = useWishlist(true);
  const { data: featured } = useFeaturedProducts();
  const removeMutation = useRemoveFromWishlist();
  const wishlistProducts = (featured ?? []).filter(
    (p) => (wishlist ?? []).some((w) => w.productId === p.id)
  );
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "wishlist-loading", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, i)) });
  }
  if (wishlistProducts.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        className: "text-center py-20 bg-card rounded-2xl border border-border",
        "data-ocid": "wishlist-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5",
              style: {
                background: "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.12) 0%, oklch(0.52 0.18 152 / 0.06) 100%)",
                border: "1px solid oklch(0.52 0.18 152 / 0.2)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-9 h-9 text-primary" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-2", children: "Your wishlist is empty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-7 max-w-xs mx-auto", children: "Save products you love and track their best prices anytime." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => navigate({ to: "/" }),
              className: "font-semibold",
              style: {
                background: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.62 0.18 162) 100%)",
                color: "white",
                border: "none",
                boxShadow: "0 2px 12px oklch(0.52 0.18 152 / 0.35)"
              },
              "data-ocid": "wishlist-start-shopping-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4 mr-2" }),
                "Start exploring",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-1" })
              ]
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "wishlist-items", children: wishlistProducts.map((product, i) => {
    const lowest = getLowestPrice(product);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: i * 0.06 },
        className: "flex items-center gap-3 p-3 bg-card rounded-xl border border-border hover:shadow-elevated hover:border-primary/20 transition-smooth",
        "data-ocid": `wishlist-item-${product.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProductCardCompact,
            {
              product,
              onClick: () => navigate({ to: "/product/$id", params: { id: product.id } })
            }
          ) }),
          lowest && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-right flex-shrink-0 ml-1 px-3 py-2 rounded-lg",
              style: { background: "oklch(0.52 0.18 152 / 0.06)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mb-0.5", children: "Best price" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-sm price-highlight-accent", children: formatPrice(lowest.price) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: [
                  "at ",
                  lowest.name
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "flex-shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl",
              onClick: () => removeMutation.mutate(product.id),
              "aria-label": "Remove from wishlist",
              "data-ocid": `wishlist-remove-${product.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
            }
          )
        ]
      },
      product.id
    );
  }) });
}
function Wishlist() {
  const { data: wishlist } = useWishlist(true);
  const count = (wishlist == null ? void 0 : wishlist.length) ?? 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ProtectedRoute, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "border-b border-border",
        style: {
          background: "linear-gradient(135deg, oklch(0.97 0.008 260) 0%, oklch(0.975 0.012 152 / 0.2) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-10 h-10 rounded-xl flex items-center justify-center",
              style: {
                background: "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.12) 0%, oklch(0.52 0.18 152 / 0.06) 100%)",
                border: "1px solid oklch(0.52 0.18 152 / 0.2)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-5 h-5 text-primary" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "My Wishlist" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
              count,
              " saved ",
              count === 1 ? "product" : "products"
            ] })
          ] })
        ] }) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(WishlistContent, {}) })
  ] });
}
export {
  Wishlist as default
};
