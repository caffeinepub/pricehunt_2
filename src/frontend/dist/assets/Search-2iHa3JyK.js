import { c as createLucideIcon, d as useSearch, u as useNavigate, r as reactExports, e as useCategories, f as useSearchProducts, j as jsxRuntimeExports, S as Search$1, B as Button, X } from "./index-BNJFHAVt.js";
import { L as LoadingGrid } from "./LoadingGrid-IfJ2jVuM.js";
import { P as ProductCard } from "./ProductCard-Ci-L37hk.js";
import { m as motion } from "./index-Dx184KWE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const SORT_OPTIONS = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Best Rated" }
];
function Search() {
  const { q, category: initialCategory } = useSearch({ from: "/search" });
  const navigate = useNavigate();
  const [sort, setSort] = reactExports.useState("price-asc");
  const [selectedCategory, setSelectedCategory] = reactExports.useState(
    initialCategory ?? ""
  );
  const [showFilters, setShowFilters] = reactExports.useState(false);
  const { data: categories } = useCategories();
  const {
    data: results,
    isLoading,
    isFetching
  } = useSearchProducts(q, selectedCategory || void 0);
  reactExports.useEffect(() => {
    setSelectedCategory(initialCategory ?? "");
  }, [initialCategory]);
  function sortedProducts() {
    const products = [...(results == null ? void 0 : results.products) ?? []];
    switch (sort) {
      case "price-asc":
        return products.sort((a, b) => {
          const aMin = Math.min(...a.retailerPrices.map((r) => r.price));
          const bMin = Math.min(...b.retailerPrices.map((r) => r.price));
          return aMin - bMin;
        });
      case "price-desc":
        return products.sort((a, b) => {
          const aMin = Math.min(...a.retailerPrices.map((r) => r.price));
          const bMin = Math.min(...b.retailerPrices.map((r) => r.price));
          return bMin - aMin;
        });
      case "rating":
        return products.sort((a, b) => b.rating - a.rating);
      default:
        return products;
    }
  }
  function handleProductClick(id) {
    navigate({ to: "/product/$id", params: { id } });
  }
  const sorted = sortedProducts();
  const loading = isLoading || isFetching;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "border-b border-border",
        style: {
          background: "linear-gradient(135deg, oklch(0.97 0.008 260) 0%, oklch(0.975 0.012 152 / 0.3) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            className: "flex flex-wrap items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0",
                    style: {
                      background: "linear-gradient(135deg, oklch(0.52 0.18 152 / 0.12) 0%, oklch(0.52 0.18 152 / 0.06) 100%)",
                      border: "1px solid oklch(0.52 0.18 152 / 0.2)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search$1, { className: "w-4 h-4 text-primary" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground truncate", children: q ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    "Results for",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "gradient-text-primary", children: [
                      '"',
                      q,
                      '"'
                    ] })
                  ] }) : "All Products" }),
                  !loading && results && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs mt-0.5", children: [
                    results.total,
                    " ",
                    results.total === 1 ? "product" : "products",
                    " found"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      value: sort,
                      onChange: (e) => setSort(e.target.value),
                      className: "appearance-none pl-3 pr-8 py-2 text-sm font-medium bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer",
                      "data-ocid": "sort-select",
                      children: SORT_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o.value, children: o.label }, o.value))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    onClick: () => setShowFilters((v) => !v),
                    className: "sm:hidden",
                    "data-ocid": "mobile-filter-toggle",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "w-4 h-4 mr-1.5" }),
                      "Filters"
                    ]
                  }
                )
              ] })
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 overflow-x-auto pb-3 sm:hidden mb-4 scrollbar-none", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSelectedCategory(""),
            className: `filter-pill whitespace-nowrap flex-shrink-0 ${!selectedCategory ? "filter-pill-active" : ""}`,
            "data-ocid": "filter-all-mobile",
            children: "All"
          }
        ),
        (categories ?? []).map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSelectedCategory(cat === selectedCategory ? "" : cat),
            className: `filter-pill whitespace-nowrap flex-shrink-0 ${selectedCategory === cat ? "filter-pill-active" : ""}`,
            "data-ocid": `filter-mobile-${cat.toLowerCase().replace(/\s+/g, "-")}`,
            children: cat
          },
          cat
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "aside",
          {
            className: `w-52 flex-shrink-0 ${showFilters ? "block" : "hidden"} sm:block`,
            "data-ocid": "filter-sidebar",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border overflow-hidden sticky top-20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-border flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground", children: "Category" }),
                selectedCategory && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedCategory(""),
                    className: "text-xs text-muted-foreground hover:text-primary flex items-center gap-1 transition-fast",
                    "data-ocid": "clear-filters-btn",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" }),
                      "Clear"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedCategory(""),
                    className: `w-full text-left px-3 py-2 rounded-lg text-sm transition-smooth flex items-center justify-between ${!selectedCategory ? "bg-primary/10 text-primary font-semibold" : "text-foreground hover:bg-muted/40"}`,
                    "data-ocid": "filter-all",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "All Categories" }),
                      !selectedCategory && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-primary" })
                    ]
                  }
                ),
                (categories ?? []).map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedCategory(cat === selectedCategory ? "" : cat),
                    className: `w-full text-left px-3 py-2 rounded-lg text-sm transition-smooth flex items-center justify-between ${selectedCategory === cat ? "bg-primary/10 text-primary font-semibold" : "text-foreground hover:bg-muted/40"}`,
                    "data-ocid": `filter-${cat.toLowerCase().replace(/\s+/g, "-")}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: cat }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: (results == null ? void 0 : results.products.filter((p) => p.category === cat).length) ?? 0 })
                    ]
                  },
                  cat
                ))
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingGrid, { count: 6 }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "flex flex-col items-center justify-center py-20 text-center",
            "data-ocid": "no-results-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-20 h-20 rounded-2xl flex items-center justify-center mb-5",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.94 0.008 260) 0%, oklch(0.92 0.012 260) 100%)",
                    border: "1px solid oklch(var(--border))"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search$1, { className: "w-9 h-9 text-muted-foreground" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-2", children: "No products found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-xs", children: "Try a different search term or clear the category filter." }),
              selectedCategory && /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  onClick: () => setSelectedCategory(""),
                  "data-ocid": "clear-category-btn",
                  children: "Clear category filter"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.25 },
            className: "card-grid",
            "data-ocid": "search-results-grid",
            children: sorted.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: i * 0.04, duration: 0.3 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ProductCard,
                  {
                    product,
                    onClick: () => handleProductClick(product.id),
                    isLowestPrice: i === 0 && sort === "price-asc"
                  }
                )
              },
              product.id
            ))
          }
        ) })
      ] })
    ] })
  ] });
}
export {
  Search as default
};
