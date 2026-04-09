import { c as createLucideIcon, b as useAuth, i as useIsInWishlist, k as useAddToWishlist, l as useRemoveFromWishlist, j as jsxRuntimeExports, H as Heart, o as cn, s as ShoppingBag } from "./index-CG4KUWkm.js";
import { g as getLowestPrice, a as getHighestPrice, f as formatPrice, E as ExternalLink, S as Star } from "./index-BJ8Uuc-h.js";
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
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode);
function StarRating({ rating }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "product-rating", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-accent text-accent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground text-xs", children: rating.toFixed(1) })
  ] });
}
function ProductCard({
  product,
  onClick,
  className,
  isLowestPrice = false
}) {
  const { isAuthenticated, login } = useAuth();
  const { data: isWishlisted } = useIsInWishlist(product.id, isAuthenticated);
  const addMutation = useAddToWishlist();
  const removeMutation = useRemoveFromWishlist();
  const lowest = getLowestPrice(product);
  const highest = getHighestPrice(product);
  const savings = lowest && highest && highest.price > lowest.price ? highest.price - lowest.price : null;
  const savingsPct = lowest && highest && highest.price > 0 ? Math.round((highest.price - lowest.price) / highest.price * 100) : 0;
  function handleWishlistToggle(e) {
    e.stopPropagation();
    if (!isAuthenticated) {
      login();
      return;
    }
    if (isWishlisted) {
      removeMutation.mutate(product.id);
    } else {
      addMutation.mutate(product.id);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: cn(
        "product-card cursor-pointer group relative flex flex-col",
        isLowestPrice && "lowest-price-card",
        className
      ),
      onClick,
      onKeyDown: (e) => e.key === "Enter" && (onClick == null ? void 0 : onClick()),
      "data-ocid": `product-card-${product.id}`,
      children: [
        isLowestPrice && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "absolute top-0 left-0 right-0 flex items-center justify-center gap-1.5 py-1 text-white text-[10px] font-bold tracking-wider uppercase rounded-t-xl",
            style: {
              background: "linear-gradient(135deg, oklch(0.52 0.18 152) 0%, oklch(0.58 0.2 162) 100%)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3 h-3" }),
              "Best Deal Today"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleWishlistToggle,
            "aria-label": isWishlisted ? "Remove from wishlist" : "Add to wishlist",
            className: cn(
              "absolute z-10 p-1.5 rounded-full backdrop-blur-sm border transition-smooth hover:scale-110",
              isLowestPrice ? "top-8 right-3" : "top-3 right-3",
              isWishlisted ? "bg-primary/15 border-primary/30" : "bg-background/80 border-border"
            ),
            "data-ocid": `wishlist-toggle-${product.id}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Heart,
              {
                className: cn(
                  "w-4 h-4 transition-smooth",
                  isWishlisted ? "wishlist-icon-filled" : "text-muted-foreground"
                )
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "relative mb-3 overflow-hidden rounded-lg bg-muted/20",
              isLowestPrice ? "mt-6 h-44" : "h-44"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: product.image,
                  alt: product.name,
                  className: "w-full h-full object-cover transition-smooth group-hover:scale-105",
                  onError: (e) => {
                    e.target.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth",
                  style: {
                    background: "linear-gradient(180deg, transparent 40%, oklch(0.52 0.18 152 / 0.12) 100%)"
                  }
                }
              ),
              savings && savings > 500 && savingsPct > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "savings-badge absolute bottom-2 left-2", children: [
                "Save ",
                formatPrice(savings),
                " (",
                savingsPct,
                "% off)"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] px-2 py-0.5 rounded-md bg-muted/60 text-muted-foreground font-medium", children: product.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: product.rating })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "product-name mb-2 flex-1", children: product.name }),
        lowest && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xl price-highlight-accent", children: formatPrice(lowest.price) }),
          highest && highest.price !== lowest.price && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs ml-2 line-through", children: formatPrice(highest.price) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto pt-3 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "retailer-count-badge", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-3 h-3" }),
            product.retailerPrices.length,
            " platforms"
          ] }),
          lowest && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-[10px]", children: "Best at" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-primary text-[11px] truncate max-w-[80px]", children: lowest.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-2.5 h-2.5 text-muted-foreground" })
          ] })
        ] })
      ]
    }
  );
}
function ProductCardCompact({
  product,
  onClick
}) {
  const lowest = getLowestPrice(product);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "flex items-center gap-3 p-3 bg-card rounded-xl border border-border hover:shadow-elevated hover:border-primary/25 transition-smooth cursor-pointer w-full text-left",
      onClick,
      "data-ocid": `product-card-compact-${product.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: product.image,
            alt: product.name,
            className: "w-14 h-14 rounded-lg object-cover bg-muted/20 flex-shrink-0",
            onError: (e) => {
              e.target.src = "/assets/images/placeholder.svg";
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "product-name text-xs line-clamp-1", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: product.rating }),
            lowest && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "price-highlight-accent text-sm", children: formatPrice(lowest.price) })
          ] })
        ] })
      ]
    }
  );
}
export {
  Flame as F,
  ProductCard as P,
  ProductCardCompact as a
};
