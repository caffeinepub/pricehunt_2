import { h as useAuth, k as useIsInWishlist, l as useAddToWishlist, m as useRemoveFromWishlist, j as jsxRuntimeExports, H as Heart, n as cn, p as ShoppingBag } from "./index-CRLfBM6P.js";
import { g as getLowestPrice, a as getHighestPrice, f as formatPrice, E as ExternalLink, S as Star } from "./index-Msbyt5b5.js";
function StarRating({ rating }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "product-rating", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 fill-accent text-accent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: rating.toFixed(1) })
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
        "product-card cursor-pointer group relative",
        isLowestPrice && "lowest-price-card",
        className
      ),
      onClick,
      onKeyDown: (e) => e.key === "Enter" && (onClick == null ? void 0 : onClick()),
      "data-ocid": `product-card-${product.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleWishlistToggle,
            onKeyDown: (e) => e.key === "Enter" && handleWishlistToggle(e),
            "aria-label": isWishlisted ? "Remove from wishlist" : "Add to wishlist",
            className: cn(
              "absolute top-3 right-3 z-10 p-1.5 rounded-full bg-background/80 backdrop-blur-sm border border-border",
              "transition-smooth hover:scale-110",
              "wishlist-icon"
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-3 overflow-hidden rounded-md bg-muted/20 h-40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.image,
              alt: product.name,
              className: "product-card-image object-cover transition-smooth group-hover:scale-105",
              onError: (e) => {
                e.target.src = "/assets/images/placeholder.svg";
              }
            }
          ),
          savings && savings > 500 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute bottom-2 left-2 savings-badge", children: [
            "Save ",
            formatPrice(savings)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "filter-pill text-[10px] px-2 py-0.5 border-0 bg-muted/40 text-muted-foreground", children: product.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: product.rating })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "product-name mb-2", children: product.name }),
        lowest && highest && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "product-price-range", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "price-highlight", children: formatPrice(lowest.price) }),
          highest.price !== lowest.price && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            " ",
            "– ",
            formatPrice(highest.price)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-3 pt-3 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "retailer-count-badge", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-3 h-3 inline mr-1" }),
            product.retailerPrices.length,
            " platforms"
          ] }),
          lowest && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Best at" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary truncate max-w-[90px]", children: lowest.name })
          ] })
        ] }),
        lowest && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-1.5 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Best Price:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "price-highlight text-sm", children: formatPrice(lowest.price) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
            "at ",
            lowest.name
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3 text-muted-foreground ml-auto" })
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
      className: "flex items-center gap-3 p-3 bg-card rounded-lg border border-border hover:shadow-sm transition-smooth cursor-pointer w-full text-left",
      onClick,
      onKeyDown: (e) => e.key === "Enter" && (onClick == null ? void 0 : onClick()),
      "data-ocid": `product-card-compact-${product.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: product.image,
            alt: product.name,
            className: "w-14 h-14 rounded-md object-cover bg-muted/20 flex-shrink-0",
            onError: (e) => {
              e.target.src = "/assets/images/placeholder.svg";
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "product-name text-xs line-clamp-1", children: product.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: product.rating }),
            lowest && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "price-highlight text-sm", children: formatPrice(lowest.price) })
          ] })
        ] })
      ]
    }
  );
}
export {
  ProductCard as P,
  ProductCardCompact as a
};
